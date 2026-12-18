// S3 what relaxed does promise
import React from 'react';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {Ring, rnd} from '../kit';
import {C, FONT, MONO, SERIF, rgba, useS, TH, O, P, mix, seg, Sv, Tx, Draw, Room, Person, OCard, Roll, rollGeom, Crown, Mark} from '../world';
import {Fx} from '../series';
import * as code from '../code';

export const Coin: React.FC<{x: number; y: number; v: string; r?: number; o?: number; bad?: number}> = ({x, y, v, r = 46, o = 1, bad = 0}) => (
  <g transform={`translate(${x},${y})`} opacity={o}><ellipse cx={3} cy={7} rx={r} ry={r} fill="rgba(0,0,0,0.4)" /><circle r={r} fill="#c9973a" /><circle r={r - 4} fill="#e8bd62" /><circle r={r - 10} fill="none" stroke="#a87722" strokeWidth={2.5} strokeDasharray="3 6" /><Tx x={0} y={r * 0.3} s={r * 0.92} f={SERIF} w={700} c="#4a3108">{v}</Tx>
    {bad > 0 ? <circle r={r + 7} fill="none" stroke={C.red} strokeWidth={7} opacity={bad} /> : null}</g>
);
const ROWS = [['0', '0', '5', '15'], ['0', '5', '0', '15'], ['0', '15', '15', '15'], ['0', '0', '10', '15']];
export const S0301: React.FC = () => {
  const S = useS();
  const R0 = {x: 120, y: 226, cw: 320, h: 230}, G = rollGeom(R0.x, R0.y, R0.cw, R0.h), py = G.bot + 34;
  const hop = S.ease('second', 14, 8), back = S.ease('back', 18), four = S.ease('fourth', 20);
  const town = S.lin('news', 14) * (1 - S.lin('loads', 10));
  const gx = (k: number) => k % 2 ? 1080 : 70, gy = (k: number) => k < 2 ? 566 : 782;
  return <>
    <Room lamp={[38, 22]} />
    <Roll {...R0} name="X" n={3} at="one" reigns={[{v: '0'}, {v: '5', at: 'five'}, {v: '15', at: 'five', d: 26}]} />
    <OCard code={code.ADDS} x={1290} y={200} s={30} w={570} border={TH.A} at="one" title="one thread adds, twice" hl={[{line: 0, at: 'five'}, {line: 1, at: S.at('five', 26)}]} />
    {S.on('one') ? <div style={{position: 'absolute', left: 1290, top: 378, width: 570, textAlign: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: P.ink, opacity: S.lin('one', 12, 20)}}>total modification order:<br /><span style={{fontWeight: 500, color: C.slate}}>one history, the same for all</span></div> : null}
    <Sv>
      {town > 0 ? <g opacity={town}>
        {([[700, 150, '#4d4334'], [850, 190, '#5b4e3a'], [1010, 160, '#4d4334'], [1160, 210, '#5b4e3a']] as [number, number, string][]).map(([x, h, c], i) => <g key={i}><rect x={x} y={960 - h} width={140} height={h} fill={c} /><polygon points={`${x - 12},${960 - h} ${x + 70},${890 - h} ${x + 152},${960 - h}`} fill="#7a3a2c" /><rect x={x + 48} y={905} width={44} height={55} fill="#241b12" /><rect x={x + 24} y={980 - h} width={34} height={34} fill="#f2c979" /></g>)}
        <Coin x={990} y={650} v="5" r={58} /><Tx x={990} y={570} s={32} c={P.ink} w={600}>still striking the last king’s coins</Tx><Tx x={990} y={1006} s={30} c={C.slate} w={600}>news can be late, but it never goes back</Tx></g> : null}
      {ROWS.map((r, k) => { const p = S.sp('loads', k * 5); if (!S.on('loads', k * 5)) return null;
        const bad = k === 1 ? S.lin('back', 8, 14) : k === 3 ? S.lin('fourth', 8, 20) : 0, ok = k === 0 || k === 2 ? S.lin('others', 10, k * 5) : 0;
        return <g key={k} opacity={Math.min(1, p * 1.5)} transform={`translate(0,${(1 - p) * 40})`}>
          <rect x={gx(k)} y={gy(k)} width={770} height={184} rx={18} fill="#1b1e25" stroke={bad ? C.red : ok ? C.green : C.line} strokeWidth={bad || ok ? 5 : 3} />
          {r.map((v, i) => <Coin key={i} x={gx(k) + 96 + i * 142} y={gy(k) + 92} v={v} r={56} bad={(k === 1 && i === 2) || (k === 3 && i === 2) ? bad : 0} />)}
          {k === 0 || k === 2 ? <Mark x={gx(k) + 694} y={gy(k) + 92} ok at="others" d={k * 5} s={1.4} /> : <Mark x={gx(k) + 694} y={gy(k) + 92} ok={false} at={k === 1 ? 'back' : 'fourth'} d={18} s={1.4} />}</g>; })}
      {/* row two laid along the roll: stay or jump ahead, never turn back */}
      {S.on('second') ? <g opacity={1 - S.lin('fourth', 8)}><Draw d={`M${G.cx(0)},${py - 6} C${G.cx(0) + 60},${py + 46} ${G.cx(1) - 60},${py + 46} ${G.cx(1) - 8},${py}`} p={hop} c={C.gold} w={8} />
        {back > 0 ? <><Draw d={`M${G.cx(1) + 8},${py} C${G.cx(1) - 40},${py + 92} ${G.cx(0) + 40},${py + 92} ${G.cx(0)},${py + 14}`} p={back} c={C.red} w={9} /><polygon points="0,0 -26,-14 -26,14" transform={`translate(${G.cx(0) - 3},${py + 2}) rotate(-108)`} fill={C.red} opacity={seg(back, 0.85, 1)} /></> : null}</g> : null}
      {S.on('fourth') ? <g opacity={1 - S.lin('others', 8)}><Coin x={mix(gx(3) + 96 + 284, (G.cx(1) + G.cx(2)) / 2, four)} y={mix(gy(3) + 92, py + 34, four)} v="10" r={50} /><Tx x={(G.cx(1) + G.cx(2)) / 2 + 74} y={py + 50} s={32} c={C.red} a="start" w={700} o={S.lin('fourth', 10, 20)}>never on the roll</Tx></g> : null}
    </Sv>
    <Ring x={960} y={740} r={74} />
  </>;
};

