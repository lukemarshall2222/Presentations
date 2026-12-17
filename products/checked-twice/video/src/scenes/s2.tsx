// Scenes for section 2: The rig setup (S2-1, S2-2, S2-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, G, Draw, Mark, BoardI, HostI, Seal, Ladder, Rig, RRow, EarlierMark, along, poly, lerp, clamp01, bump, mix, txt, INK} from '../motifs';

// ------------------------------------------------------------ S2-1: one pulse's round trip through the bench
const TG = {x: 120, y: 620}, ST = {x: 640, y: 620}, SP = {x: 1020, y: 620}, BWD = 280, BHT = 160;
const AN = {x: 1420, y: 600, w: 380, h: 220};
const pinX = (i: number) => AN.x + 30 + i * 46;
const W_STIM: [number, number][] = [[ST.x - 16, ST.y + 80], [TG.x + BWD + 4, TG.y + 80]];
const W_D0: [number, number][] = [[TG.x + 160, TG.y + BHT], [TG.x + 160, 880], [pinX(0), 880], [pinX(0), AN.y + AN.h]];
const W_D6: [number, number][] = [[ST.x + 180, ST.y + BHT], [ST.x + 180, 920], [pinX(6), 920], [pinX(6), AN.y + AN.h]];
export const F13: React.FC = () => {
  const S = useS();
  const pulse = S.ease('14.64s', 30), d0 = S.ease('21.44s', 30), d6 = S.ease('25.28s', 30);
  const lanes = S.ease('25.28s', 20, 20);
  return (
    <>
      <H color={C.slate}>The bench</H>
      <Svg>
        {/* probe cables to the host */}
        <G at="4.96s"><HostI x={820} y={250} /></G>
        {[TG, ST, SP].map((b, i) => <Draw key={i} d={`M${b.x + BWD - 40},${b.y} C${b.x + BWD - 40},460 920,480 920,384`} p={S.ease('4.96s', 18, i * 4)} c={rgba(C.slate, i === 2 ? 0.35 : 0.8)} w={3} len={900} />)}
        <BoardI x={TG.x} y={TG.y} w={BWD} h={BHT} o={S.lin('0.80s', 10)} lit={S.lin('10.48s', 10)} />
        <BoardI x={ST.x} y={ST.y} w={BWD} h={BHT} o={S.lin('0.80s', 10, 4)} />
        <BoardI x={SP.x} y={SP.y} w={BWD} h={BHT} o={0.4 * S.lin('0.80s', 10, 8)} />
        {S.on('3.68s') ? [['Target', TG], ['Stimulus', ST], ['Spare (not wired)', SP]].map(([t, b]: any, i) => <Tx key={i} x={b.x + BWD / 2} y={b.y - 16} s={28} c={i === 2 ? C.dim : C.text} o={S.lin('3.68s', 10, i * 3)}>{t}</Tx>) : null}
        {/* the analyzer and its pins */}
        <G at="7.92s">
          <rect x={AN.x} y={AN.y} width={AN.w} height={AN.h} rx={14} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3.5} />
          <Tx x={AN.x + AN.w / 2} y={AN.y + 64} s={30} c={C.text}>logic analyzer</Tx>
          <Tx x={AN.x + AN.w / 2} y={AN.y + 104} s={24} c={C.dim} mono w={500}>fx2lafw · 8 channels</Tx>
        </G>
        {S.on('8.88s') ? Array.from({length: 8}, (_, i) => {
          const lit = i === 0 || i === 6;
          return (
            <g key={i} opacity={S.lin('8.88s', 8, i * 2)}>
              <rect x={pinX(i) - 12} y={AN.y + AN.h - 60} width={24} height={46} rx={4} fill={lit ? rgba(C.amber, 0.5) : rgba(C.slate, 0.25)} stroke={lit ? C.amber : C.slate} strokeWidth={2} />
              <Tx x={pinX(i)} y={AN.y + AN.h - 70} s={22} c={lit ? C.amber : C.dim} mono w={600}>D{i}</Tx>
            </g>
          );
        }) : null}
        {/* the wiring */}
        <G at="10.16s"><path d={poly(W_STIM)} stroke={C.slate} strokeWidth={3} fill="none" /></G>
        <G at="10.16s" d={6}><path d={poly(W_D0)} stroke={rgba(C.slate, 0.7)} strokeWidth={3} fill="none" /><path d={poly(W_D6)} stroke={rgba(C.slate, 0.7)} strokeWidth={3} fill="none" /></G>
        {pulse > 0 && pulse < 1 ? (() => { const [x, y] = along(W_STIM, pulse); return <circle cx={x} cy={y} r={13} fill={C.amber} />; })() : null}
        {d0 > 0 && d0 < 1 ? (() => { const [x, y] = along(W_D0, d0); return <circle cx={x} cy={y} r={12} fill={C.amber} />; })() : null}
        {d6 > 0 && d6 < 1 ? (() => { const [x, y] = along(W_D6, d6); return <circle cx={x} cy={y} r={12} fill={C.amber} />; })() : null}
        {/* two channel lanes: the D6 edge, then the D0 answer */}
        {lanes > 0 ? (
          <g opacity={lanes}>
            <Tx x={1150} y={298} s={24} c={C.dim} mono a="start">D6</Tx>
            <Tx x={1150} y={398} s={24} c={C.dim} mono a="start">D0</Tx>
            <path d="M1210,300 L1400,300 L1400,250 L1800,250" fill="none" stroke={C.amber} strokeWidth={4} />
            <path d="M1210,400 L1560,400 L1560,350 L1800,350" fill="none" stroke={C.amber} strokeWidth={4} />
            <line x1={1400} y1={450} x2={1560} y2={450} stroke={C.amber} strokeWidth={3} />
            <line x1={1400} y1={436} x2={1400} y2={464} stroke={C.amber} strokeWidth={3} />
            <line x1={1560} y1={436} x2={1560} y2={464} stroke={C.amber} strokeWidth={3} />
          </g>
        ) : null}
        {/* 64 ticks close into one microsecond */}
        {S.on('31.76s') ? (() => {
          const p = S.ease('31.76s', 20);
          return <g>
            {Array.from({length: 64}, (_, i) => { const x = lerp(100 + i * 9, 100 + i * 4.5, p); return <line key={i} x1={x} y1={980} x2={x} y2={1000} stroke={C.amber} strokeWidth={2} />; })}
            {p > 0.9 ? <path d="M100,970 L100,962 L388,962 L388,970" fill="none" stroke={C.amber} strokeWidth={3} opacity={(p - 0.9) * 10} /> : null}
          </g>;
        })() : null}
      </Svg>
      <Lb at="4.96s" x={1050} y={290} s={26} c={C.slate} wt={600} out="25.28s">J-Link probe to the host</Lb>
      <Lb at="10.48s" x={TG.x} y={TG.y + BHT + 14} s={24} c={C.amber} wt={700} w={BWD} center>application under test</Lb>
      <Lb at="14.64s" x={ST.x - 110} y={TG.y + 30} s={22} c={C.text} wt={600} mono>P1.01</Lb>
      <Lb at="14.64s" x={TG.x + BWD + 10} y={TG.y + 30} s={22} c={C.text} wt={600} mono>GPIOTE</Lb>
      {S.on('17.84s') ? <div style={{position: 'absolute', left: TG.x + 30, top: TG.y + 50, opacity: S.lin('17.84s', 8), ...txt(26, 800, C.bg, true), background: C.amber, borderRadius: 8, padding: '4px 12px'}}>pulse</div> : null}
      <Lb at="21.44s" x={TG.x + 172} y={840} s={22} c={C.text} wt={600} mono>P1.10</Lb>
      <Lb at="25.28s" d={20} x={1380} y={472} s={26} c={C.amber} wt={700}>pulse to response</Lb>
      <Lb at="29.48s" x={100} y={900} s={32} c={C.amber} wt={800} mono>64 MHz</Lb>
      <Lb at="31.76s" d={14} x={420} y={950} s={28} c={C.amber} wt={700} mono>64 cycles = 1 µs</Lb>
      <Lb at="31.76s" d={20} x={1280} y={960} s={22} c={C.dim} wt={500} mono>probe-rs 0.32.0 · sigrok-cli 0.7.2</Lb>
    </>
  );
};

