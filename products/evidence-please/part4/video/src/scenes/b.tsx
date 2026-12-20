// Hashing: equal values, equal colours (hue); constructor tags mixed into a hash; the instance table.
import React from 'react';
import {hue} from '@remotion/effects/hue';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, Info, leanGeom} from '../lean';
import {Fx, Illus, Lab} from '../motifs';
import {InstanceTable} from '../instances';
import {Tx, lerp, cl01, smooth, mix, mono, settle, dk, lt} from '../world';
import {HASHABLE_CLASS, RULE, MIXHASH_T, HASH_POS, EVAL_HASH1, EVAL_HASH2, HASH1_OUT, HASH2_OUT} from '../code';

// ------------------------------------------------------------------ S0101 A number for every value
const BASE = '#e85a6a';
// four values; each swatch turns by hash × 97° (an illustration of "a colour from the hash"; for a Nat, hash n is n)
const ROW = [3, 3, 4, 12];
// the pour: 18 values into six buckets, first clumped (a poor hash), then spread (a good one)
const POUR = [7, 13, 22, 31, 2, 19, 40, 25, 1, 28, 16, 34, 10, 43, 4, 37, 46, 52];
const CLUMP = [1, 1, 3, 1, 0, 1, 3, 1, 1, 3, 1, 2, 1, 4, 3, 2, 4, 5];
const BUCK = {x: 1060, y: 850, w: 116, gap: 12};
const bx = (b: number) => BUCK.x + b * (BUCK.w + BUCK.gap) + BUCK.w / 2;
const BHUE = [0, 55, 110, 170, 230, 290];
export const S0101: React.FC = () => {
  const S = useS();
  const g = leanGeom(100, 236, 30);
  const turn = S.on('equal') ? S.ease('equal', 34) : 0;
  const share = S.on('share') ? 1 : 0;
  const spread = S.on('spread') ? S.ease('spread', 28) : 0;
  const slow = S.ease('faster', 12) * (1 - spread);
  // where each poured card sits: its bucket, and its height in that bucket's stack
  const stackPos = (assign: number[], i: number) => { let h = 0; for (let j = 0; j < i; j++) if (assign[j] === assign[i]) h++; return h; };
  const EVEN = POUR.map((_, i) => i % 6);
  const pourAt = (i: number) => (i < 2 ? S.at('share', 6 + i * 12) : S.at('more', 4 + (i - 2) * 5));
  return (<>
    <H at="class" color={C.gold}>A number for every value</H>
    <LeanCard x={100} y={236} w={620} s={30} lines={HASHABLE_CLASS.split('\n')} at="class" marks={[{at: 'u64', line: 2, a: 13, b: 19, c: C.teal}]} />
    {S.on('u64') ? <div style={{position: 'absolute', left: 100, top: 400, opacity: S.ease('u64', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>a 64-bit number: <span style={{fontFamily: mono, color: C.gold}}>0</span> to <span style={{fontFamily: mono, color: C.gold}}>18446744073709551615</span></div>
      <div style={{marginTop: 10, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.slate}}>like <span style={{fontFamily: mono}}>hashCode()</span> in Java</div>
    </div> : null}
    {/* the rule */}
    {S.on('rule') ? <div style={{position: 'absolute', left: 860, top: 236, width: 940, opacity: S.ease('rule', 12), transform: `translateY(${(1 - S.sp('rule')) * 24}px)`}}>
      <div style={{borderRadius: 18, background: rgba(C.gold, 0.08), border: `2.5px solid ${rgba(C.gold, 0.7)}`, padding: '18px 28px'}}>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.gold, marginBottom: 6}}>the rule</div>
        <div style={{fontFamily: mono, fontSize: 36, fontWeight: 700, whiteSpace: 'pre', color: C.text}}>if {RULE.split('  →  ')[0]}<span style={{color: C.dim}}>  then  </span>{RULE.split('  →  ')[1]}</div>
      </div>
    </div> : null}
    {/* four values, four swatches; hue turns each by its own hash */}
    {S.on('equal', -14) ? <>
      {ROW.map((v, i) => {
        const x = 130 + i * 175, y = 560;
        const p = S.sp('equal', -14 + i * 3);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 140, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`}}>
            <div style={{height: 76, borderRadius: 14, background: mix(C.panel2, C.gold, 0.12), border: `2.5px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.gold, boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>{v}</div>
            <svg width={140} height={34} style={{display: 'block'}}><path d="M70,4 L70,26" stroke={C.dim} strokeWidth={3} /><path d="M62,20 L70,30 L78,20" fill="none" stroke={C.dim} strokeWidth={3} /></svg>
            <div style={{position: 'relative', width: 140, height: 86}}>
              <Fx w={140} h={86} effects={[hue({degrees: ((v * 97) % 360) * turn})]}>
                <div style={{position: 'absolute', left: 6, top: 4, width: 128, height: 76, borderRadius: 12, background: `linear-gradient(160deg, ${lt(BASE, 0.25)}, ${BASE} 55%, ${dk(BASE, 0.25)})`, boxShadow: 'inset 0 -6px 0 rgba(0,0,0,0.18)'}} />
              </Fx>
            </div>
          </div>
        );
      })}
      <Lab x={130} y={800} s={24} c={C.dim} o={S.ease('equal', 12)}>a colour from each hash</Lab>
      <Illus x={420} y={802} t="illustration" o={S.ease('equal', 12)} />
      {/* the two equal values: same colour, bracketed */}
      {turn > 0.95 ? <Svg><path d={`M150,${700 - 50} L150,${708 - 50} L445,${708 - 50} L445,${700 - 50}`} fill="none" stroke="none" /></Svg> : null}
      {S.on('equal', 30) ? <Svg>
        <path d="M136,762 Q136,778 152,778 L444,778 Q460,778 460,762" fill="none" stroke={C.green} strokeWidth={4} opacity={S.ease('equal', 10, 30)} />
        <Tx x={298} y={758 - 70 - 80} s={0} c={C.green}> </Tx>
      </Svg> : null}
      {S.on('equal', 30) ? <Lab x={176} y={512} s={24} c={C.green} o={S.ease('equal', 10, 30)}>equal → equal</Lab> : null}
    </> : null}
    {/* six buckets, and values poured into them */}
    {S.on('share') ? <Svg>
      {[0, 1, 2, 3, 4, 5].map(b => {
        const lp = interpolate(S.f, [S.at('share') + b * 2, S.at('share') + b * 2 + 12], [0, 1], CL);
        const col = `hsl(${BHUE[b]}, 70%, 62%)`;
        return (
          <g key={b} opacity={lp}>
            <path d={`M${bx(b) - BUCK.w / 2},${BUCK.y} L${bx(b) - BUCK.w / 2 + 8},${BUCK.y + 54} L${bx(b) + BUCK.w / 2 - 8},${BUCK.y + 54} L${bx(b) + BUCK.w / 2},${BUCK.y} Z`} fill={col} stroke={dk('#888888', 0.4)} strokeWidth={2} />
            <rect x={bx(b) - BUCK.w / 2} y={BUCK.y - 5} width={BUCK.w} height={10} rx={4} fill={lt('#888888', 0.3)} />
            <path d={`M${bx(b) - BUCK.w / 2 + 10},${BUCK.y + 12} L${bx(b) - BUCK.w / 2 + 16},${BUCK.y + 46}`} stroke="#fff" strokeWidth={4} opacity={0.35} />
          </g>
        );
      })}
      <Tx x={BUCK.x - 6} y={BUCK.y + 92} s={24} c={C.dim} a="start" w={600} o={S.ease('share', 12)}>six hashes, for the picture</Tx>
      {POUR.map((v, i) => {
        const t0 = pourAt(i);
        if (S.f < t0) return null;
        const fall = cl01((S.f - t0) / 16);
        const b0 = CLUMP[i], h0 = stackPos(CLUMP, i), b1 = EVEN[i], h1 = stackPos(EVEN, i);
        const cy0 = BUCK.y - 26 - h0 * 40, cy1 = BUCK.y - 26 - h1 * 40;
        const fx = lerp(bx(b0), bx(b1), smooth(spread)), fy = lerp(cy0, cy1, smooth(spread)) - Math.sin(Math.PI * spread) * 60;
        const x = lerp(1800 - (i % 3) * 30, fx, fall), y = lerp(440, fy, fall) - Math.sin(Math.PI * fall) * 60;
        const ring = i < 2 && S.on('share', 34) && !S.on('faster');
        return (
          <g key={i} transform={`translate(${x},${y}) rotate(${(1 - fall) * (i % 2 ? 20 : -20)})`}>
            <rect x={-44} y={-17} width={88} height={34} rx={8} fill={mix(C.panel2, C.gold, 0.15)} stroke={C.gold} strokeWidth={2} />
            <Tx x={0} y={9} s={24} c={C.gold} m>{String(v)}</Tx>
            {ring ? <rect x={-52} y={-24} width={104} height={48} rx={12} fill="none" stroke={C.green} strokeWidth={3} opacity={S.ease('share', 8, 34)} /> : null}
          </g>
        );
      })}
    </Svg> : null}
    {S.on('share', 34) && !S.on('faster') ? <Lab x={bx(1) + 70} y={BUCK.y - 120} s={24} c={C.green} o={S.ease('share', 8, 34) * (1 - S.lin('more', 8))}>7 and 13, one hash: allowed</Lab> : null}
    {S.on('more', 20) ? <Lab x={1060} y={400} s={26} c={C.dim} wt={600} o={S.ease('more', 12, 20)}>far more values than hashes</Lab> : null}
    {slow > 0 ? <Lab x={bx(1) + 64} y={BUCK.y - 26 - 7 * 40 - 10} s={26} c={C.red} o={slow}>a long search: slower</Lab> : null}
    {spread > 0.6 ? <Lab x={BUCK.x} y={BUCK.y - 26 - 3 * 40 - 40} s={26} c={C.green} o={S.ease('spread', 10, 18)}>spread out: faster</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 Mixing hashes
const CODE = {x: 90, y: 236, s: 28};
const FUN = {x: 1640, y: 470};
export const S0102: React.FC = () => {
  const S = useS();
  const g = leanGeom(CODE.x, CODE.y, CODE.s);
  const tags = S.on('tags') ? S.sp('tags') : 0;
  const one = S.ease('one', 14), succ = S.on('succ') ? S.lin('succ', 50) : 0;
  const feed = smooth(cl01(succ * 2));          // 0 and 1 fly into the funnel
  const outP = smooth(cl01(succ * 2 - 1));      // the long number comes out
  const treeP = S.on('leaf') ? 1 : 0;
  const funO = 1 - S.ease('nel', 14);
  const hl = [{at: 'one', a: 2, b: 2, until: 'succ'}, {at: 'succ', a: 3, b: 3, until: 'nel'}, {at: 'nel', a: 8, b: 9, until: 'leaf'}];
  return (<>
    <H at="mix" color={C.gold}>Mixing hashes</H>
    <LeanCard x={CODE.x} y={CODE.y} w={1000} s={CODE.s} lines={HASH_POS.split('\n')} at="mix" d={4} hl={hl} />
    {/* evaluations and their replies */}
    <LeanCard x={CODE.x} y={680} w={480} s={28} lines={[{t: EVAL_HASH1, at: 'one'}, {t: EVAL_HASH2, at: 'succ'}]} at="one" />
    <Info x={CODE.x + 500} y={680} w={500} s={28} title="Lean says" at="one" d={8} lines={[{t: HASH1_OUT, at: 'one', c: C.gold}, {t: HASH2_OUT, at: 'succ', c: C.gold}]} />
    {/* mixHash's type */}
    <Info x={1130} y={236} w={690} s={26} title="the library's mix-hash" at="comb" out="leaf" lines={[MIXHASH_T]} />
    {/* constructor tags and the funnel */}
    {tags > 0 && funO > 0 ? <Svg style={{opacity: funO}}>
      {[{n: 'Pos.one', t: '0', y: 404}, {n: 'Pos.succ', t: '1', y: 478}].map((k, i) => {
        const p = S.sp('tags', i * 6);
        return (
          <g key={i} opacity={Math.min(1, p * 1.5)} transform={`translate(${1150 + (1 - p) * -30},${k.y})`}>
            <rect x={0} y={-24} width={170} height={48} rx={10} fill={rgba(C.violet, 0.14)} stroke={C.violet} strokeWidth={2} />
            <Tx x={85} y={9} s={24} c={C.violet} m>{k.n}</Tx>
            <line x1={172} y1={0} x2={196} y2={0} stroke={C.gold} strokeWidth={2.5} />
            <circle cx={214} cy={0} r={20} fill={mix(C.panel2, C.gold, 0.2)} stroke={C.gold} strokeWidth={2.5} />
            <Tx x={214} y={9} s={24} c={C.gold} m>{k.t}</Tx>
          </g>
        );
      })}
      {/* (2 : Pos): one ring of succ round Pos.one */}
      {S.on('one') ? <g transform="translate(1250,596)" opacity={one}>
        <circle r={30} fill={mix(C.panel2, C.gold, 0.25)} stroke={C.gold} strokeWidth={3} />
        <Tx x={0} y={8} s={22} c={C.gold} m>one</Tx>
        {succ > 0 ? <circle r={30 + 22 * settle(cl01(succ * 3))} fill="none" stroke={C.violet} strokeWidth={10} opacity={0.9} /> : null}
        {succ > 0 ? <Tx x={0} y={84} s={22} c={C.violet} m o={cl01(succ * 3)}>(2 : Pos)</Tx> : null}
      </g> : null}
      {/* the funnel */}
      {S.on('comb', 10) ? <g transform={`translate(${FUN.x},${FUN.y})`} opacity={S.ease('comb', 14, 10)}>
        <path d="M-120,-70 L120,-70 L30,30 L30,90 L-30,90 L-30,30 Z" fill={`url(#fung)`} stroke={dk(C.blue, 0.2)} strokeWidth={2.5} />
        <defs><linearGradient id="fung" x1="0" x2="1"><stop offset="0" stopColor={dk(C.blue, 0.5)} /><stop offset="0.45" stopColor={C.blue} /><stop offset="1" stopColor={dk(C.blue, 0.55)} /></linearGradient></defs>
        <ellipse cx={0} cy={-70} rx={120} ry={18} fill={dk(C.blue, 0.65)} stroke={lt(C.blue, 0.3)} strokeWidth={2} />
        <Tx x={0} y={0} s={24} c="#0e1a2e" m>mixHash</Tx>
      </g> : null}
      {succ > 0 ? <>
        {/* the inner value's hash, 0, and the ring's tag, 1 */}
        <g transform={`translate(${lerp(1250, FUN.x - 30, feed)},${lerp(596, FUN.y - 90, feed) - Math.sin(Math.PI * feed) * 80})`} opacity={1 - cl01((feed - 0.85) * 7)}>
          <circle r={20} fill={mix(C.panel2, C.gold, 0.2)} stroke={C.gold} strokeWidth={2.5} /><Tx x={0} y={8} s={22} c={C.gold} m>0</Tx>
        </g>
        <g transform={`translate(${lerp(1364, FUN.x + 30, feed)},${lerp(478, FUN.y - 90, feed) - Math.sin(Math.PI * feed) * 60})`} opacity={1 - cl01((feed - 0.85) * 7)}>
          <circle r={20} fill={mix(C.panel2, C.gold, 0.2)} stroke={C.gold} strokeWidth={2.5} /><Tx x={0} y={8} s={22} c={C.gold} m>1</Tx>
        </g>
      </> : null}
    </Svg> : null}
    {outP > 0 && funO > 0 ? <div style={{position: 'absolute', left: FUN.x - 200, top: FUN.y + 100 + outP * 20, width: 400, textAlign: 'center', opacity: Math.min(1, outP * 2) * funO, fontFamily: mono, fontSize: 26, fontWeight: 700, color: C.gold}}>7999773623304365860</div> : null}
    {/* the instance table */}
    <InstanceTable x={1170} y={690} s={26} at="nel" rows={[
      {id: 'nat', cls: 'Hashable', args: ['String'], impl: 'library', faint: true},
      {id: 'pos', cls: 'Hashable', args: ['Pos'], impl: 'hashPos'},
      {id: 'nel', cls: 'Hashable', args: ['(NonEmptyList α)'], impl: 'needs α', at: 'asks'},
    ]} needs={[{from: 'nel', to: 'nat', at: 'asks', dur: 22}]} />
    {/* the tree, hashed from the leaves up */}
    {treeP ? <TreeHash /> : null}
  </>);
};

/** A three-node tree (a sketch): leaves are 0; each branch mixes its tag 1 with the hashes of its three parts. */
const TreeHash: React.FC = () => {
  const S = useS();
  const p = S.sp('leaf');
  const N = {b7: [1460, 330], b9: [1630, 460], l1: [1300, 460], l2: [1530, 590], l3: [1730, 590]} as Record<string, number[]>;
  const leaves = S.ease('leaf', 14, 8);
  const b9 = S.ease('branch', 14), b7 = S.ease('branch', 14, 22);
  const node = (k: string, v: string, isB: boolean, lit: number) => {
    const [x, y] = N[k];
    return (
      <g key={k} transform={`translate(${x},${y})`}>
        {isB ? <circle r={36} fill={mix(C.panel2, C.teal, 0.18)} stroke={C.teal} strokeWidth={3} /> : <rect x={-36} y={-22} width={72} height={44} rx={8} fill={mix(C.panel2, C.teal, 0.1)} stroke={rgba(C.teal, 0.7)} strokeWidth={2} />}
        <Tx x={0} y={isB ? 9 : 8} s={isB ? 26 : 22} c={C.text} m>{isB ? v : 'leaf'}</Tx>
        {lit > 0 ? <g opacity={lit}><circle cx={isB ? 44 : 42} cy={isB ? -30 : -26} r={17} fill={mix(C.panel2, C.gold, 0.3)} stroke={C.gold} strokeWidth={2.5} /><Tx x={isB ? 44 : 42} y={isB ? -22 : -18} s={20} c={C.gold} m>{isB ? '1' : '0'}</Tx></g> : null}
      </g>
    );
  };
  const edge = (a: string, b: string, flow: number) => {
    const [x1, y1] = N[a], [x2, y2] = N[b];
    return <g key={a + b}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.line} strokeWidth={3} />
      {flow > 0 && flow < 1 ? <circle cx={lerp(x2, x1, flow)} cy={lerp(y2, y1, flow)} r={8} fill={C.gold} /> : null}
    </g>;
  };
  return (
    <>
      <Svg style={{opacity: Math.min(1, p * 1.5)}}>
        {edge('b7', 'l1', b7)}{edge('b7', 'b9', b7)}{edge('b9', 'l2', b9)}{edge('b9', 'l3', b9)}
        {node('l1', '', false, leaves)}{node('l2', '', false, leaves)}{node('l3', '', false, leaves)}
        {node('b9', '9', true, b9)}{node('b7', '7', true, b7)}
        {b7 > 0.9 ? <Tx x={1430} y={248 - 6} s={22} c={C.gold} w={600}> </Tx> : null}
      </Svg>
      <Lab x={1140} y={316} s={24} c={C.dim} o={Math.min(1, p * 1.5)}>a binary tree</Lab>
      <Illus x={1140} y={356} t="sketch" o={Math.min(1, p * 1.5)} />
      {b7 > 0.5 ? <Lab x={1520} y={262} s={24} c={C.gold} o={b7}>mix 1 with left, value, right</Lab> : null}
    </>
  );
};
