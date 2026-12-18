// S3 the futex: the waking roll (SVG), between a glance and sleep (lanes), four boxes on a slip (SVG),
// four numbered moments (lanes, pause), a glance or a walk (SVG ruler).
import React from 'react';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Tx, Lbl, Night, StoneWall, Cell, Roll, Desk, Slate, SysTab, Laptop, Prov, M, TH, MEAS, mix, cl01, sm, useUid} from '../world';
import {Illus, Note, Lanes, ThreadTag} from '../series';
import {Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom} from '../rustkit';
import * as code from '../code';

// ------------------------------------------------------------------ S0301 the waking roll (SVG)
export const S0301: React.FC = () => {
  const S = useS();
  const lit7 = S.on('wake', 12) ? S.lin('wake', 14, 12) : 1 - S.lin('wait', 14, 6);
  return <>
    <Night />
    <Sv>
      <StoneWall x={0} y={330} w={1040} h={560} seed="s31" />
      {[6, 7, 8].map((n, i) => <Cell key={n} x={210 + i * 290} y={480} w={160} h={300} n={n} slate={n === 7 ? '0' : ''} slateS={52} ring={n === 7 ? S.ease('nothing', 24) : 0}
        candle={{lit: n === 7 ? lit7 : 1, smoke: n === 7 ? S.lin('wait', 20, 20) * (1 - S.lin('wait', 30, 60)) : 0}} f={S.f} seed={n} />)}
      <rect x={1100} y={300} width={820} height={600} fill="#1d1510" />
      <Desk x={1150} y={800} w={680} />
      <Roll x={1210} y={320} w={560} rows={[5, 6, 7, 8, 9]} rowH={64} hl={S.on('wait') && !S.on('wake', 20) ? [2] : []}
        cards={S.on('wait') ? [{row: 2, t: 'main', c: TH.main, p: S.ease('wait', 16, 10), strike: S.ease('wake', 14, 4)}] : []} />
    </Sv>
    <div style={{position: 'absolute', left: 100, top: 124, display: 'flex', gap: 16, alignItems: 'center', opacity: S.lin('futex', 12)}}>
      <SysTab sys="linux" s={28} />
      <span style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.text}}>futex</span>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>fast user-space mutex · Linux, since 2003</span>
    </div>
    <Lbl x={100} y={190} s={30} wt={700} c={C.text} o={S.lin('atomic', 12)}>it works on one 32-bit atomic integer (<span style={{fontFamily: MONO, color: C.teal}}>AtomicU32</span>)</Lbl>
    <div style={{position: 'absolute', left: 100, top: 246, display: 'flex', gap: 40}}>
      <div style={{opacity: S.lin('wait', 12), fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.text}}>wait(&a, expected) <span style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>sleep</span></div>
      <div style={{opacity: S.lin('wake', 12), fontFamily: MONO, fontSize: 30, fontWeight: 600, color: C.text}}>wake(&a, n) <span style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>wake up to n</span></div>
    </div>
    <Lbl x={100} y={910} w={940} s={30} wt={700} c={C.gold} o={S.lin('nothing', 12, 14)}>the atomic holds nothing new: still 0</Lbl>
    <Lbl x={1100} y={920} w={720} s={30} wt={700} c={C.text} right o={S.lin('list', 12)}>the kernel remembers who waits on which address</Lbl>
    <Illus x={1640} y={124} />
  </>;
};

