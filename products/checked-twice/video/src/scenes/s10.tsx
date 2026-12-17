// Scenes for section 10: From declaration to binary (S10-1 … S10-5)
import React from 'react';
import {pattern} from '@remotion/effects/pattern';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Lock, EvCard, Rig, RRow, Verdict, BoardI, lerp, clamp01, bump, mix, txt} from '../motifs';

// ------------------------------------------------------------ S10-1: a time rounded toward the safe side
const OUTS: [string, string][] = [['priority bytes', '5.12s'], ['Ceilings', '6.32s'], ['region sizes', '7.24s'], ['times → ticks', '8.48s'], ['timer-slot plan', '10.80s'], ['lock stack capacity', '12.24s']];
const DeclCard: React.FC<{x: number; y: number; w?: number; at: string; o?: number; t?: string}> = ({x, y, w = 300, at, t = 'declaration'}) => (
  <In at={at} x={x} y={y} w={w} from="left">
    <div style={{boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.checkers}`, background: rgba(C.checkers, 0.1), padding: '12px 18px'}}>
      <div style={{...txt(28, 800, C.text)}}>{t}</div>
      {['Tasks', 'Partitions', 'Resources', 'Endpoints', 'times'].map(l => <div key={l} style={{...txt(24, 600, C.dim)}}>{l}</div>)}
    </div>
  </In>
);
export const F44: React.FC = () => {
  const S = useS();
  const open = S.on('14.32s') ? S.ease('14.32s', 14) : 0;
  const rd = S.on('16.16s') ? S.ease('16.16s', 18) : 0;
  const NX0 = 1240, NX1 = 1740, NY = 500; // number line: 2 .. 3 ticks
  const tr = S.on('18.16s') ? S.ease('18.16s', 18) : 0;
  return (
    <>
      <H color={C.checkers}>The Generator's arithmetic</H>
      <DeclCard x={100} y={280} at="1.52s" />
      <In at="2.88s" x={480} y={380} w={240} h={110} from="pop">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.text}`, background: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.text)}}>Generator</div>
      </In>
      <Svg>
        <Arrow x1={410} y1={435} x2={472} y2={435} at="2.88s" color={C.checkers} w={4} />
        {OUTS.map(([t, k], i) => <Arrow key={t} x1={728} y1={435} x2={800} y2={290 + i * 84} at={k} color={rgba(C.text, 0.6)} w={3} />)}
      </Svg>
      {OUTS.map(([t, k], i) => (
        <In key={t} at={k} x={810} y={262 + i * 84} w={320} h={60} from="left">
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${i === 3 && open > 0 ? C.amber : rgba(C.text, 0.5)}`, background: C.panel, display: 'flex', alignItems: 'center', padding: '0 16px', ...txt(26, 700, C.text)}}>{t}</div>
        </In>
      ))}
      {/* the working */}
      {S.on('14.32s') ? (
        <div style={{position: 'absolute', left: 1220, top: 250, opacity: open}}>
          <div style={{...txt(26, 600, C.text, true)}}>a time:      5 ms</div>
          <div style={{...txt(26, 600, C.text, true)}}>a tick:      2 ms</div>
          <div style={{...txt(26, 700, C.amber, true)}}>5 / 2 = 2.5 ticks</div>
        </div>
      ) : null}
      <Illus x={1220} y={214} t="for example" at="14.32s" />
      <Svg>
        {S.on('14.32s') ? <g opacity={open}>
          <line x1={NX0 - 30} y1={NY} x2={NX1 + 30} y2={NY} stroke={C.dim} strokeWidth={3} />
          {[NX0, NX1].map((x, i) => <g key={x}><line x1={x} y1={NY - 16} x2={x} y2={NY + 16} stroke={C.text} strokeWidth={4} /><Tx x={x} y={NY + 52} s={28} c={C.text} mono>{i ? '3' : '2'}</Tx></g>)}
          <circle cx={lerp((NX0 + NX1) / 2, NX1, rd)} cy={NY - 34 * bump(rd)} r={12} fill={C.amber} />
        </g> : null}
        {S.on('16.16s') ? <g opacity={S.lin('16.16s', 8)}>
          <path d={`M${NX1},${NY - 30} l0,-40`} stroke={C.green} strokeWidth={4} />
          <line x1={NX0 - 14} y1={NY - 64} x2={NX0 + 14} y2={NY - 36} stroke={C.red} strokeWidth={4} /><line x1={NX0 + 14} y1={NY - 64} x2={NX0 - 14} y2={NY - 36} stroke={C.red} strokeWidth={4} />
        </g> : null}
      </Svg>
      <Lb at="16.16s" x={NX1 - 120} y={NY - 120} s={24} c={C.green} wt={700}>safe direction</Lb>
      <Lb at="16.16s" x={NX0 - 40} y={NY - 120} s={24} c={C.red} wt={700}>never</Lb>
      {/* no truncation: a wide value lands whole */}
      {S.on('18.16s') ? (
        <div style={{position: 'absolute', left: 1220, top: 620, opacity: S.lin('18.16s', 8)}}>
          <div style={{...txt(24, 600, C.dim)}}>a wide value, into its field</div>
          <div style={{position: 'relative', marginTop: 10, width: 560, height: 64, borderRadius: 10, border: `3px solid ${C.text}`, boxSizing: 'border-box'}}>
            <div style={{position: 'absolute', left: 18, top: lerp(-70, 10, tr), ...txt(30, 700, C.amber, true)}}>4_294_967_295</div>
          </div>
          {tr >= 1 ? <div style={{marginTop: 8, ...txt(24, 700, C.green)}}>✓ no digits cut off</div> : null}
        </div>
      ) : null}
      <Lb at="20.76s" x={100} y={790} s={36} c={C.verus} wt={800} mono>327 verified</Lb>
      <EvCard x={480} y={790} w={680} s={26} at="20.76s" ac="20.76s" ah="23.36s" claim="Every number the Generator derives is rounded in the safe direction; nothing is truncated." how={['verus', 'lean']} />
    </>
  );
};

// ------------------------------------------------------------ S10-2: three gates with an output tray that stays empty on a fail
const GX = [330, 730, 1130];
const GATE = [['accept', '5.28s'], ['own_accept', '7.56s'], ['plan_check', '14.64s']];
const CONDS: [string, string][] = [['names', '8.48s'], ['peripherals', '9.30s'], ['interrupt lines', '10.30s'], ['Resources', '11.60s'], ['a gating order with no cycle', '12.96s']];
const Doc: React.FC<{x: number; y: number; c: string; bad?: boolean}> = ({x, y, c, bad}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M0,0 L58,0 L74,16 L74,90 L0,90 Z" fill={rgba(c, 0.18)} stroke={c} strokeWidth={3} />
    {[26, 44, 62].map(yy => <line key={yy} x1={12} y1={yy} x2={60} y2={yy} stroke={rgba(c, 0.7)} strokeWidth={3} />)}
    {bad ? <circle cx={37} cy={72} r={8} fill={C.red} /> : null}
  </g>
);
export const F45: React.FC = () => {
  const S = useS();
  const TX = 1460, TY = 380, TW = 340, TH = 170;
  const good = S.on('22.72s') ? S.ease('22.72s', 40) : 0;
  const goodX = lerp(140, TX + 130, good);
  const filled = (S.on('22.72s', 36) && !S.on('25.20s')) || S.on('28.64s');
  const bad = S.on('26.16s') ? S.ease('26.16s', 26) : 0;
  const badX = lerp(140, GX[1] - 100, bad);
  const eq = S.on('30.32s');
  return (
    <>
      <H color={C.checkers}>It refuses what it should, and says what it did</H>
      <Svg>
        {GX.map((x, i) => (
          <G key={x} at="3.36s" d={i * 4}>
            <rect x={x - 12} y={330} width={20} height={200} rx={4} fill={C.dim} />
            <rect x={x + 92} y={330} width={20} height={200} rx={4} fill={C.dim} />
            <rect x={x - 20} y={316} width={140} height={18} rx={4} fill={S.on(GATE[i][1]) ? C.checkers : C.dim} />
          </G>
        ))}
        <G at="3.36s" d={12}>
          <rect x={TX} y={TY} width={TW} height={TH} rx={16} fill={rgba(C.text, 0.05)} stroke={C.text} strokeWidth={3} strokeDasharray="10 6" />
        </G>
        {filled ? [0, 1, 2].map(i => <rect key={i} x={TX + 30 + i * 12} y={TY + 30 + i * 30} width={220} height={60} rx={8} fill={C.panel2} stroke={rgba(C.checkers, 0.8)} strokeWidth={2.5} />) : null}
        {S.on('22.72s') && good < 1 ? <Doc x={goodX} y={390} c={C.checkers} /> : null}
        {S.on('26.16s') && !S.on('28.64s') ? <Doc x={badX} y={390} c={C.checkers} bad /> : null}
        {S.on('26.16s', 26) && !S.on('28.64s') ? <g><line x1={GX[1] + 20} y1={410} x2={GX[1] + 80} y2={470} stroke={C.red} strokeWidth={7} strokeLinecap="round" /><line x1={GX[1] + 80} y1={410} x2={GX[1] + 20} y2={470} stroke={C.red} strokeWidth={7} strokeLinecap="round" /></g> : null}
        {S.on('42.64s') ? <Arrow x1={1180} y1={880} x2={1500} y2={940} at="42.64s" color={C.checkers} w={4} bend={-30} /> : null}
      </Svg>
      {GATE.map(([t, k], i) => <Lb key={t} at={k} x={GX[i] - 20} y={548} s={26} c={C.checkers} wt={700} mono>{t}</Lb>)}
      <div style={{position: 'absolute', left: GX[1] - 20, top: 594, display: 'flex', flexDirection: 'column', gap: 2}}>
        {CONDS.map(([t, k]) => S.on(k) ? <div key={t} style={{opacity: S.lin(k, 8), ...txt(22, 600, C.dim)}}>{t}</div> : null)}
      </div>
      <Lb at="14.64s" x={GX[2] - 20} y={594} s={22} c={C.dim} wt={600} w={300} wrap>disjoint, aligned regions inside the Target's memory</Lb>
      <Lb at="5.28s" x={GX[0] - 20} y={594} s={22} c={C.dim} wt={600} w={300} wrap>numeric conditions</Lb>
      <Lb at="3.36s" x={TX} y={TY - 44} s={24} c={C.dim} wt={700}>output</Lb>
      <Lb at="22.72s" d={36} x={TX + 20} y={TY + TH + 16} s={24} c={C.checkers} wt={700} out="25.20s">tables</Lb>
      <Lb at="26.16s" x={100} y={250} s={24} c={C.text} wt={600} out="28.64s">for example: a Resource owned twice</Lb>
      <Lb at="27.44s" x={TX + 60} y={TY + 64} s={28} c={C.red} wt={700} out="28.64s">nothing emitted</Lb>
      {eq ? <div style={{position: 'absolute', left: TX, top: 252, opacity: S.lin('30.32s', 8), ...txt(28, 800, C.checkers, true)}}>derived = declared{S.on('36.00s') ? <span style={{color: C.green}}> ✓</span> : null}</div> : null}
      <div style={{position: 'absolute', left: TX + 20, top: TY + TH + 16, display: 'flex', flexDirection: 'column', gap: 2}}>
        {S.on('30.32s') ? ['priorities', 'Ceilings', 'regions', 'ticks'].map((f, i) => (
          <div key={f} style={{...txt(24, 600, C.text), opacity: S.lin('30.32s', 8)}}>{f} <span style={{color: C.green, opacity: S.on('34.00s', i * 8) ? 1 : 0}}>✓</span></div>
        )) : null}
      </div>
      <Lb at="34.00s" d={30} x={TX - 20} y={TY + TH + 150} s={22} c={C.dim} wt={600} w={380} wrap>one-sided: never refusing a correct derivation is shown by runs</Lb>
      <div style={{position: 'absolute', left: 120, top: 840, display: 'flex', gap: 20}}>
        {([['parser', '37.28s'], ['error messages', '38.40s'], ['emitted text', '39.76s']] as [string, string][]).map(([t, k]) => S.on(k) ? (
          <div key={t} style={{opacity: S.lin(k, 8), width: 330, height: 70, boxSizing: 'border-box', borderRadius: 10, background: rgba(C.dim, 0.18), border: `2px solid ${C.dim}`, padding: '6px 14px'}}>
            <div style={{...txt(24, 700, C.text)}}>{t}</div><div style={{...txt(22, 600, C.dim)}}>not proved</div>
          </div>
        ) : null)}
      </div>
      <In at="42.64s" x={1510} y={918} from="pop"><Pill c={C.checkers} s={24}>Config_Checker reads it back</Pill></In>
    </>
  );
};

// ------------------------------------------------------------ S10-3: two byte strips reduced to one by evaluation
const BYTES = ['52', '53', '4b', '01', '0e', '00', '03', '00', '40', '00', '08', '20', 'c8', '00', '00', '00'];
export const F46: React.FC = () => {
  const S = useS();
  const BX = 520, BW = 76;
  const ev = S.on('19.92s') ? clamp01((S.f - S.at('19.92s')) / (S.at('21.80s') - S.at('19.92s'))) : 0;
  const join = S.on('21.80s') ? S.ease('21.80s', 14) : 0;
  const strip = (y: number, c: string, t: string, at: string) => S.on(at) ? (
    <div style={{position: 'absolute', left: BX, top: y, opacity: S.lin(at, 10)}}>
      <div style={{...txt(24, 600, C.dim), marginBottom: 8}}>{t}</div>
      <div style={{display: 'flex', gap: 6}}>
        {BYTES.map((b, i) => <div key={i} style={{width: BW, height: 54, borderRadius: 6, boxSizing: 'border-box', border: `2px solid ${c}`, background: rgba(c, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.text, true)}}>{ev * 16 > i ? b : '··'}</div>)}
      </div>
    </div>
  ) : null;
  return (
    <>
      <H color={C.lean}>The tables, and the image</H>
      {/* fourteen tabs */}
      <div style={{position: 'absolute', left: 100, top: 250, display: 'flex', flexDirection: 'column', gap: 6}}>
        {Array.from({length: 14}, (_, i) => S.on('1.76s', i) ? (
          <div key={i} style={{width: 260, height: 36, boxSizing: 'border-box', borderRadius: '6px 14px 14px 6px', opacity: S.lin('1.76s', 6, i), border: `2px solid ${S.on('3.92s', i) ? C.lean : rgba(C.text, 0.35)}`, background: i === 0 && S.on('5.28s') ? rgba(C.lean, 0.2) : C.panel, padding: '2px 12px', ...txt(22, 600, C.dim, true)}}>configuration {i + 1}</div>
        ) : null)}
      </div>
      <Lb at="1.76s" d={14} x={100} y={890} s={22} c={C.dim} wt={600} w={360} wrap>demo · rig variants · pacemaker builds</Lb>
      {/* an opened tab: accessors returning, a dispatch binding */}
      <Svg>
        {S.on('5.28s') ? <path d="M362,268 L500,268" stroke={C.lean} strokeWidth={3} opacity={S.lin('5.28s', 8)} /> : null}
        {S.on('5.28s') ? [0, 1, 2].map(i => <Arrow key={i} x1={820} y1={292 + i * 52} x2={900} y2={292 + i * 52} at="5.28s" d={6 + i * 4} color={C.green} w={3} />) : null}
        {S.on('7.60s') ? <BoardI x={1420} y={300} w={240} h={130} o={S.lin('7.60s', 8)} /> : null}
        {S.on('7.60s') ? <g>
          <Draw d="M820,452 C920,452 940,350 1030,330" p={S.ease('7.60s', 14)} c={C.lean} w={3} len={300} />
          <Draw d="M820,452 C1000,452 1300,470 1450,428" p={S.ease('7.60s', 18, 6)} c={C.lean} w={3} len={700} />
        </g> : null}
      </Svg>
      {S.on('5.28s') ? (
        <div style={{position: 'absolute', left: 510, top: 262, width: 310, opacity: S.lin('5.28s', 8), borderRadius: 12, border: `2px solid ${C.lean}`, background: C.panel, padding: '6px 14px', boxSizing: 'border-box'}}>
          {['accessor', 'accessor', 'accessor'].map((a, i) => <div key={i} style={{height: 52, display: 'flex', alignItems: 'center', ...txt(24, 600, C.text, true)}}>{a} {i + 1}</div>)}
          {S.on('7.60s') ? <div style={{height: 56, display: 'flex', alignItems: 'center', borderTop: `1.5px solid ${rgba(C.text, 0.3)}`, ...txt(24, 700, C.lean, true)}}>dispatch binding</div> : null}
        </div>
      ) : null}
      <Lb at="5.28s" d={10} x={910} y={274} s={24} c={C.green} wt={700}>returns</Lb>
      <In at="7.60s" x={1040} y={306} from="pop"><Pill c={C.sky} s={24}>a real Task</Pill></In>
      <Lb at="7.60s" d={8} x={1420} y={444} s={24} c={C.text} wt={600}>one of the board's interrupt lines</Lb>
      {/* the two images */}
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${lerp(0, 60, join)}px)`}}>{strip(560, C.copper, 'the image of the Kernel\'s CONFIG', '12.72s')}</div>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${lerp(0, -60, join)}px)`, opacity: 1 - join}}>{strip(740, C.checkers, 'the image the checker reads', '12.72s')}</div>
      <Illus x={BX} y={530} t="bytes: for example" at="19.92s" />
      <Lb at="19.92s" x={BX} y={880} s={26} c={C.lean} wt={700}>evaluated inside Lean's kernel</Lb>
      <Lb at="21.80s" x={BX + 900} y={880} s={34} c={C.green} wt={800} mono>= true</Lb>
    </>
  );
};

// ------------------------------------------------------------ S10-4: three readers, each bracketing the part of the file it reads
const SECS: [string, number, string][] = [['header', 160, C.dim], ['.text', 560, C.copper], ['.rodata', 420, C.checkers], ['.data', 220, C.sky], ['symbols', 280, C.slate]];
const secX = (i: number) => 140 + SECS.slice(0, i).reduce((a, s) => a + s[1] + 4, 0);
const INSNS: [string, string][] = [['push {r4-r7, lr}', '−20'], ['sub sp, #8', '−8'], ['bl …', '0']];
export const F47: React.FC = () => {
  const S = useS();
  const SY = 290, SH = 64;
  const brk = (x1: number, x2: number, y: number, c: string, at: string, up: boolean) => S.on(at) ? (
    <path d={`M${x1},${y + (up ? 14 : -14)} L${x1},${y} L${x2},${y} L${x2},${y + (up ? 14 : -14)}`} fill="none" stroke={c} strokeWidth={4} opacity={S.lin(at, 8)} />
  ) : null;
  const frame = S.on('32.36s') ? S.ease('32.36s', 14) : 0;
  const chain = S.on('33.04s') ? S.ease('33.04s', 30) : 0;
  const red = S.on('36.80s');
  return (
    <>
      <H color={C.checkers}>Checkers that read the binary</H>
      {SECS.map(([t, w, c], i) => (
        <In key={t} at="2.08s" d={i * 2} x={secX(i)} y={SY} w={w} h={SH} from="fade">
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 8, border: `2.5px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.text, true)}}>{t}</div>
        </In>
      ))}
      <Lb at="2.08s" x={140} y={SY - 84} s={24} c={C.dim} wt={600}>the finished binary (ELF)</Lb>
      <Svg>
        {brk(140, secX(4) + 280, SY - 16, C.checkers, '3.36s', true)}
        {S.on('5.52s') ? [0.05, 0.22, 0.48, 0.66, 0.9].map((p, i) => <rect key={i} x={140 + p * 1640} y={SY + SH - 12} width={46} height={8} rx={3} fill={C.text} stroke="none" strokeWidth={0} opacity={S.lin('5.52s', 6, i * 3)} />) : null}
        {brk(secX(2), secX(2) + 420, SY + SH + 16, C.checkers, '9.52s', false)}
        {brk(secX(1), secX(1) + 560, SY + SH + 16, C.copper, '20.56s', false)}
      </Svg>
      <Lb at="3.36s" x={860} y={SY - 84} s={26} c={C.checkers} wt={700}>ELF reader: every read in bounds</Lb>
      {S.on('6.48s') ? <div style={{position: 'absolute', left: secX(4) - 40, top: SY - 52, opacity: S.lin('6.48s', 8), ...txt(24, 700, C.text, true)}}><span style={{color: C.green}}>the name asked for ✓</span></div> : null}
      <Lb at="9.52s" x={secX(2)} y={SY + SH + 30} s={26} c={C.checkers} wt={700}>Config_Checker</Lb>
      <Lb at="20.56s" x={secX(1)} y={SY + SH + 30} s={26} c={C.copper} wt={700}>Link_Checker</Lb>
      {/* the Config_Checker's round trip */}
      {S.on('13.08s') ? (
        <div style={{position: 'absolute', left: secX(2), top: 450, width: 640, opacity: S.lin('13.08s', 8)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, ...txt(24, 700, C.text, true)}}>
            <span style={{border: `2px solid ${C.checkers}`, borderRadius: 6, padding: '2px 8px'}}>bytes</span>→
            <span style={{border: `2px solid ${C.text}`, borderRadius: 6, padding: '2px 8px', opacity: S.on('13.08s', 10) ? 1 : 0}}>record</span>→
            <span style={{border: `2px solid ${C.checkers}`, borderRadius: 6, padding: '2px 8px', opacity: S.on('13.08s', 20) ? 1 : 0}}>same bytes ✓</span>
          </div>
          <div style={{marginTop: 18, display: 'flex', gap: 12}}>
            {([['storage', '13.08s'], ['vector table', '15.92s'], ['peripheral windows', '16.96s']] as [string, string][]).map(([t, k]) => S.on(k) ? <span key={t} style={{opacity: S.lin(k, 8)}}><Pill c={C.green} s={22}>{t} placed ✓</Pill></span> : null)}
          </div>
        </div>
      ) : null}
      {/* the Link_Checker's instruction list */}
      {S.on('24.64s') ? (
        <div style={{position: 'absolute', left: 140, top: 450, width: 560, opacity: S.lin('24.64s', 8), borderRadius: 12, background: '#0b0e13', border: `2px solid ${rgba(C.copper, 0.6)}`, padding: '10px 16px', boxSizing: 'border-box'}}>
          {INSNS.map(([ins, d], i) => (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', height: 44, alignItems: 'center', ...txt(26, 600, C.text, true)}}><span>{ins}</span><span style={{color: C.copper}}>{d}</span></div>
          ))}
          <div style={{display: 'flex', justifyContent: 'space-between', height: 44, alignItems: 'center', ...txt(26, 600, red ? C.red : C.dim, true)}}><span>{red ? '.inst ????' : '…'}</span><span>{red ? 'unreadable' : ''}</span></div>
        </div>
      ) : null}
      <Illus x={140} y={420} t="for example" at="24.64s" />
      <Svg>
        {/* one frame: sum of the effects */}
        {S.on('32.36s') ? <g>
          <rect x={760} y={700} width={110} height={200} rx={6} fill="none" stroke={C.dim} strokeWidth={2} />
          <rect x={760} y={700} width={110} height={200 * frame} rx={6} fill={rgba(C.copper, 0.5)} />
          <line x1={750} y1={900} x2={880} y2={900} stroke={C.text} strokeWidth={3} />
        </g> : null}
        {/* a chain of frames under the stack line */}
        {S.on('33.04s') ? <g>
          <line x1={940} y1={700} x2={1400} y2={700} stroke={C.text} strokeWidth={4} strokeDasharray="12 8" />
          {[70, 50, 60].map((h, i) => {
            const y0 = 960 - [70, 50, 60].slice(0, i + 1).reduce((a, b) => a + b, 0);
            return chain * 3 > i ? <rect key={i} x={980} y={y0 + 0} width={200} height={h - 4} rx={6} fill={rgba(C.copper, 0.35 + i * 0.15)} stroke={C.copper} strokeWidth={2} /> : null;
          })}
        </g> : null}
      </Svg>
      <Lb at="32.36s" x={760} y={916} s={22} c={C.dim} wt={600}>recorded frame</Lb>
      <Lb at="33.04s" x={1200} y={714} s={24} c={C.text} wt={700}>the stack it runs on</Lb>
      <Lb at="33.04s" x={1200} y={900} s={22} c={C.dim} wt={600}>a chain of calls</Lb>
      {S.on('38.28s') ? <div style={{position: 'absolute', left: 1460, top: 460, width: 36, height: 36, borderRadius: 18, background: C.red, boxShadow: `0 0 24px ${C.red}`}} /> : null}
      <Lb at="38.28s" x={1510} y={462} s={26} c={C.red} wt={700}>build fails</Lb>
      <EvCard x={1440} y={560} w={400} s={24} at="38.28s" ac="38.28s" ah="38.28s" claim="No function's frame, and no chain of calls, exceeds its stack." how={['checker', 'lean']} />
    </>
  );
};

