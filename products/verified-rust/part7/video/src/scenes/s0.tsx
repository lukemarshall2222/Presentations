// Scenes for section 0: Cold open
import React from 'react';
import {C, M, FONT, MONO, H, In, rgba, useS, rnd} from '../kit';
import {CodeCard, Term} from '../verus';
import {Illus} from '../fx';
import {Tree, TN, TE, MapT, Wire, Err, Cap, Seal, Env, lerp, c01, P, WT, WT_EDGES} from '../motifs';

// ---------------------------------------------------------------- F01 Two tests pass
const FIELD = {x: 1000, y: 250, w: 820, h: 690};
const SIL = Array.from({length: 9}, (_, i) => ({x: FIELD.x + 60 + rnd('sx' + i) * 700, y: FIELD.y + 50 + rnd('sy' + i) * 560, s: 0.6 + rnd('ss' + i) * 0.5}));
/** S0-1: two test beams light two small trees in a dark field of inputs; a third tree assembles outside
    them, loses 35 on delete(50), and the beams swing towards it and stop short. */
export const F01: React.FC = () => {
  const S = useS();
  const small = {w: 92, h: 48, s: 24};
  // tested trees: {17, 18} and {50, 30, 70}
  const tA: TN[] = [{id: 'a17', k: '17', x: 1150, y: 330, ...small}, {id: 'a18', k: '18', x: 1240, y: 410, ...small}];
  const tB: TN[] = [{id: 'b50', k: '50', x: 1190, y: 650, ...small}, {id: 'b30', k: '30', x: 1110, y: 740, ...small}, {id: 'b70', k: '70', x: 1270, y: 740, ...small}];
  const lit = S.ease('s1', 14);
  const sw = S.ease('s4', 30);
  // the third tree
  const W = WT(1610, 470, 120, 104);
  const pop = (t: string) => S.sp(t);
  const keys: [string, string][] = [['50', '15.2s'], ['30', '15.9s'], ['70', '16.6s'], ['40', '17.4s'], ['35', '18.0s']];
  const lift = S.ease('s3', 20);
  const climb = S.ease('22.7s', 26);
  const fallT = Math.max(0, S.f - S.at('25.1s'));
  const fallY = 0.9 * fallT * fallT;
  const nodes: TN[] = keys.map(([k, t]) => {
    const [x, y] = W['n' + k];
    const p = pop(t);
    const base: TN = {id: k, k, x, y, o: S.on(t) ? Math.min(1, p * 1.5) : 0, sc: 0.6 + 0.4 * p, ...small};
    if (k === '50') return {...base, y: y - 160 * lift, o: base.o! * (1 - lift)};
    if (k === '40' && climb > 0) {
      const [x0, y0] = W.n40, [x1, y1] = W.n50;
      const cx = x0 + 120, cy = (y0 + y1) / 2;
      const q = climb;
      return {...base, x: (1 - q) * (1 - q) * x0 + 2 * (1 - q) * q * cx + q * q * x1, y: (1 - q) * (1 - q) * y0 + 2 * (1 - q) * q * cy + q * q * y1};
    }
    if (k === '35') return {...base, y: y + fallY, o: base.o! * (fallY > 220 ? 0 : 1), kc: S.on('25.1s') ? M.bad : undefined};
    return base;
  });
  const edges: TE[] = climb > 0.98
    ? [{a: '40', b: '30'}, {a: '40', b: '70'}]
    : [{a: '50', b: '30', o: 1 - lift}, {a: '50', b: '70', o: 1 - lift}, {a: '30', b: '40', o: 1 - climb * 3}, {a: '40', b: '35', o: 1 - climb * 3}];
  // beams: from the test rows on the left to the trees in the field; at {s4} they swing towards the third tree and stop short
  const beam = (sx: number, sy: number, tx: number, ty: number, spread: number) => {
    const gx = lerp(tx, 1360, sw), gy = lerp(ty, ty < 500 ? 470 : 600, sw);
    const ang = Math.atan2(gy - sy, gx - sx), nx = -Math.sin(ang) * spread, ny = Math.cos(ang) * spread;
    return <polygon points={`${sx},${sy - 6} ${sx},${sy + 6} ${gx + nx},${gy + ny} ${gx - nx},${gy - ny}`} fill={`url(#beamg)`} opacity={lit} />;
  };
  const fieldO = S.ease(0, 20);
  return (
    <>
      <H color={C.blue}>Two tests pass</H>
      <CodeCard x={100} y={250} w={860} s={23} plain at={6} title="plain Rust (bodies elided)" lines={[
        'pub struct TreeMap<V> { root: Option<Box<Node<V>>> }',
        'impl<V> TreeMap<V> {',
        '    pub fn insert(&mut self, key: u64, value: V) { … }',
        '    pub fn delete(&mut self, key: u64) { … }',
        '    pub fn get(&self, key: u64) -> Option<&V> { … }',
        '}',
      ]} />
      {/* the two tests */}
      {[['test 1', 'insert 17, 18, 17 · delete 17', 610], ['test 2', 'insert 50, 30, 70 · delete 50', 690]].map(([a, b, y], i) => (
        <In key={i} at="s1" d={i * 6} x={100} y={y as number} w={860}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 60, boxSizing: 'border-box', padding: '0 18px', borderRadius: 12, background: rgba(C.blue, 0.1), border: `2px solid ${rgba(C.blue, 0.5)}`}}>
            <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.blue}}>{a}</span>
            <span style={{fontFamily: MONO, fontSize: 24, color: C.text}}>{b}</span>
            {S.on('9.6s') ? <span style={{marginLeft: 'auto', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: M.ok}}>✓</span> : null}
          </div>
        </In>
      ))}
      <Term x={100} y={790} w={860} s={24} at="9.6s" title="output" rows={[{t: 'tests pass', c: M.ok}, {t: 'get(35) after delete(50): None', c: M.bad, at: '28.1s'}]} />
      {/* the field of inputs */}
      <div style={{position: 'absolute', left: FIELD.x, top: FIELD.y, width: FIELD.w, height: FIELD.h, borderRadius: 24, background: 'radial-gradient(ellipse at 50% 45%, #121522, #07080c)', border: `2px solid ${rgba(C.slate, 0.25)}`, opacity: fieldO}} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: fieldO * 0.22}}>
        {SIL.map((s, i) => (
          <g key={i} transform={`translate(${s.x} ${s.y}) scale(${s.s})`} stroke={C.slate} strokeWidth={3} fill={C.slate}>
            <line x1={0} y1={0} x2={-34} y2={36} /><line x1={0} y1={0} x2={34} y2={36} /><line x1={34} y1={36} x2={14} y2={72} />
            <circle cx={0} cy={0} r={9} /><circle cx={-34} cy={36} r={9} /><circle cx={34} cy={36} r={9} /><circle cx={14} cy={72} r={9} />
          </g>
        ))}
      </svg>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <defs><linearGradient id="beamg" x1="0" x2="1"><stop offset="0" stopColor={C.gold} stopOpacity={0.5} /><stop offset="1" stopColor={C.gold} stopOpacity={0.12} /></linearGradient></defs>
        {S.on('s1') ? beam(962, 640, 1195, 370, 90) : null}
        {S.on('s1') ? beam(962, 720, 1190, 700, 110) : null}
      </svg>
      {S.on('s1') ? <Tree nodes={[...tA, ...tB].map(n => ({...n, o: lit}))} edges={[{a: 'a17', b: 'a18'}, {a: 'b50', b: 'b30'}, {a: 'b50', b: 'b70'}]} /> : null}
      {S.on('9.6s') ? <>
        <div style={{position: 'absolute', left: 1290, top: 300, fontSize: 40, fontWeight: 800, fontFamily: FONT, color: M.ok}}>✓</div>
        <div style={{position: 'absolute', left: 1320, top: 620, fontSize: 40, fontWeight: 800, fontFamily: FONT, color: M.ok}}>✓</div>
      </> : null}
      <Tree nodes={nodes} edges={edges} />
      {S.on('s3') && !S.on('22.7s') ? <div style={{position: 'absolute', left: W.n50[0] - 90, top: W.n50[1] - 230, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold, opacity: lift}}>delete(50)</div> : null}
      <Illus x={FIELD.x + 20} y={FIELD.y + FIELD.h - 46} at={6} />
      <Cap x={FIELD.x} y={FIELD.y + FIELD.h + 14} w={FIELD.w} at="s4" d={12} s={28} c={C.gold} center it>needs a key whose predecessor has a left child</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F02 Verus checks every key
