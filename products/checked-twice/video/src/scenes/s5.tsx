// Scenes for section 5: Time (S5-1 … S5-6)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, Badge, Lock, LockI, EvCard, Rig, RRow, Verdict, Spool, Hourglass, lerp, clamp01, bump, mix, txt, NYL, GOLD} from '../motifs';

const up = (x: number, y: number, c: string = C.amber, h = 60) => <g><line x1={x} y1={y} x2={x} y2={y - h} stroke={c} strokeWidth={4} /><path d={`M${x},${y - h - 8} l-9,14 l18,0 Z`} fill={c} /></g>;

// ------------------------------------------------------------ S5-1: no drift; a slot row walked by one bead
const SLOTS = [true, false, true, true, false, false, true, false];
export const F22: React.FC = () => {
  const S = useS();
  const X = (k: number) => 300 + k * 180;
  const fade1 = 1 - S.lin('11.76s', 12) * 0.85;
  const snap = S.ease('10.52s', 14);
  const walk = clamp01((S.f - S.at('15.12s')) / 130);
  const walk2 = clamp01((S.f - S.at('36.72s')) / 18);
  const sx = (i: number) => 120 + i * 150;
  const beadX = S.on('36.72s') ? lerp(sx(7) + 50, sx(0) + 50, Math.min(1, walk2 * 3)) : sx(0) + 50 + walk * 7 * 150;
  const lateArm = S.on('33.36s');
  return (
    <>
      <H color={C.amber}>Releases that do not drift</H>
      <Svg>
        <G at="2.56s" o={fade1}>
          <line x1={240} y1={330} x2={1700} y2={330} stroke={C.amber} strokeWidth={3} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map(k => {
            const late = k * k * 3;
            return <g key={k} opacity={S.lin('2.56s', 6, k * 3)}>
              <line x1={X(k)} y1={336} x2={X(k)} y2={350} stroke={C.dim} strokeWidth={2} />
              {S.on('3.92s') ? <rect x={X(k)} y={340} width={late} height={16} fill={rgba(C.red, 0.7)} opacity={S.lin('3.92s', 10, k * 2)} /> : null}
              {up(X(k) + late, 330)}
            </g>;
          })}
        </G>
        <G at="4.96s">
          <line x1={240} y1={500} x2={1700} y2={500} stroke={C.amber} strokeWidth={3} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map(k => <g key={k}>
            <line x1={X(k)} y1={490} x2={X(k)} y2={520} stroke={C.text} strokeWidth={3} />
            <Tx x={X(k)} y={552} s={24} c={C.dim} mono w={500}>{k === 0 ? 'O' : k === 1 ? 'O + T' : `O + ${k}T`}</Tx>
            {up(lerp(X(k) + k * 7 + 12, X(k), snap), 500)}
          </g>)}
        </G>
        {/* the timer slots and the sweep */}
        {S.on('13.44s') ? SLOTS.map((a, i) => {
          const armed = a || (i === 1 && lateArm);
          const served = (a && beadX > sx(i) + 50 && S.on('18.20s') && !S.on('36.72s')) || (S.on('36.72s') && i === 0 && walk2 > 0.3);
          return (
            <g key={i} opacity={S.lin('13.44s', 8, i * 2)}>
              <rect x={sx(i)} y={690} width={110} height={110} rx={14} fill={served ? rgba(C.green, 0.35) : rgba(C.panel2, 0.9)} stroke={served ? C.green : C.dim} strokeWidth={3} />
              {armed ? <circle cx={sx(i) + 55} cy={745} r={14} fill={C.amber} /> : null}
              <Tx x={sx(i) + 55} y={835} s={22} c={C.dim} mono w={500}>{i}</Tx>
            </g>
          );
        }) : null}
        {S.on('15.12s') ? <circle cx={beadX} cy={665} r={16} fill={C.text} /> : null}
      </Svg>
      <Lb at="3.92s" x={1720} y={300} s={26} c={C.red} wt={700} out="11.76s">drift</Lb>
      <Lb at="10.52s" x={1720} y={470} s={26} c={C.green} wt={700}>exact</Lb>
      <Lb at="13.44s" x={120} y={610} s={26} c={C.dim} wt={600}>timer slots: a sweep visits every one, serves the armed and due</Lb>
      <Lb at="29.04s" x={120} y={870} s={28} c={C.amber} wt={700} w={1100} wrap>not claimed: nothing is due when the sweep ends</Lb>
      <Lb at="33.36s" x={120} y={920} s={26} c={C.dim} wt={600} w={1100} wrap>a handler may arm a slot the sweep has passed, and the hardware fires again</Lb>
      <EvCard x={1310} y={600} w={520} s={24} at="21.52s" ac="21.52s" ah="21.52s" aa="21.52s" file="26.80s" tray={5} claim="Each periodic Release lands at O + k·T, and the sweep serves every armed, due slot." how={['verus']} />
      <EvCard x={1310} y={600} w={520} s={24} at="25.76s" ac="25.76s" ah="25.76s" aa="25.76s" file="27.10s" tray={6} claim="The sweep reaches every slot, on the compiled code." how={['lean']} />
    </>
  );
};

