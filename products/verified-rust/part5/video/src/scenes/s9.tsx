// Scenes for section 9: Iterators you write yourself
import React from 'react';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Mark, Padlock} from '../verus';
import {Fx, Illus} from '../fx';
import {Env, Msg, At, Cap, Pill, tx, mn, lerp, clamp01} from '../motifs';

/** A row of Vec cells. */
const Cells: React.FC<{x: number; y: number; vals: (string | number)[]; cw?: number; c?: string; dim?: (i: number) => number}> = ({x, y, vals, cw = 110, c = C.blue, dim}) => (
  <>
    {vals.map((v, i) => (
      <div key={i} style={{position: 'absolute', left: x + i * cw, top: y, width: cw - 12, height: 80, borderRadius: 10, border: `3px solid ${c}`, background: rgba(c, 0.13), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(34, C.text, 700), opacity: dim ? dim(i) : 1}}>{v}</div>
    ))}
  </>
);
const Cursor: React.FC<{x: number; y: number; t: string; c?: string}> = ({x, y, t, c = C.gold}) => (
  <div style={{position: 'absolute', left: x - 30, top: y, width: 60, textAlign: 'center'}}>
    <svg width={60} height={26}><polygon points="30,0 18,22 42,22" fill={c} /></svg>
    <div style={mn(30, c, 800)}>{t}</div>
  </div>
);

