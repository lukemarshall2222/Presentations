// S5 macOS: who held it next (D3 ordinal strips, log time bars), four squares and sixty-four (SVG).
import React from 'react';
import {scaleOrdinal, scaleLog} from 'd3-scale';
import {C, FONT, MONO, HAND, rgba, useS, Sv, Lbl, Night, CCard, CCards, SysTab, Laptop, M, TH, MEAS, cl01} from '../world';
import {Note} from '../series';
import {Ring} from '../kit';
import {TerminalCard} from '../rustkit';
import * as code from '../code';

// ------------------------------------------------------------------ S0501 who held it next (D3)
const OWN = scaleOrdinal<string, string>().domain(['0', '1', '2', '3', '4', '5', '6', '7']).range([TH.main, TH.A, TH.B, TH.C, '#7f9a8c', '#a08cc0', '#c9a36b', '#6f8fa3']);
export const S0501: React.FC = () => {
  const S = useS();
  const X0 = 120, CWD = 14;
  const fill = (i: number) => S.on('answer') ? cl01((S.f - S.at('answer') - i * 0.25) / 6) : 0;
  const strip = (s: string, y: number) => s.split('').map((d, i) => {
    const p = fill(i);
    return <rect key={i} x={X0 + i * CWD} y={y} width={CWD - 2} height={64} rx={2} fill={p > 0 ? OWN(d) : '#4a4f5c'} opacity={p > 0 ? 0.35 + 0.65 * p : 1} />;
  });
  const T = scaleLog().domain([0.001, 10]).range([X0 + 260, 1800]);
  const bar = (v: number, cue: string, y: number, c: string, t: string) => { const p = S.ease(cue, 30); const x1 = T(0.001 * Math.pow(v / 0.001, p));
    return <g opacity={S.lin(cue, 6)}><rect x={T(0.001)} y={y} width={Math.max(0, x1 - T(0.001))} height={34} rx={6} fill={c} />
      <text x={x1 + 14} y={y + 27} fontFamily={FONT} fontSize={28} fontWeight={800} fill={c}>{t}</text></g>; };
  const defl = S.lin('default', 12);
  return <>
    <Night />
    <div style={{position: 'absolute', left: 100, top: 124, display: 'flex', gap: 16, alignItems: 'center'}}>
      <div style={{opacity: S.lin(0, 12, 4)}}><SysTab sys="mac" s={28} /></div>
      <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text, opacity: S.lin(0, 12, 4)}}>a full set of pthread locks</span>
    </div>
    <Lbl x={100} y={186} w={1500} s={30} wt={700} c={C.text} o={S.lin('eight', 12)}>8 threads × 50,000 lock/unlock pairs = 400,000 locks</Lbl>
    <Sv>
      <text x={X0} y={300} fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.text} opacity={S.lin('fair', 12)}>fair <tspan fill={C.dim} fontWeight={600}>· in order of arrival, like a queue</tspan></text>
      <g opacity={S.lin('fair', 12, 6)}>{strip(code.OWNERS_FAIR, 318)}</g>
      <text x={X0} y={460} fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.text} opacity={S.lin('unfair', 12) * (1 - defl)}>unfair <tspan fill={C.dim} fontWeight={600}>· whoever is ready takes it</tspan></text>
      <text x={X0} y={460} fontFamily={FONT} fontSize={30} fontWeight={800} fill={C.gold} opacity={defl}>the default pthread mutex <tspan fill={C.dim} fontWeight={600}>· said to be fair; here it behaved like the unfair one</tspan></text>
      <g opacity={S.lin('unfair', 12, 6)}>{strip(code.OWNERS_DEFAULT, 478)}</g>
      <text x={X0} y={582} fontFamily={FONT} fontSize={24} fontWeight={600} fontStyle="italic" fill={C.dim} opacity={S.lin('answer', 10, 20)}>one real run: who took the lock, acquisitions 10,000 to 10,119 · one colour per thread</text>
      {/* time on a log axis */}
      <g opacity={S.lin('six', 10)}>
        <line x1={T(0.001)} y1={760} x2={1800} y2={760} stroke={C.line} strokeWidth={3} />
        {[0.001, 0.01, 0.1, 1, 10].map(v => <g key={v}><line x1={T(v)} y1={752} x2={T(v)} y2={768} stroke={C.dim} strokeWidth={2} />
          <text x={T(v)} y={796} fontFamily={FONT} fontSize={24} fill={C.dim} textAnchor="middle">{v < 1 ? `${v * 1000} ms` : `${v} s`}</text></g>)}
        <text x={X0} y={690} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.text}>unfair</text>
        <text x={X0} y={734} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.text}>fair</text>
      </g>
      {bar(0.006, 'six', 664, C.green, 'about 6 ms')}
      {bar(3, 'three', 708, C.red, 'about 3 s')}
    </Sv>
    <div style={{position: 'absolute', left: 100, top: 830, width: 1720, opacity: S.lin('hands', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>fair (asked for): 2.1–4.2 s, changed hands on <span style={{color: C.red}}>92–99.9%</span> of acquisitions</div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, opacity: S.lin('default', 12)}}>default pthread mutex: 4.1–7.3 ms, changed hands on <span style={{color: C.green}}>0.1–1.1%</span></div>
    </div>
    <div style={{position: 'absolute', left: 100, top: 940, display: 'flex', gap: 12, alignItems: 'center', opacity: S.lin('six', 12)}}><Laptop s={24} /><span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, fontStyle: 'italic', color: C.dim}}>{MEAS}, macOS 27 · ten rounds</span></div>
    <Ring x={1700} y={720} />
  </>;
};