// ------------------------------------------------------------ S5-2: a line spool whose turns are the high word
const hex8 = (v: number) => { const h = Math.floor(v).toString(16).toUpperCase().padStart(8, '0'); return h.slice(0, 4) + ' ' + h.slice(4); };
export const F23: React.FC = () => {
  const S = useS();
  const t = S.f / 30 - 0.2;
  const u = (t - 3.2) / 7.6;
  const turns = Math.floor(u) + 1;
  const low = (u - Math.floor(u)) * 4294967295;
  const CX = 520, CY = 680, R = 190;
  const lineY = CY - R;
  return (
    <>
      <H color={C.amber}>A 64-bit clock from a 32-bit counter</H>
      <Svg>
        <G at="0.64s">
          <Spool cx={CX} cy={CY} r={R} turn={u} />
          <line x1={CX} y1={lineY} x2={1180} y2={lineY} stroke={NYL} strokeWidth={4} />
          <rect x={680} y={lineY - 44} width={300} height={88} rx={12} fill={C.bg} stroke={C.amber} strokeWidth={3} />
          <Tx x={830} y={lineY + 13} s={36} c={C.amber} mono>{hex8(Math.max(0, low))}</Tx>
          <Tx x={830} y={lineY + 76} s={24} c={C.dim}>32-bit counter</Tx>
        </G>
        {S.on('4.96s') ? <g opacity={S.lin('4.96s', 8)}>
          <circle cx={CX} cy={CY} r={56} fill={C.bg} stroke={C.amber} strokeWidth={3} />
          <Tx x={CX} y={CY + 16} s={44} c={C.amber} mono>{turns}</Tx>
        </g> : null}
        {/* readings less than one turn apart */}
        {S.on('13.68s') ? <g opacity={S.lin('13.68s', 10)}>
          {[1040, 1130].map(x => <path key={x} d={`M${x},${lineY - 30} l0,60`} stroke={C.text} strokeWidth={4} />)}
        </g> : null}
        {/* the housekeeping compare, armed ahead of the window */}
        {S.on('20.08s') ? <g opacity={S.lin('20.08s', 8)}><rect x={1190} y={lineY - 30} width={22} height={60} rx={4} fill={C.copper} /></g> : null}
        {S.on('23.44s') ? <path d={`M985,${lineY + 110} l0,14 L1201,${lineY + 124} l0,-14`} fill="none" stroke={C.copper} strokeWidth={3} opacity={S.lin('23.44s', 8)} /> : null}
      </Svg>
      <Illus x={260} y={920} t="illustration: a spool from the packing loft" at="0.64s" />
      <Lb at="4.96s" x={CX - 140} y={CY + 210} s={24} c={C.amber} wt={700} w={280} center>turns = the high word</Lb>
      {S.on('7.20s') ? (
        <div style={{position: 'absolute', left: 300, top: 250, opacity: S.lin('7.20s', 10), display: 'flex', alignItems: 'baseline', gap: 0, ...txt(44, 700, C.text, true)}}>
          <span style={{color: C.bg, background: C.amber, borderRadius: '10px 0 0 10px', padding: '4px 14px'}}>{hex8(turns)}</span>
          <span style={{color: C.amber, background: rgba(C.amber, 0.14), border: `2px solid ${C.amber}`, borderRadius: '0 10px 10px 0', padding: '2px 14px'}}>{hex8(Math.max(0, low))}</span>
          <span style={{...txt(26, 600, C.dim), marginLeft: 20}}>64-bit instant</span>
        </div>
      ) : null}
      <Lb at="13.68s" x={1000} y={lineY - 110} s={24} c={C.text} wt={600} w={360} wrap>readings less than one counter period apart</Lb>
      <Lb at="23.44s" x={880} y={lineY + 140} s={26} c={C.copper} wt={700}>armed within 2,000,000 ticks</Lb>
      <EvCard x={1260} y={640} w={560} s={24} at="16.96s" ac="16.96s" ah="16.96s" aa="16.96s" file="24.20s" tray={7}
        claim="The 64-bit instant is the true count of ticks across every wrap." how={['verus', 'lean']} assumes="two readings are never a whole counter period apart" />
    </>
  );
};