// ---------------------------------------------------------------- F23 A trait whose contract is already written
/** S9-1: the failing postcondition is in someone else's file; the camera pans along the pointer to vstd. */
export const F23: React.FC = () => {
  const S = useS();
  const pan = S.ease('30.2s', 36) * (1 - S.ease('s3', 24));
  const steps = [['6.7s', 'struct'], ['8.2s', 'next'], ['9.4s', 'spec'], ['10.8s', 'constructor']];
  const CX = 140, CY = 400, CW = 110;
  const slot = S.on('20.4s');
  const dock = S.ease('24.2s', 18);
  const sw = S.ease('38.8s', 10);
  return (
    <>
      <H color={C.orange}>A trait whose contract is already written</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 3840, height: 1080, transform: `translateX(${-1840 * pan}px)`}}>
        {/* tab: your file */}
        <div style={{position: 'absolute', left: 80, top: 232, padding: '4px 18px', borderRadius: '10px 10px 0 0', background: C.panel2, ...mn(24, C.text, 700)}}>your file</div>
        <div style={{position: 'absolute', left: 80, top: 268, width: 1760, height: 735, borderRadius: '0 14px 14px 14px', border: `2px solid ${C.line}`, background: rgba(C.panel, 0.4)}} />
        <div style={{position: 'absolute', left: 110, top: 290, display: 'flex', gap: 14, alignItems: 'center'}}>
          <div style={{...tx(26, 700, C.dim), opacity: S.lin('5.4s', 8)}}>four steps:</div>
          {steps.map(([k, t], i) => <div key={t} style={{opacity: S.on('5.4s') ? 0.35 + 0.65 * S.lin(k, 8) : 0}}><Pill c={S.on(k) ? C.teal : C.slate} s={26} solid={S.on(k) && !S.on(steps[i + 1]?.[0] ?? 's1')}>{i + 1}. {t}</Pill></div>)}
        </div>
        {/* the Vec and its two cursors */}
        <At at="11.0s" x={CX - 30} y={CY + 22}><div style={mn(26, C.dim, 700)}>v</div></At>
        {S.on('11.0s') ? <div style={{opacity: S.lin('11.0s', 10)}}><Cells x={CX} y={CY} vals={[1, 2, 3, 4, 5, 6]} cw={CW} /></div> : null}
        {S.on('13.8s') ? <div style={{opacity: S.lin('13.8s', 10)}}><Cursor x={CX + 1 * CW + 49} y={CY + 86} t="i" /><Cursor x={CX + 5 * CW - 6} y={CY + 86} t="j" /></div> : null}
        <In at="17.0s" x={CX + 6 * CW + 30} y={CY + 10} from="pop">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{position: 'relative', width: 50, height: 60}}><Padlock x={0} y={0} s={50} c={C.teal} /></div>
            <div style={{padding: '8px 16px', borderRadius: 10, border: `2px solid ${C.teal}`, ...mn(28, C.teal, 700)}}>i &lt;= j &lt;= v.len()</div>
            <div style={tx(24, 600, C.dim)}>type invariant</div>
          </div>
        </In>
        {/* next */}
        <CodeCard at="s1" x={110} y={560} w={840} s={22} gut lines={[
          {t: 'fn next(&mut self) -> (ret: Option<Self::Item>)', m: 'e'},
          {t: '{', m: 'e'},
          {t: '    if self.i < self.j {', m: 'e'},
          {t: '        let i = self.i;', m: 'e'},
          {t: '        self.i = self.i + 1;', m: 'e'},
          {t: '        return Some(&self.v[i]);', m: 'e', out: '27.0s'},
          {t: '        return Some(&self.v[self.j - 1]);', m: 'e', at: '27.0s', out: 's3', c: C.red},
          {t: '        return Some(&self.v[i]);', m: 'e', at: 's3'},
          {t: '    } else {', m: 'e'},
          {t: '        return None;', m: 'e'},
          {t: '    }', m: 'e'},
          {t: '}', m: 'e'},
        ]} />
        {slot ? (
          <div style={{position: 'absolute', left: 990, top: 560, width: 800, height: 80, borderRadius: 12, border: `3px dashed ${C.slate}`, opacity: S.lin('20.4s', 10), display: 'flex', alignItems: 'center', paddingLeft: 20, boxSizing: 'border-box', ...tx(26, 600, C.dim)}}>
            {dock < 0.5 ? <span>next's <span style={mn(26, M.pf, 700)}>ensures</span>: (none written)</span> : null}
          </div>
        ) : null}
        {S.on('24.2s') ? (
          <div style={{position: 'absolute', left: 1000, top: lerp(700, 568, dock), width: 780, height: 64, borderRadius: 10, background: rgba(C.orange, 0.2), border: `3px solid ${C.orange}`, display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box', ...tx(28, 700, C.text), opacity: Math.min(1, dock * 2)}}>
            <span style={mn(28, C.orange, 700)}>next</span>'s contract: from <span style={{...mn(28, C.orange, 700), marginLeft: 10}}>vstd</span>
          </div>
        ) : null}
        {/* the pointer from your file to vstd */}
        <Svg style={{width: 3840}}>
          {S.on('30.2s') && !S.on('s3') ? <Arrow x1={720} y1={748} x2={2290} y2={620} at="30.2s" color={C.red} w={5} dur={34} bend={-120} /> : null}
        </Svg>
        {/* tab: vstd/std_specs/iter.rs */}
        <div style={{position: 'absolute', left: 1940, top: 232, padding: '4px 18px', borderRadius: '10px 10px 0 0', background: rgba(C.orange, 0.3), ...mn(24, C.orange, 700)}}>vstd/std_specs/iter.rs</div>
        <div style={{position: 'absolute', left: 1940, top: 268, width: 1800, height: 735, borderRadius: '0 14px 14px 14px', border: `2px solid ${C.orange}`, background: rgba(C.orange, 0.04)}} />
        <div style={{position: 'absolute', left: 1980, top: 300, ...tx(26, 600, C.dim)}}>the library's iterator spec: the postcondition that failed lives here</div>
        <Msg at="29.6s" x={2300} y={380} w={1100} s={22} lines={[
          'error: postcondition not satisfied',
          '  --> vstd/std_specs/iter.rs:79:12',
          '  ::: vstd/std_specs/iter.rs:91:14',
          '   |',
          {t: '   = note: failed this postcondition', c: C.gold},
          '   |',
          '54 |             return Some(&self.v[self.j - 1]);',
          '   |             -------------------------------- at this exit',
          '',
          'verification results:: 23 verified, 1 errors',
        ]} />
      </div>
      {/* opt-in strip */}
      <In at="s3" x={110} y={935} w={1700} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '8px 18px', borderRadius: 12, background: rgba(C.slate, 0.15), ...tx(28, 700, C.text)}}>
          <span><span style={mn(28, C.blue, 700)}>PartialEq</span>, <span style={mn(28, C.blue, 700)}>Ord</span>, <span style={mn(28, C.blue, 700)}>Iterator</span>: specs for types that opt in</span>
          <div style={{width: 72, height: 38, borderRadius: 19, background: sw > 0.5 ? C.green : C.line, position: 'relative'}}><div style={{position: 'absolute', top: 4, left: lerp(4, 38, sw), width: 30, height: 30, borderRadius: 15, background: C.text}} /></div>
        </div>
      </In>
      <At at="5.4s" x={1560} y={60} out="30.2s"><Illus x={0} y={0} /></At>
    </>
  );
};