/** A roll hanging from its rod. */
const Hang: React.FC<{x: number; y: number; vals: string[]; p: number; fall: number}> = ({x, y, vals, p, fall}) => (
  <g>
    <g transform={`translate(0,${fall * fall * 1100}) rotate(${fall * 16} ${x} ${y})`} opacity={1 - seg(fall, 0.75, 1)}>
      <rect x={x - 118} y={y} width={250} height={590 * p} fill="rgba(0,0,0,0.35)" /><rect x={x - 125} y={y} width={250} height={590 * p} fill={P.paper} /><rect x={x - 125} y={y} width={18} height={590 * p} fill={P.paperLo} opacity={0.7} /><rect x={x + 107} y={y} width={18} height={590 * p} fill={P.paperLo} opacity={0.7} />
      {vals.map((v, i) => p > 0.3 + i * 0.28 ? <g key={i}><circle cx={x} cy={y + 112 + i * 184} r={56} fill={P.paperHi} stroke={P.inkD} strokeWidth={6} /><Crown x={x} y={y + 52 + i * 184} s={0.85} /><Tx x={x} y={y + 132 + i * 184} s={56} f={SERIF} w={700} c={P.inkD}>{v}</Tx>{i ? <polygon points={`${x},${y + 24 + i * 184 - 18} ${x - 12},${y + 24 + i * 184 - 38} ${x + 12},${y + 24 + i * 184 - 38}`} fill={P.inkD} /> : null}</g> : null)}
      <rect x={x - 140} y={y + 590 * p - 12} width={280} height={26} rx={13} fill={P.wood} />
    </g>
    <rect x={x - 150} y={y - 16} width={300} height={26} rx={13} fill={P.woodL} /><circle cx={x - 156} cy={y - 3} r={15} fill={P.brass} /><circle cx={x + 156} cy={y - 3} r={15} fill={P.brass} /><path d={`M${x - 100},${y - 14} L${x},${y - 58} L${x + 100},${y - 14}`} fill="none" stroke="#b9a57c" strokeWidth={5} />
  </g>
);
export const S0302: React.FC = () => {
  const S = useS();
  const fall = S.ease('sees', 34, 12) * 1, h1 = S.ease('possible', 20), h2 = S.ease('possible', 20, 12);
  const crowd = Array.from({length: 34}, (_, i) => { const row = i < 18 ? 0 : 1; const k = row ? i - 18 : i; return {i, x: 100 + (row ? 60 : 0) + k * (row ? 112 : 101), y: row ? 1080 : 1010, s: row ? 0.62 : 0.52, c: ['#4a5d55', '#6a4a52', '#4b5a78', '#6d5f3c', '#5a4a6d'][Math.floor(rnd('cr' + i) * 5)], hair: ['#2b1d12', '#5a3a20', '#8a8d94', '#1e1a17', '#8a5a30'][Math.floor(rnd('ch' + i) * 5)]}; });
  const F = 8;
  return <>
    <Room lamp={[58, 20]} />
    <OCard code={code.ADD1} x={80} y={130} s={30} w={560} border={TH.A} tc={TH.A} title="one thread" at="onefive" />
    <OCard code={code.ADD2} x={80} y={372} s={30} w={560} border={TH.B} tc={TH.B} title="another thread" at="oneten" />
    {S.on('possible') ? <div style={{position: 'absolute', left: 80, top: 634, width: 560, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: P.ink, opacity: S.lin('possible', 12)}}>one or the other, never both</div> : null}
    <Sv>
      <Hang x={930} y={178} vals={['0', '5', '15']} p={h1} fall={fall} />
      <Hang x={1480} y={178} vals={['0', '10', '15']} p={h2} fall={0} />
      {S.on('sees') ? <g opacity={S.lin('sees', 10, 40)}><Tx x={930} y={420} s={46} f={SERIF} i w={600} c={C.red}>this one never happened</Tx></g> : null}
      {S.on('one') && !S.on('sees') ? <Tx x={1205} y={470} s={90} f={SERIF} i w={600} c={P.ink} o={S.lin('one', 12)}>or</Tx> : null}
      {crowd.map(q => { const a = S.ease(0, 18, 4 + q.i % 9); const first = q.i === F, up = first ? S.sp('sees') : (rnd('fl' + q.i) < 0.62 ? S.sp('never', Math.floor(rnd('fd' + q.i) * 46)) : 0); const started = first ? S.on('sees') : S.on('never', Math.floor(rnd('fd' + q.i) * 46));
        const v = first ? '10' : ['0', '10', '15'][Math.floor(rnd('fv' + q.i) * 3)];
        return a > 0 ? <g key={q.i}>{started && up > 0 ? <g transform={`translate(${q.x + 24},${q.y - 150 * q.s * 1.1})`}><g transform={`scale(1,${up})`}><line x1={0} y1={0} x2={0} y2={-190} stroke="#b9a57c" strokeWidth={6} /><path d={`M0,-190 L${first ? 92 : 74},-190 L${first ? 78 : 62},-164 L${first ? 92 : 74},-136 L0,-136 Z`} fill={first ? C.gold : P.paper} stroke={P.inkD} strokeWidth={3} /><Tx x={first ? 40 : 32} y={-150} s={first ? 40 : 34} f={MONO} w={700} c={P.inkD}>{v}</Tx></g></g> : null}
          <Person x={q.x} y={q.y + (1 - a) * 160} s={q.s} c={q.c} hair={q.hair} look={2} /></g> : null; })}
    </Sv>
  </>;
};

