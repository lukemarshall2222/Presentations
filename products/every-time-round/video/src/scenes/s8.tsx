// Scenes for section 8: Outro (S8-1, S8-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {txt, lerp, clamp01, LoopLine, LL, loopPt, routePt, BufferStop, Signal} from '../motifs';
import {Timetable} from './s0';

// ---------------------------------------------------------------- S8-1
type Entry = {at: string; t: React.ReactNode; pic: React.ReactNode; notes: {at: string; t: React.ReactNode; c?: string; bg?: string}[]};
export const F24: React.FC = () => {
  const S = useS();
  const rows: Entry[] = [
    {at: '3.36s', t: 'Write the contract', pic: (
      <div style={{width: 170, borderRadius: 10, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.16), padding: '10px 12px', boxSizing: 'border-box'}}>
        <div style={{...txt(22, 700, C.violet, true)}}>requires</div>
        <div style={{...txt(22, 700, C.violet, true)}}>ensures</div>
      </div>
    ), notes: [{at: '5.92s', t: 'for every input'}]},
    {at: '8.48s', t: 'Decide about the edges', pic: (
      <svg width={170} height={90}><line x1={0} y1={70} x2={170} y2={70} stroke="#434a58" strokeWidth={26} strokeDasharray="6 9" /><line x1={0} y1={63} x2={170} y2={63} stroke="#cfd3dc" strokeWidth={3} /><line x1={0} y1={77} x2={170} y2={77} stroke="#cfd3dc" strokeWidth={3} /><line x1={0} y1={70} x2={110} y2={70} stroke={C.green} strokeWidth={10} /><BufferStop x={112} y={70} /></svg>
    ), notes: [{at: '11.12s', t: 'say it in the contract'}, {at: '12.24s', t: 'or change the code'}]},
    {at: '14.92s', t: 'Give the loop an invariant', pic: (
      <svg width={170} height={120} viewBox="380 -20 360 320"><Signal x={560} y={300} lamp={C.green} plates={[{t: 'i ≤ n'}]} plateW={300} fs={44} /></svg>
    ), notes: [{at: '16.88s', t: 'true on entry'}, {at: '17.60s', t: 'kept by every pass'}, {at: '19.44s', t: 'strong enough at the exit'}]},
    {at: '24.40s', t: <>Open what won't prove <span style={{fontFamily: MONO, fontSize: 28, color: C.dim}}>cargo creusot -i</span></>, pic: (
      <div style={{width: 170}}>
        <div style={{height: 24, borderRadius: 6, background: rgba('#f2e35c', 0.55), marginBottom: 12}} />
        <div style={{height: 24, width: 130, borderRadius: 6, background: rgba(C.green, 0.55)}} />
      </div>
    ), notes: [{at: '26.24s', t: 'yellow: what it has to show', c: '#2a2a10', bg: '#f2e35c'}, {at: '27.60s', t: 'green: what it gets to assume', c: '#0d2a1b', bg: C.green}]},
  ];
  const active = rows.reduce((a, r, i) => (S.on(r.at) ? i : a), -1);
  return (
    <>
      <H color={C.gold} at="0.20s">Proving a loop</H>
      {rows.map((r, i) => (
        <In key={i} at={r.at} x={100} y={240 + i * 190} w={1720} h={170} from="left">
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: i === active ? rgba(C.gold, 0.08) : rgba(C.panel2, 0.85), border: `2px solid ${i === active ? rgba(C.gold, 0.8) : C.line}`, borderLeft: `10px solid ${i === active ? C.gold : C.slate}`}} />
          <div style={{position: 'absolute', left: 30, top: 0, height: 170, display: 'flex', alignItems: 'center', ...txt(44, 800, C.gold, true)}}>{i + 1}</div>
          <div style={{position: 'absolute', left: 100, top: 0, height: 170, width: 190, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{r.pic}</div>
          <div style={{position: 'absolute', left: 320, top: 24, ...txt(38, 800, C.text)}}>{r.t}</div>
          <div style={{position: 'absolute', left: 320, top: 96, display: 'flex', gap: 16}}>
            {r.notes.map((n, j) => S.on(n.at) ? (
              <span key={j} style={{...txt(28, 700, n.c || C.text), padding: '4px 16px', borderRadius: 999, background: n.bg || rgba(C.teal, 0.14), border: n.bg ? undefined : `2px solid ${rgba(C.teal, 0.7)}`, opacity: S.lin(n.at, 10)}}>{n.t}</span>
            ) : null)}
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S8-2
export const F25: React.FC = () => {
  const S = useS();
  const LXp = 780, LYp = 360;
  // laps that get quicker: passes at J at the end of each lap, the last on "holds" (9.68 s)
  const t0 = S.at('5.36s'), laps = [40, 34, 28, S.at('9.68s') - (t0 + 102)];
  let u = 1, f = S.f - t0, passes: number[] = [];
  let acc = t0;
  laps.forEach(L => { acc += L; passes.push(acc); });
  if (f > 0) {
    let rem = f;
    for (const L of laps) { if (rem >= L) { u += 1; rem -= L; } else { u += rem / L; rem = 0; break; } }
  }
  let lamp = '#7a2f2f', glow = 0;
  passes.forEach(p => { if (S.f >= p && S.f < p + 22) { lamp = C.green; glow = 1 - (S.f - p) / 22; } });
  if (S.on('9.68s')) { lamp = C.green; glow = Math.max(glow, 0.4); }
  const tp = u <= 1 ? {x: LL.J, y: LL.Y, a: 0} : loopPt(u - 1);
  const title = S.on('9.68s') ? S.ease('9.68s', 30) : 0;
  const slide = S.on('3.52s') ? S.ease('3.52s', 22) : 0;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: S.lin('0.24s', 12)}}>
        <Timetable x={120} y4={520} w={560} ext={1} dimOthers={S.on('2.56s') ? S.lin('2.56s', 12) : 0} />
        <Illus x={120} y={860} />
      </div>
      {slide > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: slide, transform: `translateX(${(1 - slide) * 200}px)`}}>
          <LoopLine x={LXp} y={LYp} body={0} lamp={lamp} glow={glow} plateW={360} fs={26}
            plates={[{t: 'i ≤ n', lit: glow}, {t: 'sum = i (i + 1) / 2', lit: glow}]}
            train={{x: tp.x, y: tp.y, a: tp.a}}>
            <defs><path id="etr-arc" d={`M${LL.cx - LL.rx - 60},${LL.cy} A${LL.rx + 60},${LL.ry + 60} 0 0 1 ${LL.cx + LL.rx + 60},${LL.cy}`} /></defs>
            {title > 0 ? (
              <text fill={C.text} fontFamily={FONT} fontSize={72} fontWeight={800} opacity={title} letterSpacing={2}>
                <textPath href="#etr-arc" startOffset="50%" textAnchor="middle">Every Time Round</textPath>
              </text>
            ) : null}
          </LoopLine>
        </div>
      ) : null}
    </>
  );
};