// ---------------------------------------------------------------- F24 Describing it
/** S9-2: remaining() as a ribbon that is known before anything is read: light leaks in from the future. */
export const F24: React.FC = () => {
  const S = useS();
  const CX = 300, CY = 330, CW = 120;
  const I = 1, J = 5;
  const rib = S.ease('4.3s', Math.round((9.4 - 4.3) * 30));
  const L0 = S.at('10.5s'), L1 = S.at('11.8s') + 16;
  const leakP = S.f < L0 ? 0 : S.f > L1 ? 1 : (S.f - L0) / (L1 - L0);
  const leakOn = S.f >= L0 && S.f <= L1;
  const dec = S.on('15.6s') ? 3 : 4;
  const gate = S.on('s5') ? S.ease('33.9s', 16) : 0;
  const runner = S.ease('34.4s', 80);
  const top = (
    <>
      <div style={{position: 'absolute', left: CX - 210, top: CY + 22, ...mn(28, C.dim, 700)}}>self.v</div>
      <Cells x={CX} y={CY} vals={[10, 20, 30, 40, 50, 60]} cw={CW} />
      {/* the ribbon over i..j */}
      {rib > 0 ? <div style={{position: 'absolute', left: CX + I * CW - 6, top: CY - 50, width: (J - I) * CW * rib, height: 32, borderRadius: 16, background: rgba(C.violet, 0.75), border: `2px solid ${C.violet}`}} /> : null}
      {rib > 0.3 ? <div style={{position: 'absolute', left: CX + I * CW, top: CY - 100, ...mn(28, C.violet, 700), opacity: S.lin('4.3s', 10, 10)}}>remaining() = v@[i..j]</div> : null}
      <Cursor x={CX + I * CW + 54} y={CY + 86} t="i" />
      <Cursor x={CX + J * CW - 6} y={CY + 86} t="j" />
    </>
  );
  return (
    <>
      <H color={C.violet}>Describing it</H>
      {top}
      {leakOn ? (
        <div style={{position: 'absolute', left: 0, top: 200, width: 1920, height: 360, opacity: 0.7, WebkitMaskImage: 'linear-gradient(to left, black 0%, black 25%, transparent 85%)', maskImage: 'linear-gradient(to left, black 0%, black 25%, transparent 85%)'}}>
          <Fx x={0} y={0} w={1920} h={360} effects={[lightLeak({seed: 3, hueShift: 0, progress: leakP})]}><div style={{position: 'absolute', inset: 0}} /></Fx>
        </div>
      ) : null}
      {S.on('12.7s') ? <div style={{opacity: (Math.floor((S.f - S.at('12.7s')) / 8) % 2 === 0 || S.on('12.7s', 40)) ? 1 : 0.3}}><Env x={CX + J * CW + 4} y={CY - 66} w={64} /></div> : null}
      <At at="12.7s" x={CX + J * CW + 80} y={CY - 62}><div style={tx(24, 700, C.violet)}>like a final value</div></At>
      <At at="10.5s" x={1560} y={60}><Illus x={0} y={0} /></At>
      {/* decrease and peek */}
      <At at="14.1s" x={1240} y={CY - 4}><div style={{padding: '10px 18px', borderRadius: 12, border: `2px solid ${C.teal}`, ...mn(30, C.text, 700)}}>decrease: <span style={{color: C.teal}}>j - i = {dec}</span></div></At>
      {S.on('20.3s') ? <Svg><Arrow x1={CX + I * CW + 54} y1={CY + 150} x2={CX + (I + 1) * CW + 54} y2={CY + 150} at="20.3s" color={C.gold} w={5} bend={-30} /></Svg> : null}
      <At at="20.3s" x={CX + (I + 1) * CW + 80} y={CY + 130}><div style={mn(26, C.gold, 700)}>peek</div></At>
      {/* the constructor */}
      <CodeCard at="s3" x={100} y={560} w={1000} s={22} gut lines={[
        {t: "pub fn vec_iter<'a, T>(v: &'a Vec<T>) -> (iter: VecIterator<'a, T>)", m: 'e'},
        {t: '    ensures', m: 's'},
        {t: '        IteratorSpec::remaining(&iter) == v@.as_ref(),', m: 's'},
        {t: '        IteratorSpec::remaining(&iter).unref() == iter.elts(),', m: 's'},
        {t: '        IteratorSpec::decrease(&iter) is Some,', m: 's', c: S.on('s4') && !S.on('33.9s') ? C.red : undefined},
      ]} hl={[{at: '25.0s', a: 3, b: 4, until: '26.8s'}, {at: '26.8s', a: 5, b: 5, until: 's4'}, {at: '33.9s', a: 5, b: 5, c: C.green}]} />
      {S.on('s4') && !S.on('33.9s') ? <div style={{position: 'absolute', left: 190, top: 560 + 2 + 11 + 4 * 31.9 + 16, width: 520 * S.ease('s4', 10), height: 4, background: C.red}} /> : null}
      {/* another module: a for loop behind a starting gate */}
      {S.on('s4') ? (
        <div style={{opacity: S.lin('s4', 10)}}>
          <div style={{position: 'absolute', left: 1160, top: 560, width: 660, height: 230, borderRadius: 14, border: `2px dashed ${C.slate}`, boxSizing: 'border-box', padding: 16}}>
            <div style={{...tx(24, 700, C.dim), position: 'absolute', right: 16, bottom: 12}}>another module</div>
            <div style={{...mn(24, C.text, 600), marginTop: 90, marginLeft: 120}}>for x in iter: vec_iter(v)</div>
          </div>
          <div style={{position: 'absolute', left: 1240, top: 590, width: 16, height: 150, background: '#555', borderRadius: 4}} />
          <div style={{position: 'absolute', left: 1248, top: 600, width: 12, height: 160, transformOrigin: '6px 0', transform: `rotate(${-90 + 0 * gate}deg) rotate(${gate * -80}deg)`}}>
            <div style={{width: 12, height: 160, background: `repeating-linear-gradient(180deg, ${S.on('31.8s') && !S.on('s5') ? C.red : C.text} 0 24px, ${C.bg} 24px 48px)`, borderRadius: 4}} />
          </div>
        </div>
      ) : null}
      <Msg at="31.8s" out="s5" x={1160} y={810} w={660} s={22} lines={[
        'error: invariant not satisfied before loop',
        '129 |     for x in iter: vec_iter(v)',
        '    |                    ^^^^^^^^^^^',
      ]} />
      {S.on('34.4s') && runner < 1 ? <div style={{position: 'absolute', left: CX + lerp(0, 6 * CW - 40, runner), top: CY + 20, width: 36, height: 36, borderRadius: 18, background: C.gold, boxShadow: `0 0 16px ${C.gold}`}} /> : null}
      <At at="s5" x={1180} y={820}><div style={mn(24, C.text, 600)}>all_positive: <span style={{color: C.blue}}>for x in iter: vec_iter(v)</span></div></At>
      <In at="38.1s" x={1180} y={880} w={640}><div style={{background: '#0b0c10', border: `2px solid ${rgba(C.green, 0.6)}`, borderRadius: 12, padding: '10px 18px', ...mn(22, C.dim)}}>verification results:: <span style={{color: C.green, fontWeight: 700}}>9 verified, 0 errors</span></div></In>
    </>
  );
};

