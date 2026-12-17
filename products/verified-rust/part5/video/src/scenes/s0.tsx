// Scenes for section 0: Cold open
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, ErrBlock, Results} from '../verus';
import {Fx, Illus} from '../fx';
import {Env, Slot, Wire, Ask, Msg, tx, mn, lerp, At} from '../motifs';

// ---------------------------------------------------------------- F01 Obvious Rust
const F01_CODE = [
  'verus! {',
  'fn get_mut_fst<A, B>(pair: &mut (A, B)) -> (ret: &mut A)',
  '{',
  '    &mut pair.0',
  '}',
  '',
  'fn get_mut_fst_test() {',
  '    let mut p = (10, 20);',
  '    let r = get_mut_fst(&mut p);',
  '    *r = 100;',
  '    assert(p == (100, 20));',
  '}',
  '}',
];
/** S0-1: everyday Rust on a flannel ground; the blanket is pulled away when Verus refuses; the unknown
    final value of ret becomes a sealed envelope on the arrow r. */
export const F01: React.FC = () => {
  const S = useS();
  // the flannel: present until "But", pulled down and faded by "assert"
  const pull = S.ease('s2', 45);
  const flO = 1 - pull;
  const ret = '32.6s';
  const lines = F01_CODE.map((t, i) => ({t, m: (i === 0 || i === 12 || t === '') ? '' as const : 'e' as const, dim: i >= 1 && i <= 4 ? ret : undefined}));
  // tuple p
  const sx = 1300, sy = 420;
  const drop = S.sp('11.0s', 0, {damping: 12});
  const knock = S.ease('11.0s', 24, 6);
  const env = S.sp('35.4s');
  const seal = S.ease('37.8s', 12);
  return (
    <>
      {flO > 0.01 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${pull * 900}px)`, opacity: 0.42 * flO}}>
          <Fx x={0} y={0} w={1920} h={1080} effects={[flannel({amount: 0.75, size: 150, softness: 0.4, baseColor: '#a83a3f', stripeColor: '#f1e4cc'})]}>
            <div style={{position: 'absolute', inset: 0, background: '#5a4a40'}} />
          </Fx>
        </div>
      ) : null}
      {flO > 0.01 ? <div style={{opacity: flO}}><Illus x={1560} y={60} t="illustration" /></div> : null}
      <H color={C.blue}>Obvious Rust</H>
      <CodeCard x={100} y={250} w={960} s={24} gut lines={lines} hl={[{at: 's1', a: 10, b: 10}, {at: 's2', a: 11, b: 11, c: M.bad, until: 's3'}]} />
      {/* the pair p = (10, 20) */}
      <At at="1.0s" x={sx} y={sy - 52}><div style={mn(30, C.text, 700)}>p</div></At>
      <At at="1.0s" x={0} y={0}>
        <Slot x={sx} y={sy} w={120} h={90}>{S.on('11.0s') ? <span style={{opacity: 0}}>10</span> : '10'}</Slot>
        <Slot x={sx + 140} y={sy} w={120} h={90}>20</Slot>
      </At>
      {S.on('11.0s') && knock < 1 ? <div style={{position: 'absolute', left: sx + 30 + knock * 90, top: sy + 20 + knock * 220, transform: `rotate(${knock * 70}deg)`, opacity: 1 - knock, ...mn(36, C.text, 700)}}>10</div> : null}
      {S.on('11.0s') ? <div style={{position: 'absolute', left: sx, width: 120, textAlign: 'center', top: lerp(sy - 260, sy + 22, drop), ...mn(40, C.gold, 800)}}>100</div> : null}
      <At at="13.8s" x={sx + 290} y={sy + 26}><div style={mn(28, C.gold, 700)}>p == (100, 20)</div></At>
      {/* the arrow r into slot 0 */}
      <Svg><Arrow x1={sx - 120} y1={sy + 330} x2={sx + 50} y2={sy + 96} at="6.9s" color={C.blue} w={5} bend={-30} dur={18} /></Svg>
      <At at="6.9s" d={10} x={sx - 160} y={sy + 320}><div style={mn(34, C.blue, 700)}>r</div></At>
      {/* borrow checker tick */}
      <At at="15.6s" x={1100} y={250}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <svg width={44} height={44}><circle cx={22} cy={22} r={19} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} /><path d="M12,23 L20,31 L33,15" fill="none" stroke={C.slate} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div style={tx(28, 700, C.slate)}>borrow checker: ok</div>
        </div>
      </At>
      {/* the empty contract card outline over get_mut_fst */}
      {S.on('22.3s') ? (
        <div style={{position: 'absolute', left: 1100, top: 186, width: 640, height: 56, borderRadius: 12, border: `3px dashed ${C.teal}`, opacity: S.lin('22.3s', 10) * (1 - S.lin('25.9s', 20)), display: 'flex', alignItems: 'center', paddingLeft: 20, boxSizing: 'border-box', ...tx(26, 700, C.teal)}}>contract of get_mut_fst: (none)</div>
      ) : null}
      {S.on('22.3s') ? <div style={{opacity: 1 - S.lin('25.9s', 20)}}><Svg><Arrow x1={1100} y1={214} x2={1040} y2={300} at="22.3s" color={C.teal} w={4} dash /></Svg></div> : null}
      <Msg at="18.6s" x={100} y={740} w={960} s={22} lines={['error: assertion failed', '15 |     assert(p == (100, 20));', '   |            ^^^^^^^^^^^^^^ assertion failed', 'verification results:: 2 verified, 1 errors']} />
      <Ask at="s3">What could its contract say?</Ask>
      {S.on('35.4s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, env * 1.5), transform: `translateY(${(1 - env) * 30}px)`}}>
          <Env x={sx - 115} y={sy + 160} w={160} seal={seal} />
          <div style={{position: 'absolute', left: sx - 330, top: sy + 186, ...mn(30, C.violet, 700)}}>final(ret)</div>
        </div>
      ) : null}
      <At at="35.4s" x={1560} y={60}><Illus x={0} y={0} t="illustration" /></At>
    </>
  );
};

// ---------------------------------------------------------------- F02 Where the value ends up
/** S0-2: addressing the envelope. The second ensures line is a delivery route from final(ret) to the
    pair's first slot; the route turns solid when Verus accepts it. Then the title. */
export const F02: React.FC = () => {
  const S = useS();
  const dm = 1 - 0.85 * S.ease('s4', 20);
  const ox = 1260, oy = 300, fy = 560;
  const copy = S.ease('16.9s', 24);
  const route = S.ease('22.0s', 30);
  const solid = S.lin('29.6s', 12);
  const env = S.sp('s2', 6);
  return (
    <>
      <div style={{opacity: dm}}>
        <H color={C.violet}>Where the value ends up</H>
        <CodeCard x={100} y={250} w={1000} s={25} gut lines={[
          {t: 'fn get_mut_fst<A, B>(pair: &mut (A, B)) -> (ret: &mut A)', m: 'e'},
          {t: '    ensures', m: 's'},
          {t: '        *ret == old(pair).0,', m: 's', at: 's1'},
          {t: '        *final(pair) == (*final(ret), old(pair).1),', m: 's', at: 's2'},
          {t: '{', m: 'e'},
          {t: '    &mut pair.0', m: 'e'},
          {t: '}', m: 'e'},
        ]} hl={[{at: 's1', a: 3, b: 3}, {at: 's2', a: 4, b: 4}, {at: 's3', a: 1, b: 7, c: C.green}]} />
        <In at="s3" x={100} y={620} w={1000}>
          <div style={{background: '#0b0c10', border: `2px solid ${rgba(C.green, 0.6)}`, borderRadius: 12, padding: '14px 20px'}}><Results v={3} e={0} s={26} /></div>
        </In>
        {/* old(pair) */}
        <At at="0.4s" x={ox - 10} y={oy - 50}><div style={mn(28, C.text, 700)}>old(pair)</div></At>
        <At at="0.4s"><Slot x={ox} y={oy} w={120} h={86} glow={S.on('s1') && !S.on('s2') ? 1 : 0}>10</Slot><Slot x={ox + 140} y={oy} w={120} h={86}>20</Slot></At>
        <Svg><Arrow x1={ox - 180} y1={oy + 43} x2={ox - 8} y2={oy + 43} at="6.4s" color={C.blue} w={5} /></Svg>
        <At at="6.4s" x={ox - 260} y={oy + 20}><div style={mn(30, C.blue, 700)}>ret</div></At>
        {/* final(pair) */}
        <At at="s2" x={ox - 10} y={fy - 50}><div style={mn(28, C.violet, 700)}>final(pair)</div></At>
        <At at="s2"><Slot x={ox} y={fy} w={120} h={86} dashed c={C.violet} glow={solid}>{' '}</Slot><Slot x={ox + 140} y={fy} w={120} h={86} dashed={copy < 1} c={copy >= 1 ? C.blue : C.violet}>{copy >= 1 ? '20' : ' '}</Slot></At>
        {S.on('16.9s') && copy < 1 ? <div style={{position: 'absolute', left: ox + 140, width: 120, textAlign: 'center', top: lerp(oy + 22, fy + 22, copy), ...mn(36, C.gold, 700)}}>20</div> : null}
        {/* the envelope and its route */}
        {S.on('s2') ? (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(1, env * 1.5)}}>
            <Env x={1560} y={740} w={260} label="final(ret)" addr="to: final(pair).0" addrP={S.lin('22.0s', 16)} />
          </div>
        ) : null}
        <Svg>
          {solid < 1 ? <Wire d={`M1560,823 C1420,823 1330,760 ${ox + 60},${fy + 92}`} p={route} dash c={C.gold} w={4} o={1 - solid} /> : null}
          <Wire d={`M1560,823 C1420,823 1330,760 ${ox + 60},${fy + 92}`} p={solid} c={C.gold} w={6} />
        </Svg>
        <At at="22.0s" x={1560} y={60}><Illus x={0} y={0} /></At>
      </div>
      {/* the title */}
      {S.on('38.9s') ? (
        <div style={{position: 'absolute', left: 330, top: 330, width: 1260, height: 330, borderRadius: 22, border: `3px dashed ${rgba(C.teal, 0.6)}`, opacity: S.lin('38.9s', 14)}} />
      ) : null}
      <In at="s4" d={4} x={0} y={400} w={1920}><div style={{...tx(92, 800), textAlign: 'center'}}>The Rust You Already Write</div></In>
      <div style={{position: 'absolute', left: 0, top: 560, width: 1920, display: 'flex', justifyContent: 'center', gap: 22}}>
        {[['33.6s', 'mutable references', C.blue], ['34.8s', 'traits', C.teal], ['35.2s', 'iterators', C.violet], ['35.9s', 'closures', C.gold]].map(([k, t, c]) => (
          <div key={t} style={{opacity: S.lin(k, 8), transform: `translateY(${(1 - S.sp(k)) * 20}px)`, padding: '8px 22px', borderRadius: 999, border: `2px solid ${c}`, background: rgba(c, 0.14), ...tx(30, 700, c)}}>{t}</div>
        ))}
      </div>
    </>
  );
};
