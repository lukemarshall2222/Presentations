// Scenes for section 11: The deadline theorem (S11-1 … S11-6)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Lock, EvCard, Rig, RRow, Verdict, lerp, clamp01, bump, mix, txt} from '../motifs';

// ------------------------------------------------------------ S11-1: an iteration table that grows until two rows agree
export const F49: React.FC = () => {
  const S = useS();
  const ul = (k: string) => (S.on(k) ? S.lin(k, 8) : 0);
  const term = (t: string, k: string, c = C.amber) => (
    <span style={{borderBottom: `4px solid ${rgba(c, ul(k))}`, paddingBottom: 2}}>{t}</span>
  );
  const ceil = ul('13.20s');
  const rows: [string, string, string][] = [['1', 'w = 3', '16.56s'], ['2', 'w = 4', '17.52s'], ['3', 'w = 4', '17.92s']];
  const carry = S.on('22.24s') ? S.ease('22.24s', 16) : 0;
  return (
    <>
      <H color={C.amber}>The Analyzer</H>
      <In at="1.84s" x={100} y={250} w={260} h={90} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, C.text)}}>Analyzer</div>
      </In>
      {S.on('4.60s') ? (
        <div style={{position: 'absolute', left: 420, top: 262, opacity: S.lin('4.60s', 10), ...txt(44, 700, C.text, true)}}>
          w = {term('C', '5.92s')} + {term('B', '7.44s')} + {term('O', '8.88s')} + {term('Σ', '10.08s')} <span style={{color: ceil > 0 ? C.amber : C.text, background: rgba(C.amber, 0.15 * ceil), borderRadius: 8, padding: '0 6px'}}>⌈(w + J)/T⌉</span> · C
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 420, top: 340, display: 'flex', gap: 30}}>
        {([['its own work', '5.92s'], ['longest blocking', '7.44s'], ['Kernel overhead', '8.88s'], ['more urgent Tasks', '10.08s']] as [string, string][]).map(([t, k]) => S.on(k) ? <div key={t} style={{opacity: S.lin(k, 8), ...txt(24, 600, C.dim)}}>{t}</div> : null)}
      </div>
      <Lb at="13.20s" x={1100} y={390} s={24} c={C.amber} wt={700}>Releases that can land in the window</Lb>
      {/* the iteration table */}
      {S.on('15.92s') ? (
        <div style={{position: 'absolute', left: 420, top: 480, width: 340, opacity: S.lin('15.92s', 8), borderRadius: 12, border: `2px solid ${rgba(C.text, 0.4)}`, background: C.panel, padding: '8px 18px', boxSizing: 'border-box'}}>
          <div style={{display: 'flex', ...txt(24, 700, C.dim)}}><span style={{width: 110}}>round</span><span>w</span></div>
          {rows.map(([r, w, k]) => (
            <div key={r} style={{display: 'flex', height: 50, alignItems: 'center', opacity: S.on(k) ? S.lin(k, 6) : 0, ...txt(30, 700, C.text, true)}}><span style={{width: 110}}>{r}</span><span>{w}</span></div>
          ))}
        </div>
      ) : null}
      <Illus x={420} y={444} t="for example, in units of C" at="15.92s" />
      <Svg>
        {S.on('17.92s') ? <path d="M770,598 L790,598 L790,700 L770,700" fill="none" stroke={C.amber} strokeWidth={4} opacity={S.lin('17.92s', 8)} /> : null}
        {S.on('22.24s') ? <Arrow x1={1000} y1={640} x2={1000} y2={590 - 0 * carry} at="22.24s" color={C.amber} w={0} head={false} /> : null}
      </Svg>
      <Lb at="19.84s" x={810} y={630} s={26} c={C.amber} wt={700}>least fixed point</Lb>
      {S.on('22.24s') ? (
        <div style={{position: 'absolute', left: lerp(810, 420, carry), top: lerp(680, 760, carry), ...txt(28, 800, C.text), border: `3px solid ${C.amber}`, borderRadius: 12, padding: '6px 16px', background: rgba(C.amber, 0.14)}}>response-time bound R = 4</div>
      ) : null}
      <EvCard x={1060} y={480} w={760} s={26} at="23.28s" ac="23.28s" ah="23.92s" claim="The Analyzer computes the least fixed point; each term is as specified; the verdict follows." how={['verus', 'lean']} />
      <In at="29.76s" x={1060} y={730} from="up"><Pill c={C.green} s={26}>verdict: schedulable</Pill></In>
      <div style={{position: 'absolute', left: 1060, top: 810, display: 'flex', gap: 16}}>
        {([['JSON readers', '31.76s'], ['report text', '32.32s']] as [string, string][]).map(([t, k]) => S.on(k) ? (
          <div key={t} style={{opacity: S.lin(k, 8), width: 260, height: 60, boxSizing: 'border-box', borderRadius: 10, background: rgba(C.dim, 0.18), border: `2.5px solid ${S.on('33.60s') ? C.amber : C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.text)}}>{t}</div>
        ) : null)}
      </div>
      <Lb at="33.60s" x={1060} y={884} s={26} c={C.amber} wt={700}>tested, not proved</Lb>
    </>
  );
};

// ------------------------------------------------------------ S11-2: the pyramid's apex, with layers sliding in beneath it
const SLABS: [string, string, string][] = [
  ['l1', '16.32s', 'over an abstract run'],
  ['l2', '19.36s', "over the Kernel's extracted functions"],
  ['l3', '26.64s', 'over entries'],
  ['l4', '28.72s', "over a machine with the interrupt controller's pending bits"],
];
export const F50: React.FC = () => {
  const S = useS();
  const sy = (i: number) => 400 + i * 140;
  return (
    <>
      <H color={C.lean}>The deadline theorem, in layers</H>
      <In at="1.76s" x={560} y={236} w={700} h={120} from="down">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.text}`, background: rgba(C.text, 0.08), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.text)}}>
          <div style={{opacity: S.on('4.72s') ? S.lin('4.72s', 8) : 0}}>schedulable with bound R</div>
          <div style={{opacity: S.on('8.96s') ? S.lin('8.96s', 8) : 0}}>⇒ every Job finishes within R</div>
        </div>
      </In>
      {SLABS.map(([c, k, t], i) => {
        if (!S.on(k)) return null;
        const p = S.ease(k, 16);
        const w = 820 + i * 140;
        return (
          <div key={c} style={{position: 'absolute', left: 910 - w / 2 + (1 - p) * -300, top: sy(i), width: w, height: 124, opacity: p, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.lean}`, background: rgba(C.lean, 0.1 + i * 0.04), padding: '12px 22px'}}>
            <div style={{...txt(28, 700, C.text)}}>{t}</div>
            {i === 1 && S.on('22.16s') ? <div style={{opacity: S.lin('22.16s', 8), ...txt(22, 600, C.dim)}}>the compiled input check's answer in place of input hypotheses<div style={{fontFamily: MONO, color: C.lean}}>property18_kernel_checked</div></div> : null}
            {i === 3 && S.on('32.24s') ? <div style={{opacity: S.lin('32.24s', 8), ...txt(22, 600, C.lean, true)}}>property18_from_reset</div> : null}
          </div>
        );
      })}
      <Svg>
        <G at="12.00s">
          <line x1={1780} y1={410} x2={1780} y2={940} stroke={C.dim} strokeWidth={3} />
          <path d="M1770,920 L1780,945 L1790,920" fill={C.dim} />
        </G>
        {S.on('32.24s') ? <g opacity={S.lin('32.24s', 8)}>
          <rect x={910 - (820 + 420) / 2 - 22} y={sy(3) + 10} width={14} height={90} rx={4} fill={C.green} />
          <line x1={1550} y1={sy(3) + 55} x2={1770} y2={sy(3) + 55} stroke={C.green} strokeWidth={2} strokeDasharray="8 6" />
        </g> : null}
      </Svg>
      <Lb at="12.00s" x={1600} y={374} s={24} c={C.dim} wt={700} w={170} right>abstract</Lb>
      <Lb at="12.00s" x={1600} y={950} s={24} c={C.dim} wt={700} w={170} right>the machine</Lb>
      <Lb at="32.24s" x={160} y={sy(3) + 120} s={24} c={C.green} wt={700}>from reset</Lb>
      <Lb at="15.28s" x={100} y={250} s={26} c={C.lean} wt={700}>proved in Lean</Lb>
      <Lb at="8.96s" x={1300} y={250} s={22} c={C.dim} wt={600}>the design calls it Property 18</Lb>
    </>
  );
};

// ------------------------------------------------------------ S11-3: the theorem as a canopy held by four lines, and a line check
const TOPS: [number, number][] = [[600, 350], [840, 365], [1080, 365], [1320, 350]];
const ENDS: [number, number][] = [[640, 650], [850, 650], [1060, 650], [1270, 650]];
const LINE_K = ['4.28s', '7.28s', '9.84s', '13.68s'];
const LINE_T = ['arrivals within their jitter', 'no Job beyond its Budget', 'Kernel sections within measured bounds', 'the run follows the execution'];
export const F51: React.FC = () => {
  const S = useS();
  const spread = S.on('2.48s') ? S.ease('2.48s', 16) : 0;
  const sag = (S.on('27.36s') ? S.ease('27.36s', 14) : 0) * (S.on('33.92s') ? 1 - S.ease('33.92s', 14) : 1);
  const tops = TOPS.map(([x, y], i) => [x, y + (i === 3 ? sag * 60 : 0)] as [number, number]);
  const bead = S.on('17.28s') ? clamp01((S.f - S.at('17.28s')) / (S.at('22.24s') - S.at('17.28s'))) : 0;
  const frayed = S.on('24.16s') && !S.on('29.36s');
  const along = S.on('29.36s');
  const amber = S.on('36.08s');
  const run = S.on('39.52s') ? S.ease('39.52s', 20) : 0;
  return (
    <>
      <H color={C.trust}>What it supposes</H>
      <Svg>
        {/* canopy */}
        <path d={`M${tops[0][0] - 40},${tops[0][1]} Q960,${lerp(330, 170, spread)} ${tops[3][0] + 40},${tops[3][1]} Q${tops[3][0] - 60},${tops[3][1] + 30} 960,${tops[1][1] + 20} Q${tops[0][0] + 60},${tops[0][1] + 30} ${tops[0][0] - 40},${tops[0][1]} Z`}
          fill={rgba(C.nylon, 0.12)} stroke={C.nylon} strokeWidth={3} opacity={S.lin('0.00s', 10)} />
        {[0, 1, 2, 3].map(i => {
          if (!S.on(LINE_K[i])) return null;
          if (i === 3 && along) {
            return <g key={i}>
              <Draw d={`M${tops[3][0]},${tops[3][1]} L${ENDS[3][0]},${ENDS[3][1]}`} p={S.ease('29.36s', 12)} c={C.green} w={4} len={400} />
              <Lock x={ENDS[3][0]} y={ENDS[3][1] + 16} s={1.1} o={S.lin('29.36s', 8, 8)} />
            </g>;
          }
          const p = S.ease(LINE_K[i], 12);
          const col = amber && i < 3 ? C.amber : C.nylon;
          return <g key={i}>
            <Draw d={`M${tops[i][0]},${tops[i][1]} L${ENDS[i][0]},${ENDS[i][1]}`} p={p} c={i === 3 && frayed ? C.red : col} w={3.5} len={400} />
            {i === 3 && frayed ? [-14, 0, 14].map(dx => <line key={dx} x1={ENDS[3][0]} y1={ENDS[3][1]} x2={ENDS[3][0] + dx} y2={ENDS[3][1] + 24} stroke={C.red} strokeWidth={3} />) : <Lock x={ENDS[i][0]} y={ENDS[i][1] + 16} s={1.1} o={p} />}
            {amber && i < 3 ? <line x1={ENDS[i][0]} y1={ENDS[i][1] + 40} x2={ENDS[i][0]} y2={lerp(ENDS[i][1] + 40, 890, run)} stroke={C.amber} strokeWidth={3.5} /> : null}
          </g>;
        })}
        {/* the line check's bead */}
        {S.on('17.28s') && !S.on('29.36s') ? (() => { const x = lerp(tops[3][0], ENDS[3][0], bead), y = lerp(tops[3][1], ENDS[3][1], bead); return <circle cx={x} cy={y} r={11} fill={C.text} stroke={C.bg} strokeWidth={3} />; })() : null}
        {/* the bench */}
        {S.on('39.52s') ? <g opacity={S.lin('39.52s', 10)}>
          <rect x={560} y={890} width={580} height={40} rx={8} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} />
        </g> : null}
      </Svg>
      <Illus x={1380} y={230} t="illustration: a canopy and its lines" at="2.48s" />
      <Lb at="0.00s" x={760} y={236} s={26} c={C.text} wt={700} out="2.48s">the deadline theorem</Lb>
      {LINE_T.map((t, i) => {
        const x = lerp(TOPS[i][0], ENDS[i][0], 0.4) + 18;
        return <Lb key={t} at={LINE_K[i]} x={x} y={440} s={24} c={i === 3 ? C.text : amber ? C.amber : C.text} wt={600} w={i === 3 ? 230 : 190} wrap out={i === 3 ? '29.36s' : undefined}>{t}{i === 3 ? <span style={{fontFamily: MONO, color: C.dim}}> (Follows)</span> : null}</Lb>;
      })}
      <Lb at="29.36s" x={1330} y={440} s={24} c={C.green} wt={700} w={300} wrap><span style={{fontFamily: MONO}}>Along</span>: for a single execution</Lb>
      <Lb at="24.16s" x={1310} y={680} s={24} c={C.red} wt={700} w={480} wrap out="29.36s">holds for no all-sporadic configuration</Lb>
      <div style={{position: 'absolute', left: 1320, top: 690, display: 'flex', flexDirection: 'column', gap: 10}}>
        {['an entry that observes the time base', 'a Release followed by a dispatch'].map((t, i) => S.on('32.80s', i * 5) ? (
          <div key={t} style={{opacity: S.lin('32.80s', 8, i * 5)}}><Pill c={C.green} s={24}>{t}</Pill></div>
        ) : null)}
      </div>
      <Lb at="39.52s" x={600} y={940} s={26} c={C.slate} wt={700}>measured on the rig</Lb>
      <Lb at="36.08s" x={100} y={760} s={26} c={C.amber} wt={700} w={420} wrap>no time bound is proved anywhere</Lb>
    </>
  );
};

// ------------------------------------------------------------ S11-4: pause; the Budget line going slack for one Job, walls holding
export const F52: React.FC = () => {
  const S = useS();
  const BX = 1180, BY = 430, BW = 460, BH = 190;
  const run = S.on('15.55s') ? S.ease('15.55s', 24) : 0;
  const slack = S.on('22.11s') ? S.ease('22.11s', 14) : 0;
  const walls = S.on('24.07s') ? S.lin('24.07s', 10) : 0;
  return (
    <>
      <H color={C.amber}>Pause: when a Job needs more than its Budget</H>
      <Ring x={1760} y={190} />
      <In at="0.64s" x={100} y={260} w={900} h={330}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 20, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.08), padding: '28px 34px'}}>
          {([['The theorem supposes no Job', '1.44s'], ['needs more than its Budget.', '3.12s'], ['So what happens on the real board', '5.44s'], ['when one does?', '7.20s']] as [string, string][]).map(([t, k]) => S.on(k) ? (
            <div key={t} style={{...txt(42, 700, C.text), opacity: S.lin(k, 8), marginBottom: 10}}>{t}</div>
          ) : null)}
        </div>
      </In>
      {/* the answer */}
      {S.on('15.55s') ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, boxSizing: 'border-box', borderRadius: 16, border: `${3 + 2 * walls}px solid ${mix(C.sand, C.green, walls)}`, background: rgba(C.sand, 0.08), opacity: S.lin('15.55s', 8)}}>
          <div style={{position: 'absolute', left: 16, top: 10, ...txt(26, 700, C.sand, true)}}>a Partition</div>
          <div style={{position: 'absolute', left: 20, top: 90, width: 280 * run + 20, height: 36, borderRadius: 6, background: rgba(C.sand, 0.6)}} />
          <div style={{position: 'absolute', left: 230, top: 74, width: 4, height: 66, background: C.text}} />
          <div style={{position: 'absolute', left: 196, top: 144, ...txt(22, 600, C.dim)}}>Budget</div>
          {run >= 1 ? <div style={{position: 'absolute', left: 330, top: 92, ...txt(24, 800, C.red)}}>overrun</div> : null}
        </div>
      ) : null}
      <Svg>
        {S.on('17.15s') ? <Arrow x1={BX + BW + 60} y1={BY + 30} x2={BX + BW - 120} y2={BY + 50} at="17.15s" color={C.copper} w={4} /> : null}
        {/* small canopy with the Budget line slack */}
        {S.on('22.11s') ? <g opacity={S.lin('22.11s', 8)}>
          <path d={`M${BX + 120},${BY - 70} Q${BX + 230},${BY - 140} ${BX + 340},${BY - 70} Z`} fill={rgba(C.nylon, 0.12)} stroke={C.nylon} strokeWidth={2.5} />
          <line x1={BX + 140} y1={BY - 72} x2={BX + 160} y2={BY} stroke={C.nylon} strokeWidth={2.5} />
          <path d={`M${BX + 320},${BY - 72} Q${BX + 300 + 40 * slack},${BY - 36 + 30 * slack} ${BX + 300},${BY}`} fill="none" stroke={slack > 0.5 ? C.red : C.nylon} strokeWidth={2.5} />
        </g> : null}
      </Svg>
      <Lb at="17.15s" x={BX + BW - 20} y={BY - 50} s={24} c={C.copper} wt={700}>response</Lb>
      <Lb at="22.11s" x={BX - 160} y={BY - 110} s={24} c={C.red} wt={700}>not covered</Lb>
      <div style={{position: 'absolute', left: BX, top: BY + BH + 20, display: 'flex', flexDirection: 'column', gap: 8}}>
        {['proved: overrun reported once', 'proved: the response stays in its Partition'].map((t, i) => S.on('19.95s', i * 5) ? <div key={t} style={{opacity: S.lin('19.95s', 8, i * 5)}}><Pill c={C.green} s={24}>{t}</Pill></div> : null)}
      </div>
      {S.on('15.55s') ? [[BX - 120, C.sky], [BX + BW - 120, C.rose]].map(([x, c]) => (
        <div key={c as string} style={{position: 'absolute', left: x as number, top: 800, width: 240, height: 100, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${c}`, background: rgba(c as string, 0.08), opacity: S.lin('15.55s', 8), padding: '10px 16px', ...txt(24, 700, c as string)}}>a neighbour</div>
      )) : null}
      <Lb at="24.07s" x={100} y={660} s={28} c={C.green} wt={700} w={900} wrap>the containment proofs keep it inside its Partition</Lb>
      <In at="29.07s" x={100} y={760} from="left"><Pill c={C.slate} s={26}>next, on the rig: stress →</Pill></In>
    </>
  );
};