// ------------------------------------------------------------ S5-3: mask spans planted by each accepted edge
export const F24: React.FC = () => {
  const S = useS();
  const px = (ms: number) => 160 + ms * 27;
  const edges = Array.from({length: 20}, (_, k) => 1.5 + 3 * k);
  const ACC = [1.5, 19.5, 37.5, 55.5];
  const later = (i: number) => S.at('19.44s') + i * 10;
  const accOn = (i: number) => i === 0 ? S.on('8.72s') : S.f >= later(i);
  const spanOn = (i: number) => i === 0 ? S.on('11.84s') : S.f >= later(i) + 3;
  const inSpan = (e: number) => ACC.some((a, i) => spanOn(i) && e > a && e < a + 15);
  const count = ACC.filter((_, i) => accOn(i)).length;
  return (
    <>
      <H color={C.amber}>Sporadic arrivals cannot flood</H>
      <Svg>
        <G at="2.04s"><line x1={140} y1={420} x2={1820} y2={420} stroke={C.dim} strokeWidth={4} /></G>
        {ACC.map((a, i) => spanOn(i) ? (
          <rect key={i} x={px(a)} y={330} width={Math.min(15 * 27, 1820 - px(a)) * S.ease(i === 0 ? '11.84s' : later(i) + 3, 10)} height={90} rx={6} fill={rgba(C.slate, S.on('16.04s') ? 0.38 : 0.18)} />
        ) : null)}
        {edges.map((e, k) => {
          if (!S.on('3.92s', k * 3)) return null;
          const acc = ACC.indexOf(e);
          if (acc >= 0 && accOn(acc)) return <g key={k}>{up(px(e), 420, C.amber, 80)}</g>;
          const bounced = inSpan(e) && S.on('19.44s');
          const drop = bounced ? S.ease('19.44s', 16, k) : 0;
          return (
            <g key={k} opacity={1 - 0.7 * drop} transform={`translate(0,${drop * 70})`}>
              <line x1={px(e)} y1={420} x2={px(e)} y2={370} stroke={C.dim} strokeWidth={3} />
              {bounced ? <path d={`M${px(e) - 8},${450} l16,16 M${px(e) + 8},450 l-16,16`} stroke={C.dim} strokeWidth={3} /> : null}
            </g>
          );
        })}
        {S.on('6.64s') ? <g opacity={S.lin('6.64s', 8)}><path d={`M${px(4.5)},470 l0,-10 L${px(7.5)},460 l0,10`} fill="none" stroke={C.text} strokeWidth={3} /></g> : null}
        {/* bounded intake count */}
        <G at="21.40s">
          <line x1={160} y1={700} x2={860} y2={700} stroke={C.red} strokeWidth={3} strokeDasharray="10 6" />
          {Array.from({length: count}, (_, i) => <rect key={i} x={180 + i * 90} y={860 - 120} width={60} height={120} rx={8} fill={rgba(C.amber, 0.7)} />)}
          <line x1={160} y1={862} x2={860} y2={862} stroke={C.dim} strokeWidth={3} />
        </G>
      </Svg>
      <Lb at="2.04s" x={1600} y={436} s={26} c={C.dim} wt={600}>interrupt line</Lb>
      <Lb at="6.64s" x={px(4.5)} y={480} s={26} c={C.text} wt={700} mono>3 ms</Lb>
      <Lb at="8.72s" x={120} y={262} s={24} c={C.amber} wt={700}>accepted</Lb>
      <Lb at="11.84s" x={px(10) - 30} y={290} s={26} c={C.slate} wt={700} mono>15 ms</Lb>
      <Lb at="16.04s" x={px(5)} y={346} s={24} c={C.slate} wt={700}>masked</Lb>
      <Lb at="11.84s" x={px(1.5)} y={530} s={26} c={C.dim} wt={600}>minimum inter-arrival time</Lb>
      <Lb at="21.40s" x={880} y={680} s={26} c={C.red} wt={700}>bounded</Lb>
      <Lb at="21.40s" x={160} y={880} s={26} c={C.text} wt={600}>intakes</Lb>
      <EvCard x={1080} y={640} w={740} s={26} at="24.96s" ac="24.96s" ah="24.96s" aa="27.76s" file="28.40s" tray={8} claim="The number of intakes is bounded." how={['verus', 'lean']} />
    </>
  );
};