export const S0303: React.FC = () => {
  const S = useS();
  const con = S.ease('tseven', 60), turn = S.ease('nomachine', 26, 4), face = Math.cos(Math.PI * turn), out = S.ease('because', 26), inn = S.ease('ywas', 30);
  const fx = 720, fy = 200, fw = 480, fh = 560, amt = S.on('tseven') ? mix(1, 0.2, con) : 1;
  const gone = S.lin('nomachine', 10);
  return <>
    <Room lamp={[50, 34]} />
    <OCard code={code.AIR_A} x={80} y={200} s={30} w={520} border={TH.A} tc={TH.A} title="thread a" at={0} hl={[{line: 1, at: 'because', out: 'ywas'}]} />
    <OCard code={code.AIR_B} x={1320} y={200} s={30} w={520} border={TH.B} tc={TH.B} title="thread b" at={0} d={6} hl={[{line: 1, at: 'ywas', out: 'fault'}]} />
    <Sv>{S.on('copies') ? <g opacity={S.lin('copies', 12) * (1 - S.lin('tseven', 10))}><Tx x={340} y={428} s={34} c={P.ink} w={600}>Y = whatever X is</Tx><Tx x={1580} y={428} s={34} c={P.ink} w={600}>X = whatever Y is</Tx></g> : null}</Sv>
    <div style={{position: 'absolute', left: fx - 46, top: fy - 46, width: fw + 92, height: fh + 92, transform: `scaleX(${Math.max(0.02, Math.abs(face))})`, borderRadius: 14, background: face < 0 ? 'linear-gradient(160deg,#7a5636,#4a3120)' : 'linear-gradient(135deg,#f0cf86,#a97a2a 40%,#e8c06c 60%,#8d6120)', boxShadow: '0 30px 60px rgba(0,0,0,0.6), inset 0 0 0 6px rgba(70,42,10,0.5)'}}>
      {face < 0 ? <div style={{position: 'absolute', inset: 46, background: '#3a281a', border: '4px solid #2a1b10'}}><div style={{position: 'absolute', left: '50%', top: 0, bottom: 0, width: 30, marginLeft: -15, background: '#5d4128'}} /><div style={{position: 'absolute', top: '50%', left: 0, right: 0, height: 30, marginTop: -15, background: '#5d4128'}} /></div> : null}
    </div>
    {face > 0.04 ? <div style={{position: 'absolute', left: fx, top: fy, width: fw, height: fh, transform: `scaleX(${face})`}}>
      <Fx w={fw} h={fh} effects={amt > 0.02 ? [fractalNoise({fractalType: 'turbulent-smooth', scale: 130, complexity: 6, evolution: S.f * 1.6, contrast: 1.15, brightness: -0.3, amount: amt * (1 - 0.0 * gone), seed: 37})] : []}>
        <div style={{position: 'absolute', inset: 0, background: '#6f6553'}}>
          <svg width={fw} height={fh} viewBox={`0 0 ${fw} ${fh}`}><g opacity={S.lin('tseven', 40, 8)}><Crown x={fw / 2} y={110} s={2} c="#f3d58a" /><text x={fw / 2} y={370} textAnchor="middle" fontFamily={SERIF} fontSize={270} fontWeight={700} fill="#fbf0d4">37</text></g></svg>
        </div></Fx></div> : null}
    <Sv>
      {S.on('because') && turn < 0.4 ? <g opacity={1 - gone}>
        {/* the line of descent: out of the bottom, once round, and back in at the top: its own grandparent */}
        <Draw d={`M960,${fy + fh + 46} L960,${fy + fh + 110} C960,${fy + fh + 210} 620,${fy + fh + 190} 620,${fy + fh + 60}`} p={out} c={P.ink} w={9} />
        <Draw d={`M620,${fy + fh + 60} L620,230 C620,90 960,60 960,${fy - 62}`} p={inn} c={P.ink} w={9} /><polygon points="0,0 -32,-17 -32,17" transform={`translate(960,${fy - 46}) rotate(84)`} fill={P.ink} opacity={seg(inn, 0.9, 1)} />
      </g> : null}
      <g opacity={S.lin('tseven', 14, 30) * (1 - S.lin('nomachine', 8))}><Tx x={1000} y={fy + fh + 118} s={46} a="start" f={SERIF} i w={600} c={P.ink}>37, child of 37</Tx></g>
      <Person x={1430} y={1060} s={1.5} c="#47695c" hair="#8b8f97" look={-1} arm={S.on('nomachine') ? [1262, 640] : undefined} o={S.lin('fault', 12)} />
      {S.on('fault') ? <g opacity={S.lin('fault', 12, 8)}><Tx x={1580} y={440} s={34} c={P.ink} w={700}>a fault in the theory:</Tx><Tx x={1580} y={488} s={34} c={P.ink} w={500}>the rule against it</Tx><Tx x={1580} y={534} s={34} c={P.ink} w={500}>is still being worked out</Tx></g> : null}
    </Sv>
    {S.on('nomachine') ? <div style={{position: 'absolute', left: 60, top: 640, width: 560, textAlign: 'center', fontFamily: FONT, fontSize: 42, fontWeight: 800, lineHeight: 1.25, color: C.green, opacity: S.lin('nomachine', 12, 20)}}>Theory only.<br />It never happens<br />in practice.</div> : null}
  </>;
};
void O; void rgba;