// ------------------------------------------------------------ S11-5: a copper wall between rows that burn and a row that runs steady
export const F53: React.FC = () => {
  const S = useS();
  const LX = 420, LW = 980;
  const ROWS = [{t: 'pulse', y: 310}, {t: 'part1.log', y: 380}, {t: 'part2.sampler', y: 450}, {t: 'part0', y: 560}];
  const ov = S.on('4.96s') ? S.ease('4.96s', 20) : 0;
  const storm = S.on('7.20s');
  const cut = S.on('28.36s');
  const fail = S.on('33.76s');
  return (
    <>
      <H color={C.slate}>On the rig: stress</H>
      <Rig x={100} y={236} w={1720} h={760} at="2.32s" cmd="--stress"><div /></Rig>
      {ROWS.map(r => <Lb key={r.t} at="2.32s" d={6} x={130} y={r.y - 4} s={24} c={r.t === 'part0' ? C.sky : r.t === 'pulse' ? C.dim : C.text} wt={700} mono>{r.t}</Lb>)}
      <Svg>
        {/* upper rows: Jobs overrunning their Budgets */}
        {S.on('2.32s') ? [1, 2].map(ri => (
          <g key={ri}>
            {Array.from({length: 5}, (_, j) => {
              const x = LX + j * 200, bw = 80;
              return <g key={j}>
                <rect x={x} y={ROWS[ri].y} width={bw + 70 * ov} height={30} rx={4} fill={rgba(C.text, 0.35)} />
                <line x1={x + bw} y1={ROWS[ri].y - 6} x2={x + bw} y2={ROWS[ri].y + 36} stroke={C.text} strokeWidth={2} />
                {ov > 0.9 ? <path d={`M${x + bw + 70},${ROWS[ri].y - 4} l0,-22 l18,7 l-18,7`} fill={C.red} stroke={C.red} strokeWidth={2} /> : null}
              </g>;
            })}
          </g>
        )) : null}
        {/* the storm on the pulse lane */}
        {storm ? Array.from({length: 60}, (_, i) => {
          const x = LX + (i * 16.3) % LW;
          const fallp = clamp01((S.f - S.at('7.20s') - i * 0.6) / 10);
          const accepted = cut && i % 6 === 0;
          return <line key={i} x1={x} y1={lerp(250, 300, fallp)} x2={x} y2={lerp(250, 300, fallp) + 26} stroke={accepted ? C.green : rgba(C.amber, cut ? 0.35 : 0.9)} strokeWidth={accepted ? 4 : 2.5} opacity={fallp} />;
        }) : null}
        {/* the copper wall */}
        <G at="2.32s" d={10}><rect x={LX - 20} y={508} width={LW + 40} height={12} rx={4} fill={C.copper} /></G>
        {/* part0: steady */}
        {S.on('2.32s') ? Array.from({length: 12}, (_, j) => <rect key={j} x={LX + j * 83} y={ROWS[3].y} width={36} height={30} rx={4} fill={rgba(C.sky, 0.7)} />) : null}
        {S.on('42.64s') ? <rect x={LX - 30} y={ROWS[3].y - 16} width={LW + 60} height={62} rx={10} fill="none" stroke={C.green} strokeWidth={4} opacity={S.lin('42.64s', 8)} /> : null}
        {fail ? <rect x={LX - 30} y={ROWS[1].y - 14} width={LW + 60} height={110} rx={10} fill={rgba(C.red, 0.08)} stroke={rgba(C.red, 0.6)} strokeWidth={3} opacity={S.lin('33.76s', 8)} /> : null}
        {/* control's longest response against its WCRT */}
        {S.on('20.40s') ? <g opacity={S.lin('20.40s', 8)}>
          <line x1={LX} y1={700} x2={LX + LW} y2={700} stroke={C.dim} strokeWidth={3} />
          <circle cx={LX + LW * 0.767 / 9} cy={700} r={10} fill={C.sky} />
        </g> : null}
        {S.on('24.08s') ? <line x1={LX + LW * 8.717 / 9} y1={670} x2={LX + LW * 8.717 / 9} y2={730} stroke={C.text} strokeWidth={4} opacity={S.lin('24.08s', 8)} /> : null}
      </Svg>
      <Lb at="18.28s" x={130} y={636} s={26} c={C.text} wt={700}>control · 366,000 Jobs</Lb>
      <Lb at="20.40s" x={LX + 30} y={716} s={24} c={C.sky} wt={700} mono>longest 0.767 ms</Lb>
      <Lb at="24.08s" x={LX + LW * 8.717 / 9 - 200} y={628} s={24} c={C.text} wt={700} mono>WCRT 8.717 ms</Lb>
      <Lb at="28.36s" x={130} y={770} s={24} c={C.green} wt={700}>storm cut to one intake per window: 242,850 of at most 244,001</Lb>
      <Lb at="29.84s" x={130} y={816} s={24} c={C.text} wt={600} mono>intake ≤ 2,296 / 2,600 · lag 10,708 / 12,500 · hold 7,450 / 11,000 cycles</Lb>
      <div style={{position: 'absolute', left: 130, top: 870, display: 'flex', gap: 60}}>
        {S.on('29.84s') ? ['short 180 s', 'hour 3,660 s'].map(t => (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('29.84s', 8)}}><span style={{...txt(24, 600, C.dim, true)}}>{t}</span><Verdict at="29.84s" date="2026-12-04" s={30} /></div>
        )) : null}
      </div>
      <Lb at="33.76s" x={1440} y={300} s={26} c={'#d99a9a'} wt={700}>Analyzer: FAIL, by design</Lb>
      <Lb at="40.20s" x={1440} y={372} s={24} c={C.red} wt={700}>not schedulable</Lb>
      <Lb at="40.20s" x={1440} y={442} s={24} c={C.red} wt={700}>not schedulable</Lb>
      <In at="45.28s" x={1440} y={552} from="pop"><Pill c={C.green} s={26}>15 % margin</Pill></In>
    </>
  );
};