// ---------------------------------------------------------------- F25 An iterator that never ends
/** S9-3: a wrapping dial; remaining() whose length is a prophecy, swapped for a fresh one on each next. */
export const F25: React.FC = () => {
  const S = useS();
  // dial needle: passes the top (MAX -> 0) on "wraps"
  const t = (S.f - S.at('4.5s')) / 30;
  const ang = S.on('3.4s') ? (t * 140) : -160;
  const swap = S.ease('20.7s', 26);
  const RX = 640, RY = 360, RW = 96;
  const shift = S.on('20.7s') ? swap : 0;
  const guesses = [['33.9s', '5', 5], ['34.6s', '1000', 8], ['35.3s', '10⁹', 11]] as const;
  return (
    <>
      <H color={C.violet}>An iterator that never ends</H>
      {/* the dial */}
      <In at="3.4s" x={120} y={260} w={420} from="pop">
        <svg width={420} height={420}>
          <circle cx={210} cy={210} r={170} fill={C.panel} stroke={C.slate} strokeWidth={6} />
          {Array.from({length: 24}, (_, i) => { const a = (i / 24) * 2 * Math.PI; return <line key={i} x1={210 + 150 * Math.sin(a)} y1={210 - 150 * Math.cos(a)} x2={210 + 165 * Math.sin(a)} y2={210 - 165 * Math.cos(a)} stroke={C.dim} strokeWidth={3} />; })}
          <line x1={210} y1={210} x2={210 + 135 * Math.sin(ang * Math.PI / 180)} y2={210 - 135 * Math.cos(ang * Math.PI / 180)} stroke={C.gold} strokeWidth={7} strokeLinecap="round" />
          <circle cx={210} cy={210} r={12} fill={C.gold} />
          <text x={222} y={28} fill={C.text} fontFamily="JetBrains Mono" fontWeight={700} fontSize={26}>0</text>
          <text x={198} y={28} fill={C.text} fontFamily="JetBrains Mono" fontWeight={700} fontSize={24} textAnchor="end">u64::MAX</text>
        </svg>
      </In>
      <At at="3.4s" x={100} y={985}><Illus x={0} y={0} /></At>
      {/* the remaining ribbon */}
      {S.on('8.2s') ? (
        <div style={{position: 'absolute', left: 0, top: 0}}>
          <div style={{position: 'absolute', left: RX - 20, top: RY - 60, ...mn(28, C.violet, 700), opacity: S.lin('8.2s', 10)}}>remaining()</div>
          {Array.from({length: 7}, (_, i) => {
            const p = S.ease('8.2s', 10, i * 4);
            const gone = i === 0 ? shift : 0;
            return <div key={i} style={{position: 'absolute', left: RX + (i - shift) * RW, top: RY, width: RW - 10, height: 76, borderRadius: 8, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(30, C.text, 700), opacity: p * (1 - gone) * (i > 4 ? (S.on('10.3s') ? 0.45 - (i - 5) * 0.2 : 1) : 1)}}>{i < 5 ? i : '…'}</div>;
          })}
          {S.on('10.3s') ? <div style={{position: 'absolute', left: RX + 7 * RW - 10 - shift * RW, top: RY - 6, width: 4, height: 88, borderLeft: `4px dashed ${C.dim}`, opacity: S.lin('10.3s', 10) * (S.on('16.2s') ? 0 : 1)}} /> : null}
        </div>
      ) : null}
      {/* the prophecy envelope at the far end; swapped on each next */}
      {S.on('16.2s') ? (
        <>
          <div style={{opacity: S.lin('16.2s', 10) * (1 - swap)}}><Env x={RX + 7 * RW - shift * RW} y={RY - 10 - swap * 140} w={150} /></div>
          {S.on('20.7s') ? <div style={{opacity: S.lin('20.7s', 10, 14)}}><Env x={RX + 6 * RW} y={lerp(RY - 160, RY - 10, S.ease('20.7s', 16, 12))} w={150} /></div> : null}
          <div style={{position: 'absolute', left: RX + 6 * RW - 40, top: RY + 104, ...mn(26, C.violet, 700), opacity: S.lin('16.2s', 10)}}>len: ProphecyGhost</div>
        </>
      ) : null}
      <At at="22.8s" x={RX + 4 * RW} y={RY - 140} out="s3"><div style={mn(26, C.gold, 700)}>old len == new len + 1</div></At>
      {/* the client */}
      <CodeCard at="s2" d={10} x={640} y={560} w={1000} s={24} gut lines={[
        {t: '#[verifier::exec_allows_no_decreases_clause]', m: '', at: '27.8s'},
        {t: 'fn infinite_ctr() {', m: 'e'},
        {t: '    for x in iter: IterCtr::new()', m: 'e'},
        {t: '    {', m: 'e'},
        {t: '        assert(x == iter.index@ % (u64::MAX as int + 1));', m: 'p'},
        {t: '    }', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '27.8s', a: 1, b: 1, until: '32.3s'}, {at: '32.3s', a: 5, b: 5, c: C.green}]} />
      <Mark x={1560} y={708} s={44} at="32.3s" />
      {/* length guesses */}
      {guesses.map(([k, label, n], i) => S.on(k) ? (
        <div key={k} style={{position: 'absolute', left: RX + 7 * RW + 150, top: RY - 10 + i * 34, opacity: S.lin(k, 8)}}>
          <svg width={Math.min(380, n * 34)} height={30} style={{display: 'block'}}><line x1={0} y1={15} x2={Math.min(380, n * 34) * S.ease(k, 14)} y2={15} stroke={S.on('36.1s') ? C.green : C.gold} strokeWidth={4} strokeDasharray="6 6" /></svg>
          <div style={{position: 'absolute', left: Math.min(380, n * 34) + 8, top: -2, ...mn(24, S.on('36.1s') ? C.green : C.gold, 700)}}>{label}</div>
        </div>
      ) : null)}
      <At at="33.9s" x={RX + 7 * RW + 150} y={RY + 104}><Illus x={0} y={0} t="for example" /></At>
      <At at="36.1s" x={RX + 7 * RW + 150} y={RY - 70}><div style={tx(24, 700, C.green)}>none contradicted</div></At>
      {/* both ways */}
      {S.on('37.9s') ? (
        <div style={{position: 'absolute', left: 120, top: 760, opacity: S.lin('37.9s', 10)}}>
          <svg width={460} height={60}><line x1={440} y1={30} x2={30} y2={30} stroke={C.violet} strokeWidth={8} strokeLinecap="round" strokeDasharray="20 10" /><polygon points="10,30 34,16 34,44" fill={C.violet} /></svg>
          <div style={{...mn(26, C.violet, 700), marginTop: 8}}>next_back, .rev()</div>
        </div>
      ) : null}
    </>
  );
};
