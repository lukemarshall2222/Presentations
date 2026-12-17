// Scenes for section 8: Logical atomicity
import React from 'react';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Illus} from '../fx';
import {Tx, KeyCard, MiniKey, Strongbox, Envelope, Msg, ResLine, ExpTag, CallLine, INC_TICKS, Roll, mono, txt, lerp, ip, along, clamp01, TEAL, GOLD, BLUE, LIL} from '../motifs';

// ---------------------------------------------------------------- F21 The gap
const INC = [
  'fn increment(var: &AtomicU64) -> u64 {',
  '    let mut curr = var.load(SeqCst);',
  '    loop {',
  '        match var.compare_exchange_weak(curr, curr + 1, SeqCst, SeqCst) {',
  '            Ok(_) => return curr,',
  '            Err(new) => curr = new,',
  '        }',
  '    }',
  '}',
];
/** Animation S8-1: a loop arrow spins round the retry; the one-call timeline, poked by other threads, merges into
    one +1 as the camera pulls back; the key held as a long bar that jams at a one-tick opening. */
export const F21: React.FC = () => {
  const S = useS();
  const X = 100, Y = 270, s = 22;
  const spin = S.on('10.5s') ? clamp01((S.f - S.at('10.5s')) / 36) : 0;
  const LX = 160, LY = 700, LW = 840;
  const pull = S.on('23.1s') ? (S.on('s2') ? 1 - S.ease('s2', 18) : S.ease('23.1s', 30)) : 0;
  const bar = S.ease('28.1s', 26);
  const push = S.ease('35.3s', 14);
  const jam = S.on('35.3s', 14) ? Math.sin((S.f - S.at('35.3s', 14)) * 1.4) * 4 * (1 - S.lin('35.3s', 14, 14)) : 0;
  return (
    <>
      <H color={GOLD}>The gap</H>
      <ExpTag at="45.1s" />
      <CodeCard x={X} y={Y} w={1070} s={s} plain lines={INC} hl={[{at: '5.3s', a: 2, b: 2, until: '6.4s'}, {at: '6.4s', a: 4, b: 6, until: '14.6s'}]} />
      {spin > 0 ? (
        <Svg>
          <g transform={`translate(1230, ${Y + 11 + 3.5 * 31.9}) rotate(${spin * 720})`} opacity={1 - S.lin('s1', 10)}>
            <path d="M0,-34 A34,34 0 1 1 -30,16" fill="none" stroke={GOLD} strokeWidth={5} />
            <polygon points="-38,8 -22,12 -32,26" fill={GOLD} />
          </g>
        </Svg>
      ) : null}
      <In at="14.6s" x={1300} y={290} w={520}><Tx x={0} y={0} s={28} w={600} width={900}>and <span style={mono(28, BLUE, 700)}>reset</span>, which stores 0</Tx></In>
      {/* the one-call timeline */}
      {S.on('s1') ? <CallLine x={LX} y={LY} w={LW} ticks={INC_TICKS()} draw={S.ease('18.7s', 24)} squeeze={pull} label="one call of increment" /> : null}
      {pull > 0.8 ? <Tx x={LX + LW / 2 - 40} y={LY - 74} s={40} mn w={800} c={GOLD} o={S.lin('25.4s', 8) * (1 - S.lin('s2', 8))}>+1</Tx> : null}
      {S.on('20.5s') && !S.on('23.1s') ? (
        <Svg>
          {[[0.31, 800], [0.5, 840], [0.76, 800]].map(([f, y], i) => <Arrow key={i} x1={LX + LW * f} y1={y} x2={LX + LW * f} y2={LY + 12} at="20.5s" d={i * 6} color={C.slate} w={3} />)}
        </Svg>
      ) : null}
      {S.on('20.5s') && !S.on('23.1s') ? <Tx x={LX + LW + 30} y={800} s={24} c={C.dim}>other threads, in between</Tx> : null}
      {/* the key held for the whole call */}
      {bar > 0 ? (
        <div style={{position: 'absolute', left: LX + LW * 0.1 + push * 500 + jam, top: LY + 70, width: LW * 0.8 * bar, height: 40, borderRadius: 10, background: rgba(TEAL, 0.25), border: `3px solid ${TEAL}`, display: 'flex', alignItems: 'center', paddingLeft: 12, ...mono(24, TEAL, 700), overflow: 'hidden', whiteSpace: 'nowrap'}}>PermissionU64, held the whole call</div>
      ) : null}
      <Mark x={LX + LW - 20} y={LY + 66} kind="ok" at="30.5s" out="33.0s" s={44} />
      {S.on('28.1s') && !S.on('35.3s') ? <Tx x={100} y={850} s={26} c={C.dim} o={S.lin('28.1s', 10)} width={1100}>verified the ordinary way: <span style={mono(26, C.text, 700)}>increment_plain</span> takes <span style={mono(26, C.text, 700)}>Tracked&lt;&amp;mut PermissionU64&gt;</span></Tx> : null}
      {S.on('33.0s') ? (
        <div style={{opacity: S.lin('33.0s', 10)}}>
          <Strongbox x={1300} y={640} w={300} h={200} edge={GOLD} rule="AtomicInvariant" open={0} />
          <div style={{position: 'absolute', left: 1420, top: 620, width: 40, height: 240, borderRadius: 6, border: `3px dashed ${GOLD}`}} />
          <Tx x={1480} y={860} s={24} c={GOLD} w={700}>opens one tick wide</Tx>
        </div>
      ) : null}
      <Msg x={100} y={840} at="36.7s" w={1100} s={22} t="open_atomic_invariant cannot contain non-atomic operations" sub={['    ^^^^^^^^^^^^^^^ non-atomic here']} />
      <In at="42.2s" x={100} y={950} w={1200}><Tx x={0} y={0} s={32} w={800} c={GOLD} width={1200}>Only one of its steps matters: logical atomicity.</Tx></In>
    </>
  );
};