const AX = {x: 220, y: 930, w: 1480};
/** S0-2: the rejected helper, then the split screen is born (tree left, promised map right, the @ wire);
    one bar sweeps the whole key axis and snags at 35; the title band and the three rebuild marks. */
export const F02: React.FC = () => {
  const S = useS();
  const split = S.ease('s2', 26);
  const codeOut = 's2';
  const L = (t: string, m: any, i: number) => ({t, m, at: 4 + i * 5});
  // split screen
  const W = WT(470, 380, 170, 115);
  const treeO = split;
  const tn: TN[] = [
    {id: '40', k: '40', v: 'v', x: W.n50[0], y: W.n50[1], o: treeO},
    {id: '30', k: '30', v: 'v', x: W.n30[0], y: W.n30[1], o: treeO},
    {id: '70', k: '70', v: 'v', x: W.n70[0], y: W.n70[1], o: treeO},
    {id: 'gh', k: '', v: '', x: W.n30[0] + 90, y: W.n30[1] + 115, o: S.ease('21.0s', 12), ghost: true, c: M.bad},
  ];
  const pulse35 = S.on('18.7s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('18.7s')) / 4) : 0;
  const rows = [
    {k: '30', v: 'v'}, {k: '35', v: 'v', glow: S.on('18.7s') ? Math.abs(pulse35) : 0}, {k: '40', v: 'v'}, {k: '70', v: 'v'},
  ];
  // key axis
  const axO = S.ease('s3', 16);
  const sweep = S.ease('25.3s', 10);
  const snag = S.ease('26.5s', 10);
  const kx = (k: number) => AX.x + (k / 100) * AX.w;
  // title band
  const band = S.ease('s4', 26);
  const mk = (t: string) => S.sp(t);
  return (
    <>
      <H color={C.blue}>Verus checks every key</H>
      <CodeCard x={100} y={250} w={1720} s={23} gut out={codeOut} title="fn delete_rightmost (Verus, with the one-line bug)" lines={[
        L('fn delete_rightmost(node: &mut Option<Box<Node<V>>>) -> (popped: (u64, V))', 'e', 0),
        L('    ensures', 's', 1),
        L('        Node::<V>::optional_as_map(*final(node)) =~= Node::<V>::optional_as_map(*old(node)).remove(popped.0),', 's', 2),
        L('    …', '', 3),
        L('    if boxed_node.right.is_none() {', 'e', 4),
        L('        *node = None;', 'e', 5),
        L('        return (boxed_node.key, boxed_node.value);', 'e', 6),
        L('    } …', 'e', 7),
      ]} marks={[{at: '9.9s', line: 3, a: 49, b: 110, c: C.violet}]} />
      <Err x={100} y={640} w={1720} at="s1" out={codeOut} rows={[
        'error: postcondition not satisfied',
        '    |',
        '192 |     Node::<V>::optional_as_map(*final(node)) =~= Node::<V>::optional_as_map(*old(node)).remove(popped.0),',
        '    |     ' + '^'.repeat(103),
        '    |     ' + ' '.repeat(78) + 'failed this postcondition',
        {t: '...', at: '15.4s'},
        {t: '204 |     return (boxed_node.key, boxed_node.value);', at: '15.4s'},
        {t: '    |     ----------------------------------------- at this exit', at: '15.4s'},
      ]} res={[19, 1]} />
      {/* the split screen, born */}
      {S.on('s2') ? <>
        <div style={{position: 'absolute', left: 140, top: 250, fontFamily: FONT, fontSize: 28, fontWeight: 800, letterSpacing: 2, color: P.tree, opacity: split}}>THE TREE, AFTER delete(50)</div>
        <Tree nodes={tn} edges={[{a: '40', b: '30'}, {a: '40', b: '70'}]} />
        <Wire x1={720} y1={420} x2={1160} y2={420} p={S.ease('s2', 22, 8)} />
        <div style={{position: 'absolute', left: 1180, top: 250, fontFamily: FONT, fontSize: 28, fontWeight: 800, letterSpacing: 2, color: P.map, opacity: split}}>THE PROMISED MAP</div>
        <div style={{position: 'absolute', left: 1180, top: 300, width: 460, height: 380 * split, overflow: 'hidden'}}>
          <MapT x={0} y={0} w={460} rows={rows} />
        </div>
        {S.on('21.0s') ? <div style={{position: 'absolute', left: W.n30[0] + 180, top: W.n30[1] + 98, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: M.bad, opacity: S.lin('21.0s', 10)}}>35 is gone</div> : null}
      </> : null}
      {/* the key axis: every key in one sweep */}
      {S.on('s3') ? (
        <div style={{opacity: axO * (1 - band * 0.6)}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={AX.x} y1={AX.y} x2={AX.x + AX.w} y2={AX.y} stroke={C.line} strokeWidth={4} />
            {[17.5, 50].map((k, i) => <g key={i}><line x1={kx(k)} y1={AX.y - 14} x2={kx(k)} y2={AX.y + 14} stroke={C.gold} strokeWidth={4} /><text x={kx(k)} y={AX.y + 44} textAnchor="middle" fontFamily={FONT} fontSize={24} fontWeight={700} fill={C.gold}>{`test ${i + 1}`}</text></g>)}
            {sweep > 0 ? <rect x={AX.x} y={AX.y - 18} width={AX.w * sweep} height={36} rx={18} fill={rgba(C.violet, 0.55)} /> : null}
            {snag > 0 ? <g opacity={snag}><circle cx={kx(35)} cy={AX.y} r={24} fill={rgba(M.bad, 0.35)} stroke={M.bad} strokeWidth={4} /><text x={kx(35)} y={AX.y - 34} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={M.bad}>35</text></g> : null}
          </svg>
          <div style={{position: 'absolute', left: AX.x - 150, top: AX.y - 18, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>keys</div>
          <Illus x={AX.x + AX.w - 170} y={AX.y + 30} />
        </div>
      ) : null}
      {/* title band */}
      {band > 0 ? (
        <div style={{position: 'absolute', left: 0, top: lerp(1080, 330, band), width: 1920, height: 300, background: 'linear-gradient(180deg, rgba(14,16,21,0.97), rgba(22,24,29,0.97))', borderTop: `3px solid ${rgba(C.violet, 0.7)}`, borderBottom: `3px solid ${rgba(C.blue, 0.7)}`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 46, textAlign: 'center', fontFamily: FONT, fontSize: 96, fontWeight: 800, color: C.text}}>A Tree That Is a Map</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 190, display: 'flex', justifyContent: 'center', gap: 150}}>
            <div style={{position: 'relative', width: 90, height: 80, opacity: S.on('35.8s') ? 1 : 0}}><Seal x={45} y={40} r={34} press={S.ease('35.8s', 14)} /></div>
            <div style={{width: 80, height: 80, borderRadius: 12, background: rgba(C.slate, 0.25), border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.slate, opacity: S.on('37.9s') ? 1 : 0, transform: `scale(${0.6 + 0.4 * mk('37.9s')})`}}>K</div>
            <div style={{position: 'relative', width: 200, height: 80, opacity: S.on('39.4s') ? 1 : 0}}>
              <svg width={200} height={80} style={{position: 'absolute', left: 0, top: 0}}><line x1={6} y1={40} x2={120 * mk('39.4s')} y2={40} stroke={C.teal} strokeWidth={5} /></svg>
              <Env x={160} y={40} w={70} o={mk('39.4s')} />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