// ------------------------------------------------------------------ S0302 between a glance and sleep (lanes)
const LX = 100, LW = 1180;
export const S0302: React.FC = () => {
  const S = useS();
  const px = (t: number) => LX + 150 + (t / 10) * (LW - 150);
  // two steps: glance at 1, store at 2.2, wake at 3.0 (lost), card at 4.2
  const g = (t: number, d = 0) => S.on('between', d) ? cl01((S.f - S.at('between', d)) / 1) : 0;
  const tA = 'between';
  const wakeTravel = S.ease(tA, 18, 46), wakeFade = S.lin(tA, 14, 66);
  const one = S.on('one');
  const tally = Math.round(mix(0, 311, S.ease('two', 40)));
  void g;
  return <>
    <Night />
    <Lanes x={LX} y={170} w={LW} t1={10} rows={[{t: 'main', c: TH.main}, {t: 'spawned', c: TH.A}]} at="check"
      bars={[
        {row: 0, a: 0.4, b: 2.0, at: 'check', d: 6, t: 'glance: 0'},
        {row: 1, a: 2.3, b: 3.5, at: tA, d: 20, t: 'store 1', c: TH.A},
        {row: 1, a: 3.7, b: 4.7, at: tA, d: 36, t: 'wake', c: TH.A},
        {row: 0, a: 5.2, b: 9.8, at: tA, d: 84, t: 'asleep: its card is on the roll', ghost: true},
      ]}>
      <line x1={px(2.0)} y1={218} x2={px(5.2)} y2={218} stroke={C.red} strokeWidth={3} strokeDasharray="8 8" opacity={S.lin(tA, 10)} />
      <text x={px(3.6)} y={150} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.red} textAnchor="middle" opacity={S.lin(tA, 10)}>the gap between two steps</text>
    </Lanes>
    {/* the wake, travelling to the roll and finding row 7 empty */}
    <Sv>
      <Roll x={1380} y={176} w={440} rows={[7]} rowH={64} title="the roll"
        cards={S.on(tA, 84) ? [{row: 0, t: 'main', c: TH.main, p: S.ease(tA, 14, 84)}] : []} />
      {S.on(tA, 46) ? <g opacity={1 - wakeFade}>
        <circle cx={mix(px(4.7), 1560, wakeTravel)} cy={mix(314, 250, wakeTravel)} r={14} fill={TH.A} />
        <text x={1600} y={340} fontFamily={FONT} fontSize={26} fontWeight={700} fill={TH.A} opacity={S.lin(tA, 8, 60)}>no card: the wake is lost</text>
      </g> : null}
    </Sv>
    <div style={{position: 'absolute', left: 100, top: 420, opacity: S.lin('two', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>check, then sleep, as two steps:</div>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.red}}>170–311 <span style={{fontSize: 30, color: C.text}}>of 20,000 rounds slept through their wake-up</span></div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>ten runs · a separate test program, not the one that follows</div>
    </div>
    {/* one step */}
    <Lanes x={LX} y={600} w={LW} t1={10} rows={[{t: 'main', c: TH.main}, {t: 'spawned', c: TH.A}]} at="expected"
      bars={[
        {row: 0, a: 2.9, b: 5.1, at: 'expected', d: 10, t: 'glance + sleep'},
        {row: 1, a: 0.2, b: 1.4, at: 'expected', d: 30, t: 'store 1', c: TH.A},
        {row: 1, a: 1.5, b: 2.5, at: 'expected', d: 40, t: 'wake', c: TH.A},
        {row: 1, a: 5.5, b: 6.7, at: 'one', d: 0, t: 'store 1', c: TH.A, ghost: true},
        {row: 1, a: 6.8, b: 7.8, at: 'one', d: 10, t: 'wake', c: TH.A, ghost: true},
      ]}>
      <text x={px(4.0)} y={588} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.green} textAnchor="middle" opacity={S.lin('expected', 10, 40)}>before it: reads 1, doesn't sleep</text>
      <text x={px(6.65)} y={828} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.green} textAnchor="middle" opacity={S.lin('one', 10, 24)}>or after it: the wake finds the card</text>
    </Lanes>
    {one ? null : null}
    <div style={{position: 'absolute', left: 1380, top: 640, width: 440, opacity: S.lin('every', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>the futex way:</div>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.green}}>every round finished</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>all 20,000, every run</div>
    </div>
    <TerminalCard x={100} y={880} s={26} at="every" d={10} cmd="" rows={1} lines={[code.LOST_OUT]} title="Terminal · this laptop" />
    <Note x={1000} y={968} w={820} right at="two">{MEAS}</Note>
    <div style={{position: 'absolute', left: 1700, top: 920, opacity: S.lin('two', 12)}}><Laptop s={24} /></div>
    <Illus x={1640} y={116} />
  </>;
};