// ---------------------------------------------------------------- F22 The linearization point
const Flag: React.FC<{x: number; y: number; t: string; c: string; at: string; side?: 'l' | 'r'; h?: number}> = ({x, y, t, c, at, side = 'r', h = 110}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.sp(at);
  return (
    <div style={{position: 'absolute', left: x, top: y - h * p, opacity: Math.min(1, p * 1.5)}}>
      <div style={{position: 'absolute', left: -2, top: 0, width: 4, height: h * p, background: c}} />
      <div style={{position: 'absolute', [side === 'r' ? 'left' : 'right']: 2, top: 0, padding: '2px 10px', background: rgba(c, 0.2), border: `2px solid ${c}`, borderRadius: 6, ...txt(24, 700, C.text), whiteSpace: 'nowrap'}}>{t}</div>
    </div>
  );
};
const Eye: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => o <= 0 ? null : (
  <svg width={44} height={28} style={{position: 'absolute', left: x - 22, top: y - 14, opacity: o}} viewBox="0 0 44 28"><path d="M2,14 Q22,-2 42,14 Q22,30 2,14 Z" fill={C.bg} stroke={C.text} strokeWidth={3} /><circle cx={22} cy={14} r={6} fill={C.text} /></svg>
);
/** Animation S8-2: a playhead stops at the successful compare-exchange and leaves a gold line; earlier ticks turn
    into eyes; four flags; a wide lilac bracket and a gold pincer; reset's one step, where all four coincide. */
