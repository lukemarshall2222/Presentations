// Scenes for section 0: Cold open
import React from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {C, FONT, MONO, rgba, useS, In, Card, Svg, Arrow, Num} from '../kit';
import {Fx, Illus} from '../fx';
import {Code, geo, Mark, Lab, Cap, Rail, Ticket, PAPER, INK, FWD, txt, clamp01, lerp, mix, Strike, Check, MONOF} from '../motifs';

// ---------------------------------------------------------------- S0-1 · Rust, 2006
export const F01: React.FC = () => {
  const S = useS();
  // the lift's floor indicator: zigzag while it crashes (3.60–4.76 s), then ERR
  const z0 = S.at('3.60s'), z1 = S.at('4.76s');
  const zOn = S.f >= z0 && S.f < z1;
  const zp = clamp01((S.f - z0) / Math.max(1, z1 - z0));
  const err = S.on('4.76s');
  const floor = Math.round(lerp(1, 21, S.ease('6.64s', S.at('7.60s') - S.at('6.64s'))));
  const q2box = S.on('38.16s') ? S.lin('38.16s', 12) : 0;
  return (
    <>
      <In at="0.24s" x={100} y={70} from="fade"><span style={{...txt(30, 800, C.dim), border: `2px solid ${rgba(C.dim, 0.6)}`, borderRadius: 999, padding: '4px 18px'}}>2006</span></In>
      {/* floor indicator */}
      <In at="3.20s" x={100} y={340} w={260} h={250} from="pop">
        <Fx w={260} h={200} effects={zOn ? [zigzag({colors: ['#ff9d4d', '#ff6b7a', '#2a0f0f'], thickness: 9, gap: 6, amplitude: lerp(6, 34, zp), wavelength: 46, offset: zp * 120, angle: 8, maskToSourceAlpha: true})] : []}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#120a08', border: `4px solid ${err ? C.red : '#4a3a30'}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: MONOF, fontWeight: 700, fontSize: err ? 96 : 140, color: err ? C.red : C.amber, letterSpacing: err ? 6 : 0, textShadow: `0 0 24px ${rgba(err ? C.red : C.amber, 0.6)}`}}>{err ? 'ERR' : '1'}</div>
          </div>
        </Fx>
        <div style={{...txt(26, 700, C.dim), textAlign: 'center', marginTop: 12, width: 260}}>lift</div>
      </In>
      {/* floor counter */}
      <In at="6.64s" x={400} y={340} w={260} from="fade">
        <div style={{height: 200, borderRadius: 18, background: '#0d1328', border: `3px solid ${rgba(C.amber, 0.5)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(120, 700, C.amber, true)}}>{floor}</div>
        <div style={{...txt(26, 700, C.dim), textAlign: 'center', marginTop: 12}}>flights walked</div>
      </In>
      <Illus x={100} y={640} at="3.20s" />
      {/* the Rust card */}
      <In at="10.20s" x={720} y={300} w={580} h={560} from="up">
        <Card color={C.orange} pad="30px 36px">
          <div style={{...txt(64, 800, C.orange), height: 80, opacity: S.lin('12.40s', 10)}}>{S.on('12.40s') ? 'Rust' : ''}</div>
          {S.on('14.00s') ? [0, 1].map(i => {
            const on = S.on(i === 0 ? '15.76s' : '21.80s');
            const col = i === 0 ? FWD : C.green;
            return (
              <div key={i} style={{position: 'relative', marginTop: 22, height: 150, borderRadius: 16, border: `2px ${on ? 'solid' : 'dashed'} ${on ? rgba(col, 0.7) : rgba(C.dim, 0.5)}`, background: on ? rgba(col, 0.1) : 'transparent', padding: '16px 22px', boxSizing: 'border-box', opacity: S.lin('14.00s', 10)}}>
                {on ? <div style={{opacity: S.lin(i === 0 ? '15.76s' : '21.80s', 12), fontFamily: FONT, fontSize: 32, lineHeight: 1.3, color: C.text, fontWeight: 600, whiteSpace: 'normal'}}>
                  <span style={{color: col, fontWeight: 800}}>{i === 0 ? 'systems: ' : 'safe: '}</span>{i === 0 ? 'references, pointers, memory you manage' : 'the compiler rules out use-after-free'}
                </div> : null}
                {i === 1 && S.on('25.36s') ? <Check x={470} y={86} s={44} p={S.lin('25.36s', 10)} /> : null}
              </div>
            );
          }) : null}
        </Card>
      </In>
      {/* correct? */}
      <In at="30.96s" x={1360} y={300} w={460} h={560} from="right">
        <Card color={C.slate} soft pad="30px 34px">
          <div style={{...txt(52, 800, C.slate), height: 80}}>correct?</div>
          <div style={{position: 'relative', height: 160, marginTop: 22}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', ...txt(120, 800, C.dim), opacity: 1 - q2box}}>?</div>
            {q2box > 0 ? <div style={{position: 'absolute', left: 30, right: 30, top: 10, height: 130, borderRadius: 16, border: `3px dashed ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.gold), opacity: q2box}}>a proof</div> : null}
          </div>
          {S.on('35.16s') ? (
            <div style={{opacity: S.lin('35.16s', 12), marginTop: 30}}>
              <div style={{...txt(34, 700, C.text, true), position: 'relative'}}>answer = <span style={{position: 'relative', color: C.red}}>41
                <span style={{position: 'absolute', left: -12, top: -6, width: 66, height: 54, borderRadius: 999, border: `3px solid ${C.red}`}} /></span></div>
              <div style={{...txt(30, 600, C.dim, true), marginTop: 12}}>expected 42</div>
              <div style={{marginTop: 18, position: 'relative', height: 34}}><Illus x={0} y={0} t="for example" /></div>
            </div>
          ) : null}
        </Card>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 · Most of the proof is about memory