// ------------------------------------------------------------ S5-4: the Budget as an hourglass laid on its side
export const F25: React.FC = () => {
  const S = useS();
  const tx = (t: number) => 420 + t * 100;
  const pre = S.on('5.68s') && !S.on('8.32s');
  const tilt = S.on('5.68s') ? 90 * S.ease('5.68s', 12) * (1 - S.ease('8.32s', 12)) : 0;
  // sand: falls while L runs, still while preempted, empty at "zero"
  const f = S.f / 30 - 0.2;
  const run = Math.max(0, Math.min(f, 5.68) - 3.76) + Math.max(0, Math.min(f, 9.44) - 8.32);
  const sand = clamp01(1 - run / 3.0);
  const blk = (y: number, a: number, b: number, k: string, dur = 18) => S.on(k) ? <rect x={tx(a)} y={y - 24} width={(b - a) * 100 * S.ease(k, dur)} height={48} rx={6} fill={rgba(C.text, 0.75)} /> : null;
  return (
    <>
      <H color={C.amber}>Budgets and deadlines</H>
      <Svg>
        <G at="0.20s">
          <Tx x={390} y={330} s={30} c={C.text} a="end">H</Tx>
          <Tx x={390} y={460} s={30} c={C.text} a="end">L</Tx>
          <line x1={410} y1={350} x2={1800} y2={350} stroke={C.line} strokeWidth={3} />
          <line x1={410} y1={480} x2={1800} y2={480} stroke={C.line} strokeWidth={3} />
        </G>
        {blk(452, 0.4, 3, '3.76s', 40)}
        {blk(322, 3, 6, '5.68s', 70)}
        {blk(452, 6, 13.5, '8.32s', 150)}
        {S.on('10.88s') ? <g opacity={S.lin('10.88s', 8)}><line x1={tx(8.4)} y1={480} x2={tx(8.4)} y2={385} stroke={C.red} strokeWidth={4} /><path d={`M${tx(8.4)},385 l40,12 l-40,12 Z`} fill={C.red} /></g> : null}
        {S.on('12.24s') ? [10, 11.8].map((t, i) => <g key={t} opacity={S.lin('12.24s', 8, i * 8)}><line x1={tx(t)} y1={500} x2={tx(t)} y2={410} stroke={C.copper} strokeWidth={4} strokeDasharray="6 5" /></g>) : null}
        <G at="3.76s"><Hourglass x={240} y={640} s={1.3} tilt={tilt} sand={sand} flowing={!pre && sand > 0 && S.on('3.76s')} /></G>
      </Svg>
      <Illus x={150} y={780} t="illustration" at="3.76s" />
      <Lb at="3.76s" x={130} y={520} s={26} c={C.amber} wt={700}>L's Budget</Lb>
      <Lb at="7.20s" x={340} y={600} s={26} c={C.amber} wt={700} out="8.32s">preempted: the meter freezes</Lb>
      <Lb at="10.88s" x={tx(8.4) + 50} y={372} s={24} c={C.red} wt={700}>overrun</Lb>
      <Lb at="12.24s" x={tx(10) - 50} y={510} s={24} c={C.copper} wt={600}>Kernel entries: no second flag</Lb>
      <EvCard x={420} y={600} w={660} s={24} at="15.68s" ac="15.68s" ah="15.68s" aa="15.68s" claim="An armed deadline slot belongs to a Task with a Release pending or a Job in progress." how={['lean']} />
      <EvCard x={1140} y={600} w={680} s={24} at="22.08s" ac="22.08s" ah="22.08s" aa="24.80s" lock claim="Time is charged only to the executing Job; an overrun is reported once per Job." how={['verus', 'lean']} assumes="the cycle-counter read" />
    </>
  );
};

