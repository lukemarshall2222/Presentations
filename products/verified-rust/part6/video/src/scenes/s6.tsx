// Scenes for section 6: Locking a key in a box: invariants
import React from 'react';
import {lightning} from '@remotion/effects/lightning';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Fx, Illus} from '../fx';
import {Tx, KeyCard, MiniKey, CellBox, Strongbox, Vault, Msg, ResLine, Roll, mono, txt, lerp, ip, clamp01, along, TEAL, GOLD, BLUE, LIL} from '../motifs';

/** Parity dots: n dots laid out in pairs; a dot left over is red. */
export const Dots: React.FC<{x: number; y: number; n: number; o?: number; lit?: number}> = ({x, y, n, o = 1, lit = 0}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 18}}>
    {Array.from({length: Math.ceil(n / 2)}, (_, k) => (
      <div key={k} style={{display: 'flex', flexDirection: 'column', gap: 8, padding: 6, borderRadius: 10, border: `2px solid ${2 * k + 1 < n ? rgba(M.ok, 0.4 + 0.6 * lit) : rgba(M.bad, 0.8)}`}}>
        <div style={{width: 20, height: 20, borderRadius: 10, background: C.text}} />
        {2 * k + 1 < n ? <div style={{width: 20, height: 20, borderRadius: 10, background: C.text}} /> : <div style={{width: 20, height: 20, borderRadius: 10, border: `2px dashed ${M.bad}`, boxSizing: 'border-box'}} />}
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------- F16 A key in a box
const ADD2 = [
  'fn add_2(cell: &PCell<u8>,',
  '    Tracked(inv): Tracked<&LocalInvariant<CellId, PointsTo<u8>, EvenCell>>)',
  '    requires inv.constant() == cell.id(),',
  '{',
  '    open_local_invariant!(inv => points_to => {',
  '        let x = cell.take(Tracked(&mut points_to));',
  '        let x_plus_2 = if x == 254 { 0 } else { x + 2 };',
  '        cell.put(Tracked(&mut points_to), x_plus_2);',
  '    });',
  '}',
];
/** Animation S6-1: the key card is locked in a steel strongbox with its rule on a brass nameplate; add_2 opens it,
    swaps 4 for 6, puts it back; the rule checks 6 as three pairs; the box slots into the InvCell's vault door. */
export const F16: React.FC = () => {
  const S = useS();
  const BX = 1480, BY = 340;
  const lockIn = S.ease('1.4s', 22);
  const shut1 = S.ease('1.4s', 14, 18);
  const opn = S.on('12.9s') ? S.ease('12.9s', 22, 10) : 0;
  const back = S.on('23.2s') ? S.ease('23.2s', 20) : 0;
  const open = Math.max(0, (S.on('12.9s') ? opn : 1 - shut1) - (S.on('23.2s') ? S.ease('23.2s', 14, 16) : 0));
  const dial = S.on('12.9s') ? 360 * S.ease('12.9s', 16) : 0;
  const bolt = S.on('12.9s') ? (S.on('23.2s') ? S.ease('23.2s', 10, 30) : 1 - S.ease('12.9s', 8)) : shut1;
  const outP = S.on('16.9s') ? S.ease('16.9s', 20) : 0;
  const v = S.on('20.0s') ? '6' : S.on('18.5s') ? '–' : '4';
  const lift4 = S.on('18.5s') ? S.ease('18.5s', 16) : 0;
  const shrink = S.ease('31.8s', 30);
  // key card: outside → into the box → out to add_2's hand → back into the box
  const home: [number, number] = [1260, 720], inBox: [number, number] = [BX + 40, BY + 70], hand: [number, number] = [1260, 720];
  let kp: [number, number] = along([home, inBox], lockIn);
  let ksc = lerp(1, 0.35, lockIn), ko = lockIn < 1 ? 1 : 0;
  if (outP > 0) { kp = along([inBox, hand], outP); ksc = lerp(0.35, 1, outP); ko = 1; }
  if (back > 0) { kp = along([hand, inBox], back); ksc = lerp(1, 0.35, back); ko = back < 1 ? 1 : 0; }
  const inside = (lockIn >= 1 && outP === 0) || back >= 1;
  return (
    <>
      <H color={TEAL}>A key in a box</H>
      <CodeCard x={100} y={250} w={1080} s={22} gut lines={ADD2.map((t, i) => ({t, m: i === 2 ? 's' : i === 3 || i === 9 ? '' : 'e'}))}
        hl={[{at: 's1', a: 5, b: 5, c: TEAL, until: 's2'}, {at: 's2', a: 6, b: 8, until: 's3'}, {at: 's3', a: 9, b: 9, c: TEAL, until: 's4'}]} />
      {S.on('31.8s') ? <div style={{opacity: S.lin('31.8s', 12)}}><Vault x={1560} y={760} r={170} slotY={0.86} /><Tx x={1460} y={540} s={28} mn w={700} c={LIL} width={200} center>InvCell</Tx></div> : null}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${shrink * -70}px, ${shrink * 315}px) scale(${1 - 0.6 * shrink})`, transformOrigin: `${BX + 150}px ${BY + 105}px`}}>
        <Strongbox x={BX} y={BY} w={300} h={210} edge={TEAL} open={open} dial={dial} bolt={bolt} rule={S.on('9.0s') && shrink < 0.3 ? 'initialised and even' : undefined}>
          {inside && shrink < 0.3 ? <MiniKey x={70} y={60} t={back >= 1 ? '6' : '4'} /> : null}
        </Strongbox>
        <CellBox x={1260} y={BY + 40} w={150} h={110} v={v} plate={shrink < 0.3 ? 'PCell<u8>' : undefined} vs={44} />
      </div>
      {ko > 0 && shrink === 0 ? <KeyCard x={kp[0]} y={kp[1]} w={420} sc={ksc} name="points_to" type="PointsTo<u8>" holds={<span style={{position: 'relative'}}>{v === '4' ? '4' : v === '6' ? '6' : '–'}</span>} /> : null}
      {lift4 > 0 && lift4 < 1 ? <Tx x={1500} y={760 - 120 * lift4} s={40} mn w={700} c={GOLD} o={1 - lift4}>4</Tx> : null}
      {outP > 0.9 && back === 0 ? <Tx x={1260} y={680} s={26} w={700} c={TEAL}>add_2 holds the token</Tx> : null}
      {/* the rule checks 6 */}
      {S.on('24.4s') && !S.on('s4') ? <>
        <Dots x={1480} y={600} n={6} o={S.lin('24.4s', 10)} lit={S.lin('24.8s', 10)} />
        <Tx x={1680} y={616} s={34} w={800} c={M.ok} o={S.lin('25.0s', 10)}>even</Tx>
      </> : null}
      <ResLine x={100} y={620} at="25.0s" v={2} e={0} />
      <In at="25.9s" x={100} y={680} w={1100}><Tx x={0} y={0} s={28} w={600} c={C.dim} width={1060}>Anyone may borrow the key for a moment, as long as the rule holds when they give it back.</Tx></In>
      {/* the InvCell: this, behind its vault door */}
      <In at="31.8s" x={100} y={820} w={1100}><Tx x={0} y={0} s={32} w={700} width={1100}>An <span style={mono(32, LIL, 700)}>InvCell</span> is a <span style={mono(32, BLUE, 700)}>PCell</span> whose key is locked in an invariant.</Tx></In>
      <In at="36.1s" x={100} y={920} w={1100}><Tx x={0} y={0} s={26} c={C.dim}>written and verified in vstd</Tx></In>
      <Illus x={1660} y={250} at="1.4s" />
    </>
  );
};

// ---------------------------------------------------------------- F17 Across threads
const SHARED = [
  'struct Shared {',
  '    var: PAtomicU64,',
  '    inv: Tracked<AtomicInvariant<int, PermissionU64, EvenInv>>,',
  '}',
  'fn add_two(s: &Shared)',
  '    requires s.wf(),',
  '{',
  '    open_atomic_invariant!(s.inv.borrow() => perm => {',
  '        s.var.fetch_add_wrapping(Tracked(&mut perm), 2);',
  '    });',
  '}',
];
/** Animation S6-2: the gold-edged strongbox between two thread lanes, each dipping in for one fetch_add; made
    local, the gate at spawn drops and cuts the second thread's Arc. */
export const F17: React.FC = () => {
  const S = useS();
  const BX = 1300, BY = 340, W = 260, Hh = 190;
  const local = S.on('23.0s') && !S.on('33.5s');
  const edge = local ? TEAL : GOLD;
  const gate = S.on('25.3s') && !S.on('33.5s') ? S.ease('25.3s', 10) : S.on('33.5s') ? 1 - S.ease('33.5s', 12) : 0;
  const lanes = S.ease('15.3s', 16);
  const dip1 = S.on('17.0s') ? Math.sin(clamp01((S.f - S.at('17.0s')) / 24) * Math.PI) : 0;
  const dip2 = S.on('19.5s') ? Math.sin(clamp01((S.f - S.at('19.5s')) / 24) * Math.PI) : 0;
  const val = S.on('19.5s', 12) ? 4 : S.on('17.0s', 12) ? 2 : 0;
  const L1 = 1060, L2 = 1760, GX = 1660;
  return (
    <>
      <H color={GOLD}>Across threads</H>
      <CodeCard x={100} y={250} w={880} s={22} gut lines={SHARED.map((t, i) => ({t, m: i === 5 ? 's' : i === 0 || i === 3 || i === 6 || i === 10 ? '' : 'e'}))}
        hl={[{at: '6.8s', a: 3, b: 3, c: GOLD, until: 's1'}, {at: 's1', a: 8, b: 10, c: GOLD, until: 's2'}]} />
      {S.on('6.8s') ? (
        <div style={{opacity: S.lin('6.8s', 12)}}>
          <Strongbox x={BX} y={BY} w={W} h={Hh} edge={edge} open={Math.max(dip1, dip2)} rule="the value is even">
            <MiniKey x={36} y={50} t="perm" />
          </Strongbox>
          <Tx x={BX} y={BY + Hh + 12} s={26} mn w={700}>value: {val}</Tx>
          <Dots x={BX + 170} y={BY + Hh + 8} n={val} o={val ? 1 : 0} lit={1} />
          <Tx x={BX} y={BY - 100} s={24} c={C.dim}>{local ? 'LocalInvariant' : 'AtomicInvariant'}</Tx>
        </div>
      ) : null}
      {lanes > 0 ? (
        <>
          <Svg>
            <line x1={L1} y1={290} x2={L1} y2={640} stroke={C.slate} strokeWidth={4} strokeDasharray="10 10" opacity={lanes} />
            <line x1={L2} y1={290} x2={L2} y2={640} stroke={C.slate} strokeWidth={4} strokeDasharray="10 10" opacity={lanes} />
            <line x1={L1} y1={BY + 95} x2={BX - 6 + 30 * dip1} y2={BY + 95} stroke={BLUE} strokeWidth={5} opacity={lanes} />
            <line x1={L2} y1={BY + 95} x2={GX + 8} y2={BY + 95} stroke={BLUE} strokeWidth={5} opacity={lanes} />
            <line x1={GX - 8} y1={BY + 95} x2={BX + W + 6 - 30 * dip2} y2={BY + 95} stroke={BLUE} strokeWidth={5} opacity={lanes * (gate > 0.5 ? 0.2 : 1)} strokeDasharray={gate > 0.5 ? '6 8' : undefined} />
            {/* the gate at spawn */}
            <line x1={GX} y1={BY + 160} x2={GX} y2={BY + 20} stroke={C.slate} strokeWidth={6} opacity={lanes} />
            <g transform={`translate(${GX},${BY + 30}) rotate(${-90 + 90 * gate})`} opacity={lanes}>
              <rect x={-6} y={-4} width={130} height={14} rx={4} fill={gate > 0.5 ? M.bad : '#d9dde4'} />
            </g>
          </Svg>
          <Tx x={L1 - 60} y={650} s={24} w={700} c={C.dim} o={lanes}>thread 1</Tx>
          <Tx x={L2 - 100} y={650} s={24} w={700} c={C.dim} o={lanes}>thread 2</Tx>
          <Tx x={L1 + 20} y={BY + 50} s={24} mn w={700} c={BLUE} o={lanes}>Arc</Tx>
          <Tx x={L2 - 70} y={BY + 50} s={24} mn w={700} c={BLUE} o={lanes}>Arc</Tx>
          <Tx x={GX - 50} y={BY + 170} s={24} mn w={700} c={C.dim} o={lanes}>spawn</Tx>
        </>
      ) : null}
      {dip1 > 0 && dip1 < 1 ? <Tx x={L1 + 60} y={BY + 110} s={24} mn w={700} c={GOLD}>fetch_add 2</Tx> : null}
      {dip2 > 0 && dip2 < 1 ? <Tx x={BX + W + 20} y={BY + 110} s={24} mn w={700} c={GOLD}>fetch_add 2</Tx> : null}
      <Mark x={BX + W + 40} y={BY - 60} kind="ok" at="21.4s" out="23.0s" s={46} />
      <ResLine x={100} y={660} at="21.4s" v={2} e={0} />
      <Msg x={100} y={730} at="25.3s" out="33.5s" w={1720} kind="error[E0277]" t="`vstd::invariant::LocalInvariant<…>` cannot be shared between threads safely" />
      {S.on('25.3s') && !S.on('33.5s') ? <Tx x={100} y={790} s={24} c={C.dim}>at the closure passed to spawn</Tx> : null}
      <In at="29.2s" x={100} y={860} w={1720}><Tx x={0} y={0} s={30} w={600} width={1720}>A local invariant belongs to one thread.</Tx></In>
      <In at="32.0s" x={100} y={910} w={1720}><Tx x={0} y={0} s={30} w={700} c={GOLD} width={1720}>An atomic one can be shared, and that costs something.</Tx></In>
      <Illus x={1600} y={960} at="6.8s" />
    </>
  );
};

// ---------------------------------------------------------------- F18 The price: one step
/** Animation S6-3: a thread's timeline with a gap between two stores; lightning from another thread strikes into
    the gap and lights the box, open and empty; the stores pushed into one; store 3 and a door that won't shut;
    the atomic attribute and one token per operation. */
export const F18: React.FC = () => {
  const S = useS();
  const TX = 980;
  const merge = S.ease('22.5s', 22);
  const tk = (n: string) => ({open: 330, s2: lerp(430, 480, merge), s4: lerp(590, 510, merge), close: 690}[n] as number);
  const lT = (S.f - S.at('13.7s')) / 30;
  const bolt = S.on('13.7s') && lT < 1.6;
  const lit = S.on('13.7s') ? ip(lT, [0, 0.2, 1.6, 2.2], [0, 1, 1, 0.3]) : 0;
  const s2on = S.on('s2');
  const wobble = S.on('27.2s') && !S.on('s3') ? 0.25 + 0.1 * Math.sin((S.f - S.at('27.2s')) / 3) : 0;
  const ops = ['load', 'store', 'compare_exchange_weak', 'fetch_add_wrapping', '…'];
  return (
    <>
      <H color={GOLD}>The price: one step</H>
      {!s2on ? (
        <CodeCard x={100} y={260} w={720} s={26} at="s1" gut lines={[
          {t: 'open_atomic_invariant!(inv => perm => {', m: 'p'},
          {t: '    var.store(Tracked(&mut perm), 2);', m: 'e'},
          {t: '    var.store(Tracked(&mut perm), 4);', m: 'e'},
          {t: '});', m: 'p'},
        ]} />
      ) : (
        <CodeCard x={100} y={260} w={720} s={26} at="s2" gut lines={[
          {t: 'open_atomic_invariant!(inv => perm => {', m: 'p'},
          {t: '    var.store(Tracked(&mut perm), 3);', m: 'e', at: '27.2s'},
          {t: '});', m: 'p'},
        ]} />
      )}
      {/* the red bracket round the block */}
      {S.on('9.8s') && !s2on ? <div style={{position: 'absolute', left: 84, top: 246, width: 752, height: 236, borderRadius: 18, border: `4px solid ${M.bad}`, clipPath: `inset(0 ${100 - 100 * S.ease('9.8s', 12)}% 0 0)`}} /> : null}
      <Msg x={100} y={520} at="9.8s" out="s2" t="open_atomic_invariant cannot contain more than one atomic operation" s={22} />
      {/* this thread's timeline */}
      {S.on('s1') ? (
        <>
          <Svg>
            <line x1={TX} y1={tk('open')} x2={TX} y2={tk('close')} stroke={C.slate} strokeWidth={4} opacity={S.lin('s1', 10)} />
            {(['open', 's2', 's4', 'close'] as const).map(k => <line key={k} x1={TX - 16} y1={tk(k)} x2={TX + 16} y2={tk(k)} stroke={k === 's2' || k === 's4' ? GOLD : C.text} strokeWidth={5} opacity={S.lin('s1', 10)} />)}
          </Svg>
          <Tx x={TX + 30} y={tk('open') - 18} s={26} w={600}>open</Tx>
          <Tx x={TX + 30} y={tk('s2') - 18} s={26} mn w={700} c={GOLD}>{merge >= 1 ? 'one step' : s2on && S.on('27.2s') ? 'store 3' : 'store 2'}</Tx>
          {merge < 1 ? <Tx x={TX + 30} y={tk('s4') - 18} s={26} mn w={700} c={GOLD} o={1 - merge}>store 4</Tx> : null}
          <Tx x={TX + 30} y={tk('close') - 18} s={26} w={600}>close</Tx>
          <Tx x={TX - 80} y={260} s={24} c={C.dim}>this thread</Tx>
        </>
      ) : null}
      {/* another thread, and the box it finds open */}
      {S.on('13.7s') && !s2on ? (
        <>
          <Svg><line x1={1700} y1={300} x2={1700} y2={720} stroke={C.slate} strokeWidth={4} strokeDasharray="10 10" /></Svg>
          <Tx x={1620} y={730} s={24} w={700} c={C.dim}>another thread</Tx>
        </>
      ) : null}
      {S.on('13.7s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: s2on ? 1 : 1}}>
          <div style={{position: 'absolute', left: 1240, top: 380, width: 300, height: 200, borderRadius: 20, boxShadow: lit ? `0 0 ${80 * lit}px ${rgba('#9fc3ff', 0.7 * lit)}` : undefined}} />
          <Strongbox x={1260} y={390} w={260} h={180} edge={GOLD} open={s2on ? lerp(1, wobble, S.ease('27.2s', 12)) : 1} bolt={0} rule="even">
            {s2on && S.on('27.2s') ? <MiniKey x={60} y={48} t="3" /> : null}
          </Strongbox>
        </div>
      ) : null}
      {bolt ? (
        <Fx x={TX} y={300} w={760} h={360} effects={[lightning({lightningType: 'strike', origin: [(1700 - TX) / 760, 0.25], direction: [0.03, (tk('s2') + 80 - 300) / 360], coreColor: '#ffffff', glowColor: '#8fb8ff', glowRadius: 34, coreRadius: 3, seed: Math.floor(lT * 8), complexity: 7, turbulence: 1.2} as any)]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      {S.on('18.1s') && !s2on ? <Tx x={1240} y={620} s={26} w={700} c={C.text} width={560}>another thread looks: box open, key gone</Tx> : null}
      <In at="22.5s" x={100} y={600} w={800}><Tx x={0} y={0} s={28} w={700} width={800}>An atomic invariant opens only around a single atomic step.</Tx></In>
      {/* s2: the rule must hold when it closes */}
      {S.on('27.2s') && !S.on('s3') ? <Dots x={1300} y={640} n={3} /> : null}
      <Msg x={100} y={460} at="28.6s" t="cannot show invariant holds at end of block" s={22} />
      <ResLine x={100} y={530} at="28.6s" v={1} e={1} s={22} />
      {/* s3: one atomic step */}
      {S.on('34.3s') ? (
        <div style={{position: 'absolute', left: 100, top: lerp(720, 760, S.sp('34.3s')), opacity: S.lin('34.3s', 8), ...mono(28, TEAL, 700), background: rgba(TEAL, 0.14), border: `3px solid ${TEAL}`, borderRadius: 12, padding: '4px 16px'}}>#[verifier::atomic]</div>
      ) : null}
      {S.on('36.6s') ? (
        <div style={{position: 'absolute', left: 100, top: 860, display: 'flex', gap: 22}}>
          {ops.map((o, i) => S.on('36.6s', i * 8) ? (
            <div key={o} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: S.lin('36.6s', 8, i * 8)}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <div style={{width: 5, height: 30, background: GOLD, borderRadius: 2}} />
                {S.on('41.3s') && o !== '…' ? <MiniKeyInline /> : null}
              </div>
              <span style={mono(26, C.text, 700)}>{o}</span>
            </div>
          ) : null)}
        </div>
      ) : null}
      {S.on('41.3s') ? <Tx x={100} y={960} s={24} c={C.dim}>each takes the <span style={mono(24, TEAL, 700)}>PermissionU64</span> token</Tx> : null}
      <Illus x={1600} y={960} at="s1" />
    </>
  );
};
const MiniKeyInline: React.FC = () => (
  <svg width={38} height={24} viewBox="0 0 64 40"><circle cx={14} cy={20} r={12} fill={TEAL} /><path d="M24,16 H60 V24 H54 V31 H47 V24 H40 V29 H34 V24 H24 Z" fill={TEAL} /></svg>
);
