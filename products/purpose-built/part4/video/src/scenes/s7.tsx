// Scenes for section 7: Evaluating parts (S7-1 throw parts out fast, S7-2 the ratings, S7-3 the deep round)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Chip, DevKit, Paper, Lines, Draw, Tick, Cross, Tx, txt, lerp, clamp01, bump, mix, PAPER, INK, INK2} from '../motifs';

/** A small datasheet (HTML), optionally with slots or a features column. */
const Sheet: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; rot?: number; children?: React.ReactNode; title?: string}> = ({x, y, w = 240, h = 300, o = 1, rot = 0, children, title = 'datasheet'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `rotate(${rot}deg)`}}>
    <Paper w={w} h={h} pad="16px 18px" style={{position: 'relative'}}>
      <div style={{...txt(24, 800, INK), marginBottom: 10}}>{title}</div>
      {children ?? <Lines n={7} w={w - 36} gap={22} h={7} seed={x} />}
    </Paper>
  </div>
);

// ================================================================ S7-1 Throw parts out fast
export const F27: React.FC = () => {
  const S = useS();
  const CY = 600; // the counter's edge
  const counter = S.ease('8.80s', 20);
  const first = S.ease('15.12s', 18);
  const out = S.ease('19.92s', 18);
  const next = S.ease('23.76s', 18);
  const price = S.ease('25.28s', 14);
  const qty = S.ease('26.88s', 24);
  const lead = S.on('28.32s') ? clamp01((S.f - S.at('28.32s')) / (S.at('30.92s') - S.at('28.32s'))) : 0;
  const MR0 = 1040, MRW = 720;
  const unit = lerp(2.4, 0.9, qty);
  return (
    <>
      <H color={C.red} at="0.30s">Throw parts out fast</H>
      {/* the pile, and other people's boards behind it */}
      <Svg>
        {S.on('5.52s') ? [0, 1, 2].map(i => <g key={i} opacity={S.ease('5.52s', 12, i * 3) * (1 - 0.6 * S.ease('7.20s', 14))}><DevKit x={180 + i * 150} y={290} s={0.9} /></g>) : null}
      </Svg>
      {[0, 1, 2, 3].map(i => <Sheet key={i} x={110 + i * 14} y={360 + i * 10} w={220} h={200} rot={-6 + i * 4} o={S.ease('1.04s', 12, i * 3)} />)}
      <Lb at="5.52s" d={6} x={110} y={220} s={26} c={C.slate} out="s1">other people’s choices</Lb>
      {/* the counter */}
      {counter > 0 ? <div style={{position: 'absolute', left: 100, top: CY, width: 1720 * counter, height: 14, borderRadius: 7, background: C.slate}} /> : null}
      <Lb at="8.80s" d={8} x={1640} y={CY + 22} s={24} c={C.slate}>counter</Lb>
      {/* must-have and want cards */}
      <In at="11.52s" x={1280} y={240} w={540}>
        <Paper w={540} pad="14px 22px" style={{position: 'relative'}} edge={C.red}>
          <div style={txt(28, 900, INK)}>must-have</div>
          <div style={txt(28, 600, INK)}>5 V DC supply</div>
          {S.on('17.60s') ? <div style={{...txt(26, 800, C.red), opacity: S.ease('17.60s', 10)}}>✗ needs 120 V AC: contraindicated</div> : null}
          <div style={txt(28, 600, INK)}>works at our temperature</div>
        </Paper>
      </In>
      <In at="12.48s" x={1280} y={470} w={540}>
        <Paper w={540} pad="10px 22px" style={{position: 'relative'}}>
          <div style={txt(28, 600, INK)}><b>want:</b> low noise · small</div>
        </Paper>
      </In>
      <Illus x={1280} y={548} t="for example" at="12.48s" d={6} />
      {/* the first candidate, refused */}
      {first > 0 && out < 1 ? (
        <div style={{position: 'absolute', left: lerp(560, 640, first) - 500 * out, top: lerp(340, 290, first) + 200 * out, opacity: first * (1 - out)}}>
          <Sheet x={0} y={0} w={300} h={290} title="candidate 1">
            <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
              <Lines n={3} w={260} gap={20} h={7} seed={3} />
              <div style={{height: 70, borderRadius: 6, border: `2px dashed ${INK2}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, INK2)}}>features (folded)</div>
            </div>
          </Sheet>
          {S.on('17.60s') ? <div style={{position: 'absolute', left: 230, top: -26, opacity: S.ease('17.60s', 10)}}><Pill c={C.red} s={28} solid>needs 120 V AC</Pill></div> : null}
        </div>
      ) : null}
      {S.on('19.92s') ? <Svg><Cross x={760} y={470} s={2.4} p={S.ease('19.92s', 10) * (1 - S.ease('s3', 10))} /></Svg> : null}
      <Lb at="21.60s" x={860} y={440} s={28} c={C.dim} out="s3">features: not studied</Lb>
      {/* the next candidate: price and lead time slots */}
      {next > 0 ? (
        <div style={{position: 'absolute', left: 560, top: 300 - (1 - next) * 40, opacity: next}}>
          <Paper w={560} h={280} pad="18px 24px" style={{position: 'relative'}}>
            <div style={txt(26, 800, INK)}>candidate 2: not on any datasheet</div>
            <div style={{display: 'flex', gap: 20, marginTop: 20}}>
              {['price', 'lead time'].map(t => <div key={t} style={{flex: 1, height: 150, borderRadius: 8, border: `3px dashed ${INK2}`, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 10, ...txt(28, 800, INK2)}}>{t}</div>)}
            </div>
          </Paper>
        </div>
      ) : null}
      {/* price tag and quantity dial (below the counter) */}
      {price > 0 ? (
        <div style={{position: 'absolute', left: 300, top: 680, opacity: price, display: 'flex', alignItems: 'center', gap: 40}}>
          <div style={{padding: '14px 26px', borderRadius: '14px 40px 40px 14px', background: PAPER, ...txt(40, 800, INK, true)}}>${unit.toFixed(2)} <span style={txt(24, 600, INK2)}>each</span></div>
          {S.on('26.88s') ? (
            <div style={{opacity: S.ease('26.88s', 10), textAlign: 'center'}}>
              <svg width={150} height={150}><circle cx={75} cy={75} r={62} fill="none" stroke={C.dim} strokeWidth={6} /><line x1={75} y1={75} x2={75 + 52 * Math.cos(Math.PI * (0.8 + 1.4 * qty))} y2={75 + 52 * Math.sin(Math.PI * (0.8 + 1.4 * qty))} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /></svg>
              <div style={txt(30, 700, C.gold, true)}>{qty < 0.33 ? '10' : qty < 0.66 ? '1,000' : '10,000'} <span style={txt(24, 600, C.dim)}>pcs</span></div>
            </div>
          ) : null}
        </div>
      ) : null}
      <Illus x={300} y={940} t="prices: for example" at="26.88s" />
      {/* the month ruler */}
      {S.on('28.32s') ? (
        <Svg>
          <g opacity={S.ease('28.32s', 10)}>
            <line x1={MR0} y1={760} x2={MR0 + MRW} y2={760} stroke={C.dim} strokeWidth={3} />
            {Array.from({length: 7}, (_, m) => <g key={m}><line x1={MR0 + m * MRW / 6} y1={750} x2={MR0 + m * MRW / 6} y2={772} stroke={C.dim} strokeWidth={3} /><Tx x={MR0 + m * MRW / 6} y={806} s={24} c={C.dim} mono w={500}>{m}</Tx></g>)}
            <Tx x={MR0 + MRW + 20} y={806} s={24} c={C.dim} a="start">months</Tx>
            <path d={`M${MR0 + lead * MRW},740 l-16,-26 l32,0 Z`} fill={C.gold} />
          </g>
        </Svg>
      ) : null}
      <Lb at="30.92s" x={MR0 + MRW - 120} y={660} s={32} c={C.gold}>6 months</Lb>
      <Lb at="28.32s" x={MR0} y={660} s={28} c={C.text}>lead time</Lb>
      {/* the vendor */}
      <Svg>
        {S.on('33.60s') ? (
          <g transform="translate(1100,900)" opacity={S.ease('33.60s', 10)}>
            <path d="M-26,-30 C-34,-6 -10,26 18,34 L30,18 L14,6 L4,14 C-6,8 -12,-2 -14,-12 L-4,-20 L-12,-38 Z" fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={4} strokeLinejoin="round" />
          </g>
        ) : null}
      </Svg>
      <Lb at="33.60s" d={4} x={1150} y={880} s={30} c={C.teal}>vendor or distributor</Lb>
      <In at="36.24s" x={1500} y={876} from="left"><Pill c={C.blue} s={28}>example code</Pill></In>
      <In at="37.36s" x={1500} y={940} from="left"><Pill c={C.blue} s={28}>app notes</Pill></In>
    </>
  );
};

// ================================================================ S7-2 First filter: the ratings
const RAT: [string, string][] = [['VIN to GND', '−0.3 to +6 V'], ['Output current', '100 mA, momentary'], ['Input current', '10 mA, continuous'], ['Maximum junction temperature', '150 °C'], ['Operating temperature range', '−40 to +105 °C'], ['Storage temperature range', '−60 to +150 °C']];
export const F28: React.FC = () => {
  const S = useS();
  const SX = 1440, SY0 = 300, SY1 = 940; // the voltage scale, −1 V .. 7 V
  const vy = (v: number) => lerp(SY1, SY0, (v + 1) / 8);
  const lift = S.ease('9.36s', 18);
  const m5 = S.ease('11.52s', 12);
  const ok = S.ease('12.64s', 10);
  const inner = S.ease('13.76s', 18);
  const pulse = S.on('16.00s') ? bump(S.lin('16.00s', 24)) : 0;
  const s2 = S.ease('s2', 12) * (1 - S.ease('s3', 12));
  const fails = S.ease('18.24s', 16);
  const why = S.ease('19.60s', 12);
  const ghost = S.on('21.20s') ? clamp01((S.f - S.at('21.20s')) / 40) : 0;
  const gauges = S.ease('23.68s', 14) * (1 - S.ease('s4', 12));
  const needle = (k: string) => S.on(k) ? Math.sin(clamp01(S.lin(k, 24)) * Math.PI * 1.5) * 0.4 + 0.5 * S.ease(k, 24) : 0;
  const s4 = S.ease('s4', 14);
  const nSheets = S.on('37.44s') ? 2 : S.on('34.08s') ? 1 : 4;
  const fifth = S.on('31.52s') && !S.on('34.08s') ? bump(S.lin('31.52s', 40)) : 0;
  return (
    <>
      <H color={C.red} at="0.30s">First filter: the ratings</H>
      {/* the absolute maximum ratings table */}
      <In at="4.12s" x={100} y={240} w={1080}>
        <div style={{background: C.panel2, border: `2px solid ${C.line}`, borderRadius: 14, overflow: 'hidden'}}>
          <div style={{padding: '12px 22px', borderBottom: `2px solid ${C.line}`}}>
            <div style={txt(30, 800, C.text)}>Absolute maximum ratings</div>
            <div style={txt(24, 600, C.dim)}>over operating free-air temperature range</div>
          </div>
          {RAT.map(([a, b], i) => (
            <div key={i} style={{display: 'flex', padding: '9px 22px', background: i === 0 && lift > 0 ? rgba(C.gold, 0.12 * lift) : undefined}}>
              <span style={{...txt(28, 600, C.text), width: 600}}>{a}</span><span style={txt(28, 700, i === 0 ? C.gold : C.text, true)}>{b}</span>
            </div>
          ))}
        </div>
      </In>
      <Svg>
        {/* the voltage scale */}
        {lift > 0 ? (
          <g opacity={lift}>
            <line x1={SX} y1={SY0} x2={SX} y2={SY1} stroke={C.dim} strokeWidth={3} />
            {[-1, 0, 1, 2, 3, 4, 5, 6, 7].map(v => <g key={v}><line x1={SX - 10} y1={vy(v)} x2={SX} y2={vy(v)} stroke={C.dim} strokeWidth={3} /><Tx x={SX - 20} y={vy(v) + 9} s={24} c={C.dim} a="end" mono w={500}>{v}</Tx></g>)}
            <Tx x={SX - 20} y={SY0 - 26} s={24} c={C.dim} a="end">V</Tx>
            <rect x={SX + 20} y={vy(7)} width={200} height={vy(6) - vy(7)} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={3} />
            <rect x={SX + 20} y={vy(6)} width={200} height={vy(-0.3) - vy(6)} rx={6} fill="none" stroke={mix(C.text, C.gold, pulse)} strokeWidth={4 + 3 * pulse} />
            {inner > 0 ? <rect x={SX + 60} y={vy(5)} width={120} height={(vy(2.7) - vy(5)) * inner} rx={6} fill={rgba(C.green, 0.35)} stroke={C.green} strokeWidth={3 + 3 * pulse} /> : null}
            {m5 > 0 ? <g opacity={m5}><line x1={SX + 10} y1={vy(5)} x2={SX + 240} y2={vy(5)} stroke={C.gold} strokeWidth={5} /><path d={`M${SX + 250},${vy(5)} l20,-12 l0,24 Z`} fill={C.gold} /></g> : null}
            {ok > 0 ? <Tick x={SX + 300} y={vy(5)} s={1.4} p={ok} /> : null}
          </g>
        ) : null}
      </Svg>
      <Lb at="9.36s" d={8} x={SX + 20} y={vy(7) - 4} w={200} s={24} c={C.red} center>never exceed</Lb>
      <Lb at="9.36s" d={8} x={SX + 240} y={vy(6) - 18} s={24} c={C.text} mono>+6 V</Lb>
      <Lb at="9.36s" d={8} x={SX + 240} y={vy(-0.3) - 18} s={24} c={C.text} mono>−0.3 V</Lb>
      <Lb at="11.52s" x={SX + 280} y={vy(5) + 26} s={26} c={C.gold} mono>5 V supply</Lb>
      <Lb at="13.76s" x={SX + 245} y={vy(3.6)} w={200} s={26} c={C.green} wrap>supply range 2.7 V to 5 V</Lb>
      {/* the rejected sheet and its note */}
      {s2 > 0 ? (
        <div style={{opacity: s2}}>
          {[0, 1].map(i => <Sheet key={i} x={120 + i * 12} y={760 + i * 8} w={160} h={170} rot={-4 + i * 5} />)}
          <Sheet x={lerp(700, 460, fails)} y={720} w={240} h={230} title="rejected" />
          {why > 0 ? <Paper x={lerp(900, 720, why)} y={780} w={320} h={74} pad="10px 16px" rot={-3} style={{opacity: why}}><div style={txt(26, 800, INK)}>why: needs 120 V AC</div></Paper> : null}
          {ghost > 0 ? <div style={{position: 'absolute', left: lerp(460, 300, bump(ghost) * 0.9), top: 740, opacity: 0.35 * bump(ghost)}}><Sheet x={0} y={0} w={200} h={200} title="again?" /></div> : null}
        </div>
      ) : null}
      {/* gauges */}
      {gauges > 0 ? (
        <Svg>
          {[['fast?', '25.56s'], ['output?', '26.80s'], ['noise?', '28.24s']].map(([t, k], i) => {
            const cx = 240 + i * 320, cy = 900;
            const a = Math.PI * (1 + needle(k));
            return (
              <g key={t} opacity={gauges}>
                <path d={`M${cx - 90},${cy} A90,90 0 0 1 ${cx + 90},${cy}`} fill="none" stroke={C.gold} strokeWidth={8} />
                <line x1={cx} y1={cy} x2={cx + 76 * Math.cos(a)} y2={cy + 76 * Math.sin(a)} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
                <Tx x={cx} y={cy + 46} s={30} c={C.gold}>{t}</Tx>
              </g>
            );
          })}
        </Svg>
      ) : null}
      {gauges > 0 ? <div style={{position: 'absolute', left: 1080, top: 940, opacity: gauges}}><Illus x={0} y={0} t="illustration" /></div> : null}
      <Lb at="23.68s" x={140} y={700} s={30} c={C.gold} out="s4">typical characteristics</Lb>
      {/* two to four candidates */}
      {s4 > 0 ? (
        <div style={{opacity: s4}}>
          {Array.from({length: 4}, (_, i) => {
            const vis = i < nSheets ? 1 : 0;
            return <Sheet key={i} x={160 + i * 200} y={700} w={170} h={190} o={i === 1 && S.on('37.44s') ? S.ease('37.44s', 12) : vis * (S.on('34.08s') && i > 0 ? 1 - S.ease('34.08s', 10) : 1)} title="finalist" />;
          })}
          {fifth > 0 ? <Sheet x={960 - 120 * fifth} y={700} w={170} h={190} o={fifth} title="5th" /> : null}
          <div style={{position: 'absolute', left: 150, top: 905, width: lerp(780, S.on('37.44s') ? 380 : 190, S.ease('34.08s', 14)), height: 20, borderLeft: `4px solid ${C.blue}`, borderRight: `4px solid ${C.blue}`, borderBottom: `4px solid ${C.blue}`}} />
        </div>
      ) : null}
      <Lb at="29.52s" x={160} y={940} s={30} c={C.blue} out="34.08s">2 to 4</Lb>
      <Lb at="31.52s" x={980} y={640} s={28} c={C.gold} out="34.08s">more than 4: ask purchasing</Lb>
      <Lb at="34.08s" x={600} y={760} s={28} c={C.gold}>one or none: criteria too strict?</Lb>
      <Lb at="37.44s" x={600} y={810} s={28} c={C.blue}>keep the best two</Lb>
    </>
  );
};

// ================================================================ S7-3 The deep round
export const F29: React.FC = () => {
  const S = useS();
  const CY = 600;
  const XS = [180, 560, 940];
  const app = S.ease('2.96s', 12);
  const graphs = S.ease('12.00s', 16);
  const crit: [string, string][] = [['temperature', '15.40s'], ['supply', '16.12s'], ['noise', '16.88s']];
  const order = S.ease('18.48s', 18);
  const ord0 = [0, 1, 2], ord1 = [1, 0, 2];
  const code = S.ease('20.40s', 14) * (1 - S.ease('s4', 12));
  const blink = S.on('22.48s') ? bump(S.lin('22.48s', 16)) : 0;
  const s4 = S.ease('26.40s', 14) * (1 - S.ease('s5', 12));
  const slide = S.ease('27.84s', 30);
  const room = S.ease('29.84s', 14);
  const head = S.ease('30.64s', 16);
  const s5 = S.ease('33.52s', 18);
  return (
    <>
      <H color={C.blue} at="0.30s">The deep round</H>
      {/* the counter, from before */}
      <div style={{position: 'absolute', left: 100, top: CY, width: 1720, height: 14, borderRadius: 7, background: C.slate}} />
      {XS.map((x, i) => (
        <In key={i} at="0.48s" d={i * 3} x={x} y={CY - 320} w={300} h={310}>
          <Paper w={300} h={310} pad="14px 18px" style={{position: 'relative'}}>
            <div style={txt(24, 800, INK)}>finalist {i + 1}</div>
            <div style={{...txt(24, 600, INK2), opacity: app, marginTop: 6, whiteSpace: 'normal'}}>{i === 1 ? 'applications: underwater sensor networks' : 'applications: …'}</div>
            {s5 > 0 ? (
              <div style={{marginTop: 10, opacity: s5}}>
                <div style={txt(24, 800, INK)}>features</div>
                {[0, 1, 2, 3].map(k => <div key={k} style={{height: 8, borderRadius: 4, background: rgba(INK, 0.4), width: `${70 + 20 * ((k + i) % 2)}%`, marginTop: 12}} />)}
              </div>
            ) : graphs > 0 ? (
              <svg width={264} height={130} style={{marginTop: 14, opacity: graphs}}>
                <line x1={6} y1={120} x2={258} y2={120} stroke={INK2} strokeWidth={3} /><line x1={6} y1={0} x2={6} y2={120} stroke={INK2} strokeWidth={3} />
                <path d={`M6,${110 - i * 10} C80,${90 - 30 * i} 160,${40 + 20 * i} 258,${30 + 10 * i}`} fill="none" stroke="#b07a12" strokeWidth={4} strokeDasharray="400 400" strokeDashoffset={400 * (1 - graphs)} />
              </svg>
            ) : null}
          </Paper>
        </In>
      ))}
      {/* buoy and toaster */}
      <Svg>
        {S.on('6.32s') ? (
          <g transform={`translate(${XS[1] + 340},${CY - 220})`} opacity={S.ease('6.32s', 12) * (1 - S.ease('s2', 12))}>
            <path d="M-40,40 Q0,20 40,40" fill="none" stroke={C.blue} strokeWidth={4} />
            <path d="M-20,30 L20,30 L12,-10 L-12,-10 Z" fill={rgba(C.gold, 0.3)} stroke={C.gold} strokeWidth={4} />
            <line x1={0} y1={-10} x2={0} y2={-40} stroke={C.gold} strokeWidth={4} /><circle cx={0} cy={-44} r={6} fill={C.gold} />
            <line x1={0} y1={30} x2={0} y2={80} stroke={C.dim} strokeWidth={3} strokeDasharray="5 5" /><rect x={-10} y={80} width={20} height={20} rx={4} fill="none" stroke={C.dim} strokeWidth={3} />
          </g>
        ) : null}
        {S.on('10.32s') ? (
          <g transform={`translate(${XS[1] + 500},${CY - 200})`} opacity={S.ease('10.32s', 12) * (1 - S.ease('s2', 12))}>
            <rect x={-50} y={-30} width={100} height={70} rx={16} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={4} />
            <line x1={-26} y1={-30} x2={-26} y2={-44} stroke={C.slate} strokeWidth={5} /><line x1={12} y1={-30} x2={12} y2={-44} stroke={C.slate} strokeWidth={5} />
          </g>
        ) : null}
      </Svg>
      <Lb at="10.32s" d={4} x={XS[1] + 560} y={CY - 250} s={56} c={C.gold} out="s2">?</Lb>
      <Lb at="10.32s" d={4} x={XS[1] + 450} y={CY - 140} w={120} s={24} c={C.slate} center out="s2">toaster</Lb>
      {/* the criteria card */}
      <In at="12.00s" x={1360} y={260} w={460}>
        <Paper w={460} h={300} pad="16px 22px" style={{position: 'relative'}}>
          <div style={txt(28, 900, INK)}>criteria</div>
          <div style={txt(24, 600, INK2)}>5 V DC supply · our temperature</div>
          {crit.map(([t, k], i) => {
            const slot = lerp(ord0.indexOf(i), ord1.indexOf(i), order);
            return S.on(k) ? <div key={t} style={{position: 'absolute', left: 22, top: 110 + slot * 56, display: 'flex', gap: 12, alignItems: 'center', opacity: S.ease(k, 10)}}>
              <span style={txt(26, 700, INK2, true)}>{['1', '2', '3'][Math.round(slot)]}.</span><span style={txt(30, 700, '#8a5a00')}>{t}</span></div> : null;
          })}
        </Paper>
      </In>
      {/* code cards half typed, a prototype board */}
      {code > 0 ? XS.map((x, i) => (
        <div key={i} style={{position: 'absolute', left: x, top: CY + 50, width: 300, opacity: code, background: '#0d1328', border: `2px solid ${C.blue}`, borderRadius: 12, padding: '12px 16px'}}>
          {[70, 90, 55].map((w, k) => <div key={k} style={{height: 10, borderRadius: 5, width: `${w * Math.min(1, S.lin('20.40s', 30) * 2 - k * 0.3)}%`, marginBottom: 12, background: k === 1 ? C.gold : rgba(C.text, 0.35)}} />)}
        </div>
      )) : null}
      {code > 0 ? <Svg><DevKit x={XS[0] + 150} y={CY + 230} s={0.9} o={code * S.ease('22.48s', 10)} blink={blink} /></Svg> : null}
      <Lb at="20.40s" x={XS[2] + 330} y={CY + 70} s={28} c={C.gold} out="s4">the tricky part</Lb>
      <Lb at="22.48s" x={XS[0] + 240} y={CY + 210} s={28} c={C.blue} out="s4">prototype a little</Lb>
      {/* the bigger sibling */}
      {s4 > 0 ? (
        <Svg>
          <g opacity={s4}>
            <rect x={540} y={730} width={300} height={240} rx={8} fill="none" stroke={rgba(C.copper, 0.5)} strokeWidth={3} strokeDasharray="8 8" />
            <g transform={`translate(${lerp(1300, 690, slide)},850)`}>
              <rect x={-120} y={-100} width={240} height={200} rx={12} fill={rgba(C.slate, 0.1)} stroke={rgba(C.slate, 0.7)} strokeWidth={4} />
              {Array.from({length: 6}, (_, k) => <rect key={k} x={-138} y={-80 + k * 30} width={18} height={10} fill={C.copper} />)}
              {Array.from({length: 6}, (_, k) => <rect key={'r' + k} x={120} y={-80 + k * 30} width={18} height={10} fill={C.copper} />)}
              {room > 0 ? Array.from({length: 6}, (_, k) => <rect key={'m' + k} x={-96 + (k % 3) * 66} y={(k < 3 ? -86 : 50)} width={56} height={30} rx={4} fill={rgba(C.lilac, 0.4)} stroke={C.lilac} strokeWidth={2} opacity={room} />) : null}
            </g>
            <g transform="translate(690,850)">
              <rect x={-80} y={-70} width={160} height={140} rx={10} fill={mix(C.bg, C.slate, 0.3)} stroke={C.slate} strokeWidth={4} />
              {Array.from({length: 6}, (_, k) => <rect key={k} x={-98} y={-80 + k * 30} width={18} height={10} fill={slide > (k + 1) / 7 ? C.gold : C.copper} />)}
              {Array.from({length: 6}, (_, k) => <rect key={'r' + k} x={80} y={-80 + k * 30} width={18} height={10} fill={slide > (k + 1) / 7 ? C.gold : C.copper} />)}
            </g>
            {/* usage bar */}
            <rect x={1000} y={700} width={60} height={260} rx={8} fill="none" stroke={C.text} strokeWidth={3} />
            <rect x={1004} y={960 - 4 - 200 * lerp(1, 0.6, head)} width={52} height={200 * lerp(1, 0.6, head)} rx={6} fill={rgba(C.blue, 0.7)} />
            {head > 0 ? <rect x={1004} y={704} width={52} height={(256 - 200 * 0.6) * head} rx={6} fill={rgba(C.green, 0.25)} stroke={C.green} strokeWidth={2} strokeDasharray="6 5" /> : null}
          </g>
        </Svg>
      ) : null}
      <Lb at="27.84s" x={850} y={940} s={26} c={C.copper} out="s5">pin-for-pin compatible</Lb>
      <Lb at="29.84s" x={1180} y={730} s={28} c={C.lilac} out="s5">more room</Lb>
      <Lb at="30.64s" x={1080} y={780} s={32} c={C.green} out="s5">headroom</Lb>
      <Lb at="30.64s" d={8} x={1080} y={830} w={640} s={26} c={C.dim} wt={600} wrap out="s5">like the same tablet in a higher strength</Lb>
      {/* the feature lists connected */}
      {s5 > 0 ? <Svg>{[0, 1, 2, 3].map(k => <g key={k}><line x1={XS[0] + 300} y1={CY - 180 + k * 20} x2={XS[1]} y2={CY - 180 + k * 20} stroke={C.blue} strokeWidth={3} opacity={s5 * 0.8} /><line x1={XS[1] + 300} y1={CY - 180 + k * 20} x2={XS[2]} y2={CY - 180 + k * 20} stroke={C.blue} strokeWidth={3} opacity={s5 * 0.8} /></g>)}</Svg> : null}
      <In at="37.04s" x={560} y={CY + 60} w={800}>
        <div style={{textAlign: 'center'}}><Pill c={C.blue} s={40} solid>written for you now</Pill></div>
      </In>
    </>
  );
};