// ------------------------------------------------------------ S10-5: stacks painted before the run, the paint worn away by use
const STK = [{t: 'main', used: 2268, bound: 3928, tot: 5564, c: C.copper}, {t: 'part0', used: 280, bound: 2088, tot: 2400, c: C.sky}, {t: 'part1', used: 184, bound: 256, tot: 300, c: C.sand}, {t: 'part2', used: 208, bound: 2056, tot: 2400, c: C.rose}];
const PaintTile: React.FC<{w: number; h: number; c: string}> = ({w, h, c}) => (
  <div style={{position: 'relative', width: w, height: h, background: rgba(c, 0.25)}}>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={`M${w / 2},${h * 0.12} L${w * 0.88},${h / 2} L${w / 2},${h * 0.88} L${w * 0.12},${h / 2} Z`} fill={rgba(c, 0.85)} />
      <circle cx={w / 2} cy={h / 2} r={Math.min(w, h) * 0.12} fill="#0b0e13" />
    </svg>
  </div>
);
export const F48: React.FC = () => {
  const S = useS();
  const CX = (i: number) => 150 + i * 150, CY = 360, CW = 110, CH = 440;
  const paint = S.on('1.92s') ? S.ease('1.92s', 16) : 0;
  const fxOn = S.on('1.92s') && !S.on('4.92s');
  const settle = S.on('4.92s') ? 1 : 0;
  const wear = S.on('3.44s') ? S.ease('3.44s', 22) : 0;
  const amber = S.on('4.16s') ? S.lin('4.16s', 10) : 0;
  const under = S.on('23.92s') && !S.on('28.80s') ? S.ease('23.92s', 12) : S.on('28.80s') ? 1 - S.ease('28.80s', 12) : 0;
  return (
    <>
      <H color={C.slate}>On the rig: stack painting, and a checker caught</H>
      <Rig x={100} y={240} w={1060} h={680} at="1.36s" cmd="--stack">
        <div />
      </Rig>
      {STK.map((s, i) => (
        <React.Fragment key={s.t}>
          <Lb at="1.36s" x={CX(i)} y={CY - 40} s={24} c={s.c} wt={700} mono>{s.t}</Lb>
          {S.on('1.36s') ? <div style={{position: 'absolute', left: CX(i) - 3, top: CY - 3, width: CW + 6, height: CH + 6, boxSizing: 'border-box', border: `3px solid ${rgba(C.text, 0.5)}`, borderRadius: 6, opacity: S.lin('1.36s', 10)}} /> : null}
          {fxOn ? (
            <Fx x={CX(i)} y={CY} w={CW} h={CH} style={{WebkitMaskImage: `linear-gradient(180deg, #000 0, #000 ${paint * CH}px, transparent ${paint * CH + 1}px)`}}
              effects={[pattern({scale: 0.25, offsetV: (S.f - S.at('1.92s')) * 0.004})]}>
              <PaintTile w={CW} h={CH} c={s.c} />
            </Fx>
          ) : settle ? <div style={{position: 'absolute', left: CX(i), top: CY, width: CW, height: CH, background: rgba(s.c, 0.38)}} /> : null}
          {/* worn part (deepest use seen), from the top */}
          {S.on('3.44s') ? <div style={{position: 'absolute', left: CX(i), top: CY, width: CW, height: CH * (s.used / s.tot) * wear, background: amber > 0 ? mix('#0b0e13', C.amber, amber) : '#0b0e13'}} /> : null}
        </React.Fragment>
      ))}
      <Svg>
        {STK.map((s, i) => {
          const uy = CY + CH * s.used / s.tot, by0 = CY + CH * s.bound / s.tot;
          const by = i === 1 ? by0 - under * CH * (1700 / s.tot) : by0;
          return (
            <g key={s.t}>
              {S.on('7.36s') ? <line x1={CX(i) - 10} y1={uy} x2={CX(i) + CW + 10} y2={uy} stroke={C.amber} strokeWidth={4} opacity={S.lin('7.36s', 8)} /> : null}
              {S.on('13.12s') ? <rect x={CX(i)} y={uy} width={CW} height={by - uy} fill={rgba(C.green, 0.25)} opacity={S.lin('13.12s', 8)} /> : null}
              {S.on('11.20s') ? <line x1={CX(i) - 10} y1={by} x2={CX(i) + CW + 10} y2={by} stroke={under > 0 ? C.red : C.text} strokeWidth={5} opacity={S.lin('11.20s', 8)} /> : null}
            </g>
          );
        })}
      </Svg>
      <Lb at="7.36s" x={140} y={820} s={24} c={C.amber} wt={700}>deepest use seen: a lower bound</Lb>
      <Lb at="11.20s" x={140} y={856} s={24} c={C.text} wt={700}>the Link_Checker's bound: an upper bound</Lb>
      {/* the figures */}
      {S.on('14.24s') ? (
        <div style={{position: 'absolute', left: 770, top: 310, width: 370, opacity: S.lin('14.24s', 8)}}>
          <div style={{...txt(22, 700, C.dim)}}>measure, recorded 2026-11-16</div>
          {['main  2,268 / 3,928 (5,564)', 'part0 280 / 2,088', 'part1 184 / 256', 'part2 208 / 2,056'].map(r => <div key={r} style={{...txt(22, 600, C.text, true)}}>{r}</div>)}
          <div style={{...txt(22, 700, C.dim), marginTop: 12}}>stress (short), recorded 2026-12-04</div>
          {['main  1,268 / 4,576 (4,944)', 'part0 152 / 1,880', 'part1 176 / 280', 'part2 336 / 2,008'].map(r => <div key={r} style={{...txt(22, 600, C.text, true)}}>{r}</div>)}
          <div style={{...txt(22, 600, C.dim), marginTop: 8}}>used / bound (available), bytes</div>
          <div style={{marginTop: 12}}><Verdict at="14.24s" /></div>
        </div>
      ) : null}
      <Lb at="1.36s" x={770} y={866} s={22} c={C.dim} wt={600} w={370} wrap>columns: measure configuration; Partition heights illustrative</Lb>
      {/* the nightly campaign */}
      <In at="18.56s" x={1220} y={260} w={600} from="right">
        <div style={{boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.red}`, background: rgba(C.red, 0.1), padding: '14px 20px'}}>
          <div style={{...txt(28, 800, C.text)}}>nightly campaign · 2026-11-27</div>
          <div style={{...txt(24, 600, C.dim, true)}}>cargo xtask nightly</div>
          <div style={{...txt(24, 600, C.dim)}}>verification plus the hour-long runs</div>
        </div>
      </In>
      <Lb at="23.92s" x={1220} y={440} s={26} c={C.red} wt={700}>≈ 1,700 bytes under-counted</Lb>
      <Lb at="23.92s" d={10} x={1220} y={480} s={24} c={C.dim} wt={600} w={600} wrap>the Link_Checker's decoder, a class of stack frames; and the main-stack bound on four rig builds</Lb>
      <Lb at="28.80s" x={1220} y={570} s={28} c={C.green} wt={800}>fixed</Lb>
      <Illus x={1320} y={576} t="column shown: illustrative" at="23.92s" />
      <div style={{position: 'absolute', left: 1220, top: 660, display: 'flex', gap: 14}}>
        {['11-18', '11-27', '12-04'].map((d, i) => S.on('30.16s', i * 5) ? (
          <div key={d} style={{opacity: S.lin('30.16s', 8, i * 5), borderRadius: 10, border: `2px solid ${rgba(C.text, 0.5)}`, padding: '8px 14px', textAlign: 'center'}}>
            <div style={{...txt(26, 700, C.text, true)}}>{d}</div><div style={{...txt(22, 700, C.red)}}>failed, then fixed</div>
          </div>
        ) : null)}
      </div>
    </>
  );
};