export const F22: React.FC = () => {
  const S = useS();
  const LX = 160, LY = 500, LW = 1600;
  const T = [0.02, 0.2, 0.38, 0.56, 0.74, 0.97];
  const lpX = LX + LW * T[4];
  const stops = ['1.8s', '3.0s', '4.3s', '5.6s', '7.0s'];
  let ph = T[0];
  stops.forEach((k, i) => { if (S.on(k)) ph = lerp(T[Math.max(0, i - 1) === i ? 0 : i === 0 ? 0 : i], T[i === 0 ? 0 : i], 1); });
  // simple sweep: move between ticks at each stop
  let phx = LX + LW * T[0];
  for (let i = 1; i < stops.length; i++) if (S.on(stops[i - 1])) phx = LX + LW * lerp(T[i - 1], T[i], S.ease(stops[i], 14, -10));
  void ph;
  const eyes = S.lin('11.8s', 10);
  const pinch = S.ease('30.7s', 30);
  const ticks = [
    {t: 'entry', f: T[0]}, {t: eyes > 0.5 ? '' : 'load', f: T[1]}, {t: eyes > 0.5 ? '' : 'cmpxchg ✗', f: T[2], c: C.slate}, {t: eyes > 0.5 ? '' : 'cmpxchg ✗', f: T[3], c: C.slate},
    {t: 'cmpxchg ✓', f: T[4], c: GOLD}, {t: 'return', f: T[5]},
  ];
  return (
    <>
      <H color={GOLD}>The linearization point</H>
      <ExpTag />
      <CallLine x={LX} y={LY} w={LW} ticks={ticks.map(t => ({...t, below: true}))} />
      {[1, 2, 3].map(i => <Eye key={i} x={LX + LW * T[i]} y={LY - 46} o={eyes} />)}
      {S.on('1.8s') && !S.on('s2') ? <Svg><polygon points={`${phx - 14},${LY - 60} ${phx + 14},${LY - 60} ${phx},${LY - 34}`} fill={GOLD} /></Svg> : null}
      {S.on('7.0s') ? <div style={{position: 'absolute', left: lpX - 3, top: LY - 200 * S.ease('7.0s', 12), width: 6, height: 260 * S.ease('7.0s', 12), background: GOLD, boxShadow: `0 0 14px ${GOLD}`}} /> : null}
      {S.on('8.2s') ? <Tx x={lpX - 150} y={LY + 70} s={26} w={800} c={GOLD} o={S.lin('8.2s', 10)} width={300} center>linearization point</Tx> : null}
      <In at="11.8s" x={LX + 260} y={LY - 120} w={600}><Tx x={0} y={0} s={26} c={C.dim}>every step before it only looked</Tx></In>
      {/* four flags */}
      <Flag x={LX + LW * T[0]} y={LY - 20} t="function pre" c={LIL} at="14.9s" />
      <Flag x={lpX - 24} y={LY - 20} t="atomic pre" c={GOLD} at="17.5s" side="l" h={170} />
      <Flag x={lpX + 24} y={LY - 20} t="atomic post" c={GOLD} at="21.6s" h={170} />
      <Flag x={LX + LW * T[5]} y={LY - 20} t="function post" c={LIL} at="24.2s" side="l" />
      {/* brackets */}
      {S.on('27.2s') ? (
        <Svg>
          <path d={`M${LX + LW * T[0]},${LY + 130} v20 H${LX + LW * T[5]} v-20`} fill="none" stroke={LIL} strokeWidth={5} opacity={S.lin('27.2s', 10)} />
        </Svg>
      ) : null}
      {S.on('27.2s') ? <Tx x={LX} y={LY + 160} s={24} w={700} c={LIL} o={S.lin('27.2s', 10)}>ordinary contract: entry and return</Tx> : null}
      {S.on('30.7s') ? (
        <Svg>
          <path d={`M${lerp(LX + LW * T[0], lpX - 30, pinch)},${LY - 230} v-20 H${lerp(LX + LW * T[5], lpX + 30, pinch)} v20`} fill="none" stroke={GOLD} strokeWidth={5} />
        </Svg>
      ) : null}
      {S.on('30.7s') ? <Tx x={lpX - 300} y={LY - 300} s={24} w={700} c={GOLD} o={S.lin('30.7s', 10)} width={600} center>atomic contract: the instant of the change</Tx> : null}
      {/* reset: one step */}
      {S.on('s3') ? (
        <>
          <CallLine x={560} y={830} w={800} ticks={[{t: 'store 0', f: 0.5, c: GOLD, below: true}]} draw={S.ease('s3', 16)} label="reset" />
          {S.on('35.6s') ? <div style={{position: 'absolute', left: 940, top: 700, display: 'flex', gap: 6, opacity: S.lin('35.6s', 10)}}>
            {[LIL, GOLD, GOLD, LIL].map((c, i) => <div key={i} style={{width: 6, height: 110, background: c, borderRadius: 3}} />)}
          </div> : null}
          {S.on('35.6s') ? <Tx x={990} y={700} s={24} w={600} c={C.dim} o={S.lin('35.6s', 10)}>all four flags, one point</Tx> : null}
        </>
      ) : null}
      {S.on('39.2s') ? <div style={{position: 'absolute', left: 100, top: lerp(900, 930, S.sp('39.2s')), opacity: S.lin('39.2s', 8), ...mono(24, TEAL, 700), background: rgba(TEAL, 0.14), border: `3px solid ${TEAL}`, borderRadius: 10, padding: '2px 12px'}}>#[verifier::atomic]</div> : null}
      {S.on('39.2s') ? <Tx x={440} y={936} s={24} mn w={600} o={S.lin('39.2s', 10)}>fn reset_physical(var: &amp;PAtomicU64, Tracked(perm): Tracked&lt;&amp;mut PermissionU64&gt;)</Tx> : null}
    </>
  );
};

// ---------------------------------------------------------------- F23 The atomic update
/** Animation S8-3: the envelope is passed in; it is opened and resealed at each looking tick (abort, grey ↺) and
    folds flat into the gold line at the commit; a small envelope travels through a gold box to another thread. */
export const F23: React.FC = () => {
  const S = useS();
  const LX = 640, LY = 600, LW = 1100;
  const tf = [0.1, 0.37, 0.63, 0.9];
  const tX = (i: number) => LX + LW * tf[i];
  const pass = S.ease('9.9s', 24);
  const see = S.on('12.2s') && !S.on('16.0s') ? Math.sin(clamp01((S.f - S.at('12.2s')) / 110) * Math.PI) : 0;
  // envelope position along the call
  let ex = lerp(170, tX(0) - 110, pass), ey = lerp(380, LY - 250, pass);
  const ride = [['20.8s', 0], ['21.9s', 1], ['23.8s', 2], ['31.7s', 3]] as const;
  ride.forEach(([k, i], n) => { if (S.on(k)) { const from = n ? tX(ride[n - 1][1]) : tX(0); ex = lerp(from, tX(i), S.ease(k, 14)) - 110; } });
  const openAt = (k: string, len = 40) => S.on(k) && !S.on(k, len) ? Math.sin(clamp01((S.f - S.at(k)) / len) * Math.PI) : 0;
  const flap = Math.max(openAt('20.8s', 30), openAt('21.9s', 30), openAt('23.8s', 70), S.on('31.7s') && !S.on('35.8s', 10) ? S.ease('31.7s', 10) : 0);
  const fold = S.ease('38.0s', 18);
  const gone = S.on('39.6s');
  const keyOut = S.on('31.7s') && !S.on('35.8s', 10);
  const turn = S.ease('32.6s', 14);
  const help = S.ease('41.8s', 60);
  const helpPath: [number, number][] = [[330, 880], [960, 860], [1600, 880]];
  const hp = along(helpPath, help);
  return (
    <>
      <H color={GOLD}>The atomic update</H>
      <ExpTag />
      {/* the caller */}
      <div style={{position: 'absolute', left: 100, top: 300, width: 400, height: 220, borderRadius: 18, border: `2px dashed ${C.slate}`}}>
        <div style={{position: 'absolute', left: 16, top: 10, ...txt(26, 700, C.dim)}}>the caller</div>
      </div>
      <Tx x={LX} y={LY - 340} s={28} mn w={700} c={BLUE}>increment</Tx>
      <CallLine x={LX} y={LY} w={LW} ticks={INC_TICKS().map((t, i) => ({...t, below: true}))} draw={S.ease('2.0s', 20)} />
      {/* where it may be opened */}
      {S.on('18.1s') && !S.on('s2') ? <div style={{position: 'absolute', left: tX(0) - 40, top: LY - 60, width: 80, height: 120, border: `3px solid ${GOLD}`, borderRadius: 10, opacity: S.lin('18.1s', 10)}} /> : null}
      {S.on('18.1s') && !S.on('s2') ? <Tx x={tX(0) - 30} y={LY + 70} s={24} c={GOLD} w={700}>one atomic step</Tx> : null}
      {/* aborts */}
      {[0, 1, 2].map(i => S.on('28.8s') ? <Tx key={i} x={tX(i) - 16} y={LY - 70} s={36} w={800} c={C.slate} o={S.lin('28.8s', 10, i * 4)}>↺</Tx> : null)}
      {S.on('28.8s') ? <Tx x={tX(0)} y={LY + 110} s={26} w={700} c={C.slate} o={S.lin('28.8s', 10)}>abort: looked, sealed again unchanged</Tx> : null}
      {/* the envelope */}
      {S.on('7.5s') && !gone ? (
        <Envelope x={ex - 20} y={ey - 20} s={1.2} flap={flap} see={Math.max(see, keyOut ? 1 : 0)} flat={fold} o={S.lin('7.5s', 10)}
          inside={<div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '2px 8px', borderRadius: 8, background: rgba(C.bg, 0.85)}}><svg width={40} height={25} viewBox="0 0 64 40"><circle cx={14} cy={20} r={12} fill={TEAL} /><path d="M24,16 H60 V24 H54 V31 H47 V24 H40 V29 H34 V24 H24 Z" fill={TEAL} /></svg><span style={mono(24, TEAL, 700)}>PermissionU64</span></div>} />
      ) : null}
      {keyOut ? <div style={{position: 'absolute', left: tX(3) - 120, top: LY - 400}}><KeyCard x={0} y={0} w={330} name="perm" holds={<Roll a="value 3" b="value 4" p={turn} />} /></div> : null}
      {S.on('31.7s') ? <div style={{position: 'absolute', left: tX(3) - 3, top: LY - 220, width: 6, height: 280, background: GOLD, boxShadow: `0 0 14px ${GOLD}`, opacity: S.lin('31.7s', 10)}} /> : null}
      {S.on('38.0s') ? <Tx x={tX(3) - 60} y={LY + 110} s={26} w={800} c={GOLD} o={S.lin('38.0s', 10)}>commit</Tx> : null}
      <Illus x={100} y={960} at="7.5s" />
      {/* helping */}
      {S.on('41.8s') ? (
        <>
          <Svg><path d={`M${helpPath[0][0]},${helpPath[0][1]} Q960,800 ${helpPath[2][0]},${helpPath[2][1]}`} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="6 8" opacity={S.lin('41.8s', 10)} /></Svg>
          <Tx x={110} y={860} s={24} w={700} c={C.dim}>this thread</Tx>
          <Tx x={1640} y={860} s={24} w={700} c={C.dim}>another thread</Tx>
          <div style={{opacity: S.lin('41.8s', 10)}}><Strongbox x={880} y={800} w={160} h={110} edge={GOLD} /></div>
          {help < 1 ? <Envelope x={hp[0] - 55} y={hp[1] - 80} s={0.5} label="" /> : null}
          {S.on('47.0s') ? <Tx x={1100} y={940} s={30} w={800} c={TEAL}>helping</Tx> : null}
        </>
      ) : null}
    </>
  );
};