// ------------------------------------------------------------ S5-5: on the rig, release timing; fills that stop short of the bound
export const F26: React.FC = () => {
  const S = useS();
  const C1 = 620, C2 = 1150;
  const row = (y: number, k: string, a: React.ReactNode, b: React.ReactNode, at: string, hiC?: string) => S.on(at) ? (
    <div style={{position: 'absolute', left: 0, top: y, width: 1700, height: 50, opacity: S.lin(at, 8), display: 'flex', alignItems: 'center', ...txt(26, 500, C.text, true)}}>
      <div style={{width: C1 - 30, paddingLeft: 30, color: C.dim, fontFamily: FONT, fontWeight: 600}}>{k}</div>
      <div style={{width: C2 - C1}}>{a}</div>
      <div style={{color: hiC || C.text, fontWeight: 700}}>{b}</div>
    </div>
  ) : null;
  const bar = (y: number, at: string, v: number, bound: number, lab: string, blab: string) => S.on(at) ? (
    <div style={{position: 'absolute', left: 30, top: y, width: 1300, height: 70, opacity: S.lin(at, 8)}}>
      <div style={{position: 'absolute', left: 0, top: 18, width: 1100, height: 30, borderRadius: 8, background: rgba(C.text, 0.06), border: `1.5px solid ${rgba(C.line, 1)}`}} />
      <div style={{position: 'absolute', left: 0, top: 18, width: 1100 * (v / (bound * 1.12)) * S.ease(at, 26, 6), height: 30, borderRadius: 8, background: rgba(C.amber, 0.85)}} />
      <div style={{position: 'absolute', left: 1100 / 1.12 - 3, top: 4, width: 6, height: 58, background: C.text, borderRadius: 3}} />
      <div style={{position: 'absolute', left: 1100 / 1.12 + 16, top: 12, ...txt(24, 700, C.text, true)}}>{blab}</div>
      <div style={{position: 'absolute', left: 1100 * (v / (bound * 1.12)) * S.ease(at, 26, 6) - 10, top: 50, transform: 'translateX(-100%)', ...txt(24, 700, C.amber, true)}}>{lab}</div>
    </div>
  ) : null;
  return (
    <>
      <Rig x={100} y={150} w={1720} h={860} at="1.04s" cmd="--release-timing">
        <div style={{position: 'relative', height: 800}}>
          <div style={{position: 'absolute', left: C1, top: 18, ...txt(28, 800, C.slate)}}>short · 180 s<div style={{marginTop: 4}}><Verdict at="9.92s" date="2026-12-04" s={28} /></div></div>
          <div style={{position: 'absolute', left: C2, top: 18, ...txt(28, 800, C.slate)}}>hour · 3,660 s<div style={{marginTop: 4}}><Verdict at="9.92s" date="2026-12-04" s={28} /></div></div>
          {row(110, 'periodic Releases', '40,487', '823,330', '13.08s')}
          {row(160, 'at their nominal instant', 'all at O + kT', 'all at O + kT', '16.88s')}
          {row(210, 'largest release lag', '7,986 cycles · 124.8 µs', '8,866 cycles · 138.5 µs', '19.20s')}
          {row(260, 'pulses answered', '9,999 / 9,999', '203,333 / 203,333', '26.96s')}
          {row(310, 'pulse to response', '100–12,240 µs · median 2,380', '100–12,640 µs · median 2,450', '26.96s')}
          {row(360, 'longest interrupt hold', '6,821 cycles · 106.6 µs', '6,980 cycles · 109.1 µs', '30.56s')}
          {row(410, 'counter wraps', '0', '13', '34.40s', C.amber)}
          {bar(480, '22.48s', 8866, 12500, 'hour lag 138.5 µs', '12,500 cycles · ~195 µs')}
          {bar(570, '30.56s', 6980, 11000, 'hold 6,980 cycles · 109.1 µs', '11,000 cycles')}
          {S.on('7.76s') ? (
            <div style={{position: 'absolute', left: 30, top: 680, width: 1100, height: 46, borderRadius: 8, border: `2px solid ${C.slate}`, display: 'flex', gap: 4, padding: 4, boxSizing: 'border-box', opacity: S.lin('7.76s', 8)}}>
              {Array.from({length: 22}, (_, i) => S.f > S.at('7.76s') + i * 2 ? <div key={i} style={{width: 46, borderRadius: 4, background: rgba(C.slate, 0.6)}} /> : null)}
            </div>
          ) : null}
          {S.on('7.76s') ? <div style={{position: 'absolute', left: 1150, top: 686, opacity: S.lin('7.76s', 8), ...txt(26, 700, C.slate, true)}}>SPIM0 · EasyDMA</div> : null}
          {S.on('34.40s') ? <svg width={200} height={200} style={{position: 'absolute', left: 1530, top: 330}}><Spool cx={100} cy={100} r={70} turn={S.ease('34.40s', 30)} /></svg> : null}
          {S.on('42.80s') ? <div style={{position: 'absolute', left: C2 - 16, top: 8, width: 420, height: 90, borderRadius: 12, border: `3px solid ${C.amber}`, opacity: S.lin('42.80s', 8)}} /> : null}
        </div>
      </Rig>
      <Lb at="34.40s" d={10} x={1560} y={800} s={24} c={C.amber} wt={700} w={340} wrap>where the clock proof meets real wraps</Lb>
    </>
  );
};