// ------------------------------------------------------------------ S0303 four boxes on a slip (SVG)
export const S0303: React.FC = () => {
  const S = useS();
  const isWake = S.on('wake');
  const g = rustGeom(100, 320, 26);
  const boxes: [string, string, string][] = isWake
    ? [['which call', 'futex', 'wake'], ['which slate', "the atomic's address", 'wake'], ['what', 'wake', 'wake'], ['how many', '1', 'one']]
    : [['which call', 'futex', 'wait'], ['which slate', "the atomic's address", 'address'], ['what', 'wait', 'op'], ['if it still reads', '0', 'value']];
  const slipIn = S.ease(0, 20, 10) * (isWake ? 1 : 1) ;
  const sw = isWake ? S.ease('wake', 16) : 1;
  const climb = isWake ? S.ease('one', 30, 16) : S.ease('notime', 30, 20) * (1 - S.lin('wake', 6));
  void g;
  return <>
    <Night />
    <RustCard code={code.FUTEX_CFG} x={100} y={120} s={26} at={0} d={4} border={SYS_LINUX} />
    {!isWake ? <RustCard code={code.FUTEX_WAIT} x={100} y={268} s={26} at={0} d={10} out="wake"
      hl={[{line: 4, at: 'wait'}, {line: 5, at: 'address'}, {line: 6, at: 'op'}, {line: 7, at: 'value'}, {line: 8, at: 'notime', color: C.red}]} /> : null}
    {isWake ? <RustCard code={code.FUTEX_WAKE} x={100} y={268} s={26} at="wake" d={6}
      hl={[{line: 4, at: 'wake', d: 10}, {line: 5, at: 'wake', d: 20}, {line: 6, at: 'wake', d: 30}, {line: 7, at: 'one'}]} /> : null}
    <Sv>
      <g opacity={slipIn} transform={`translate(1230,${236 - climb * 20}) rotate(${isWake ? 1.5 : -1.5})`}>
        <rect x={6} y={8} width={590} height={470} rx={6} fill="rgba(0,0,0,0.4)" />
        <rect width={590} height={470} rx={6} fill="#efe6cf" stroke="#b9a77d" strokeWidth={3} />
        <text x={295} y={50} fontFamily={HAND} fontSize={34} fontWeight={700} fill={M.ink} textAnchor="middle" opacity={sw}>a request: {isWake ? 'wake_one' : 'wait'}</text>
        {boxes.map(([k, v, cue], i) => { const p = S.ease(cue as any, 12, isWake && cue === 'wake' ? 10 + i * 10 : 0); return <g key={i + (isWake ? 'w' : 'a')} transform={`translate(24,${80 + i * 74})`}>
          <rect width={542} height={62} rx={6} fill="none" stroke={rgba(M.ink, 0.5)} strokeWidth={2} />
          <text x={14} y={40} fontFamily={FONT} fontSize={26} fontWeight={600} fill={rgba(M.ink, 0.75)}>{k}:</text>
          <text x={528} y={41} fontFamily={HAND} fontSize={32} fontWeight={700} fill={M.ink} textAnchor="end" opacity={p}>{v}</text>
        </g>; })}
        {!isWake ? <g transform="translate(24,376)">
          <rect width={542} height={62} rx={6} fill="none" stroke={rgba(M.ink, 0.5)} strokeWidth={2} />
          <text x={14} y={40} fontFamily={FONT} fontSize={26} fontWeight={600} fill={rgba(M.ink, 0.75)}>time limit:</text>
          <text x={528} y={41} fontFamily={HAND} fontSize={32} fontWeight={700} fill="#8a2c1c" textAnchor="end" opacity={S.lin('notime', 10)}>none</text>
          <line x1={150} y1={30} x2={150 + 260 * S.ease('notime', 12)} y2={34} stroke="#8a2c1c" strokeWidth={5} strokeLinecap="round" />
        </g> : null}
      </g>
      {/* the straight track, drawn small: the slip goes straight up to the kernel */}
      <g opacity={S.lin('notime', 12, 10)}>
        <path d="M1260,980 L1780,820" stroke="#6b5636" strokeWidth={16} strokeLinecap="round" />
        <path d="M1260,980 L1780,820" stroke={rgba(SYS_LINUX, 0.7)} strokeWidth={3} strokeDasharray="14 10" />
        <rect x={1740} y={770} width={70} height={56} rx={6} fill={M.stoneL} stroke={M.mortar} strokeWidth={2} />
        <rect x={1762} y={790} width={26} height={36} fill={M.halo} />
        <rect x={mix(1260, 1740, climb) - 18} y={mix(980, 832, climb) - 30} width={36} height={24} rx={3} fill="#efe6cf" stroke="#b9a77d" strokeWidth={2} />
        <text x={1250} y={940} fontFamily={FONT} fontSize={26} fontWeight={700} fill={SYS_LINUX} textAnchor="end">straight up the track</text>
        <text x={1810} y={760} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.gold} textAnchor="end">the kernel</text>
      </g>
    </Sv>
    <div style={{position: 'absolute', left: 860, top: 126, display: 'flex', gap: 12, alignItems: 'center'}}><SysTab sys="linux" s={26} /><span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, fontStyle: 'italic', color: C.dim}}>compiled for Linux x86-64, not run</span></div>
    <Note x={860} y={170} w={600}><span style={{fontFamily: MONO, fontStyle: 'normal'}}>libc::</span> as in the usual bindings</Note>
    <Illus x={1640} y={116} />
  </>;
};
const SYS_LINUX = '#7fbf7f';