// ------------------------------------------------------------ S11-6: two accounts for the same loop, one swollen by entries
export const F54: React.FC = () => {
  const S = useS();
  const plain = S.on('22.80s');
  const over = S.on('24.72s') ? S.ease('24.72s', 14) : 0;
  const AX0 = 1060, AW = 520;
  const acc = S.on('18.92s') ? S.ease('18.92s', 16) : 0;
  const slices = S.on('29.68s');
  const lift = S.on('37.60s') ? S.ease('37.60s', 16) : 0;
  return (
    <>
      <H color={C.slate}>On the rig: the numbers the theorem takes</H>
      <Rig x={100} y={236} w={800} h={420} at="3.68s" cmd="measurement configuration">
        <div style={{padding: '14px 22px'}}>
          <RRow at="4.80s" k="Releases" v="40,495" />
          <RRow at="7.20s" k="largest lag" v="5,964 cycles · 93.2 µs" />
          <RRow at="9.88s" k="hold" v="5,784 cycles · 90.4 µs" />
          <RRow at="10.48s" k="pulses answered" v="9,999 of 9,999 · median 110 µs" />
          <div style={{marginTop: 18}}><Verdict at="10.48s" date="2026-12-04" /></div>
        </div>
      </Rig>
      <Svg>
        <Arrow x1={500} y1={666} x2={500} y2={740} at="10.48s" color={C.trust} w={4} />
        {S.on('10.48s') ? <Lock x={500} y={770} s={1.3} o={S.lin('10.48s', 8, 6)} /> : null}
      </Svg>
      <Lb at="10.48s" d={6} x={540} y={754} s={24} c={C.trust} wt={700}>the theorem's hypothesis 3</Lb>
      <Rig x={980} y={236} w={840} h={560} at="11.60s" cmd="--cycles" from="fade"><div /></Rig>
      {/* two lanes running the same loop */}
      <Svg>
        {[0, 1].map(i => S.on('15.68s') ? (
          <g key={i} opacity={S.lin('15.68s', 8)}>
            {i === 1 && S.on('17.52s') ? <>
              <rect x={AX0} y={340 + i * 160} width={200} height={40} rx={6} fill={rgba(C.sky, 0.6)} />
              <rect x={AX0 + 210} y={322 + i * 160} width={90} height={28} rx={6} fill={rgba(C.copper, 0.8)} />
              <rect x={AX0 + 310} y={340 + i * 160} width={210} height={40} rx={6} fill={rgba(C.sky, 0.6)} />
            </> : <rect x={AX0} y={340 + i * 160} width={420} height={40} rx={6} fill={rgba(C.sky, 0.6)} />}
            <path d={`M${AX0 + 560},${360 + i * 160} m-22,0 a22,22 0 1,1 44,0 a22,22 0 1,1 -44,0`} fill="none" stroke={C.text} strokeWidth={3} />
            <path d={`M${AX0 + 582},${354 + i * 160} l6,10 l8,-8`} fill="none" stroke={C.text} strokeWidth={3} />
            {/* account bar */}
            <rect x={AX0} y={400 + i * 160} width={AW * 0.8 * acc + (i === 1 ? (plain ? 0.14 : 0.05) * AW * over + (plain ? 0 : 0.04 * AW * acc) : 0)} height={22} rx={4} fill={i === 1 && plain && over > 0.5 ? C.red : C.slate} />
            {i === 1 && slices ? Array.from({length: 4}, (_, s) => <rect key={s} x={AX0 + AW * 0.8 + s * (AW * 0.14 / 4) + 2} y={398 + i * 160 - (s === 0 ? 120 * lift : 0)} width={AW * 0.14 / 4 - 4} height={26} rx={3} fill={C.copper} opacity={s === 0 && lift > 0.9 ? 0 : 1} />) : null}
          </g>
        ) : null)}
      </Svg>
      <Lb at="15.68s" x={AX0 + 610} y={344} s={22} c={C.dim} wt={600}>same loop</Lb>
      <Lb at="17.52s" x={AX0 + 200} y={444} s={22} c={C.copper} wt={600}>a higher Job</Lb>
      <Lb at="18.92s" x={AX0} y={590} s={24} c={C.dim} wt={600}>account bars</Lb>
      <div style={{position: 'absolute', left: AX0, top: 290, display: 'flex', gap: 10}}>
        {S.on('20.76s') ? ['FP', 'plain'].map(t => <div key={t} style={{borderRadius: 8, padding: '2px 14px', border: `2px solid ${C.slate}`, background: (t === 'plain') === plain ? rgba(C.slate, 0.4) : 'transparent', ...txt(24, 700, C.text, true)}}>{t}</div>) : null}
      </div>
      {S.on('20.76s') && !plain ? <Lb at="20.76s" x={AX0} y={640} s={26} c={C.green} wt={700} mono>10.86 % · limit 15 % ✓</Lb> : null}
      {S.on('24.72s') ? <Lb at="24.72s" x={AX0} y={640} s={26} c={C.red} wt={700} mono>12.14 % · limit 10 % · FAIL</Lb> : null}
      <Lb at="29.68s" x={AX0} y={690} s={24} c={C.copper} wt={700}>Kernel entries without a switch: ≈ 3,500–3,700 cycles each</Lb>
      {S.on('32.96s') ? <div style={{position: 'absolute', left: AX0, top: 742, display: 'flex', alignItems: 'center', gap: 10, opacity: S.lin('32.96s', 8)}}><div style={{width: 18, height: 18, borderRadius: 9, background: C.red}} /><div style={{...txt(24, 700, C.red)}}>open · recorded 2026-12-04</div></div> : null}
      <In at="35.04s" x={AX0 + 380} y={738} from="pop"><Pill c={C.slate} s={22}>change to the judgement queued</Pill></In>
      <In at="37.60s" x={980} y={850} from="up"><Pill c={C.copper} s={28} mono>Δ_entry: 2,837 cycles plain · 2,965 FP</Pill></In>
    </>
  );
};
