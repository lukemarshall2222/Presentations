// Scenes for section 4: Borrowed data, loops, resolution
import React from 'react';
import {C, M, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {CodeCard, Mark, Results} from '../verus';
import {Illus} from '../fx';
import {Env, Slot, Wire, Wall, Msg, At, Ask, Cap, Pill, tx, mn, lerp, clamp01, Ttl} from '../motifs';

/** The little teal ghost that stands for proof code. */
const Ghost: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 1}) => (
  <svg width={90 * s} height={110 * s} viewBox="0 0 90 110" style={{position: 'absolute', left: x, top: y, opacity: o, overflow: 'visible'}}>
    <path d="M10,50 C10,18 28,4 45,4 C62,4 80,18 80,50 L80,100 L68,90 L56,100 L45,90 L34,100 L22,90 L10,100 Z" fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={4} />
    <circle cx={33} cy={44} r={6} fill={C.teal} /><circle cx={57} cy={44} r={6} fill={C.teal} />
  </svg>
);

// ---------------------------------------------------------------- F10 Not even a ghost may look
/** S4-1: x's pigeonhole is out for delivery while x_ref is live; the proof ghost is handed only the card. */
export const F10: React.FC = () => {
  const S = useS();
  const GX = 1150, GY = 250, CWd = 200, CHt = 110;
  const hole = {x: GX + CWd, y: GY};
  const leave = S.ease('1.4s', 40, 12);
  const card = S.on('1.4s', 40);
  const gIn = S.ease('6.7s', 16);
  const gAway = S.ease('15.1s', 50);
  const env2 = S.ease('31.9s', 14);
  const wireP = S.ease('31.9s', 30);
  const tourD = `M${hole.x + 100},${hole.y + 55} C${hole.x + 300},${hole.y - 80} 1880,${hole.y + 40} 1860,${hole.y + 260}`;
  const tourLen = 1;
  return (
    <>
      <H color={C.teal}>Not even a ghost may look</H>
      <CodeCard out="s3" x={100} y={250} w={640} s={26} gut lines={[
        {t: 'fn main() {', m: 'e'},
        {t: '    let mut x = 0;', m: 'e'},
        {t: '    let x_ref = &mut x;', m: 'e'},
        {t: '', m: ''},
        {t: '    assert(x == 0);', m: 'p'},
        {t: '', m: ''},
        {t: '    *x_ref = 20;', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '7.8s', a: 5, b: 5, c: C.red}]} />
      <Msg at="12.3s" out="s2" x={100} y={600} w={1320} s={22} lines={[
        'error[E0502]: cannot borrow `(Verus spec x)` as immutable because it is also borrowed as mutable',
        {t: ' 6 |     let x_ref = &mut x;', at: '12.3s'},
        {t: '   |                 ------ mutable borrow occurs here', at: '12.3s'},
        {t: ' 8 |     assert(x == 0);', at: '12.3s', },
        {t: '   |            ^ immutable borrow occurs here', at: '12.3s', },
        {t: '10 |     *x_ref = 20;', at: '13.0s'},
        {t: '   |     ----------- mutable borrow later used here', at: '13.0s'},
      ]} />
      {/* the post office: pigeonholes behind a counter */}
      <div style={{position: 'absolute', left: GX - 20, top: GY - 20, width: 3 * CWd + 40, height: 2 * CHt + 40, background: '#3a2e24', borderRadius: 10, border: '3px solid #6b5640'}} />
      {[0, 1].map(r => [0, 1, 2].map(c => (
        <div key={`${r}-${c}`} style={{position: 'absolute', left: GX + c * CWd + 6, top: GY + r * CHt + 6, width: CWd - 12, height: CHt - 12, background: '#1c1612', borderRadius: 6, boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.7)'}} />
      )))}
      <div style={{position: 'absolute', left: hole.x + 10, top: hole.y - 2, ...mn(24, C.blue, 700)}}>x</div>
      {!S.on('1.4s', 12) ? <div style={{position: 'absolute', left: hole.x + 70, top: hole.y + 30, ...mn(44, C.text, 700)}}>0</div> : null}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {S.on('1.4s') ? <Wire d={tourD} p={S.ease('1.4s', 30, 6)} dash c={C.slate} w={4} o={1 - 0.6 * S.lin('s2', 10)} /> : null}
      </svg>
      {S.on('1.4s', 12) && leave < 1 ? (() => {
        // the value travels along the delivery round
        const t = leave;
        const bx = Math.pow(1 - t, 3) * (hole.x + 100) + 3 * Math.pow(1 - t, 2) * t * (hole.x + 300) + 3 * (1 - t) * t * t * 1880 + t * t * t * 1860;
        const by = Math.pow(1 - t, 3) * (hole.y + 55) + 3 * Math.pow(1 - t, 2) * t * (hole.y - 80) + 3 * (1 - t) * t * t * (hole.y + 40) + t * t * t * (hole.y + 260);
        return <div style={{position: 'absolute', left: bx - 16, top: by - 28, ...mn(40, C.text, 700), opacity: 1 - t * 0.7}}>0</div>;
      })() : null}
      {S.on('1.4s') ? <div style={{position: 'absolute', left: 1690, top: 190, ...mn(24, C.slate, 700), opacity: S.lin('1.4s', 10, 20) * (1 - S.lin('s2', 10))}}>x_ref</div> : null}
      {card && gAway < 0.05 ? (
        <div style={{position: 'absolute', left: hole.x + 14, top: lerp(hole.y - 60, hole.y + 22, S.ease('1.4s', 14, 40)), width: CWd - 28, height: 64, background: '#f3efe6', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...tx(24, 800, '#7a3b2a'), lineHeight: 1.05, transform: 'rotate(-4deg)'}}>out for delivery</div>
      ) : null}
      {/* counter */}
      <div style={{position: 'absolute', left: GX - 60, top: GY + 2 * CHt + 30, width: 3 * CWd + 120, height: 30, background: '#6b5640', borderRadius: 6, boxShadow: '0 10px 20px rgba(0,0,0,0.5)'}} />
      {/* x_ref arrow into the hole */}
      <At at="1.4s" x={900} y={290}><Pill c={C.blue} s={26} mono>x_ref</Pill></At>
      <Svg><Arrow x1={1030} y1={312} x2={hole.x - 4} y2={hole.y + 40} at="1.4s" color={C.blue} w={5} /></Svg>
      {/* the ghost */}
      {S.on('6.7s') ? (
        <div style={{position: 'absolute', left: lerp(1500, 1640, gAway), top: lerp(560, 700, gAway), opacity: gIn * (1 - gAway)}}>
          <Ghost x={0} y={0} />
          {S.on('7.8s') && !S.on('15.1s') ? <div style={{position: 'absolute', left: -150, top: -30, padding: '4px 12px', borderRadius: 12, background: C.panel, border: `2px solid ${C.teal}`, ...mn(26, C.teal, 700)}}>x?</div> : null}
          {S.on('15.1s') ? <div style={{position: 'absolute', left: 60, top: 40, width: 150, height: 60, background: '#f3efe6', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...tx(24, 800, '#7a3b2a'), lineHeight: 1.05, transform: 'rotate(8deg)'}}>out for delivery</div> : null}
        </div>
      ) : null}
      <At at="6.7s" x={1440} y={680} out="15.1s"><div style={tx(24, 700, C.teal)}>proof code</div></At>
      <At at="1.4s" x={100} y={985}><Illus x={0} y={0} /></At>
      {/* after_borrow(x): an envelope slotted in behind the card */}
      {S.on('18.3s') ? <div style={{position: 'absolute', left: 0, top: lerp(-60, 0, S.ease('18.3s', 16)), opacity: S.lin('18.3s', 10)}}><Env x={hole.x + 30} y={hole.y + 14} w={140} /></div> : null}
      <At at="18.3s" x={hole.x - 90} y={GY + 2 * CHt + 74}><div style={mn(28, C.violet, 700)}>after_borrow(x)</div></At>
      <At at="22.5s" x={hole.x - 160} y={GY + 2 * CHt + 116} out="s3"><div style={tx(26, 700, C.text)}>the value once its borrows end</div></At>
      {/* 07c: before and after the write */}
      <CodeCard at="s3" x={100} y={250} w={760} s={26} gut lines={[
        {t: 'fn main() {', m: 'e'},
        {t: '    let mut x = 0;', m: 'e'},
        {t: '    let x_ref = &mut x;', m: 'e'},
        {t: '', m: ''},
        {t: '    assert(after_borrow(x) == 20);', m: 'p'},
        {t: '    *x_ref = 20;', m: 'e'},
        {t: '', m: ''},
        {t: '    assert(after_borrow(x) == 20);', m: 'p'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '25.7s', a: 5, b: 5, c: C.red}, {at: '28.6s', a: 8, b: 8, c: C.green}]} />
      <Mark x={780} y={420} s={44} kind="bad" at="25.7s" />
      <Mark x={780} y={533} s={44} at="28.6s" />
      {/* wired to final(x_ref) */}
      {S.on('31.9s') ? <div style={{opacity: env2}}><Env x={930} y={370} w={130} /><div style={{position: 'absolute', left: 900, top: 470, ...mn(26, C.violet, 700)}}>final(x_ref)</div></div> : null}
      <Svg><Wire d={`M1060,410 C1200,420 1260,330 ${hole.x + 30},${hole.y + 60}`} p={wireP} c={C.gold} w={6} /></Svg>
      <CodeCard at="s4" x={100} y={690} w={900} s={26} gut lines={[{t: 'assert(after_borrow(x) == *final(x_ref));', m: 'p'}]} />
      <Mark x={1020} y={700} s={44} at="37.0s" />
    </>
  );
};

// ---------------------------------------------------------------- F11 Your turn: a loop that runs once
/** S4-2: one drawn lap around the loop body, then the pause. */
export const F11: React.FC = () => {
  const S = useS();
  const lap = S.ease('4.6s', Math.round((9.9 - 4.6) * 30));
  // ellipse around the loop body (code lines 8..13)
  const cx = 470, cy = 642, rx = 380, ry = 150;
  const a0 = -Math.PI / 2, a1 = a0 + 2 * Math.PI * 0.985 * lap;
  const pts = Array.from({length: 60}, (_, i) => a0 + (a1 - a0) * i / 59).map(a => `${cx + rx * Math.cos(a)},${cy + ry * Math.sin(a)}`).join(' ');
  const hx = cx + rx * Math.cos(a1), hy = cy + ry * Math.sin(a1);
  return (
    <>
      <H color={C.amber}>Your turn: a loop that runs once</H>
      <CodeCard x={100} y={250} w={760} s={26} gut lines={[
        {t: 'fn loop_test() -> (r: u64)', m: 'e'},
        {t: '    ensures r == 30,', m: 's'},
        {t: '{', m: 'e'},
        {t: '    let mut a = 0;', m: 'e'},
        {t: '    let a_ref = &mut a;', m: 'e'},
        {t: '', m: ''},
        {t: '    loop', m: 'e'},
        {t: '        decreases 0nat', m: 's'},
        {t: '    {', m: 'e'},
        {t: '        *a_ref = 30;', m: 'e'},
        {t: '        return a;', m: 'e'},
        {t: '    }', m: 'e'},
        {t: '}', m: 'e'},
      ]} marks={[{at: '22.8s', line: 11, a: 8, b: 17, c: C.red}]} hl={[{at: 's2', a: 11, b: 11, c: C.red}]} />
      {lap > 0 ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <polyline points={pts} fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" />
          <circle cx={hx} cy={hy} r={9} fill={C.teal} />
          {lap >= 1 ? <text x={hx + 18} y={hy - 12} fill={C.teal} fontFamily="JetBrains Mono" fontWeight={700} fontSize={34}>1</text> : null}
        </svg>
      ) : null}
      <At at="4.6s" x={100} y={975}><Illus x={0} y={0} /></At>
      <CodeCard at="s1" x={1000} y={270} w={560} s={24} title={<Ttl>without the loop</Ttl>} gut lines={[
        {t: 'fn loop_test() -> (r: u64)', m: 'e'},
        {t: '    ensures r == 30,', m: 's'},
        {t: '{', m: 'e'},
        {t: '    let mut a = 0;', m: 'e'},
        {t: '    let a_ref = &mut a;', m: 'e'},
        {t: '    *a_ref = 30;', m: 'e'},
        {t: '    return a;', m: 'e'},
        {t: '}', m: 'e'},
      ]} />
      <Mark x={1490} y={330} s={52} at="12.1s" out="s2" />
      <Ask at="13.3s">With the loop, does it verify?</Ask>
      <Ring x={1760} y={160} />
      <Mark x={880} y={619} s={50} kind="bad" at="19.1s" />
      <Msg at="20.2s" x={1000} y={640} w={820} s={22} lines={[
        'error: postcondition not satisfied',
        ' 5 |     ensures r == 30,',
        '   |             ^^^^^^^ failed this postcondition',
        '...',
        '14 |         return a;',
        {t: '   |         -------- at this exit', at: '22.8s'},
        'verification results:: 2 verified, 1 errors',
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- F12 Why: the wire stops at the wall
/** S4-3: the wire between the two envelopes stops flat at the loop wall until the invariant cuts a gland. */
export const F12: React.FC = () => {
  const S = useS();
  const WX = 620, WY = 290, WW = 520, WH = 400, GY = 200;
  const toWall = S.ease('13.3s', 22);
  const gland = S.sp('24.0s', 0, {damping: 11});
  const thread = S.ease('28.6s', 22);
  const fray = S.on('13.3s', 22) && !S.on('28.6s');
  return (
    <>
      <H color={C.teal}>Why: the wire stops at the wall</H>
      <Wall x={WX} y={WY} w={WW} h={WH} at="2.2s" gy={GY} gland={S.on('24.0s') ? gland : 0} />
      <At at="2.2s" d={10} x={WX + 50} y={WY + 40}><div style={mn(30, C.text, 600)}>{'*a_ref = 30;\nreturn a;'}</div></At>
      <At at="17.0s" x={WX + 50} y={WY + 160}><div style={tx(28, 700, C.dim)}><span style={mn(28, C.blue, 700)}>a_ref</span>: some <span style={mn(28, C.blue, 700)}>&amp;mut</span></div></At>
      <At at="20.1s" x={WX + 50} y={WY + 240}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <span style={mn(32, C.text, 700)}>a</span>
          <div style={{width: 120, height: 80, borderRadius: 12, border: `3px solid ${thread >= 1 ? C.blue : C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(36, thread >= 1 ? C.text : C.amber, 800), background: rgba(thread >= 1 ? C.blue : C.amber, 0.12)}}>{thread >= 1 ? '30' : '?'}</div>
        </div>
      </At>
      {/* envelopes outside */}
      {S.on('5.2s') ? (
        <div style={{opacity: S.lin('5.2s', 10)}}>
          <Env x={180} y={330} w={150} label="after_borrow(a)" />
          <Env x={180} y={620} w={150} label="final(a_ref)" />
        </div>
      ) : null}
      <Svg>
        <Wire d="M255,478 L255,620" p={S.ease('8.6s', 16)} c={C.gold} w={6} />
        {S.on('13.3s') ? <Wire d={`M258,535 C450,535 520,${WY + GY} ${WX - 6},${WY + GY}`} p={toWall} c={C.gold} w={6} /> : null}
        {fray ? [-14, -5, 5, 14].map(d => <line key={d} x1={WX - 8} y1={WY + GY} x2={WX - 22} y2={WY + GY + d} stroke={C.gold} strokeWidth={3} />) : null}
        {S.on('28.6s') ? <Wire d={`M${WX - 6},${WY + GY} C${WX + 70},${WY + GY + 4} ${WX + 144},${WY + GY + 2} ${WX + 144},${WY + 236}`} p={thread} c={C.gold} w={6} /> : null}
      </Svg>
      <At at="24.0s" x={WX - 120} y={WY + GY - 80}><div style={tx(24, 700, C.gold)}>gland</div></At>
      <At at="2.2s" x={100} y={975}><Illus x={0} y={0} /></At>
      <CodeCard at="s2" x={560} y={740} w={760} s={22} gut lines={[
        {t: 'loop', m: 'e'},
        {t: '    invariant after_borrow(a) == *final(a_ref),', m: 's', at: '21.8s'},
        {t: '    decreases 0nat', m: 's'},
        {t: '{', m: 'e'},
        {t: '    *a_ref = 30;', m: 'e'},
        {t: '    return a;', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '21.8s', a: 2, b: 2}]} />
      <In at="30.2s" x={1200} y={330} w={640}><div style={{background: '#0b0c10', border: `2px solid ${rgba(C.green, 0.6)}`, borderRadius: 12, padding: '12px 18px'}}><Results v={3} e={0} s={22} /></div></In>
      <In at="31.8s" x={1200} y={440} w={560}><div style={tx(34, 800, C.gold)}>a loop forgets what you don't restate</div></In>
    </>
  );
};

// ---------------------------------------------------------------- F13 When is a borrow done?
/** S4-4: a reachability flood along the body from a cursor; once resolved, the envelope opens; a chain. */
export const F13: React.FC = () => {
  const S = useS();
  const PY = 400, X0 = 160, X1 = 1760, W1 = 720, W2 = 1180, EX = 1700;
  const curX = S.on('s2') ? lerp(925, 1420, S.ease('s2', 16)) : S.on('15.0s') ? lerp(400, 925, S.ease('15.0s', 16)) : 400;
  const curOn = S.on('s1');
  // the flood: from the start on "reachable", then from each cursor stop
  const flood = (() => {
    if (S.on('s2')) return {a: 1420, p: S.ease('s2', 24, 16), stop: EX};
    if (S.on('15.0s')) return {a: 925, p: S.ease('15.0s', 20, 16), stop: W2};
    if (S.on('s1')) return {a: 400, p: S.ease('s1', 20, 4), stop: W1};
    if (S.on('10.3s')) return {a: X0, p: S.ease('10.3s', 30), stop: EX};
    return null;
  })();
  const fx1 = flood ? lerp(flood.a, flood.stop, flood.p) : 0;
  const flash = (x: number) => flood && flood.stop === x && flood.p >= 1 && x !== EX;
  const link = (k: string) => S.sp(k);
  return (
    <>
      <H color={C.teal}>When is a borrow done?</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={X0} y1={PY} x2={X1} y2={PY} stroke={C.line} strokeWidth={10} strokeLinecap="round" />
        {flood && flood.p > 0 ? <line x1={flood.a} y1={PY} x2={fx1} y2={PY} stroke={rgba(C.teal, 0.55)} strokeWidth={34} strokeLinecap="round" /> : null}
        {[W1, W2].map(x => <rect key={x} x={x - 12} y={PY - 30} width={24} height={60} rx={6} fill={flash(x) ? C.gold : C.blue} />)}
        <rect x={EX - 6} y={PY - 40} width={12} height={80} fill={C.slate} />
      </svg>
      <div style={{position: 'absolute', left: W1 - 110, top: PY - 90, ...mn(28, C.text, 600)}}>*x_ref = 20</div>
      <div style={{position: 'absolute', left: W2 - 110, top: PY - 90, ...mn(28, C.text, 600)}}>*x_ref = 30</div>
      <div style={{position: 'absolute', left: EX - 30, top: PY - 90, ...tx(28, 700, C.slate)}}>exit</div>
      <div style={{position: 'absolute', left: X0 - 10, top: PY - 90, ...mn(28, C.dim, 600)}}>main</div>
      {curOn ? (
        <div style={{position: 'absolute', left: curX - 2, top: PY - 50, width: 4, height: 100, background: C.gold, opacity: S.lin('s1', 8)}}>
          <div style={{position: 'absolute', left: -150, top: 106, width: 300, textAlign: 'center', ...mn(22, C.gold, 600)}}>has_resolved(x_ref)?</div>
        </div>
      ) : null}
      <Mark x={400 - 27} y={PY + 100} s={54} kind="bad" at="13.9s" out="s3" />
      <Mark x={925 - 27} y={PY + 100} s={54} kind="bad" at="16.6s" out="s3" />
      <Mark x={1420 - 27} y={PY + 100} s={54} at="19.0s" out="s3" />
      <At at="10.3s" x={100} y={985}><Illus x={0} y={0} /></At>
      {/* rule card and the envelope at the cursor */}
      <In at="s3" x={160} y={560} w={760}>
        <div style={{padding: '14px 22px', borderRadius: 14, background: C.panel, border: `2px solid ${C.teal}`, ...mn(30, C.text, 600)}}>has_resolved(r) ==&gt; *r == *final(r)</div>
      </In>
      {S.on('s3') ? <div style={{opacity: S.lin('s3', 10)}}><Env x={1350} y={600} w={150} open={S.ease('25.6s', 18)} val="30" label="final(x_ref)" /></div> : null}
      {/* the chain */}
      {[['29.6s', 'after_borrow(x) == *final(x_ref)'], ['33.6s', '== *x_ref'], ['34.9s', '== 30']].map(([k, t], i) => S.on(k) ? (
        <div key={k} style={{position: 'absolute', left: [160, 790, 1110][i], top: 790, opacity: Math.min(1, link(k) * 1.5), transform: `translateY(${(1 - link(k)) * 24}px)`}}>
          <div style={{padding: '12px 22px', borderRadius: 40, border: `5px solid ${C.gold}`, background: rgba(C.gold, 0.08), ...mn(28, C.text, 700)}}>{t}</div>
        </div>
      ) : null)}
      {S.on('29.6s') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {S.on('33.6s') ? <line x1={752} y1={822} x2={790} y2={822} stroke={C.gold} strokeWidth={6} /> : null}
        {S.on('34.9s') ? <line x1={1050} y1={822} x2={1110} y2={822} stroke={C.gold} strokeWidth={6} /> : null}
      </svg> : null}
      <At at="35.5s" x={1340} y={796}><div style={{...mn(30, C.green, 700)}}>⇒ x == 30</div></At>
      <Mark x={1560} y={790} s={50} at="35.5s" />
      <Cap at="38.8s" y={930} c={C.dim} s={30}>a pair or a Vec is resolved when every borrow inside is</Cap>
    </>
  );
};