// ------------------------------------------------------------------ S0304 four numbered moments (lanes, pause)
const MARK = ['①', '②', '③', '④'];
export const S0304: React.FC = () => {
  const S = useS();
  const g = rustGeom(100, 120, 26);
  const X0 = 1000, X1 = 1820, px = (t: number) => X0 + 150 + (t / 10) * (X1 - X0 - 150);
  const yM = 250, yS = 346;
  // before "before": the plain story. After: the race, with ① hanging between ③ and ④
  const k = S.ease('before', 24);
  const t3 = mix(1, 1.2, k), t4 = mix(1.8, 6, k), t1 = mix(7, 3.4, k), t2 = mix(7.6, 4.5, k);
  const drop = S.ease('no', 14);
  const lift = S.on('before') ? 70 * (1 - drop) * S.ease('before', 20, 10) : 0;
  const slate = S.on('no', 10) ? '1' : '0';
  const elapsed = S.on('waiting', 6) ? Math.min(3, (S.f - S.at('waiting', 6)) / 30) : 0;
  const done = S.on('waiting', 96);
  const mk = (n: number, t: number, y: number, c: string, dy = 0, o = 1) => <g key={n} opacity={o} transform={`translate(${px(t)},${y - dy})`}>
    <circle r={24} fill={C.bg} stroke={c} strokeWidth={4} /><text y={11} fontFamily={FONT} fontSize={32} fontWeight={800} fill={c} textAnchor="middle">{MARK[n]}</text></g>;
  return <>
    <Night />
    <RustCard code={code.FUTEX_MAIN} x={100} y={120} s={26} at={0} d={4}
      hl={[{line: 1, at: 'zero'}, {line: 5, at: 'store', out: 'loop'}, {line: 6, at: 'store', d: 8, out: 'loop'}, {line: 7, at: 'store', d: 16, out: 'loop'}, {line: 11, at: 'loop'}, {line: 12, at: 'loop', d: 8}]}>
      {[[6, 0], [7, 1], [11, 2], [12, 3]].map(([line, n]) => <div key={n} style={{position: 'absolute', left: 800, top: g.lineTop(line) - 120 + 2, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: n < 2 ? TH.A : TH.main}}>{MARK[n]}</div>)}
    </RustCard>
    <Note x={100} y={940} w={860}>wait and wake_one: three small functions that wrap the system's own wait and wake</Note>
    <Lanes x={X0} y={yM - 48} w={X1 - X0} t1={10} rows={[{t: 'main', c: TH.main}, {t: 'spawned', c: TH.A}]} at="store" s={26} />
    <Sv>
      {S.on('store') ? <rect x={px(0)} y={yS - 14} width={px(Math.min(t1, 7)) - px(0) - 30} height={28} rx={8} fill={rgba(TH.A, 0.25)} stroke={TH.A} strokeWidth={2} opacity={S.lin('store', 12) * (1 - k)} /> : null}
      {S.on('store') ? <text x={px(3)} y={yS + 50} fontFamily={FONT} fontSize={24} fontWeight={600} fill={TH.A} textAnchor="middle" opacity={S.lin('store', 12) * (1 - k)}>sleeps 3 s</text> : null}
      {S.on('loop') ? [mk(2, t3, yM, TH.main, 0, S.lin('loop', 10)), mk(3, t4, yM, TH.main, 0, S.lin('loop', 10, 6))] : null}
      {S.on('store') ? [mk(0, t1, yS, TH.A, lift, S.lin('store', 10, 6)), mk(1, t2, yS, TH.A, 0, S.lin('store', 10, 14))] : null}
      {S.on('before') ? <line x1={px(t1)} y1={yS - lift + 26} x2={px(t1)} y2={yS - 26} stroke={TH.A} strokeWidth={2} strokeDasharray="5 6" opacity={1 - drop} /> : null}
      {/* main's line after ④: straight on to Done! */}
      {S.on('returns') ? <><path d={`M${px(t4) + 26},${yM} L${px(9.6)},${yM}`} stroke={TH.main} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('returns', 24)} />
        <text x={px(t4)} y={yM - 44} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.green} textAnchor="middle" opacity={S.lin('returns', 10)}>reads 1, not 0: returns at once</text>
        <text x={px(9.7)} y={yM + 10} fontFamily={MONO} fontSize={26} fontWeight={700} fill={C.green} opacity={S.lin('returns', 10, 20)}>Done!</text></> : null}
      {/* main's cell: its slate and its candle, which never goes out */}
      <Cell x={1360} y={520} w={170} h={250} n={7} slate={slate} slateS={54} candle={{lit: 1}} f={S.f >= S.at('gap') && S.f < S.at('gap', 120) ? S.at('gap') : S.f} seed={7} />
    </Sv>
    <Lbl x={1000} y={140} w={820} s={28} wt={700} c={C.text} o={S.lin('before', 12, 10)}>say ① lands after ③, before ④</Lbl>
    <Ring x={1700} y={640} />
    <TerminalCard x={1000} y={812} w={400} s={26} at="waiting" cmd="" rows={2} title="Terminal · this laptop" lines={[{t: 'Waiting...', at: 'waiting', d: 4}, {t: 'Done!', at: 'waiting', d: 96}]} />
    {S.on('waiting', 6) ? <div style={{position: 'absolute', left: 1420, top: 880, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: done ? C.green : C.gold}}>{elapsed.toFixed(1)} s</div> : null}
    <div style={{position: 'absolute', left: 1620, top: 890, opacity: S.lin('waiting', 10)}}><Laptop s={24} /></div>
  </>;
};