// ------------------------------------------------------------ S2-2: one run, one command; the rigger's seal on the read-back
const STN: [string, string][] = [['Build', '2.32s'], ['Check', '6.00s'], ['Flash', '9.24s'], ['Run', '17.60s'], ['Read', '20.64s'], ['Judge', '30.00s']];
const CMD = 'cargo xtask hil --release-timing --short';
export const F14: React.FC = () => {
  const S = useS();
  const typed = clamp01((S.f - S.at('1.20s')) / 30);
  const mid = S.lin('35.36s', 12);
  const stx = (i: number) => 100 + i * 292;
  const flow = S.ease('9.24s', 16), back = S.ease('10.88s', 16);
  return (
    <>
      <H color={C.slate}>One run, one command</H>
      <In at="1.20s" x={100} y={232} w={1100} h={64} from="fade">
        <div style={{height: '100%', borderRadius: 12, background: '#0b0e13', border: `2px solid ${rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', paddingLeft: 20, ...txt(28, 600, C.text, true)}}>
          <span style={{color: C.dim}}>$&nbsp;</span>{CMD.slice(0, Math.round(CMD.length * typed))}
        </div>
      </In>
      {/* six stations */}
      {STN.map(([t, k], i) => {
        const on = S.on(k);
        const col = i === 1 ? C.checkers : C.slate;
        return (
          <In key={t} at="1.20s" d={4 + i * 2} x={stx(i)} y={330} w={250} h={100} from="fade" dim={i === 5 ? undefined : '40.00s'}>
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${on ? col : rgba(C.line, 0.9)}`, background: on ? rgba(col, 0.16) : rgba(C.panel, 0.6), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: S.f > S.at('40.00s') && i === 5 ? 0.35 : 1}}>
              <div style={{...txt(22, 700, C.dim, true)}}>{i + 1}</div>
              <div style={{...txt(30, 800, on ? C.text : C.dim)}}>{i === 5 && on ? 'rsk-hil' : t}</div>
            </div>
          </In>
        );
      })}
      <div style={{position: 'absolute', left: stx(0), top: 446, opacity: 1 - mid}}>{S.on('2.32s') ? <Pill c={C.slate} s={22}>a named variant</Pill> : null}</div>
      <div style={{position: 'absolute', left: stx(1) - 10, top: 446, display: 'flex', flexDirection: 'column', gap: 6, opacity: 1 - mid}}>
        {S.on('6.00s') ? <><Pill c={C.checkers} s={22} mono>Config_Checker</Pill><Pill c={C.checkers} s={22} mono>Link_Checker</Pill></> : null}
      </div>
      {/* flash, read back, compare: the seal */}
      <Svg style={{opacity: 1 - mid}}>
        <G at="9.24s"><BoardI x={300} y={560} w={240} h={140} /></G>
        <G at="9.24s">
          <rect x={980} y={560} width={260} height={140} rx={10} fill={rgba(C.checkers, 0.08)} stroke={C.checkers} strokeWidth={3} />
          <Tx x={1110} y={640} s={26} c={C.text}>build manifest</Tx>
        </G>
        {S.on('9.24s') && flow < 1 ? <rect x={lerp(stx(2) + 90, 380, flow)} y={lerp(440, 600, flow)} width={70} height={40} rx={6} fill={C.slate} /> : null}
        {S.on('10.88s') && back < 1 ? <rect x={lerp(560, 640, back)} y={lerp(600, 760, back)} width={70} height={40} rx={6} fill={C.slate} opacity={1 - back} /> : null}
        <Seal x1={540} y1={640} x2={980} y2={640} p={S.ease('15.12s', 18)} crimp={S.ease('15.12s', 12, 16)} />
      </Svg>
      {S.on('12.24s') ? (
        <div style={{position: 'absolute', left: 600, top: 760, opacity: S.lin('12.24s', 10) * (1 - mid), display: 'flex', flexDirection: 'column', gap: 8}}>
          {['board   ', 'manifest'].map((w, r) => (
            <div key={w} style={{...txt(26, 600, C.text, true), whiteSpace: 'pre'}}>
              <span style={{color: C.dim}}>{w}  </span>
              {'3f9a 0c71 e2d4 58b6'.split('').map((ch, i) => <span key={i} style={{color: S.f > S.at('12.24s') + 6 + i * 1.2 ? C.green : C.text}}>{ch}</span>)}
            </div>
          ))}
        </div>
      ) : null}
      {S.on('15.12s') ? <div style={{position: 'absolute', left: 620, top: 860, opacity: S.lin('15.12s', 10, 20) * (1 - mid)}}><Illus x={0} y={0} t="illustration: a rigger's seal" /></div> : null}
      {/* records out of RAM over the probe */}
      {([['event log', '23.12s'], ['ring · 512 Kernel entries', '24.16s'], ['release timing', '27.28s'], ['Budget accounts', '28.32s'], ['analyzer capture', '33.68s']] as [string, string][]).map(([t, k], i) => {
        if (!S.on(k)) return null;
        const p = S.ease(k, 18);
        const cap = i === 4;
        return (
          <div key={t} style={{position: 'absolute', left: 1330, top: lerp(940, 560 + i * 62, p), width: 480, height: 50, opacity: Math.min(1, p * 2) * (1 - mid), borderRadius: 8, boxSizing: 'border-box',
            border: `2px solid ${cap ? C.amber : C.slate}`, background: rgba(cap ? C.amber : C.slate, 0.12), display: 'flex', alignItems: 'center', paddingLeft: 14, gap: 10, ...txt(24, 700, C.text)}}>
            {t}
            {i === 1 ? <svg width={160} height={20}>{Array.from({length: 40}, (_, j) => <line key={j} x1={j * 4} y1={2} x2={j * 4} y2={18} stroke={C.slate} strokeWidth={1.5} />)}</svg> : null}
          </div>
        );
      })}
      <Lb at="20.64s" x={1330} y={500} s={24} c={C.dim} wt={600} out="35.36s">read over the probe</Lb>
      {/* the report, every step judged by code */}
      <Rig x={420} y={480} w={1080} h={340} at="36.16s" cmd="--release-timing --short" mark={false} ex>
        <div style={{padding: '14px 0'}}>
          {['build', 'check', 'flash and read back', 'run', 'read the records', 'judge'].map((t, i) => (
            <RRow key={t} at="36.16s" d={6 + i * 4} k={`step ${i + 1} · ${t}`} v="✓" c={C.text} s={28} />
          ))}
        </div>
      </Rig>
      <Lb at="36.16s" d={30} x={420} y={850} s={26} c={C.dim} wt={600}>each step judged by code, not by someone squinting at a trace</Lb>
    </>
  );
};

