// Scenes for section 6: Faults and the safe state (S6-1 … S6-4)
import React from 'react';
import {saturation} from '@remotion/effects/saturation';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Bug, EvCard, Rig, RRow, Verdict, lerp, clamp01, bump, mix, txt} from '../motifs';

// ------------------------------------------------------------ S6-1: before-ghosts that coincide in the untouched columns
const PCOL = [{n: 'part0', c: C.sky}, {n: 'part1', c: C.sand}, {n: 'part2', c: C.rose}];
const Contents: React.FC<{x: number; c: string; ghost?: boolean; jobs?: number; flagDrop?: number; S: any}> = ({x, c, ghost, jobs = 1, flagDrop = 0, S}) => {
  const st = (k: string) => ghost ? 1 : S.lin(k, 8);
  const fill = ghost ? 'none' : rgba(c, 0.6);
  const sk = ghost ? rgba(C.text, 0.55) : c;
  const sw = ghost ? 2 : 0;
  const dash = ghost ? '6 5' : undefined;
  return (
    <g>
      {S.on('3.60s') ? <g opacity={st('3.60s')}>
        <rect x={x + 30} y={420} width={220 * jobs} height={44} rx={6} fill={fill} stroke={sk} strokeWidth={sw} strokeDasharray={dash} />
        <rect x={x + 270} y={420} width={150 * jobs} height={44} rx={6} fill={fill} stroke={sk} strokeWidth={sw} strokeDasharray={dash} />
      </g> : null}
      {S.on('4.32s') ? <g opacity={st('4.32s')} transform={`translate(0,${flagDrop * 40})`}>
        {[0, 1].map(i => <g key={i}><line x1={x + 50 + i * 80} y1={540} x2={x + 50 + i * 80} y2={490} stroke={sk} strokeWidth={3} strokeDasharray={dash} /><path d={`M${x + 50 + i * 80},490 l40,10 l-40,10 Z`} fill={fill} stroke={sk} strokeWidth={sw} strokeDasharray={dash} /></g>)}
      </g> : null}
      {S.on('5.12s') ? <g opacity={st('5.12s')}>
        <rect x={x + 30} y={580} width={420} height={26} rx={6} fill="none" stroke={ghost ? 'none' : rgba(C.amber, 0.6)} strokeWidth={2} />
        <rect x={x + 30} y={580} width={270} height={26} rx={6} fill={ghost ? 'none' : rgba(C.amber, 0.7)} stroke={ghost ? rgba(C.text, 0.55) : 'none'} strokeWidth={sw} strokeDasharray={dash} />
      </g> : null}
      {S.on('6.16s') ? <g opacity={st('6.16s')}>
        {Array.from({length: 6}, (_, i) => <rect key={i} x={x + 30 + i * 70} y={640} width={56} height={56} rx={8} fill={ghost ? 'none' : rgba(C.panel2, 1)} stroke={ghost ? rgba(C.text, 0.55) : c} strokeWidth={2} strokeDasharray={dash} />)}
        {[1, 4].map(i => <circle key={i} cx={x + 58 + i * 70} cy={668} r={10} fill={ghost ? 'none' : C.amber} stroke={ghost ? rgba(C.text, 0.55) : 'none'} strokeWidth={sw} />)}
      </g> : null}
    </g>
  );
};
export const F28: React.FC = () => {
  const S = useS();
  const cx = (i: number) => 120 + i * 570;
  const resp = S.ease('13.28s', 20);
  return (
    <>
      <H color={C.copper}>Containment</H>
      <Svg>
        {PCOL.map((p, i) => S.on('1.52s', i * 3) ? (
          <g key={p.n} opacity={S.lin('1.52s', 8, i * 3)}>
            <rect x={cx(i)} y={340} width={520} height={390} rx={18} fill={rgba(p.c, 0.06)} stroke={p.c} strokeWidth={3} />
            <Tx x={cx(i) + 30} y={392} s={30} c={p.c} a="start" mono>{p.n}</Tx>
          </g>
        ) : null)}
        {PCOL.map((p, i) => <Contents key={p.n} x={cx(i)} c={p.c} S={S} jobs={i === 1 ? 1 - 0.85 * resp : 1} flagDrop={i === 1 ? resp : 0} />)}
        {S.on('8.64s') ? PCOL.map((p, i) => <g key={'g' + i} opacity={S.lin('8.64s', 8)}><Contents x={cx(i)} c={p.c} S={S} ghost /></g>) : null}
        {S.on('8.64s') ? <g opacity={S.lin('8.64s', 6)} transform={`translate(${cx(1) + 460},380)`}>
          {[0, 45, 90, 135].map(a => <line key={a} x1={-22 * Math.cos(a * Math.PI / 180)} y1={-22 * Math.sin(a * Math.PI / 180)} x2={22 * Math.cos(a * Math.PI / 180)} y2={22 * Math.sin(a * Math.PI / 180)} stroke={C.red} strokeWidth={5} strokeLinecap="round" />)}
        </g> : null}
        {S.on('25.36s') ? [0, 2].map(i => <rect key={i} x={cx(i) - 6} y={334} width={532} height={402} rx={22} fill="none" stroke={C.green} strokeWidth={3} opacity={S.lin('25.36s', 8)} />) : null}
      </Svg>
      {S.on('21.28s') ? [0, 2].map(i => <div key={i} style={{position: 'absolute', left: cx(i) + 440, top: 352, opacity: S.lin(S.on('25.36s') ? '25.36s' : '21.28s', 8), ...txt(44, 800, S.on('25.36s') ? C.green : C.dim, true)}}>=</div>) : null}
      <In at="11.12s" x={1100} y={232} w={720} h={86} from="down">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.copper}`, background: rgba(C.copper, 0.12), display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px'}}>
          <div style={{...txt(28, 800, C.text)}}>Health Monitor</div>
          <div style={{...txt(24, 600, C.text, true), background: C.bg, border: `1.5px solid ${C.copper}`, borderRadius: 8, padding: '2px 10px'}}><span style={{color: C.copper}}>1</span> record: part1 fault</div>
          {S.on('13.28s') ? <div style={{...txt(24, 600, C.text, true), opacity: S.lin('13.28s', 8)}}><span style={{color: C.copper}}>2</span> response</div> : null}
        </div>
      </In>
      <Lb at="8.64s" x={cx(1)} y={742} s={24} c={C.dim} wt={600}>faint outline: each column before the fault</Lb>
      <EvCard x={560} y={790} w={800} s={26} at="28.00s" ac="28.00s" ah="30.00s" aa="30.00s" file="32.20s" tray={9}
        claim="A response other than the safe state changes only its own Partition's Tasks." how={['verus', 'lean']} />
    </>
  );
};

// ------------------------------------------------------------ S6-2: the frame drained (saturation); events bounce off
const DOTS: [number, number][] = [[200, 300], [420, 860], [130, 640], [1500, 260], [1780, 520], [1250, 300], [160, 470], [300, 960], [700, 940], [1080, 700], [1420, 580], [1760, 340]];
const Picture: React.FC<{grey: boolean; S: any}> = ({grey, S}) => {
  const g = (c: string) => grey ? '#8a8d93' : c;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {PCOL.map((p, i) => <div key={p.n} style={{position: 'absolute', left: 560 + i * 140, top: 236, width: 120, height: 50, borderRadius: 10, background: rgba(g(p.c), 0.3), border: `2.5px solid ${g(p.c)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, C.text, true)}}>{p.n}</div>)}
      <div style={{position: 'absolute', left: 560, top: 320, width: 400, height: 230, boxSizing: 'border-box', borderRadius: 18, border: `4px solid ${g(C.copper)}`, background: rgba(g(C.copper), 0.14), padding: '16px 24px'}}>
        <div style={{...txt(34, 800, C.text)}}>Kernel{grey ? <span style={{color: C.dim, fontWeight: 600}}> · safe state</span> : null}</div>
        {S.on('5.52s') ? <div style={{marginTop: 14, opacity: S.lin('5.52s', 8)}}>
          <div style={{...txt(26, 600, C.text, true)}}>pending:&nbsp; <span style={{color: C.dim}}>—</span></div>
          <div style={{...txt(26, 600, C.text, true), marginTop: 8}}>deferred: <span style={{color: C.dim}}>—</span></div>
        </div> : null}
      </div>
      <div style={{position: 'absolute', left: 120, top: 640, opacity: 1 - S.lin('20.80s', 10), width: 380, height: 120, borderRadius: 14, background: rgba(g(C.amber), 0.2), border: `2.5px solid ${g(C.amber)}`, padding: '14px 18px', boxSizing: 'border-box', ...txt(26, 600, C.text)}}>deadline and Budget events</div>
    </div>
  );
};
export const F29: React.FC = () => {
  const S = useS();
  const fxOn = S.on('2.72s') && !S.on('4.22s');
  const grey = S.on('4.22s');
  const amt = clamp01(1 - S.lin('2.72s', 44));
  const bounce = (k: string, y: number) => {
    if (!S.on(k)) return null;
    const p = S.lin(k, 22);
    const x = p < 0.5 ? lerp(120, 548, p * 2) : lerp(548, 300, (p - 0.5) * 2);
    return <g opacity={1 - clamp01((p - 0.7) * 3)}><line x1={x - 60} y1={y} x2={x} y2={y} stroke={C.dim} strokeWidth={5} /><path d={`M${x + (p < 0.5 ? 12 : -12)},${y} l${p < 0.5 ? -18 : 18},-10 l0,20 Z`} fill={C.dim} /></g>;
  };
  const lastOut = S.lin('20.80s', 12);
  return (
    <>
      <H color={C.copper}>The safe state is really safe</H>
      <Fx w={1920} h={1080} effects={fxOn ? [saturation({amount: amt})] : []}><Picture grey={grey} S={S} /></Fx>
      {S.on('2.72s') ? <div style={{position: 'absolute', left: 30, top: 30, right: 30, bottom: 60, border: `5px solid ${C.copper}`, borderRadius: 26, opacity: S.lin('2.72s', 12)}} /> : null}
      <Svg>
        {bounce('8.36s', 390)}
        {bounce('8.88s', 450)}
        {S.on('12.08s') ? (() => { const p = S.ease('12.08s', 30); return <g><line x1={lerp(120, 1040, p) - 80} y1={510} x2={lerp(120, 1040, p)} y2={510} stroke={C.dim} strokeWidth={5} /><path d={`M${lerp(120, 1040, p) + 12},510 l-18,-10 l0,20 Z`} fill={C.dim} /></g>; })() : null}
        {/* any Kernel state at all, into the safe state */}
        {S.on('21.92s') ? DOTS.map(([x, y], i) => {
          const p = S.ease('21.92s', 16, i);
          const ax = 760, ay = 435;
          const dx = lerp(ax, x, p), dy = lerp(ay, y, p);
          const ar = S.ease('27.60s', 12, Math.min(i * 3, 36));
          return (
            <g key={i}>
              <circle cx={dx} cy={dy} r={14} fill="#8a8d93" stroke={C.text} strokeWidth={2} />
              {ar > 0 ? <line x1={dx} y1={dy} x2={lerp(dx, ax + (x - ax) * 0.28, ar)} y2={lerp(dy, ay + (y - ay) * 0.36, ar)} stroke={C.dim} strokeWidth={3} /> : null}
            </g>
          );
        }) : null}
      </Svg>
      <Lb at="10.80s" x={140} y={300} s={26} c={C.dim} wt={700} out="20.80s">no effect</Lb>
      <Lb at="12.08s" x={1060} y={490} s={26} c={C.dim} wt={700} out="20.80s">changes nothing</Lb>
      <In at="14.64s" x={1220} y={600} w={540} h={130} out="20.80s">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid #8a8d93`, background: rgba('#8a8d93', 0.12), padding: '16px 22px'}}>
          <div style={{...txt(30, 700, C.text, true)}}>serve_slot</div>
          <div style={{...txt(24, 600, C.dim)}}>two planted bugs, both caught</div>
        </div>
      </In>
      <Svg>
        {S.on('14.88s') && !S.on('20.80s') ? [0, 1].map(i => <Bug key={i} x={lerp(1900, 1520 + i * 110, S.ease('14.88s', 30, i * 6))} y={700} s={1} rot={-90} crossed={S.on('16.84s') ? S.lin('16.84s', 8, i * 4) : 0} />) : null}
      </Svg>
      <In at="19.12s" x={1080} y={750} w={780} out="20.80s">
        <div style={{...txt(26, 600, C.text, true), background: C.bg, border: `2px solid #8a8d93`, borderRadius: 10, padding: '8px 16px'}}>&amp;&amp;&amp; (self.safe_state ==&gt; self.no_release())</div>
      </In>
      <EvCard x={1080} y={830} w={780} s={24} at="19.12s" ac="19.12s" ah="19.12s" aa="19.12s" file="20.80s" tray={10} claim="Nothing is pending or deferred in the safe state; events there have no effect." how={['verus', 'lean', 'bugs']} />
      <Lb at="22.40s" x={1250} y={240} s={24} c={C.text} wt={700}>garbled log index</Lb>
      <Lb at="27.60s" x={1000} y={820} s={26} c={C.text} wt={600} w={820} wrap>from any Kernel state, the handlers of last resort reach the safe state</Lb>
      <Lb at="27.60s" d={8} x={1000} y={890} s={24} c={C.dim} wt={500} w={680} wrap it>like the device that fires a reserve parachute, whatever the jumper is doing</Lb>
      <Illus x={1000} y={970} t="illustration" at="27.60s" />
    </>
  );
};