const SLABS = ['x is a valid pointer', 'x overlaps nothing else', 'nothing else in memory changed'];
export const F02: React.FC = () => {
  const S = useS();
  const PX = 1000, PW = 500, PY = 860, SH = 82;
  const lands = ['14.00s', '15.36s', '17.92s'];
  const toRust = S.on('25.12s');
  const cx = 100, cy = 300, cs = 28;
  const g = geo(cx, cy, cs);
  const rustLine = 'fn incr(x: &mut i32) { *x = *x + 1; }';
  // the gold slab: lands on top on "overflow.", then settles onto the plinth once the grey ones have gone
  const goldTopY = PY - 4 * SH - 12;
  const settle = S.on('30.32s') ? S.ease('30.32s', 22, 30) : 0;
  return (
    <>
      <H2 at="0.4s">Most of the proof is about memory</H2>
      {/* C card, then the Rust card */}
      <In at="4.44s" x={0} y={0} from="fade" out="25.12s">
        <Code x={cx} y={cy} w={760} s={cs} lang="c" title="C" lines={['void incr(int *x) { *x = *x + 1; }']} />
      </In>
      {toRust ? <div style={{opacity: S.lin('25.12s', 10)}}>
        <Code x={cx} y={cy} w={760} s={cs} lang="rust" title="Rust" lines={[rustLine]} />
      </div> : null}
      <Illus x={cx + 780} y={cy + 66} at="4.44s" t="for example" />
      {/* the plinth and the slabs */}
      <In at="10.00s" x={PX - 20} y={PY} w={PW + 40} h={40} from="fade">
        <div style={{width: '100%', height: 40, borderRadius: 8, background: 'linear-gradient(180deg, #4a5684, #2a3358)', border: `2px solid ${rgba(C.slate, 0.5)}`}} />
      </In>
      {SLABS.map((t, i) => {
        if (!S.on(lands[i])) return null;
        const drop = S.sp(lands[i], 0, {damping: 13, stiffness: 160});
        const out = S.on('30.32s') ? S.ease('30.32s', 18, i * 8) : 0;
        const y = PY - (i + 1) * SH - 4 - (1 - drop) * 120;
        return (
          <div key={i} style={{position: 'absolute', left: PX + out * 900, top: y, width: PW, height: SH - 8, opacity: Math.min(1, drop * 2) * (1 - out), borderRadius: 10, background: '#3a4260', border: `2px solid ${rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.text)}}>
            {t}
            {out > 0 ? <span style={{position: 'absolute', left: -230, top: 18, ...txt(24, 800, C.orange), background: rgba(C.orange, 0.14), border: `2px solid ${rgba(C.orange, 0.7)}`, borderRadius: 999, padding: '2px 12px'}}>the borrow checker</span> : null}
          </div>
        );
      })}
      {S.on('21.44s') ? (() => {
        const drop = S.sp('21.44s', 0, {damping: 13, stiffness: 160});
        const y = lerp(goldTopY, PY - SH - 4, settle) - (1 - drop) * 120;
        return <div style={{position: 'absolute', left: PX, top: y, width: PW, height: SH - 8, opacity: Math.min(1, drop * 2), borderRadius: 10, background: rgba(C.gold, 0.22), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.gold)}}>the addition doesn't overflow</div>;
      })() : null}
      {/* the bracket over the memory slabs */}
      <In at="22.48s" x={PX + PW + 16} y={PY - 3 * SH - 4} w={360} h={3 * SH} from="left" out="30.32s">
        <svg width={30} height={3 * SH} style={{position: 'absolute', left: 0, top: 0}}><path d={`M4,4 Q18,4 18,20 L18,${3 * SH - 20} Q18,${3 * SH - 4} 4,${3 * SH - 4}`} fill="none" stroke={C.slate} strokeWidth={4} /></svg>
        <div style={{position: 'absolute', left: 40, top: 3 * SH / 2 - 22, ...txt(32, 800, C.slate)}}>memory: 3 of 4</div>
      </In>
      {/* s3: what was written flows back */}
      <In at="34.88s" x={110} y={520} from="pop">
        <div style={{width: 80, height: 80, borderRadius: 999, background: rgba(C.amber, 0.18), border: `3px solid ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 800, C.amber, true)}}>y</div>
        <div style={{...txt(24, 700, C.dim), textAlign: 'center', marginTop: 6, width: 80}}>owner</div>
      </In>
      <Svg>
        <Arrow x1={g.col(8.5)} y1={g.line(1) + g.lh + 4} x2={200} y2={556} at="34.88s" color={C.amber} w={5} bend={-40} dur={16} />
        <Arrow x1={760} y1={863} x2={960} y2={863} at="48.40s" color={C.blue} w={5} bend={0} dur={10} />
      </Svg>
      <Cap at="34.88s" d={8} x={240} y={560} c={C.text} s={30}>what was written must flow back</Cap>
      <In at="42.08s" x={240} y={636} from="fade"><span style={{...txt(26, 700, C.dim), border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 999, padding: '4px 16px'}}>prophecy variables</span></In>
      <In at="43.96s" x={100} y={836} from="up"><span style={{...txt(28, 800, C.blue), background: rgba(C.blue, 0.14), border: `2px solid ${rgba(C.blue, 0.7)}`, borderRadius: 999, padding: '6px 20px'}}>Son Ho and Jonathan Protzenko · ICFP 2022</span></In>
    </>
  );
};

/** A plain headline for section 0 (the kit's H, re-exported for the cold open). */
import {H} from '../kit';
const H2: React.FC<{at: string; children: React.ReactNode}> = ({at, children}) => <H at={at} color={C.blue}>{children}</H>;

// ---------------------------------------------------------------- S0-3 · Title: Forward and Back
const PROG = [
  'fn ref_incr(x: &mut i32) {',
  '    *x = *x + 1;',
  '}',
  '',
  'fn test_incr() {',
  '    let mut y = 0i32;',
  '    ref_incr(&mut y);',
  '    assert!(y == 1);',
  '}',
];
const STOPS: [string, string][] = [['26.36s', '1 · three small examples'], ['28.88s', '2 · a semantics with no addresses'], ['35.20s', '3 · calls as bags of borrows'], ['39.60s', '4 · what it bought, on a real data structure']];
export const F03: React.FC = () => {
  const S = useS();
  const lift = S.ease('s1', 24);
  const ty = lerp(330, 70, lift), ts = lerp(130, 76, lift);
  const sub = S.on('2.96s') ? S.lin('2.96s', 14) * (1 - S.lin('s1', 12)) : 0;
  const cardOut = S.on('s2') ? S.lin('s2', 14) : 0;
  const drop = S.on('16.56s') ? S.ease('16.56s', 26) : 0;
  const PX = 560, PY = 330, ps = 26;
  const g = geo(PX, PY, ps);
  const relabel = S.on('16.56s');
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1920, top: ty, textAlign: 'center', opacity: S.lin('1.04s', 14), ...txt(ts, 800, C.text), lineHeight: 1.1}}>
        <span style={{color: FWD}}>Forward</span> and <span style={{color: '#f06bd8'}}>Back</span>
      </div>
      {sub > 0 ? <div style={{position: 'absolute', left: 0, width: 1920, top: 500, textAlign: 'center', opacity: sub}}>
        <div style={{...txt(44, 600, C.text)}}>Aeneas: Rust verification by functional translation</div>
        <div style={{...txt(32, 600, C.dim), marginTop: 22}}>Son Ho and Jonathan Protzenko · ICFP 2022</div>
      </div> : null}
      {/* the program card wearing tags */}
      {S.on('6.64s') && cardOut < 1 ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('6.64s', 12) * (1 - cardOut)}}>
          <div style={{position: 'absolute', left: PX, top: 230, display: 'flex', alignItems: 'center', gap: 24}}>
            <span style={{...txt(34, 800, relabel ? C.dim : C.orange), position: 'relative', opacity: relabel ? 0.6 : 1}}>a safe Rust program</span>
            {S.on('18.48s') ? <svg width={110} height={30} style={{opacity: S.lin('18.48s', 10)}}><path d="M4,15 L90,15" stroke={C.green} strokeWidth={5} strokeLinecap="round" /><polygon points="104,15 86,5 86,25" fill={C.green} /></svg> : null}
            {relabel ? <span style={{...txt(34, 800, C.green), opacity: S.lin('16.56s', 12)}}>a pure function</span> : null}
            {S.on('22.96s') ? <span style={{position: 'relative', marginLeft: 20, ...txt(28, 700, C.dim), border: `2px solid ${rgba(C.dim, 0.6)}`, borderRadius: 999, padding: '4px 16px', opacity: S.lin('22.96s', 10)}}>memory model<Strike p={S.lin('22.96s', 12, 8)} /></span> : null}
          </div>
          <Code x={PX} y={PY} w={640} s={ps} lang="rust" title="Rust" lines={PROG} />
          {/* &mut marks that drop off */}
          {[[1, 15], [7, 13]].map(([ln, c], i) => (
            <div key={i} style={{position: 'absolute', left: g.col(c) - 6, top: g.line(ln) + 2 + drop * 220, width: 5 * g.cw + 4, height: g.lh - 4, borderRadius: 10, border: `3px solid ${C.orange}`, background: rgba(C.orange, 0.16), opacity: 1 - drop, transform: `rotate(${drop * (i ? -18 : 14)}deg)`}} />
          ))}
          {/* the tags on strings */}
          {([['9.96s', 'faster', 420], ['11.76s', 'memory layout', 560]] as [string, string, number][]).map(([k, t, y], i) => S.on(k) ? (
            <div key={i} style={{position: 'absolute', left: PX + 640, top: y + drop * 260, opacity: S.lin(k, 10) * (1 - drop), transform: `rotate(${(i ? 4 : -5) + drop * 25}deg)`, transformOrigin: '0 0'}}>
              <svg width={80} height={10} style={{position: 'absolute', left: -2, top: 26}}><line x1={0} y1={4} x2={70} y2={4} stroke={PAPER} strokeWidth={2} strokeDasharray="5 4" /></svg>
              <div style={{position: 'absolute', left: 70, top: 0, ...txt(30, 800, INK), background: PAPER, borderRadius: 8, padding: '6px 18px'}}>{t}</div>
            </div>
          ) : null)}
        </div>
      ) : null}
      {/* s2: the road map on the rail */}
      {S.on('s2') ? <Rail x1={140} x2={1780} y={600} p={S.ease('s2', 24)} /> : null}
      {STOPS.map(([k, t], i) => {
        if (!S.on(k)) return null;
        const p = S.sp(k, 0, {damping: 12, stiffness: 150});
        const first = i === 0 && S.on('39.60s', 20) ? S.lin('39.60s', 10, 20) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: 170 + i * 405, top: 600 - (1 - p) * 60, opacity: Math.min(1, p * 2), width: 375}}>
            <div style={{position: 'absolute', left: 175, top: -10, width: 22, height: 34, borderRadius: 5, background: '#8b93ad'}} />
            <div style={{position: 'absolute', left: 0, top: 22, width: 375, minHeight: 130, boxSizing: 'border-box', background: PAPER, borderRadius: 10, border: `4px solid ${mix('#c9b88f', FWD, first)}`, padding: '18px 22px', fontFamily: FONT, fontSize: 32, fontWeight: 800, color: INK, lineHeight: 1.25, boxShadow: '0 14px 30px rgba(0,0,0,0.45)'}}>{t}</div>
          </div>
        );
      })}
    </>
  );
};
