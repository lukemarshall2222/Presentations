// Part 4, when it's slow: slides 6-14-1, 6-15-1, 6-15-2, 6-16-1, 6-16-2, 6-16-3, 6-17-1 and 6-17-2.
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {invert} from '@remotion/effects/invert';
import {saturation} from '@remotion/effects/saturation';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow, Card, Ring, rnd} from '../kit';
import {CodeCard, Term, Stamp, TimeChip, Padlock, Mark, paintRust} from '../kani';
import {Fx, Illus} from '../fx';
import {ByteBox, Cap, mix, bell, interpolate, CL} from '../motifs';

// ---------------------------------------------------------------- 6-14-1 · Three cliffs
const LOGT = (t: number) => Math.log10(t); // time axis: 0.1 s .. 1000 s
const Chart: React.FC<{x: number; y: number; at: string; title: string; xs: string[]; pts: (number | null)[]; notes: string[]; cliffY: number}> = ({x, y, at, title, xs, pts, notes}) => {
  const S = useS();
  const W = 500, H = 420;
  const ty = (t: number) => H - ((LOGT(t) + 1) / 4) * H; // 0.1 s at the bottom, 1000 s at the top
  const xx = (i: number) => xs.length === 1 ? W / 2 : 60 + (i / (xs.length - 1)) * (W - 120);
  const p = S.ease(at, 30, 6);
  const drawn = pts.map((t, i) => ({x: xx(i), y: t === null ? 18 : ty(t), open: t === null}));
  const path = drawn.map((d, i) => `${i ? 'L' : 'M'}${d.x},${d.y}`).join(' ');
  return (
    <In at={at} x={x} y={y} w={W} h={H + 140} from="up">
      <T s={30} w={800} style={{marginBottom: 10}}>{title}</T>
      <svg width={W} height={H + 60} style={{overflow: 'visible'}}>
        <line x1={40} y1={0} x2={40} y2={H} stroke={C.line} strokeWidth={3} />
        <line x1={40} y1={H} x2={W} y2={H} stroke={C.line} strokeWidth={3} />
        {[0.1, 1, 10, 100].map(t => <text key={t} x={32} y={ty(t) + 7} fill={C.dim} fontFamily={MONO} fontSize={18} textAnchor="end">{t < 1 ? '0.1s' : `${t}s`}</text>)}
        {xs.map((l, i) => <text key={i} x={xx(i)} y={H + 34} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle">{l}</text>)}
        {pts.length > 1 ? <path d={path} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="1600" strokeDashoffset={1600 * (1 - p)} /> : null}
        {drawn.map((d, i) => p > (i + 0.5) / drawn.length ? (d.open
          ? <g key={i}><line x1={d.x} y1={ty(1)} x2={d.x} y2={18} stroke={C.red} strokeWidth={5} /><polygon points={`${d.x - 12},20 ${d.x + 12},20 ${d.x},-2`} fill={C.red} /></g>
          : <circle key={i} cx={d.x} cy={d.y} r={11} fill={C.blue} stroke={C.bg} strokeWidth={3} />) : null)}
      </svg>
      {notes.map((n, i) => <T key={i} s={22} w={600} c={C.dim} style={{marginTop: 2}}>{n}</T>)}
    </In>
  );
};
export const S0401: React.FC = () => {
  const S = useS();
  const Y = 230;
  const cliff = 230 + 44 + 420 - ((LOGT(60) + 1) / 4) * 420;
  return (
    <>
      <Chart x={110} y={Y} at="c1" title="wide arithmetic" xs={['8-bit', '16-bit']} pts={[1, null]} notes={['commutativity: about a second', 'then still running after 3 minutes']} cliffY={0} />
      <Chart x={710} y={Y} at="c2" title="big inputs" xs={['2', '8', '32', '100']} pts={[0.27, 0.58, 6.6, 101]} notes={['largest element of a vector', 'a third of a second → over a minute and a half']} cliffY={0} />
      <Chart x={1310} y={Y} at="c3" title="loops with no bound" xs={['unbounded']} pts={[null]} notes={['unwinds forever']} cliffY={0} />
      {S.on('cliff') ? (
        <Svg><line x1={110} y1={cliff} x2={1810} y2={cliff} stroke={C.gold} strokeWidth={4} strokeDasharray="16 12" opacity={S.lin('cliff', 14)} /><text x={1810} y={cliff - 14} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={28} textAnchor="end" opacity={S.lin('cliff', 14)}>the cliff</text></Svg>
      ) : null}
      <Cap at="cliff" d={20} y={900} s={32}>one more byte of input can turn a second into forever</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-15-1 · Bound the loops (callback: the gold bracket)
export const S0402: React.FC = () => {
  const S = useS();
  const B = 64, G = 8, SX = 110, SY = 420;
  const n = 26;
  const fold = S.ease('fold', 30);
  const long = S.on('long', 30);
  const bw = long ? mix(3 * (B + G) + 6, 22 * (B + G), S.ease('long', 24, 30)) : 3 * (B + G) + 6;
  return (
    <>
      <In at={0} x={110} y={160} from="left"><T s={48} w={800}>First fix: bound the loops</T></In>
      {Array.from({length: n}, (_, i) => {
        const tx = mix(SX + i * (B + G), 860, fold), ty = mix(SY, 600, fold);
        const o = (i === 0 ? 1 : 1 - fold) * S.lin('bracket', 10, i);
        return <div key={i} style={{position: 'absolute', left: tx, top: ty, opacity: o * (i > 22 ? 1 - (i - 22) / 4 : 1)}}><ByteBox b={null} s={B} c={C.blue} tint={false} /></div>;
      })}
      {S.on('bracket') ? (
        <div style={{position: 'absolute', left: SX - 6, top: SY - 16, width: bw, height: B + 32, border: `6px solid ${C.gold}`, borderRadius: 12, boxSizing: 'border-box', opacity: S.lin('bracket', 10) * (1 - fold)}} />
      ) : null}
      {S.on('bracket', 16) && !long ? <In at="bracket" d={16} x={SX + 3 * (B + G) + 10} y={SY - 70} from="fade"><T s={26} w={800} c={C.red}>⚑ low bound: unwinding assertion fails</T></In> : null}
      {long ? <TimeChip x={SX} y={SY + 110} t="high bound: still running" at="long" d={40} pending out="fold" /> : null}
      {S.on('fold') ? (
        <div style={{position: 'absolute', left: 860 - 40, top: 600 - 40, width: B + 80, height: B + 80, borderRadius: 999, border: `6px solid ${C.violet}`, opacity: S.lin('fold', 12, 18)}}>
          <div style={{position: 'absolute', left: B + 100, top: 0, width: 600, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.violet}}>the invariant<br /><span style={{fontSize: 26, color: C.dim, fontWeight: 600}}>one arbitrary turn stands for all</span></div>
          <div style={{position: 'absolute', left: -6, top: B + 100, width: 400, fontFamily: MONO, fontSize: 24, color: C.orange, paddingLeft: 40}}><Padlock x={0} y={-6} s={30} />-Z loop-contracts</div>
        </div>
      ) : null}
      <Cap at="fold" d={40} y={930} s={30}>one turn stands in for all</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-15-2 · Try another solver
export const S0403: React.FC = () => {
  const S = useS();
  const g = S.at('go'), k = S.at('kissat'), w = S.at('wall');
  const T_ = S.f < k ? interpolate(S.f, [g, k], [0, 170], CL) : interpolate(S.f, [k, w], [170, 240], CL);
  const X0 = 480, X1 = 1680, xt = (t: number) => X0 + (t / 240) * (X1 - X0);
  const lanes = [{t: 'kissat', c: C.green, end: 170}, {t: 'CaDiCaL (default)', c: C.slate, end: 999}, {t: 'MiniSat', c: C.slate, end: 999}];
  const mm = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  return (
    <>
      <In at="lanes" x={110} y={150} w={1700} from="left">
        <div style={{fontFamily: MONO, fontSize: 26, color: C.text, background: rgba(C.teal, 0.1), border: `2px solid ${C.teal}`, borderRadius: 12, padding: '10px 18px', display: 'inline-block'}}>{paintRust('let x: u16 = kani::any_where(|x| *x <= 1023);  // and y', 'h')}</div>
      </In>
      <Svg>
        {S.on('lanes') ? <>
          <line x1={X0} y1={300} x2={X1} y2={300} stroke={C.line} strokeWidth={3} />
          {[0, 60, 120, 180, 240].map(t => <g key={t}><line x1={xt(t)} y1={292} x2={xt(t)} y2={308} stroke={C.dim} strokeWidth={3} /><text x={xt(t)} y={282} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle">{t / 60} min</text></g>)}
          <rect x={xt(240) - 6} y={320} width={14} height={440} rx={4} fill={C.gold} opacity={S.lin('lanes', 12)} />
        </> : null}
      </Svg>
      {lanes.map((l, i) => {
        const y = 350 + i * 140;
        const t = Math.min(T_, l.end);
        const done = T_ >= l.end;
        return (
          <React.Fragment key={i}>
            <In at="lanes" d={i * 4} x={110} y={y + 20} w={360} from="left"><T s={32} w={800} c={done ? C.green : C.text}>{l.t}</T></In>
            {S.on('lanes') ? <div style={{position: 'absolute', left: X0, top: y + 40, width: X1 - X0, height: 6, borderRadius: 3, background: rgba(C.slate, 0.2), opacity: S.lin('lanes', 12)}} /> : null}
            {S.on('go') ? <div style={{position: 'absolute', left: X0, top: y + 40, width: xt(t) - X0, height: 6, borderRadius: 3, background: done ? C.green : C.slate}} /> : null}
            {S.on('go') ? <div style={{position: 'absolute', left: xt(t) - 22, top: y + 21, width: 44, height: 44, borderRadius: 22, background: done ? C.green : C.slate, border: `4px solid ${C.bg}`}} /> : null}
            {done ? <div style={{position: 'absolute', left: xt(170) - 200, top: y - 16, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.green}}>⚑ SUCCESSFUL · under 3 minutes</div> : null}
            {i > 0 && S.on('wall', 6) ? <div style={{position: 'absolute', left: xt(240) - 280, top: y + 64, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.amber, opacity: S.lin('wall', 10, 6)}}>still running at 4 minutes</div> : null}
          </React.Fragment>
        );
      })}
      {S.on('go') ? <TimeChip x={X1 - 120} y={170} t={mm(T_)} at="go" pending={T_ < 240} /> : null}
      <In at="kissat" d={20} x={110} y={790} from="fade"><span style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.green, background: rgba(C.green, 0.12), border: `2px solid ${C.green}`, borderRadius: 10, padding: '6px 16px'}}>--solver kissat</span></In>
      <Cap at="wall" d={30} y={860} s={32}>same question, same Kani: one flag decided whether it finished</Cap>
      <In at="note" x={110} y={940} w={1700} from="fade"><T s={24} w={600} c={C.dim} center>z3, cvc5, bitwuzla: installed separately</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 6-16-1 · Shrink the question
export const S0404: React.FC = () => {
  const S = useS();
  const X = 140, Y = 230, Q = 560;
  const s1 = S.ease('small', 30), s2 = S.ease('point', 26);
  const back = S.ease('tiles', 20);
  const scale = back > 0 ? mix(mix(mix(1, 0.16, s1), 0.012, s2), 1, back) : mix(mix(1, 0.16, s1), 0.012, s2);
  const moving = bell(S.lin('small', 30)) + bell(S.lin('point', 26));
  const wrap = Math.min(1, moving);
  const chip = S.on('tiles') ? null : S.on('point', 20) ? 'instant' : S.on('small', 24) ? 'under a second' : 'still running';
  const vec = S.ease('vec', 30, 10);
  const nBox = Math.round(mix(100, 2, vec));
  return (
    <>
      <In at="sq" x={X} y={Y - 64} from="fade"><T s={28} w={800} c={C.violet}>{S.on('tiles') ? 'ranges, each its own harness' : S.on('point') ? 'x = 42, y = 100' : S.on('small') ? 'both ≤ 100' : 'every u16 × every u16'}</T></In>
      {!S.on('tiles') ? (
        <Fx x={X - 20} y={Y - 20} w={Q + 40} h={Q + 40} effects={wrap > 0.03 ? [shrinkwrap({amount: wrap, displacement: 18 * wrap, wrinkleDensity: 0.7, highlightIntensity: 1, seed: 4})] : []}>
          <div style={{position: 'absolute', left: 20, top: 20 + Q * (1 - scale), width: Math.max(10, Q * scale), height: Math.max(10, Q * scale), borderRadius: s2 > 0.9 ? 999 : 10, background: rgba(C.violet, 0.55), border: `3px solid ${C.violet}`, opacity: S.lin('sq', 12), boxSizing: 'border-box'}} />
        </Fx>
      ) : (
        <div style={{position: 'absolute', left: X, top: Y, width: Q, height: Q}}>
          {[{t: '≤ 100', sub: 'under a second', c: C.green, w: 0.3}, {t: '≤ 1023', sub: 'about 3 minutes', c: C.gold, w: 0.33}, {t: 'the rest', sub: '?', c: C.slate, w: 0.37}].map((r, i, arr) => {
            const left = arr.slice(0, i).reduce((a, b) => a + b.w, 0) * Q;
            return <div key={i} style={{position: 'absolute', left: left + i * 6, top: 0, width: r.w * Q - 6, height: Q, boxSizing: 'border-box', borderRadius: 10, background: rgba(r.c, 0.22), border: `3px solid ${r.c}`, opacity: S.lin('tiles', 10, 6 + i * 6), display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 10}}><T s={22} w={800} mono>{r.t}</T><T s={20} w={700} c={r.c}>{r.sub}</T></div>;
          })}
        </div>
      )}
      {chip ? <TimeChip x={X + Math.max(10, Q * scale) + 30} y={Y + Q - 50} t={chip} at="sq" pending={chip === 'still running'} /> : null}
      <Cap at="tiles" d={30} y={820} x={X} w={Q} s={26}>each piece must be tractable</Cap>
      {/* collection size */}
      <In at="vec" x={1020} y={Y - 64} from="fade"><T s={28} w={800} c={C.violet}>{`kani::bounded_any::<_, ${vec > 0.98 ? 2 : 100}>()`}</T></In>
      {S.on('vec') ? (
        <div style={{position: 'absolute', left: 1020, top: Y, width: 760, display: 'flex', flexWrap: 'wrap', gap: 8}}>
          {Array.from({length: nBox}, (_, i) => <div key={i} style={{width: vec > 0.98 ? 90 : 62, height: vec > 0.98 ? 90 : 34, borderRadius: 6, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.16)}} />)}
        </div>
      ) : null}
      {S.on('vec') ? <TimeChip x={1020} y={Y + 470} t={vec > 0.98 ? 'a third of a second' : 'over a minute and a half'} at="vec" /> : null}
      <In at="vec" d={50} x={1020} y={Y + 540} from="pop"><span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.bg, background: C.gold, borderRadius: 8, padding: '4px 14px'}}>proved for up to 2</span></In>
      <Cap at="vec" d={70} y={900} x={1020} w={760} s={28}>smaller is weaker: say which bound you proved</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-16-2 · Is this proof slow? (pause beat 3)
const SLOW = [
  '#[kani::proof]',
  'fn test_multiplication_slow() {',
  '    let x: u64 = kani::any();',
  '    let y: u64 = kani::any();',
  '    let result = x.saturating_mul(y);',
  '    assert!(result >= x || x == 0);',
  '}',
];
export const S0405: React.FC = () => (
  <>
    <CodeCard x={360} y={220} w={1200} s={30} gut title="harness" lines={SLOW.map(t => ({t, m: 'h' as const}))} at="code" />
    <In at="code" d={16} x={360} y={175} from="fade"><span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, border: `2px solid ${C.line}`, borderRadius: 8, padding: '3px 12px'}}>often given as a slow-proof example</span></In>
    <In at="q" x={100} y={760} w={1720} from="up"><div style={{textAlign: 'center', fontFamily: FONT, fontSize: 60, fontWeight: 800, color: C.amber}}>Is this proof slow?</div></In>
    <Ring x={1760} y={150} />
  </>
);

// ---------------------------------------------------------------- 6-16-3 · Not slow: wrong
export const S0406: React.FC = () => {
  const S = useS();
  const flash = bell(S.lin('stamp', 14, 4));
  const fixed = S.on('fix');
  const lines = SLOW.map((t, i) => ({t: i === 5 && fixed ? '    assert!(y == 0 || result >= x);' : t, m: 'h' as const}));
  return (
    <>
      <Fx x={0} y={0} w={1920} h={1080} effects={flash > 0.03 ? [invert({amount: flash})] : []}>
        {flash > 0.03 ? <div style={{position: 'absolute', inset: 0, background: C.bg}} /> : null}
        <CodeCard x={360} y={170} w={1200} s={28} gut title="harness" lines={lines} marks={[
          {at: S.at('cx') + 10, line: 6, a: 12, b: 34, c: C.red, out: 'fix'},
          {at: S.at('fix') + 2, line: 6, a: 12, b: 21, c: C.gold},
        ]} />
        <Stamp x={380} y={560} ok={false} at="stamp" out="fix" s={30} />
        <TimeChip x={1060} y={575} t="a fiftieth of a second" at="stamp" d={8} out="fix" c={C.red} />
      </Fx>
      <In at="cx" x={360} y={680} w={1200} from="up">
        <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, textAlign: 'center'}}>x = <span style={{color: C.red}}>1</span>, y = <span style={{color: C.red}}>0</span>  →  1 × 0 = 0,  and  0 &lt; 1</div>
      </In>
      <Stamp x={380} y={560} ok at="fix" d={10} s={30} sum=" every u64 pair" />
      <TimeChip x={1060} y={575} t="a fifth of a second" at="fix" d={16} c={C.green} />
      <Cap at="fix" d={50} y={830} s={36}>before you debug a slow proof, check it isn't a wrong one</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-17-1 · Use a stand-in
export const S0407: React.FC = () => {
  const S = useS();
  const col1 = S.ease('stub', 26), col2 = S.ease('verified', 20);
  // a call tree: the harness, three calls, and a big dense subtree under expensive_fn
  const nodes: {x: number; y: number; big?: boolean}[] = [];
  for (let i = 0; i < 34; i++) nodes.push({x: 1060 + (i % 9) * 70 + rnd('tx' + i) * 20, y: 560 + Math.floor(i / 9) * 70 + rnd('ty' + i) * 16, big: true});
  const count = Math.round(mix(41, 8, col1));
  return (
    <>
      <In at="tree" x={110} y={150} from="left"><T s={44} w={800}>If the slow part is a function you can vouch for</T></In>
      <Illus x={1600} y={160} t="for example" at="tree" />
      <Svg>
        {S.on('tree') ? <g opacity={S.lin('tree', 12)}>
          <line x1={960} y1={300} x2={500} y2={430} stroke={C.line} strokeWidth={4} />
          <line x1={960} y1={300} x2={800} y2={430} stroke={C.line} strokeWidth={4} />
          <line x1={960} y1={300} x2={1330} y2={430} stroke={C.line} strokeWidth={4} />
          {nodes.map((n, i) => <line key={i} x1={1330} y1={470} x2={mix(n.x, 1330, col1)} y2={mix(n.y, 540, col1)} stroke={C.line} strokeWidth={2} opacity={1 - col1} />)}
        </g> : null}
      </Svg>
      <In at="tree" x={850} y={260} w={220} h={70} from="pop"><div style={{height: '100%', borderRadius: 14, background: rgba(C.teal, 0.2), border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>harness</div></In>
      {[['parse', 500], ['check', 800]].map(([t, x]) => <In key={t} at="tree" d={6} x={+x - 90} y={430} w={180} h={64} from="pop"><div style={{height: '100%', borderRadius: 12, background: rgba(C.blue, 0.16), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.text}}>{t}</div></In>)}
      <In at="tree" d={8} x={1190} y={430} w={280} h={64} from="pop"><div style={{height: '100%', borderRadius: 12, background: rgba(C.blue, 0.16), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.text}}>expensive_fn</div></In>
      {nodes.map((n, i) => S.on('tree', 10 + i) ? <div key={i} style={{position: 'absolute', left: mix(n.x, 1330, col1) - 14, top: mix(n.y, 540, col1) - 14, width: 28, height: 28, borderRadius: 14, background: rgba(C.blue, 0.3), border: `2px solid ${C.blue}`, opacity: 1 - col1}} /> : null)}
      {S.on('stub', 20) ? (
        <div style={{position: 'absolute', left: 1180, top: 520, width: 300, height: 90, borderRadius: 14, background: col2 > 0.5 ? rgba(C.violet, 0.2) : rgba(C.orange, 0.18), border: `3px solid ${col2 > 0.5 ? C.violet : C.orange}`, opacity: S.lin('stub', 10, 20), display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxSizing: 'border-box'}}>
          {col2 > 0.5 ? <Mark x={0} y={0} s={46} kind="ok" at="verified" /> : <div style={{position: 'relative', width: 40, height: 48}}><Padlock x={0} y={0} s={40} /></div>}
          <div style={{marginLeft: col2 > 0.5 ? 56 : 0}}><T s={26} w={800}>{col2 > 0.5 ? 'verified stub' : 'stub'}</T><T s={20} w={600} c={C.dim}>{col2 > 0.5 ? 'contract, checked separately' : 'you vouch for it'}</T></div>
        </div>
      ) : null}
      <In at="tree" d={20} x={1560} y={690} w={300} from="fade"><T s={26} w={700} c={C.dim}>calls to check</T><div style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.text}}>{count}</div></In>
      <Cap at="verified" d={24} y={880} s={34}>the safer kind has a receipt</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 6-17-2 · Fewer checks
export const S0408: React.FC = () => {
  const S = useS();
  const mode = S.on('mem') ? 2 : S.on('safety') ? 1 : 0;
  // which failure each mode stops looking for: 0 the panic, 1 the offset check, 2 the out-of-bounds read
  const offBy: number[][] = [[], [0], [2]];
  const fails = [
    {t: '"index too large"', line: 2, y: 0},
    {t: '"Offset result and original pointer must point to the same allocation"', line: 3, y: 1},
    {t: '"dereference failure: pointer outside object bounds"', line: 3, y: 2},
  ];
  const cmd = mode === 0 ? 'cargo kani' : mode === 1 ? 'cargo kani --prove-safety-only -Z unstable-options' : 'cargo kani --no-memory-safety-checks';
  const sum = [' ** 3 of 15 failed', ' ** 2 of 12 failed', ' ** 2 of 9 failed'][mode];
  const k = mode === 1 ? 'safety' : 'mem';
  return (
    <>
      <CodeCard x={110} y={160} w={900} s={26} gut title="src/lib.rs" at="three" lines={[
        {t: 'fn read_at(buf: &[u8; 4], i: usize) -> u8 {', m: 'c'}, {t: '    assert!(i < 8, "index too large");', m: 'c'}, {t: '    unsafe { *buf.as_ptr().add(i) }', m: 'c'}, {t: '}', m: 'c'},
      ]} />
      <Term x={1060} y={160} w={760} s={22} at="three" title="terminal" rows={[{t: cmd, cmd: true, at: mode === 0 ? 'three' : k}, {t: sum, c: C.red, at: mode === 0 ? S.at('three') + 24 : S.at(k) + 64}]} />
      {fails.map((f, i) => {
        const off = offBy[mode].includes(i);
        // drain only once the flag has been typed
        const g = off ? S.ease(k, 24, 64) : 0;
        return (
          <In key={i} at="three" d={10 + i * 6} x={110} y={480 + i * 120} w={1700} from="left">
            <Fx x={0} y={0} w={1700} h={100} effects={g > 0.02 ? [saturation({amount: 1 - g})] : []}>
              <div style={{position: 'absolute', left: 0, top: 6, width: 1680, height: 88, boxSizing: 'border-box', borderRadius: 14, background: rgba(C.red, 0.12), border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px', opacity: 1 - 0.45 * g}}>
                <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.red}}>✗ FAILURE</span>
                <span style={{fontFamily: MONO, fontSize: 24, color: C.text}}>{f.t}</span>
                {g > 0.5 ? <span style={{marginLeft: 'auto', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text}}>not looked for</span> : null}
              </div>
            </Fx>
          </In>
        );
      })}
      <Cap at="ghost" y={880} s={34}>every check you turn off is a bug Kani promises not to look for</Cap>
    </>
  );
};