// ------------------------------------------------------------ S2-3: what the rig is for, and the caveat
const CHG: [string, string][] = [['a refused receive', '21.80s'], ['the safe state', '22.48s'], ['the EasyDMA write service', '23.60s'], ['deadline and Budget events in the safe state', '25.44s']];
export const F15: React.FC = () => {
  const S = useS();
  const ext = S.ease('18.88s', 18);
  const tx = (i: number) => 1060 + i * 170;
  return (
    <>
      <H color={C.slate}>What the rig is for</H>
      <Svg>
        <G at="1.52s"><Ladder x={100} y={250} w={250} small br={{rig: S.ease('1.52s', 12, 6)}} lab={['rig']} /></G>
        <Arrow x1={450} y1={520} x2={560} y2={330} at="5.04s" color={C.slate} w={4} />
        <Arrow x1={450} y1={530} x2={560} y2={450} at="10.48s" color={C.slate} w={4} />
        <Arrow x1={1240} y1={450} x2={1380} y2={450} at="12.16s" color={C.amber} w={4} />
        {/* the timeline: the last run, then four changes */}
        <G at="14.40s">
          <line x1={100} y1={930} x2={lerp(1000, 1800, ext)} y2={930} stroke={C.dim} strokeWidth={4} />
          <rect x={990} y={900} width={20} height={60} rx={4} fill={C.slate} />
        </G>
        {CHG.map(([t, k], i) => S.on(k) ? (
          <g key={t} opacity={S.lin(k, 8)} transform={`translate(0,${(1 - S.ease(k, 10)) * -30})`}>
            <line x1={tx(i) + 100} y1={905} x2={tx(i) + 100} y2={955} stroke={C.copper} strokeWidth={6} strokeLinecap="round" />
            <Tx x={tx(i) + 100} y={895} s={24} c={C.copper} mono>{i + 1}</Tx>
          </g>
        ) : null)}
        {S.on('30.40s') ? <Draw d="M780,590 C860,640 860,860 900,928" p={S.ease('30.40s', 16)} c={C.red} w={2.5} len={500} /> : null}
      </Svg>
      <In at="5.04s" x={570} y={270} w={660} h={110} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.1), padding: '14px 22px', ...txt(30, 700, C.text), whiteSpace: 'normal'}}>the chip is the hardware model: tested rule by rule</div>
      </In>
      <In at="10.48s" x={570} y={400} w={660} h={100} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${C.amber}`, background: rgba(C.amber, 0.08), padding: '14px 22px', display: 'flex', alignItems: 'center', ...txt(30, 700, C.text)}}>every time figure: measured</div>
      </In>
      <In at="12.16s" x={1390} y={400} w={420} h={100} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${C.lean}`, background: rgba(C.lean, 0.08), padding: '10px 20px', ...txt(26, 700, C.text), whiteSpace: 'normal'}}>the deadline theorem takes them as given</div>
      </In>
      <Lb at="14.40s" x={860} y={860} s={24} c={C.slate} wt={700}>last recorded run</Lb>
      <Lb at="14.40s" x={100} y={950} s={26} c={C.dim} wt={600}>one caveat, kept on screen</Lb>
      <Lb at="18.88s" x={1060} y={590} s={26} c={C.copper} wt={800}>the Kernel changed after it:</Lb>
      {CHG.map(([t, k], i) => <Lb key={t} at={k} x={1060} y={636 + i * 46} s={26} c={C.text} wt={600}><span style={{color: C.copper, fontFamily: MONO}}>{i + 1}</span>&nbsp;&nbsp;{t}</Lb>)}
      {/* the example report, now marked */}
      <Rig x={100} y={590} w={780} h={230} at="28.32s" cmd="--release-timing --short" mark="28.32s">
        <div style={{padding: '10px 0'}}>
          {['build', 'check', 'flash and read back'].map((t, i) => <RRow key={t} k={`step ${i + 1} · ${t}`} v="✓" s={24} />)}
        </div>
      </Rig>
      <Lb at="30.40s" x={100} y={830} s={26} c={C.red} wt={700}>every result: from the binary before</Lb>
    </>
  );
};