// ------------------------------------------------------------ S6-3: a status word where each corruption lights one bit
const CASES: [string, number | null, string][] = [
  ['case 1 · CPUID', 8, '18.32s'], ['case 2 · priority bits 8 vs 3', 4, '19.60s'], ['case 3 · clock source', 10, '21.04s'], ['case 4 · PRIGROUP', 9, '23.04s'],
  ['case 11 · lazy FP stacking', 17, '24.00s'], ['case 12 · main stack below RAM', null, '27.44s'], ['unmutated', null, '29.68s'],
];
export const F30: React.FC = () => {
  const S = useS();
  let cur = -1;
  CASES.forEach((c, i) => { if (S.on(c[2])) cur = i; });
  const lit = cur >= 0 ? CASES[cur][1] : null;
  const bx = (b: number) => 1800 - b * 29;
  return (
    <>
      <H color={C.slate}>On the rig: corrupted boots</H>
      <Rig x={100} y={250} w={760} h={720} at="2.64s" cmd="--boot-checks">
        <div style={{padding: '14px 0'}}>
          {CASES.map(([t, b, k], i) => (
            <RRow key={t} at={k} k={t} v={b !== null ? `bit ${b}` : i === 5 ? 'HardFault' : 'RSK-OK'} c={i === cur ? (i === 6 ? C.green : C.red) : C.text} s={26} />
          ))}
          <div style={{padding: '28px 22px'}}><Verdict at="31.36s" date="2026-12-04" /></div>
        </div>
      </Rig>
      <Svg>
        <G at="5.36s">
          <rect x={1300} y={250} width={260} height={100} rx={12} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
          <Tx x={1430} y={310} s={28} c={C.text}>boot</Tx>
          <line x1={900} y1={300} x2={1300} y2={300} stroke={C.slate} strokeWidth={3} strokeDasharray="8 6" />
          <rect x={1020} y={272} width={120} height={56} rx={8} fill={C.bg} stroke={C.amber} strokeWidth={3} />
          <Tx x={1080} y={310} s={28} c={C.amber} mono>#{cur >= 0 && cur < 6 ? CASES[cur][0].split(' ')[1] : '0'}</Tx>
        </G>
        {S.on('7.44s') ? <Draw d="M1560,330 C1680,330 1680,230 1580,230 L1570,230" p={S.ease('7.44s', 16)} c={C.text} w={3} len={400} /> : null}
        <G at="8.88s">
          {Array.from({length: 32}, (_, b) => {
            const on = lit === b && S.f < (cur >= 0 ? S.at(CASES[cur][2]) + 30 : 0);
            return <rect key={b} x={bx(b)} y={560} width={26} height={60} rx={4} fill={on ? C.red : rgba(C.panel2, 1)} stroke={on ? C.red : C.line} strokeWidth={2} />;
          })}
          {[0, 8, 16, 24, 31].map(b => <Tx key={b} x={bx(b) + 13} y={650} s={22} c={C.dim} mono w={500}>{b}</Tx>)}
        </G>
        {lit !== null && cur >= 0 ? <Tx x={bx(lit) + 13} y={540} s={26} c={C.red} mono>bit {lit}</Tx> : null}
      </Svg>
      <Lb at="8.88s" x={830 + 100} y={680} s={24} c={C.dim} wt={600}>boot-check status word</Lb>
      <In at="12.44s" x={930} y={430} from="fade">
        <div style={{...txt(28, 700, C.text), border: `2px solid ${rgba(C.text, 0.5)}`, borderRadius: 12, padding: '8px 18px'}}>judge: safe state · exactly one bit · no Task released</div>
      </In>
      <In at="27.44s" x={930} y={760} out="29.68s"><Pill c={C.red} s={28}>HardFault (from a BusFault) · expected</Pill></In>
      <Lb at="29.68s" x={930} y={760} s={30} c={C.green} wt={700}>unmutated: the word stays dark, RSK-OK</Lb>
    </>
  );
};