// ------------------------------------------------------------------ S0502 four squares and sixty-four (SVG)
export const S0502: React.FC = () => {
  const S = useS();
  const G = {x: 160, y: 330, s: 40};
  const hooks: [number, string][] = [[760, 'condition variable'], [1040, 'reader-writer lock']];
  return <>
    <Night />
    <Sv>
      {Array.from({length: 64}, (_, i) => { const p = S.lin(0, 6, 6 + i * 0.6); return <rect key={i} x={G.x + (i % 8) * G.s} y={G.y + Math.floor(i / 8) * G.s} width={G.s - 4} height={G.s - 4} rx={4} fill={M.slate} stroke="#6b7785" strokeWidth={1.5} opacity={p} />; })}
      <text x={G.x} y={G.y - 24} fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.text}>pthread_mutex_t</text>
      <text x={G.x} y={G.y + 8 * G.s + 40} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.dim}>64 bytes</text>
      {Array.from({length: 4}, (_, i) => <rect key={i} x={760 + i * G.s} y={G.y} width={G.s - 4} height={G.s - 4} rx={4} fill={TH.main} opacity={S.lin('bits', 8, i * 4)} />)}
      <text x={760} y={G.y - 24} fontFamily={MONO} fontSize={30} fontWeight={700} fill={C.text} opacity={S.lin('osu', 10)}>os_unfair_lock</text>
      <text x={760} y={G.y + 90} fontFamily={FONT} fontSize={28} fontWeight={700} fill={C.gold} opacity={S.lin('bits', 10, 16)}>4 bytes (32 bits)</text>
      {hooks.map(([x, t], i) => <g key={t} opacity={S.lin('nocond', 12, i * 10)}>
        <circle cx={x + 20} cy={520} r={9} fill={M.iron} />
        <path d={`M${x + 20},520 l0,18 q0,12 -10,12`} stroke={M.iron} strokeWidth={6} fill="none" strokeLinecap="round" />
        <text x={x + 20} y={600} fontFamily={FONT} fontSize={26} fontWeight={700} fill={C.dim} textAnchor="middle">{t}</text>
        <text x={x + 20} y={636} fontFamily={HAND} fontSize={28} fontWeight={700} fill={C.red} textAnchor="middle">none</text>
      </g>)}
      <path d="M700,690 q200,-10 400,4 t300,-2" stroke={M.chalk} strokeWidth={4} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('newer', 24)} />
      <text x={700} y={740} fontFamily={HAND} fontSize={36} fontWeight={700} fill={M.chalk} opacity={S.lin('newer', 12, 16)}>wait on an address, wake by address</text>
    </Sv>
    <CCards x={1300} y={300} at="osu" s={26} gap={60} step={5} sys="mac" names={['os_unfair_lock', 'OS_UNFAIR_LOCK_INIT', 'os_unfair_lock_lock', 'os_unfair_lock_trylock', 'os_unfair_lock_unlock']} />
    <Note x={1300} y={610} w={520} at="osu" d={30}>since macOS 10.12; set up from a constant, never destroyed</Note>
    <Note x={700} y={760} w={760} at="newer" d={20}>wait and wake on an address: since macOS 14.4</Note>
    <div style={{position: 'absolute', left: 100, top: 124, display: 'flex', gap: 16, alignItems: 'center'}}><SysTab sys="mac" s={28} /><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.text}}>its own lighter lock</span></div>
    <TerminalCard x={100} y={812} s={26} at="bits" d={30} cmd="" rows={3} title="Terminal · this laptop" lines={[{t: code.OSU_SIZE, at: 'bits', d: 36}, {t: code.OSU_TRY, at: 'bits', d: 60}, {t: code.PM_SIZE, at: 'bits', d: 80}]} />
    <div style={{position: 'absolute', left: 1000, top: 900, display: 'flex', gap: 12, alignItems: 'center', opacity: S.lin('examples', 12)}}><Laptop s={24} /><span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>what this video's examples ran on</span></div>
  </>;
};
void rgba;
