// Scenes for section 10: Outro (S10-1)
import React from 'react';
import {C, rgba, useS} from '../kit';
import {Lb, Tx, Layer, Terminal, Board, LampTest, GuardedSwitch, Placard, Checklist, Tab, TABS, Station, Medical, CapLamp, Recorder, Gate, lerp, bump, txt, CAUTION, CAPOFF} from '../motifs';

const LINES: {chip: string; c: string; t: string; at: string}[] = [
  {chip: 'tests', c: C.green, t: 'three kinds: power-on, unit, bring-up', at: '2.72s'},
  {chip: 'memory', c: C.lilac, t: 'read, write a formula, verify, write back, verify', at: '14.48s'},
  {chip: 'command', c: C.teal, t: 'a table of names, functions and help; the invoker never knows', at: '22.24s'},
  {chip: 'errors', c: C.red, t: 'degrade or stop, few codes, one check, record, not print', at: '30.16s'},
];
const ACT: [string, string][] = [['s1', 's2'], ['s2', 's3'], ['s3', 's4'], ['s4', 's5']];

export const F33: React.FC = () => {
  const S = useS();
  const recapO = 1 - 0.85 * S.ease('42.32s', 14) - 0.15 * S.ease('s6', 12);
  const stage = (k: number) => S.ease(ACT[k][0], 10, 6) * (1 - S.ease(ACT[k][1], 8));
  const lampFlash = bump(S.lin('4.32s', 18));
  const rows = ['15.44s', '16.68s', '17.76s', '18.84s', '20.48s'].map(k => S.ease(k, 12));
  const card = S.ease('42.32s', 12) * (1 - S.ease('s6', 10));
  const big = S.ease('s6', 14);
  return (
    <>
      {/* the board and the terminal, small along the top */}
      <div style={{position: 'absolute', inset: 0, opacity: recapO}}>
        <Layer o={S.ease('0.40s', 10) * (1 - big)}><Board x={100} y={110} s={0.4} labels={false} /></Layer>
        <Terminal x={440} y={110} w={460} h={176} s={24} at="0.40s" lines={[{t: 'help', at: '0.40s', cmd: true}]} />
        {/* the four recap lines */}
        {LINES.map((l, i) => {
          const active = i < 4 ? stage(i) : 0;
          return S.on(l.at) ? (
            <div key={l.chip} style={{position: 'absolute', left: 100, top: 330 + i * 160, width: 820, display: 'flex', gap: 22, alignItems: 'flex-start', opacity: S.ease(l.at, 10) * (0.55 + 0.45 * Math.max(active, S.on('s5') ? 1 : 0))}}>
              <span style={{flexShrink: 0, padding: '6px 16px', borderRadius: 12, background: rgba(l.c, 0.16), border: `2.5px solid ${l.c}`, ...txt(28, 800, l.c)}}>{l.chip}</span>
              <span style={{...txt(30, 600, C.text), whiteSpace: 'normal', lineHeight: 1.3, paddingTop: 4}}>{l.t}</span>
            </div>
          ) : null;
        })}
        {/* the stage: each line's own pictures */}
        <Layer o={stage(0)}>
          <LampTest x={1000} y={340} s={1} lit={lampFlash} />
          <GuardedSwitch x={1580} y={420} s={1.1} guard={S.ease('10.32s', 12)} />
          <Placard x={1300} y={720} peel={S.ease('12.96s', 24)} />
        </Layer>
        <Layer o={stage(1)}>
          <Checklist x={1080} y={320} rows={rows} />
        </Layer>
        {stage(2) > 0 ? (
          <div style={{position: 'absolute', inset: 0, opacity: stage(2)}}>
            {TABS.map((r, i) => <Tab key={r.name} x={980} y={300 + i * 100} w={840} row={r} o={S.ease('23.36s', 8, i * 3)} />)}
          </div>
        ) : null}
        <Layer o={stage(2) * S.ease('26.80s', 10)}>
          <rect x={1000} y={800} width={200} height={90} rx={14} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={3} />
          <Tx x={1100} y={856} s={28} c={C.text} w={700}>invoker</Tx>
          <line x1={1560} y1={730} x2={1560} y2={980} stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" />
          {[760, 845, 930].map((y, i) => (
            <g key={i}>
              <line x1={1200} y1={845} x2={1540} y2={y} stroke={C.blue} strokeWidth={2.5} />
              <line x1={1540} y1={y - 14} x2={1540} y2={y + 14} stroke={C.blue} strokeWidth={4} />
              <rect x={1568} y={y - 8} width={80} height={16} rx={8} fill={rgba(C.slate, 0.3)} />
            </g>
          ))}
        </Layer>
        <Layer o={stage(3)}>
          <g opacity={S.ease('31.12s', 8)}>
            <Station x={1020} y={470} s={0.55} phase={S.f} stopped={[0, 1, 0]} />
            <Medical x={1220} y={470} s={0.42} phase={S.f * 2} />
          </g>
          <g opacity={S.ease('33.84s', 8)}>
            {[0, 1, 2].map(k => <CapLamp key={k} x={1320 + k * 160} y={350} w={140} h={60} c={k === 1 ? CAUTION : null} lit={k === 1 ? 1 : 0} />)}
            <CapLamp x={1400} y={440} w={240} h={70} c={C.red} lit={0.25} />
          </g>
          <g opacity={S.ease('35.36s', 8)}>
            <Gate x={1020} y={700} shut={0} c={C.green} />
            <Tx x={1060} y={708} s={24} c={C.text} w={600} mono a="start">if (error != NO_ERROR)</Tx>
          </g>
          <g opacity={S.ease('38.00s', 8)}>
            <Recorder x={1220} y={860} s={0.4} vals={Array(8).fill(null)} head={(Math.floor(S.f / 10)) % 8} />
          </g>
          <g opacity={S.ease('39.52s', 8)}>
            <rect x={1480} y={830} width={260} height={70} rx={10} fill={CAPOFF} stroke={C.slate} strokeWidth={3} />
            {[0, 1, 2].map(k => <rect key={k} x={1530 + k * 70} y={780} width={14} height={80} fill={C.gold} />)}
          </g>
        </Layer>
      </div>
      {/* the question card, no countdown */}
      {card > 0 ? (
        <div style={{position: 'absolute', left: 330, top: 300, width: 1260, height: 500, boxSizing: 'border-box', borderRadius: 22, background: '#1b1f27', border: `3px solid ${C.line}`, padding: '48px 60px', opacity: card}}>
          <div style={{...txt(30, 700, C.dim), marginBottom: 22}}>a question worth being ready for</div>
          {S.on('44.32s') ? <div style={{...txt(40, 700, C.text), whiteSpace: 'normal', opacity: S.ease('44.32s', 10)}}>Tell me about a project that went well,</div> : null}
          {S.on('47.04s') ? <div style={{...txt(40, 700, C.text), whiteSpace: 'normal', lineHeight: 1.3, marginTop: 10, opacity: S.ease('47.04s', 10)}}>then one that didn't: what happened, and how did you work through it?</div> : null}
          <div style={{display: 'flex', gap: 18, marginTop: 40}}>
            {[['requirements', '54.00s', C.gold], ['risk', '54.56s', C.gold], ['communication', '55.44s', C.gold], ['not just who to blame', '56.80s', C.slate]].map(([t, k, c]) => S.on(k) ? (
              <span key={t} style={{padding: '6px 18px', borderRadius: 12, border: `2.5px solid ${c}`, background: rgba(c, 0.14), ...txt(30, 700, c), opacity: S.ease(k, 8)}}>{t}</span>
            ) : null)}
          </div>
        </div>
      ) : null}
      {/* the terminal, forward and large: build the tests in once */}
      {big > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: big}}>
          <Terminal x={360} y={lerp(320, 300, big)} w={1200} h={380} s={40} at="s6" cursor="65.04s" lines={[
            {t: 'build the tests in once', at: '64.16s', c: C.green},
          ]} />
          {!S.on('64.16s') ? <div style={{position: 'absolute', left: 360 + 22, top: 300 + 46 + 14, ...txt(40, 700, C.teal, true)}}>{'> '}</div> : null}
        </div>
      ) : null}
    </>
  );
};