// ------------------------------------------------------------ S5-6: one red row that stays as green rows stack beneath it
export const F27: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.amber}>The pulse that was missed</H>
      <Rig x={100} y={250} w={1000} h={420} at="2.72s" cmd="hour run · 2026-11-01">
        <div style={{padding: '16px 0'}}>
          <div style={{padding: '0 22px 8px'}}><Verdict at="4.92s" ok={false} /></div>
          <div style={{position: 'relative'}}>
            <RRow at="8.88s" k="pulses answered" v="203,332 / 203,333" c={C.red} s={28} />
            {S.on('10.80s') ? <div style={{position: 'absolute', right: -170, top: 4, ...txt(26, 700, C.red, true), opacity: S.lin('10.80s', 8)}}>587.879 s</div> : null}
          </div>
          {['release lag', 'hold', 'events', 'Budget accounts'].map((t, i) => <RRow key={t} at="12.96s" d={i * 5} k={t} v="✓" c={C.green} s={28} />)}
        </div>
      </Rig>
      {S.on('20.56s') ? <div style={{position: 'absolute', left: 82, top: 362, width: 26, height: 26, borderRadius: 13, background: C.red, boxShadow: `0 0 18px ${C.red}`, opacity: S.lin('20.56s', 8)}} /> : null}
      <Lb at="22.80s" x={1300} y={340} s={30} c={C.red} wt={800}>open observation</Lb>
      <Svg>{S.on('22.80s') ? <path d="M1290,362 C1200,362 1180,372 1110,372" fill="none" stroke={C.red} strokeWidth={3} opacity={S.lin('22.80s', 8)} /> : null}</Svg>
      <In at="15.44s" x={1140} y={450} from="left"><Pill c={C.slate} s={28}>analysed</Pill></In>
      <In at="16.80s" x={1140} y={520} from="left"><Pill c={C.copper} s={28}>Kernel changed</Pill></In>
      {[0, 1].map(i => (
        <Rig key={i} x={100 + i * 30} y={700 + i * 150} w={1000} h={120} at="18.72s" cmd={`later hour run ${i + 1}`}>
          <div style={{padding: '12px 22px'}}><Verdict at="18.72s" s={30} /></div>
        </Rig>
      ))}
    </>
  );
};
