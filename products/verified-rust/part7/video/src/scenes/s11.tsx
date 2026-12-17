// Scenes for section 11: A resolution lemma for the tree
import React from 'react';
import {evolve} from '@remotion/effects/evolve';
import {vignette} from '@remotion/effects/vignette';
import {C, M, FONT, MONO, H, In, Ring, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Fx, Illus} from '../fx';
import {Tree, TN, MapT, Env, Err, Cap, ResLine, lerp, c01, P, WT, WT_EDGES} from '../motifs';

const Stamp: React.FC<{x: number; y: number; o?: number; sc?: number; t?: string}> = ({x, y, o = 1, sc = 1, t = 'has_resolved'}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `translate(-50%, -50%) scale(${sc}) rotate(-6deg)`, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.gold, border: `3px solid ${C.gold}`, borderRadius: 8, padding: '2px 10px', background: C.bg, whiteSpace: 'nowrap'}}>{t}</div>
);

// ---------------------------------------------------------------- F30 From the tree down to one value
/** S11-1: a shaft from the TreeMap through three gates (struct field, Some, Box) to the root node; the
    stamp drops through for free; below the root the recursion carries it down, revealed by evolve. */
export const F30: React.FC = () => {
  const S = useS();
  const SX = 330;
  const GY = [330, 410, 490], ROOT_Y = 590;
  const gates = ['field', 'Some', 'Box'];
  const gOpen = ['18.1s', '19.0s', '19.9s'].map(k => S.ease(k, 10));
  // stamp position: TreeMap box (8.2s) -> through gates -> root (21.0s) -> node 1 (28.6s) -> node 2 (31.5s); back to root at 36.5s
  const stops: [number, number][] = [[SX + 175, 256], [SX, GY[0] + 30], [SX, GY[1] + 30], [SX, GY[2] + 30], [SX - 200, ROOT_Y], [420 - 200, 720], [510 - 200, 850]];
  const keys = ['18.1s', '19.0s', '19.9s', '21.0s', '28.6s', '31.5s'];
  let pos = stops[0];
  keys.forEach((k, i) => {
    const t = S.ease(k, 12);
    if (t > 0) pos = [lerp(stops[i][0], stops[i + 1][0], t), lerp(stops[i][1], stops[i + 1][1], t)];
  });
  const back = S.ease('36.5s', 16);
  if (back > 0) pos = [lerp(pos[0], stops[4][0], back), lerp(pos[1], stops[4][1], back)];
  const stampIn = S.ease('8.2s', 12);
  const rev = S.on('36.5s') ? 1 - back : S.on('31.5s') ? 0.5 + 0.5 * S.ease('31.5s', 30) : S.on('28.6s') ? 0.5 * S.ease('28.6s', 30) : 0;
  const revActive = S.on('27.2s') && S.f < S.at('31.5s') + 34 || (S.on('36.5s') && back < 1);
  const nodes: TN[] = [
    {id: 'n0', k: '0', v: '&mut a', x: SX, y: ROOT_Y, w: 190, h: 56, s: 24, vc: C.teal},
    {id: 'n1', k: '1', v: '&mut b', x: 420, y: 720, w: 190, h: 56, s: 24, vc: C.teal},
    {id: 'n2', k: '2', v: '&mut c', x: 510, y: 850, w: 190, h: 56, s: 24, vc: C.teal},
  ];
  const depth = S.on('33.4s') ? 2 - Math.min(2, Math.floor((S.f - S.at('33.4s')) / 18)) : -1;
  return (
    <>
      <H color={C.teal}>From the tree down to one value</H>
      {/* the shaft */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={SX} y1={290} x2={SX} y2={ROOT_Y - 30} stroke={C.slate} strokeWidth={4} />
        {GY.map((y, i) => (
          <g key={i}>
            <rect x={SX - 60 - 44 * gOpen[i]} y={y + 24} width={58} height={12} rx={6} fill={gOpen[i] > 0.5 ? C.teal : C.slate} />
            <rect x={SX + 2 + 44 * gOpen[i]} y={y + 24} width={58} height={12} rx={6} fill={gOpen[i] > 0.5 ? C.teal : C.slate} />
          </g>
        ))}
      </svg>
      <div style={{position: 'absolute', left: SX - 110, top: 226, width: 220, height: 60, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${P.tree}`, background: rgba(P.tree, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>TreeMap</div>
      {GY.map((y, i) => (
        <div key={i} style={{position: 'absolute', left: SX - 290, top: y + 12, width: 160, textAlign: 'right', fontFamily: i ? MONO : FONT, fontSize: 24, fontWeight: 700, color: gOpen[i] > 0.5 ? C.teal : C.dim}}>{i ? gates[i] : 'struct field'}</div>
      ))}
      <Tree nodes={[nodes[0]]} edges={[]} />
      {/* below the root: revealed by evolve while the recursion reaches it */}
      <Fx x={100} y={630} w={640} h={290} effects={revActive ? [evolve({progress: c01(rev), direction: 'top', feather: 0.12} as any)] : []}>
        {rev > 0.001 ? (
          <div style={{position: 'absolute', left: -100, top: -630, width: 1920, height: 1080}}>
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <line x1={SX + 40} y1={ROOT_Y + 28} x2={420 - 10} y2={720 - 28} stroke={P.tree} strokeWidth={3.5} />
              <line x1={420 + 40} y1={720 + 28} x2={510 - 10} y2={850 - 28} stroke={P.tree} strokeWidth={3.5} />
              <path d={`M${SX - 200},${ROOT_Y + 24} C${SX - 200},${670} ${240},${700} ${420 - 200},${700}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="10 7" />
              <path d={`M${420 - 200},${744} C${420 - 200},${800} ${310},${820} ${510 - 200},${830}`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="10 7" />
            </svg>
            <Tree nodes={nodes.slice(1)} edges={[]} />
          </div>
        ) : null}
      </Fx>
      {stampIn > 0 ? <Stamp x={pos[0]} y={pos[1]} o={stampIn} sc={1.4 - 0.4 * stampIn} /> : null}
      {S.on('s2') && !S.on('36.5s') ? <Illus x={560} y={900} at="s2" /> : null}
      {depth >= 0 && !S.on('36.5s') ? <div style={{position: 'absolute', left: 470, top: 640, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, whiteSpace: 'nowrap'}}>{`decreases: depth ${depth}`}</div> : null}
      {S.on('21.0s') && !S.on('s2') ? <Cap x={SX - 240} y={ROOT_Y + 50} at="21.0s" s={24} c={C.teal} w={420}>one step per type, for free</Cap> : null}
      {/* the lemma */}
      <CodeCard x={760} y={210} w={1110} s={22} gut lines={[
        {t: 'proof fn lemma_node_has_resolved<K: TotalOrdered, V>(node: Node<K, V>, k: K)', m: 'p'},
        {t: '    requires', m: 's'},
        {t: '        has_resolved(node),', m: 's'},
        {t: '        node.as_map().dom().contains(k),', m: 's'},
        {t: '    ensures', m: 's'},
        {t: '        has_resolved(node.as_map()[k])', m: 's'},
        {t: '    decreases node,', m: 's'},
        {t: '{', m: 'p'},
        {t: '    if node.left.is_some() && node.left.unwrap().as_map().dom().contains(k) {', m: 'p', out: '36.5s'},
        {t: '        lemma_node_has_resolved(*node.left.unwrap(), k);', m: 'p', out: '36.5s'},
        {t: '    }', m: 'p', out: '36.5s'},
        {t: '    if node.right.is_some() && node.right.unwrap().as_map().dom().contains(k) {', m: 'p', out: '36.5s'},
        {t: '        lemma_node_has_resolved(*node.right.unwrap(), k);', m: 'p', out: '36.5s'},
        {t: '    }', m: 'p', out: '36.5s'},
        {t: '}', m: 'p'},
      ]} hl={[{at: '8.2s', a: 5, b: 6, c: C.gold, until: 's1'}, {at: '27.2s', a: 9, b: 11, c: C.teal, until: '31.5s'}, {at: '31.5s', a: 12, b: 14, c: C.teal, until: '33.4s'}, {at: '33.4s', a: 7, b: 7, c: C.teal, until: 's3'}]}
        marks={[{at: '37.9s', line: 6, a: 8, b: 38, c: M.bad}]} />
      <Err x={760} y={720} w={1110} at="37.9s" rows={[
        'error: postcondition not satisfied',
        '639 |         has_resolved(node.as_map()[k])',
        '    |         ' + '^'.repeat(30) + ' failed this postcondition',
      ]} res={[34, 1]} />
      {S.on('s3') ? <Cap x={SX - 240} y={960} at="40.0s" s={26} c={C.text} w={1500}>Going down a tree of any depth is an induction, and you write it once.</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- F31 Your turn
const CLIENT = [
  'let mut tree_map = TreeMap::<u64, &mut u64>::new();',
  'tree_map.insert(0, &mut a);',
  'tree_map.insert(1, &mut b);',
  'tree_map.insert(2, &mut c);',
  '',
  '**tree_map.get_mut(i).unwrap() = 1;',
  '',
  'proof {',
  '    lemma_tree_map_has_resolved(tree_map, 0);',
  '    lemma_tree_map_has_resolved(tree_map, 1);',
  '    lemma_tree_map_has_resolved(tree_map, 2);',
  '}',
  '',
  'assert(i == 0 ==> (a, b, c) == (1, 0, 0));',
  'assert(i == 1 ==> (a, b, c) == (0, 1, 0));',
  'assert(i == 2 ==> (a, b, c) == (0, 0, 1));',
];
/** S11-2 (pause 3): the client verifies with three lemma calls; drop the third and ask which asserts verify. */
export const F31: React.FC = () => {
  const S = useS();
  const BX = 1120, BY = 360;
  const labelIn = (i: number) => S.sp('10.7s', i * 12);
  const pull = S.ease('15.2s', 20);
  const green = S.on('13.2s') && !S.on('s1');
  const red = S.on('s3');
  return (
    <>
      <H color={C.gold}>Your turn: two lemmas out of three</H>
      <CodeCard x={100} y={210} w={900} s={22} gut lines={CLIENT.map((t, i) => ({
        t, m: (i >= 7 && i <= 11 ? 'p' : i >= 13 ? 'p' : t ? 'e' : '') as any, out: i === 10 ? '15.2s' : undefined,
      }))} hl={[
        {at: '10.2s', a: 9, b: 11, c: C.teal, until: '13.2s'},
        {at: '13.2s', a: 14, b: 16, c: M.ok, until: 's1'},
        {at: 's3', a: 14, b: 16, c: M.bad},
      ]} />
      {/* seedbed */}
      <Illus x={BX} y={BY - 60} />
      {['a', 'b', 'c'].map((n, i) => {
        const y = BY + i * 100;
        const lp = labelIn(i);
        const up = i === 2 ? pull : 0;
        return (
          <React.Fragment key={n}>
            <div style={{position: 'absolute', left: BX + 120, top: y + 30, width: 440, height: 44, borderRadius: 10, background: '#3a2c1f', border: '2px solid #5a4633'}} />
            {[0, 1, 2, 3, 4].map(j => (
              <div key={j} style={{position: 'absolute', left: BX + 160 + j * 84, top: y + 14, width: 14, height: 22, borderRadius: '50% 50% 0 0', background: i === 2 && S.on('s2') ? '#7c8a5a' : '#6fbf73'}} />
            ))}
            <div style={{position: 'absolute', left: BX + 30, top: y + 30, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{n}</div>
            {lp > 0.01 && up < 1 ? (
              <div style={{position: 'absolute', left: BX + 70, top: y + 4 - 60 * up - 30 * (1 - lp), opacity: Math.min(1, lp) * (1 - up), padding: '2px 8px', borderRadius: 6, background: '#efe9d8', border: `2px solid ${C.teal}`, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#2f6f66'}}>resolved</div>
            ) : null}
          </React.Fragment>
        );
      })}
      {green ? <ResLine x={BX} y={BY + 320} v={35} e={0} at="13.2s" s={22} /> : null}
      {S.on('s2') && !S.on('s3') ? (
        <In at="s2" x={BX - 60} y={BY + 320} w={760}>
          <div style={{borderRadius: 14, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.08), padding: '16px 22px', fontFamily: FONT, fontSize: 30, color: C.text, lineHeight: 1.35}}>
            The lemma is called for keys 0 and 1, but not 2. <b style={{color: C.gold}}>Which of the three asserts verify?</b>
          </div>
        </In>
      ) : null}
      <Ring x={1760} y={160} />
      {red ? <Cap x={BX - 60} y={BY + 320} at="s3" s={34} c={M.bad}>None of them.</Cap> : null}
      <Err x={BX - 60} y={BY + 380} w={800} at="28.6s" rows={[
        'error: assertion failed',
        '722 |     assert(i == 0 ==> (a, b, c) == (1, 0, 0));',
        'error: assertion failed',
        '723 |     assert(i == 1 ==> (a, b, c) == (0, 1, 0));',
        'error: assertion failed',
        '724 |     assert(i == 2 ==> (a, b, c) == (0, 0, 1));',
      ]} res={[34, 1]} />
    </>
  );
};

// ---------------------------------------------------------------- F32 Why none of them
const BIG = [
  'assert(i == 0 ==> (a, b, c) == (1, 0, 0));',
  'assert(i == 1 ==> (a, b, c) == (0, 1, 0));',
  'assert(i == 2 ==> (a, b, c) == (0, 0, 1));',
];
/** S11-3: every assert names c; the vignette closes in on the c column; c's envelope stays sealed until
    the third lemma comes back; then the pull-back to the split screen with its five labels. */
export const F32: React.FC = () => {
  const S = useS();
  const s = 34, cw = s * 0.6, lh = 64;
  const AX = 140, AY = 250;
  const vin = S.ease('5.5s', 40), vout = S.ease('9.5s', 24);
  const vAmt = vin * (1 - vout);
  const vActive = S.on('5.5s') && !S.on('9.5s', 26);
  const cGold = S.on('5.5s', 20) && !S.on('s4');
  const ul = S.ease('3.4s', 12);
  const back = S.ease('17.6s', 14);
  const green = S.on('19.0s');
  const pre = S.ease('s4', 16);
  const cX = AX + 25 * cw + cw / 2;
  const line0 = S.on('16.0s') && !S.on('s3');
  const tupleCol = (row: string, i: number) => (
    <div key={i} style={{position: 'absolute', left: AX, top: AY + i * lh, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: green ? M.ok : C.text, background: line0 && i === 0 ? rgba(C.gold, 0.12) : undefined}}>
      <span>{row.slice(0, 25)}</span><span style={{color: cGold ? C.gold : undefined, fontWeight: cGold ? 800 : undefined}}>{row.slice(25, 26)}</span><span>{row.slice(26)}</span>
      {ul > 0 ? <div style={{position: 'absolute', left: 18 * cw, top: s * 1.25, width: 9 * cw * ul, height: 4, borderRadius: 2, background: C.violet}} /> : null}
    </div>
  );
  return (
    <>
      <H color={C.gold}>Why none of them</H>
      {pre < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - pre}}>
          <Fx x={AX - 40} y={AY - 40} w={1020} h={260} effects={vActive ? [vignette({amount: 0.9 * vAmt, radius: 0.1, feather: 0.4, roundness: 0.4, center: [(cX - AX + 40) / 1020 + 0.05, 0.5], color: '#05070f'} as any)] : []}>
            <div style={{position: 'absolute', inset: 0, background: C.bg}} />
            <div style={{position: 'absolute', left: -(AX - 40), top: -(AY - 40), width: 1920, height: 1080}}>
              {BIG.map(tupleCol)}
            </div>
          </Fx>
          {green ? <ResLine x={AX} y={AY + 230} v={35} e={0} at="19.0s" s={24} /> : null}
          {line0 ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <path d={`M${AX + 38.5 * cw},${AY - 6} C${AX + 38.5 * cw},${AY - 70} ${1500},${200} ${1590},${290}`} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="7 6" />
            </svg>
          ) : null}
          {/* slots and envelopes */}
          {S.on('s2') ? ['a', 'b', 'c'].map((n, i) => {
            const cx = 1290 + i * 150;
            const isC = i === 2;
            const q = isC && S.on('14.5s') && back < 0.5;
            return (
              <In key={n} at="s2" d={i * 6} x={0} y={0} from="fade">
                <div style={{position: 'absolute', left: cx - 55, top: 300, width: 110, height: 70, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.08), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>
                  <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{n}</span>
                  <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, color: q ? C.gold : C.text}}>{q ? '?' : i === 0 ? '1' : '0'}</span>
                </div>
                <Env x={cx} y={450} w={84} open={isC ? back : 1} glow={isC && S.on('12.4s') && back < 0.5 ? 0.6 : 0} />
              </In>
            );
          }) : null}
          {S.on('12.4s') && back < 0.5 ? <Cap x={1200} y={520} at="12.4s" s={24} c={C.dim} w={520}>{'no lemma for key 2: c is still sealed'}</Cap> : null}
          {S.on('16.0s') && !S.on('s3') ? <Cap x={1200} y={570} at="16.0s" s={24} c={C.gold} w={520}>c could be anything, even when i is 0</Cap> : null}
          <Illus x={1235} y={230} at="s2" />
          <CodeCard x={AX} y={600} w={900} s={24} gut at="s3" lines={[
            {t: 'proof {', m: 'p'},
            {t: '    lemma_tree_map_has_resolved(tree_map, 0);', m: 'p'},
            {t: '    lemma_tree_map_has_resolved(tree_map, 1);', m: 'p'},
            {t: '    lemma_tree_map_has_resolved(tree_map, 2);', m: 'p', at: 's3'},
            {t: '}', m: 'p'},
          ]} hl={[{at: 's3', a: 4, b: 4, c: C.teal}]} />
        </div>
      ) : null}
      {pre > 0 ? <SplitRecap p={pre} /> : null}
    </>
  );
};

/** The full split screen with the five labels on the map side (F32 s4). */
const SplitRecap: React.FC<{p: number}> = ({p}) => {
  const S = useS();
  const L = ['map view', 'type invariant', 'order', 'clone', 'stored borrows'];
  const ks = ['20.2s', '21.0s', '22.3s', '23.0s', '24.5s'];
  const mapB = S.ease('27.5s', 14), treeB = S.ease('29.6s', 14);
  const T = WT(450, 330, 190, 120);
  const nodes: TN[] = ['50', '30', '70', '40', '35'].map(k => ({id: k, k, v: 'v', x: T['n' + k][0], y: T['n' + k][1]}));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: p}}>
      <div style={{position: 'absolute', left: 100, top: 220, width: 760, height: 620, borderRadius: 20, border: `2px solid ${rgba(P.tree, 0.4 + 0.5 * treeB)}`, background: rgba(P.tree, 0.04 + 0.08 * treeB)}} />
      <div style={{position: 'absolute', left: 1060, top: 220, width: 760, height: 620, borderRadius: 20, border: `2px solid ${rgba(P.map, 0.4 + 0.5 * mapB)}`, background: rgba(P.map, 0.04 + 0.08 * mapB)}} />
      <div style={{position: 'absolute', left: 130, top: 236, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: P.tree}}>left-hand side: the tree</div>
      <div style={{position: 'absolute', left: 1090, top: 236, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: P.map}}>right-hand side: the map</div>
      <div style={{opacity: 0.55 + 0.45 * treeB}}><Tree nodes={nodes} edges={WT_EDGES} /></div>
      <div style={{opacity: 0.55 + 0.45 * mapB}}>
        <MapT x={1100} y={300} w={320} s={26} title="tree_map@" rows={['30', '35', '40', '50', '70'].map(k => ({k, v: 'v'}))} />
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={860} y1={530} x2={1060} y2={530} stroke={rgba(P.map, 0.7)} strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" />
        <circle cx={960} cy={530} r={30} fill={rgba(P.map, 0.15)} stroke={P.map} strokeWidth={2.5} />
        <text x={960} y={542} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={P.map}>@</text>
      </svg>
      {L.map((t, i) => (
        <In key={t} at={ks[i]} x={1470} y={310 + i * 90} from="right">
          <div style={{padding: '6px 16px', borderRadius: 10, border: `2px solid ${P.map}`, background: rgba(P.map, 0.14), fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{t}</div>
        </In>
      ))}
      <Cap x={100} y={880} at="27.5s" s={28} c={C.text} w={1720} center>a contract on the right-hand side, and a proof that the left-hand side keeps up</Cap>
    </div>
  );
};