// ------------------------------------------------------------------ S0305 a glance, or a walk (SVG ruler)
const COST: [React.ReactNode, string, string][] = [
  ['a relaxed load', '0.34–0.41 ns', 'load'],
  ['a function call', '0.76–0.83 ns', 'load'],
  [<><span style={{fontFamily: MONO}}>wake_one</span>, nobody waiting</>, '106–142 ns', 'wakecall'],
  [<><span style={{fontFamily: MONO}}>wait</span>, value already different</>, '143–211 ns', 'wakecall'],
  ['from wake to the sleeper running again', 'median 7–14 µs', 'keep'],
];
export const S0305: React.FC = () => {
  const S = useS();
  const R0 = 140, R1 = 1780, RY = 900, N = 300, step = (R1 - R0) / N;
  const walk = S.ease('wakecall', 50, 8);
  const keep = S.on('keep');
  const slateT = keep ? (S.on('keep', 50) ? '1' : '0') : S.on('marked') ? '−1' : '0';
  const note = keep ? (S.on('keep', 50) ? 'chalked 1: no walk' : 'awake') : S.on('marked') ? 'asleep' : '';
  const walkPath = S.on('marked') ? S.ease('marked', 40, 30) * (keep ? 0.25 : 1) : 0;
  return <>
    <Night />
    <div style={{position: 'absolute', left: 100, top: 124, width: 1000}}>
      {COST.map(([n, v, cue], i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', borderBottom: `2px solid ${rgba(C.line, 1)}`, padding: '6px 0', opacity: S.lin(cue, 12, (i % 2) * 10)}}>
        <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>{n}</span>
        <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: i < 2 ? C.green : i < 4 ? C.red : C.gold}}>{v}</span>
      </div>)}
    </div>
    <div style={{position: 'absolute', left: 100, top: 392, opacity: S.lin('load', 12), display: 'flex', gap: 12, alignItems: 'center'}}><Laptop s={24} /><span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, fontStyle: 'italic', color: C.dim}}>{MEAS}, eight runs</span></div>
    <Sv>
      {/* the slate, and the waker's walk to the inner office */}
      <Slate x={180} y={500} w={170} h={120} t={slateT} s={72} />
      <text x={265} y={665} fontFamily={HAND} fontSize={34} fontWeight={700} fill={M.chalk} textAnchor="middle">{note}</text>
      <rect x={1560} y={470} width={240} height={170} rx={10} fill="#2a1d14" stroke={M.oakD} strokeWidth={4} />
      <text x={1680} y={565} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.gold} textAnchor="middle">the kernel</text>
      {S.on('marked') ? <path d="M380,560 C700,470 1200,470 1550,555" stroke={keep ? C.dim : TH.B} strokeWidth={6} fill="none" strokeDasharray="14 12" pathLength={1000} strokeDashoffset={0}
        opacity={keep ? 1 - S.lin('keep', 10) : 1} style={{strokeDasharray: `${walkPath * 1000} 1000`}} /> : null}
      <text x={960} y={470} fontFamily={FONT} fontSize={28} fontWeight={700} fill={TH.B} textAnchor="middle" opacity={S.lin('marked', 12, 40) * (1 - S.lin('keep', 10))}>reads −1: asleep, so the waker walks</text>
      <text x={960} y={470} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.green} textAnchor="middle" opacity={S.lin('keep', 12, 50)}>reads 0: awake, so it chalks 1 and stays</text>
      {/* the ruler: one dot per relaxed load */}
      <line x1={R0} y1={RY} x2={R1} y2={RY} stroke={C.line} strokeWidth={3} opacity={S.lin('load', 12)} />
      <circle cx={R0} cy={RY} r={7} fill={C.green} opacity={S.lin('load', 12)} />
      <text x={R0} y={RY - 26} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.green} opacity={S.lin('load', 12)}>a glance: one dot, 0.35 ns</text>
      {Array.from({length: N}, (_, i) => i < walk * N ? <circle key={i} cx={R0 + (i + 0.5) * step} cy={RY + 40} r={2.4} fill={C.red} /> : null)}
      <text x={R1} y={RY + 92} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.red} textAnchor="end" opacity={S.lin('wakecall', 12, 40)}>a wake call with nobody to wake: about 300 dots</text>
    </Sv>
    <Lbl x={100} y={740} w={1700} s={30} wt={800} c={C.text} o={S.lin('keep', 12, 80)}>keep the state yourself; call the kernel only to sleep</Lbl>
    <Note x={100} y={790} w={1700} at="parking">thread parking on Linux: one atomic per thread, three states: 0 idle, 1 unparked first, −1 parked</Note>
    <Illus x={1640} y={116} />
  </>;
};
void Tx; void ThreadTag; void Prov; void sm; void useUid;