// ------------------------------------------------------------ S6-4: recorded events dropping into an expected-order template
const FILL: [string, number][] = [['3.92s', 8], ['6.52s', 16], ['8.48s', 24], ['10.24s', 32], ['11.20s', 38], ['12.96s', 45]];
export const F31: React.FC = () => {
  const S = useS();
  let n = 0; let prevN = 0;
  FILL.forEach(([k, c], i) => { if (S.on(k)) { const p = S.lin(k, 18); n = Math.round(lerp(i ? FILL[i - 1][1] : 0, c, p)); } prevN = c; });
  const ticking = S.on('19.68s') ? clamp01((S.f - S.at('19.68s')) / (S.at('22.20s') - S.at('19.68s'))) : 0;
  return (
    <>
      <H color={C.slate}>On the rig: injected faults</H>
      <Rig x={100} y={250} w={480} h={380} at="1.76s" cmd="--response">
        <div style={{padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 14}}>
          {S.on('14.16s') ? <div style={{...txt(34, 800, C.text, true), opacity: S.lin('14.16s', 8)}}>45 / 45</div> : null}
          <div style={{...txt(24, 500, C.dim)}}>events, in the expected order</div>
          <Verdict at="16.80s" date="2026-11-29" />
        </div>
      </Rig>
      <div style={{position: 'absolute', left: 620, top: 260, width: 720}}>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
          {Array.from({length: 45}, (_, i) => (
            <div key={i} style={{width: 40, height: 40, borderRadius: 6, boxSizing: 'border-box', border: `2px solid ${i < n ? C.green : rgba(C.line, 1)}`, background: i < n ? rgba(C.green, 0.25) : 'transparent', opacity: S.lin('1.76s', 10, 4), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(20, 800, C.green)}}>{i < n ? '✓' : ''}</div>
          ))}
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16}}>
          {([['overrun', '3.92s'], ['touch memory', '6.52s'], ['overrun in a Critical Section', '8.48s'], ['restart', '10.24s'], ['stop', '11.20s'], ['safe state', '12.96s']] as [string, string][]).map(([t, k]) => S.on(k) ? <span key={t} style={{opacity: S.lin(k, 8)}}><Pill c={C.slate} s={22}>{t}</Pill></span> : null)}
        </div>
      </div>
      <Lb at="1.76s" d={6} x={620} y={220} s={24} c={C.dim} wt={600}>expected order: 45 slots</Lb>
      {/* part0 keeps running */}
      <In at="19.68s" x={1400} y={250} w={420} h={380} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.sky}`, background: rgba(C.sky, 0.08), padding: '16px 22px'}}>
          <div style={{...txt(30, 800, C.sky, true)}}>part0</div>
          {([['control', 190], ['echo', 63], ['sensor', 90]] as [string, number][]).map(([t, v]) => (
            <div key={t} style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, ...txt(30, 600, C.text, true)}}><span>{t}</span><span style={{fontWeight: 800}}>{Math.round(v * ticking)}</span></div>
          ))}
          {S.on('22.20s') ? <div style={{...txt(24, 600, C.green), marginTop: 12, opacity: S.lin('22.20s', 8)}}>control: expected 189–190</div> : null}
          {S.on('24.32s') ? <div style={{...txt(24, 600, C.dim), marginTop: 6, opacity: S.lin('24.32s', 8)}}>safe state at 1.9 s</div> : null}
        </div>
      </In>
      {/* the finding */}
      <In at="28.24s" x={100} y={680} w={1720} h={300} from="up">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${rgba(C.red, 0.7)}`, background: C.panel, padding: '16px 24px', position: 'relative'}}>
          <div style={{...txt(28, 800, C.text)}}>a real bug: a stacking fault left pending behind an entry that ended a Job</div>
          <svg width={900} height={160} style={{position: 'absolute', left: 24, top: 80}}>
            <line x1={0} y1={110} x2={880} y2={110} stroke={C.line} strokeWidth={3} />
            <rect x={60} y={70} width={380} height={40} rx={6} fill={rgba(C.sand, 0.7)} />
            <line x1={440} y1={130} x2={440} y2={30} stroke={C.copper} strokeWidth={5} />
            <text x={450} y={40} fill={C.copper} fontFamily={FONT} fontSize={24} fontWeight={700}>entry: Job ends</text>
            {S.on('30.16s') ? <g opacity={S.lin('30.16s', 8)}><rect x={480} y={74} width={34} height={34} rx={6} fill={C.red} /><text x={530} y={100} fill={C.red} fontFamily={FONT} fontSize={24} fontWeight={700}>stacking fault, still pending</text></g> : null}
          </svg>
          {S.on('33.04s') ? <div style={{position: 'absolute', left: 980, top: 100, display: 'flex', flexDirection: 'column', gap: 10, opacity: S.lin('33.04s', 8)}}>
            {['witness build 1', 'witness build 2'].map(w => <Pill key={w} c={C.slate} s={22}>{w}: safe state 0.86 ms after the stack violation</Pill>)}
          </div> : null}
          {S.on('36.24s') ? <div style={{position: 'absolute', right: 24, top: 16, opacity: S.lin('36.24s', 8)}}><Pill c={C.green} s={28}>fixed</Pill></div> : null}
        </div>
      </In>
    </>
  );
};
