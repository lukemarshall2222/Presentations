import React from 'react';
import {Easing} from 'remotion';
import {whiteNoise} from '@remotion/effects/white-noise';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill, interpolate, CL, rnd} from '../kit';
import {Bug, Fence, BugCard, FixArrow, Unrun, MapPins, Calendar, Count, Fx, Lens, LEDGER, MC, MNAME, MeansIcon, AREAS, Means} from '../motifs';

const Cap: React.FC<{at: string; d?: number; y?: number; c?: string; children: React.ReactNode}> = ({at, d = 0, y = 930, c = C.green, children}) => (
  <In at={at} d={d} x={100} y={y} w={1720}><T s={32} w={700} c={c} center>{children}</T></In>
);
const PM = '#d58fe0';

// ================================================================ 12 The second user
export const S1201: React.FC = () => {
  const S = useS();
  const off = (S.f * 6) % 400;
  return (
    <Fill>
      <H color={PM} sub="pacing logic, a hardware layer, communication, diagnostics: each its own Partition">The pacemaker</H>
      <In at="trace" x={140} y={330} w={1640} h={420}><div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 18, background: '#06090f', border: `3px solid ${C.slate}`, overflow: 'hidden'}}>
        <svg width={1640} height={420}>
          {[0, 1].map(ch => <g key={ch}><text x={20} y={ch ? 300 : 120} fill={ch ? PM : C.teal} fontFamily={FONT} fontWeight={700} fontSize={24}>{ch ? 'paces' : 'sensed beats'}</text>
            <path d={Array.from({length: 7}, (_, k) => { const x = k * 400 - off + 180; return ch ? `M${x - 200} 330 L${x + 60} 330 L${x + 60} 270 L${x + 70} 270 L${x + 70} 330 L${x + 200} 330` : `M${x - 200} 170 L${x - 20} 170 L${x} 100 L${x + 20} 220 L${x + 36} 170 L${x + 200} 170`; }).join(' ')} fill="none" stroke={ch ? PM : C.teal} strokeWidth={4} /></g>)}
        </svg></div></In>
      <In at="cap" x={140} y={790} w={1640}><T s={34} w={700} c={C.dim} center>a simulated heart on the stimulus board · a test application, not a medical device</T></In>
    </Fill>
  );
};

export const S1202: React.FC = () => {
  const S = useS();
  const pins: [string, number, number, string][] = [['an idle peripheral never reports "stopped"', AREAS.API.x + 150, AREAS.API.y + 100, 'API'], ['channel storage under the wrong crate name', AREAS.CHK.x + 110, AREAS.CHK.y + 100, 'CHK'], ['the stack instruction it could not read', AREAS.CHK.x + 250, AREAS.CHK.y + 110, 'CHK']];
  return (
    <Fill>
      <div style={{opacity: 0.7}}><MapPins at="pins" /></div>
      <Svg>{pins.map(([t, x, y], i) => { const p = S.on('pins', 10 + i * 14) ? S.sp('pins', 10 + i * 14) : 0; const ring = S.on('pins', 10 + i * 14) ? S.lin('pins', 30, 16 + i * 14) : 0; return p ? <g key={t} transform={`translate(${x},${y - (1 - p) * 60})`}><circle r={16} fill={PM} /><circle r={16 + 60 * ring} fill="none" stroke={PM} strokeWidth={4} opacity={1 - ring} /></g> : null; })}</Svg>
      {pins.map(([t], i) => <In key={t} at="pins" d={14 + i * 14} x={140} y={830 + i * 52} w={1640}><T s={28} w={700} c={PM}>● {t}</T></In>)}
    </Fill>
  );
};

export const S1203: React.FC = () => {
  const S = useS();
  const fixes = ['a guard separate from the lead', 'keep the far side of the counter', 'report a pace after its pulse', 'clear the sense flag before writing', 'no guard shorter than a tick'];
  const v = S.on('slider') ? Math.min(5, 1 + Math.floor(interpolate(S.f, [S.at('slider'), S.at('v5')], [0, 4.99], CL))) : 1;
  return (
    <Fill>
      <H color={PM} sub="a pace is a timer compare armed ahead of time by a Job">Five corrections to arming</H>
      <In at="slider" x={160} y={340} w={1600} h={80}><div style={{position: 'relative', height: '100%'}}><div style={{position: 'absolute', left: 0, right: 0, top: 36, height: 10, borderRadius: 5, background: C.line}} />{[1, 2, 3, 4, 5].map(k => <div key={k} style={{position: 'absolute', left: `${(k - 1) * 25}%`, top: 14, marginLeft: -26, width: 52, height: 52, borderRadius: 26, background: k <= v ? PM : C.panel2, border: `3px solid ${PM}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={22} w={800} c={k <= v ? C.bg : PM}>v{k}</T></div>)}</div></In>
      {fixes.map((t, i) => <In key={t} at="slider" d={i * 3} x={160} y={460 + i * 86} w={1600} h={72}><div style={{height: '100%', borderRadius: 12, background: i < v - 0 && i < v ? rgba(C.green, 0.12) : C.panel2, border: `2px solid ${i < v ? C.green : C.line}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px'}}><T s={30} w={800} c={i < v ? C.green : C.dim}>{i < v ? '✓' : '·'}</T><T s={28} w={700}>{t}</T></div></In>)}
      <In at="v5" d={10} x={160} y={900} w={1600}><T s={28} w={700} c={C.dim} center>every one found by model tests and runs on the board, none by review</T></In>
    </Fill>
  );
};

export const S1204: React.FC = () => {
  const S = useS();
  const W = 1500, x0 = 210, ms = (t: number) => x0 + (t / 80) * W;
  const fired = S.on('fire');
  return (
    <Fill>
      <H color={PM} sub="a restart of the therapy Partition just after a pulse">Paced again 21 ms later</H>
      <In at="trace" x={0} y={0} w={1920} h={1080} from="fade"><Svg>
        <rect x={x0 - 30} y={330} width={W + 60} height={260} rx={16} fill="#06090f" stroke={C.slate} strokeWidth={3} />
        <path d={`M${x0} 520 L${ms(10)} 520 L${ms(10)} 420 L${ms(12)} 420 L${ms(12)} 520 L${fired ? ms(31) : ms(80)} 520` + (fired ? ` L${ms(31)} 420 L${ms(33)} 420 L${ms(33)} 520 L${ms(80)} 520` : '')} fill="none" stroke={PM} strokeWidth={5} />
        <line x1={ms(18)} y1={350} x2={ms(18)} y2={570} stroke={C.red} strokeWidth={4} strokeDasharray="10 8" /><text x={ms(18) + 10} y={370} fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={24}>restart</text>
        {fired ? <><line x1={ms(10)} y1={610} x2={ms(31)} y2={610} stroke={C.gold} strokeWidth={4} /><text x={ms(20.5)} y={650} fill={C.gold} fontFamily={MONO} fontSize={28} textAnchor="middle">21 ms</text></> : null}
      </Svg></In>
      <In at="blank" x={210} y={700} w={500} h={200}><Card color={C.violet} pad={20}><T s={24} w={700} c={C.dim}>the Partition's memory</T><T s={30} w={800}>{S.on('blank', 10) ? 'cleared' : 'state…'}</T><T s={22} w={600} c={C.dim}>the timer: left as it was</T></Card></In>
      <In at="hand" x={760} y={700} w={500} h={200}><Card color={C.gold} pad={20}><T s={24} w={700} c={C.dim}>an ended, unreported pulse</T><T s={30} w={800} c={C.gold}>handed over "at instant 0"</T></Card></In>
      <In at="fire" x={1310} y={700} w={500} h={200}><Card color={C.red} pad={20}><T s={24} w={700} c={C.dim}>the next pace</T><T s={30} w={800} c={C.red}>armed in the past: fires at once</T></Card></In>
      <Cap at="fix" d={6} y={940}>Now every start clears both compares and both pins.</Cap>
    </Fill>
  );
};

export const S1205: React.FC = () => {
  const S = useS();
  const fixed = S.on('fix');
  return (
    <Fill>
      <H color={PM} sub="in two modes">Noise tracked as heartbeats</H>
      <In at="noise" x={140} y={330} w={1640} h={200}>
        <Fx w={1640} h={200} effects={!fixed ? [whiteNoise({amount: 0.9, seed: Math.floor(S.f / 2)})] : []}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#1b2238', border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', paddingLeft: 30}}><T s={30} w={800} c={C.teal}>atrial line: continuous noise{fixed ? ' (flagged)' : ''}</T></div>
        </Fx>
      </In>
      <In at="paces" x={140} y={580} w={1640} h={200}><div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 16, background: '#06090f', border: `3px solid ${PM}`}}>
        <svg width={1640} height={200}>{Array.from({length: fixed ? 5 : 13}, (_, k) => { const x = 80 + k * (fixed ? 360 : 120); return <line key={k} x1={x} y1={150} x2={x} y2={60} stroke={PM} strokeWidth={8} />; })}<text x={20} y={190} fill={PM} fontFamily={FONT} fontWeight={700} fontSize={22}>{fixed ? 'ventricle: its own rate' : 'ventricle: paced every 500 ms, for 16 s'}</text></svg>
      </div></In>
      <Cap at="fix" d={6} y={860}>Now the noise is flagged in those modes too.</Cap>
    </Fill>
  );
};

export const S1206: React.FC = () => {
  const S = useS();
  const fix = S.on('cycle', 60) ? S.ease('cycle', 20, 60) : 0;
  const ev = [0, 1, 2, 3, 4, 5];
  const x = (i: number) => 300 + i * 240;
  return (
    <Fill>
      <H color={PM} sub="when the fallback rate began">The mode changed one event late</H>
      {['phase', 'mode'].map((t, r) => <In key={t} at="lanes" d={r * 6} x={140} y={360 + r * 200} w={1640} h={150}><div style={{height: '100%', borderRadius: 14, background: C.panel2, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 24}}><T s={30} w={800} c={r ? C.gold : C.teal}>{t}</T></div></In>)}
      <Svg>
        {ev.map(i => <line key={i} x1={x(i)} y1={340} x2={x(i)} y2={740} stroke={C.line} strokeWidth={2} strokeDasharray="6 8" />)}
        <rect x={x(2)} y={380} width={x(6) - x(2)} height={110} fill={rgba(C.teal, 0.4)} />
        <rect x={x(3) - fix * 240} y={580} width={x(6) - x(3) + fix * 240} height={110} fill={rgba(C.gold, 0.4)} />
        {S.on('cycle') && fix < 0.5 ? <rect x={x(2)} y={360} width={240} height={360} fill={rgba(C.red, 0.12)} stroke={C.red} strokeWidth={4} /> : null}
      </Svg>
      <In at="cycle" d={8} x={x(2)} y={760} w={600}><T s={28} w={800} c={C.red}>one cycle: the atrium paced into the fast rhythm</T></In>
      <In at="cycle" d={70} x={140} y={880} w={1640}><T s={28} w={700} c={C.green} center>No requirement was broken; it was decided the mode changes at that event.</T></In>
    </Fill>
  );
};

export const S1207: React.FC = () => {
  const S = useS();
  const tiles: [string, React.ReactNode][] = [
    ['a pace recorded with an interval of zero', <div style={{width: 220 * (1 - S.lin('tiles', 20, 10)), height: 30, background: `repeating-linear-gradient(90deg, ${C.gold} 0 3px, transparent 3px 18px)`, border: `2px solid ${C.gold}`}} />],
    ['data still supplied below the battery threshold', <svg width={220} height={110}><rect x={10} y={20} width={150} height={70} rx={8} fill="none" stroke={C.green} strokeWidth={5} /><rect x={16} y={26} width={138 * (1 - 0.8 * S.lin('tiles', 30, 14))} height={58} fill={C.amber} /><line x1={190} y1={10} x2={190} y2={100} stroke={C.red} strokeWidth={5} strokeDasharray="8 6" /></svg>],
    ['a forced pulse never reported: its chamber stuck', <div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{fontSize: 70}}>✉️</div><Chip color={C.red} size={26}>Keep</Chip></div>],
    ['a magnet during the fallback, at the wrong rate', <svg width={220} height={110}><circle cx={110} cy={70} r={50} fill="none" stroke={C.slate} strokeWidth={5} /><line x1={110} y1={70} x2={110 + 40 * Math.cos(-2.4)} y2={70 + 40 * Math.sin(-2.4)} stroke={C.red} strokeWidth={6} /><text x={10} y={20} fontSize={30}>🧲</text></svg>],
  ];
  return (
    <Fill>
      <H color={PM} sub="therapy logic">Four more</H>
      {tiles.map(([t, ic], i) => <In key={t} at="tiles" d={i * 10} x={100 + (i % 2) * 870} y={320 + Math.floor(i / 2) * 330} w={840} h={300}><Card color={PM} pad={26}><div style={{display: 'flex', alignItems: 'center', gap: 30, height: '100%'}}><div style={{width: 240, display: 'flex', justifyContent: 'center'}}>{ic}</div><T s={32} w={700}>{t}</T></div></Card></In>)}
    </Fill>
  );
};

export const S1208: React.FC = () => {
  const S = useS();
  const tree = S.on('tree') ? S.ease('tree', 50) : 0;
  const branches = [[960, 470, 700, 600], [960, 470, 1220, 600], [700, 600, 580, 730], [700, 600, 820, 730], [1220, 600, 1120, 730], [1220, 600, 1340, 730]];
  const runs = S.on('shield') ? Math.round(1900 * S.ease('shield', 60, 10)) : 0;
  return (
    <Fill>
      <H color={PM} sub="asked for by an audit">An unconfirmed chamber</H>
      <In at="card" x={560} y={300} w={800} h={110}><Card color={PM} soft pad="14px 24px"><T s={26} w={700} center>"a chamber whose last pace is unconfirmed always has a pace armed or forced"</T></Card></In>
      <Svg>{branches.map(([x1, y1, x2, y2], i) => { const p = Math.max(0, Math.min(1, tree * branches.length - i)); return <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={i === 3 ? C.red : '#8a9cff'} strokeWidth={6} />; })}
        {tree >= 1 ? <circle cx={820} cy={740} r={20} fill={C.red} /> : null}
        <circle cx={960} cy={460} r={14} fill="#8a9cff" /></Svg>
      <In at="tree" d={50} x={560} y={780} w={600}><T s={26} w={800} c={C.red}>a late report: the atrium unpaced for good</T></In>
      <In at="dice" x={1460} y={560} w={360} h={200}><Card color="#5fd3f3" pad={20}><T s={50}>🎲 🎲</T><T s={24} w={800} c={C.red}>a second path: a change of state</T></Card></In>
      <In at="shield" x={140} y={520} w={380} h={320}><Card color={C.green} pad={24}><T s={64}>🛡️</T><T s={26} w={800} c={C.green}>invariant proven for every Job of the Partition</T><T s={30} w={800} mono style={{marginTop: 10}}>{runs.toLocaleString('en-US')} runs · 0 found</T></Card></In>
    </Fill>
  );
};

export const S1209: React.FC = () => {
  const S = useS();
  const seq = (cue: string, sizes: number[], x: number, label: string, kw: number, kh: number) => {
    const p = S.on(cue) ? interpolate(S.f, [S.at(cue), S.at(cue) + 60], [0, sizes.length - 0.01], CL) : 0;
    const k = Math.floor(p), f = p - k;
    const w = 300 + sizes[k] * kw;
    return <In at={cue} x={x} y={330} w={800} h={600}><T s={30} w={800} c={PM}>{label}</T>
      <div style={{position: 'relative', height: 480, marginTop: 20}}><div style={{position: 'absolute', left: 0, bottom: 0, width: Math.min(760, w), height: Math.min(420, 200 + sizes[k] * kh), borderRadius: 18 + 30 * f, border: `5px solid ${f > 0.6 ? C.red : PM}`, background: rgba(PM, 0.12), transform: `scale(${1 + 0.06 * Math.sin(f * Math.PI)})`, transformOrigin: 'bottom left', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={48} w={800} mono>{sizes[k]} KiB</T></div></div></In>;
  };
  return (
    <Fill>
      <H color={PM} sub="its containers, outgrown">Boxes that kept bulging</H>
      {seq('box', [4, 8, 12, 16], 100, 'the therapy stack', 12, 12)}
      {seq('code', [32, 64, 96], 1000, 'the code region', 4, 2.2)}
    </Fill>
  );
};

export const S1210: React.FC = () => {
  const S = useS();
  const bud = S.on('budget') ? S.ease('budget', 40) : 0;
  const tiles: [string, string, React.ReactNode][] = [
    ['tiles', 'a 29th word, no slot', <div style={{display: 'flex', gap: 3}}>{Array.from({length: 28}, (_, i) => <div key={i} style={{width: 6, height: 50, background: C.slate}} />)}<div style={{width: 6, height: 50, background: C.red, marginLeft: 10, transform: 'translateY(-20px)'}} /></div>],
    ['eye', 'a crate never linted, a note saying it was', <Unrun x={0} y={0} s={70} at="eye" />],
    ['eye', 'a check that expected the wrong marker', <T s={30} w={800} mono>AS → <span style={{color: C.green}}>AT</span></T>],
    ['eye', 'a proof at the time limit, split into five', <div style={{display: 'flex', gap: 6}}>{[0, 1, 2, 3, 4].map(i => <div key={i} style={{width: 36, height: 60, background: '#8a9cff', transform: `translateY(${(S.on('eye', 20) ? 1 : 0) * (i % 2 ? 10 : -10)}px)`}} />)}</div>],
    ['budget', 'a Budget that restarted the therapy', <div style={{position: 'relative', width: 230, height: 70}}><div style={{position: 'absolute', left: 0, top: 20, width: 190, height: 30, background: rgba(C.blue, 0.7)}} /><div style={{position: 'absolute', left: 140 + 60 * bud, top: 0, width: 5, height: 70, background: C.gold}} /><div style={{position: 'absolute', left: 120 + 60 * bud, top: 70, width: 140}}><T s={18} mono c={C.gold}>{bud < 0.5 ? '350 µs' : '450 → 500 µs'}</T></div></div>],
  ];
  return (
    <Fill>
      <H color={PM} sub="builds, proofs and checks of the application">Five quick ones</H>
      {tiles.map(([cue, t, ic], i) => <In key={t} at={cue} d={i * 6} x={100 + (i % 3) * 580} y={320 + Math.floor(i / 3) * 330} w={550} h={300}><Card color={PM} pad={24}><div style={{height: 110, display: 'flex', alignItems: 'center', position: 'relative'}}>{ic}</div><T s={28} w={700} style={{marginTop: 20}}>{t}</T></Card></In>)}
    </Fill>
  );
};

export const S1211: React.FC = () => {
  const S = useS();
  const freeze = S.on('probe', 20) && !S.on('race');
  const p = S.on('race') ? S.ease('race', 40) : 0;
  const px = (s: number) => 300 + (s / 16) * 1300;
  return (
    <Fill>
      <H color={PM} sub="the measurements themselves">A probe, a pulse, a race</H>
      <In at="probe" x={140} y={320} w={760} h={240}><Card color={C.slate} pad={22}><T s={26} w={800}>a debug probe touches the board</T><svg width={700} height={110}><path d={Array.from({length: 70}, (_, i) => `${i ? 'L' : 'M'}${i * 10} ${55 + (freeze && i > 40 ? 0 : 30 * Math.sin(i * 0.5 + (freeze ? 0 : S.f * 0.3)))}`).join(' ')} fill="none" stroke={freeze ? C.red : C.teal} strokeWidth={4} /></svg></Card></In>
      <In at="probe" d={10} x={980} y={320} w={800} h={240}><Card color={C.slate} pad={22}><T s={26} w={800}>an injected fault that depended on where the pulses fell</T><T s={26} mono c={C.dim} style={{marginTop: 20}}>71 ppm → 73 ppm, hold 4 ms</T></Card></In>
      <In at="race" x={140} y={620} w={1640} h={300}><div style={{position: 'relative', width: '100%', height: '100%'}}>
        {[['flashing', 14.1, C.amber], ['capture starts', 14.0, C.teal]].map(([t, s, c], i) => <div key={t as string} style={{position: 'absolute', left: 160, top: 30 + i * 110, width: (px(s as number) - 300) * p, height: 70, borderRadius: 35, background: rgba(c as string, 0.6), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', paddingLeft: 20, boxSizing: 'border-box', overflow: 'hidden'}}><T s={26} w={800}>{t as string} · {String(s)} s</T></div>)}
      </div></In>
      {p >= 1 ? <Lens cx={px(14.05) + 2} cy={750} r={110} z={3} show={S.lin('race', 12, 40)}>
        <div style={{position: 'absolute', left: 300, top: 650, width: px(14.1) - 300, height: 70, borderRadius: 35, background: rgba(C.amber, 0.6)}} />
        <div style={{position: 'absolute', left: 300, top: 760, width: px(14.0) - 300, height: 70, borderRadius: 35, background: rgba(C.teal, 0.6)}} />
      </Lens> : null}
      <In at="race" d={50} x={140} y={960} w={1640}><T s={26} w={700} c={C.green} center>the wait is now 16 s</T></In>
    </Fill>
  );
};

// ================================================================ 13 Still open
export const S1301: React.FC = () => {
  const S = useS();
  const items: [string, boolean, string?][] = [
    ['one stimulus pulse in 203,333, unanswered once', false, 'one'], ['two findings block a machine-level proof', false], ['two layout assumptions are still premises', false],
    ["a preempted Job's registers visible to the next Job", false, 'four'], ['the message-copy proof rests on an assumption', false], ['the spread of release jitter: recorded, not explained', false, 'six'],
    ['two analysis failures accepted as margin', true], ['released Resources reported as a count', true], ['pacemaker findings open; "pacing goes on" unproven', false],
    ['the Uppaal corpus left out', false], ['checks last run before later changes', false, 'eleven'],
  ];
  const cueFor = (i: number) => i === 0 ? 'one' : i < 3 ? 'one' : i < 5 ? 'four' : i < 6 ? 'six' : i < 10 ? 'grey' : 'eleven';
  return (
    <Fill>
      <H color={C.amber} sub="found, and not corrected, or corrected only in part">Still open</H>
      {items.map(([t, grey], i) => {
        const cue = cueFor(i);
        const d = i === 0 ? 0 : i < 3 ? (i * 20) : i < 5 ? (i - 3) * 20 : i < 6 ? 0 : i < 10 ? (i - 6) * 14 : 0;
        const col = grey ? '#6f7896' : C.amber;
        return <In key={t} at={cue} d={d} x={100 + (i % 2) * 870} y={300 + Math.floor(i / 2) * 116} w={840} h={100}><div style={{position: 'relative', height: '100%', borderRadius: 12, border: `3px dashed ${col}`, background: rgba(col, 0.08), display: 'flex', alignItems: 'center', padding: '0 24px'}}>
          <div style={{position: 'absolute', left: 120, top: -6, width: 40, height: 10, background: C.bg}} />
          <T s={24} w={700} c={grey ? '#a3abc4' : C.text}>{t}</T>
          {i === 3 ? <div style={{marginLeft: 'auto', width: 90, height: 60, borderRadius: 8, background: 'rgba(200,220,255,0.18)', backdropFilter: 'blur(2px)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={16} mono c={C.dim}>R5 R6 R7</T></div> : null}
          {i === 5 ? <div style={{marginLeft: 'auto', width: 120, height: 30 + 20 * Math.abs(Math.sin(S.f / 12)), borderRadius: 6, background: rgba(C.amber, 0.35)}} /> : null}
          {i === 10 ? <div style={{marginLeft: 'auto', display: 'flex', gap: 8}}><Chip color={C.slate} size={16}>last run</Chip><Chip color={C.amber} size={16}>changed since</Chip></div> : null}
        </div></In>;
      })}
      {S.on('one') && !S.on('four') ? <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle 300px at 520px 350px, transparent 60%, rgba(0,0,0,0.6) 100%)'}} /> : null}
    </Fill>
  );
};

export const S1302: React.FC = () => {
  const S = useS();
  return (
    <Fill style={{alignItems: 'center', justifyContent: 'center'}}>
      <Svg>{Array.from({length: 11}, (_, i) => { const pulse = Math.max(0, 1 - Math.abs((S.f - S.at('hold') - i * 6) / 10)); return <g key={i}><line x1={300} y1={260 + i * 56} x2={1620} y2={260 + i * 56} stroke={i === 6 || i === 7 ? '#6f7896' : C.amber} strokeWidth={6} strokeDasharray="1200 60 600" /><circle cx={1530} cy={260 + i * 56} r={10 + 14 * pulse} fill={rgba(C.amber, 0.2 + 0.6 * pulse)} /></g>; })}</Svg>
      <In at="hold" d={30} x={100} y={920} w={1720}><T s={40} w={800} center>Not that they are few: that they are written down.</T></In>
    </Fill>
  );
};

// ================================================================ 14 What the record shows
export const S1401: React.FC = () => (
  <Fill>
    <H color={C.slate} sub="every defect, sorted within its week by how it was found">The calendar, sorted</H>
    <Calendar at={0} dots={0} dur={20} sort="sort" y={980} r={9} />
    <In at="shift" x={140} y={290} w={1640}><div style={{display: 'flex', gap: 26, justifyContent: 'center', flexWrap: 'wrap'}}>{(['R', 'J', 'U', 'S', 'P', 'A'] as Means[]).map(k => <div key={k} style={{display: 'flex', alignItems: 'center', gap: 10}}><MeansIcon k={k} s={40} /><T s={24} w={700} c={MC[k]}>{MNAME[k]}</T></div>)}</div></In>
    <In at="shift" d={40} x={140} y={370} w={1640}><T s={36} w={800} center>The bugs did not stop when the proofs started. They moved.</T></In>
  </Fill>
);

export const S1402: React.FC = () => {
  const counts: [Means, number][] = [['R', 38], ['A', 38], ['P', 18], ['J', 13], ['S', 5], ['U', 1]];
  return (
    <Fill>
      <H color={C.slate} sub="first means, by this video's own count">How they were found</H>
      {counts.map(([k, n], i) => <In key={k} at="tally" d={i * 6} x={100 + i * 290} y={360} w={270} h={460}><Card color={MC[k]} pad={22}><div style={{display: 'flex', justifyContent: 'center'}}><MeansIcon k={k} s={90} /></div><T s={96} w={800} mono c={MC[k]} center style={{marginTop: 20}}><Count at="tally" d={i * 6} to={n} dur={30} /></T><T s={24} w={700} center>{MNAME[k]}</T></Card></In>)}
      <In at="tally" d={50} x={100} y={860} w={1720}><T s={26} w={600} c={C.dim} center>plus 3 found by more than one means at once</T></In>
    </Fill>
  );
};

export const S1403: React.FC = () => {
  const S = useS();
  const ex = S.on('layers') ? S.ease('layers', 30) * (1 - S.ease('layers', 30, 140)) : 0;
  const rot = S.on('layers') ? (S.f - S.at('layers')) * 0.5 : 0;
  const ks: Means[] = ['R', 'A', 'P', 'J', 'S', 'U'];
  return (
    <Fill>
      <H color={C.slate} sub="three things the entries show">Patterns</H>
      <div style={{opacity: S.on('layers') ? 0 : 1}}>
        {[['K-3', 'K-9'], ['K-19', 'K-22'], ['API-3', 'RG-9'], ['K-21', 'RG-12']].map(([a, b], i) => <FixArrow key={a} x1={260 + (i % 2) * 860} y1={380 + Math.floor(i / 2) * 140} x2={720 + (i % 2) * 860} y2={380 + Math.floor(i / 2) * 140} a={a} b={b} at="arrows" d={i * 4} bend={-40} />)}
        <In at="arrows" d={20} x={100} y={600} w={1720}><T s={32} w={800} c={C.red} center>Fixes caused bugs.</T></In>
        {['Link Checker', 'build check', 'lint'].map((t, i) => <Unrun key={t} x={340 + i * 460} y={700} s={90} at="clocks" run="clocks" label={t} />)}
      </div>
      {S.on('layers') ? <div style={{position: 'absolute', left: 260, top: 330, width: 1400, height: 640, perspective: 1800}}>
        <div style={{position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d', transform: `rotateX(${55 * ex}deg) rotateZ(${ex * (rot % 40 - 20)}deg)`}}>
          {ks.map((k, i) => <div key={k} style={{position: 'absolute', inset: 0, transform: `translateZ(${(i - 2.5) * 90 * ex}px)`, borderRadius: 20, border: `3px solid ${rgba(MC[k], 0.7)}`, background: rgba(MC[k], 0.06)}}>
            <svg width={1400} height={640}>{LEDGER.filter(e => e.means === k).map(e => <circle key={e.id} cx={80 + rnd('mx' + e.id) * 1240} cy={60 + rnd('my' + e.id) * 520} r={10} fill={MC[k]} />)}</svg>
            {ex > 0.2 ? <div style={{position: 'absolute', left: 16, top: 10}}><T s={22} w={800} c={MC[k]}>{MNAME[k]}</T></div> : null}
          </div>)}
        </div>
      </div> : null}
      <In at="layers" d={40} x={100} y={960} w={1720}><T s={30} w={700} center>No single way of finding them covers everything.</T></In>
    </Fill>
  );
};

// ================================================================ 15 Close
export const S1501: React.FC = () => (
  <Fill>
    <div style={{opacity: 0.35}}><MapPins at="card" pins="card" fenced="card" dur={20} /></div>
    <BugCard x={510} y={300} w={900} h={420} id="—" date="—" means="R" t="" rows={{found: 'a board · a reader · a proof · a search · a second program', what: '…', fixed: '…', fence: 'a check that fails if it comes back'}} at={{card: 'card', found: 'card', what: 'card', fixed: 'card', fence: 'card'}} s={28} />
    <Fence x={490} y={280} w={940} h={460} at="card" d={30} />
    <In at="open" x={100} y={820} w={1720}><T s={36} w={800} c={C.amber} center>What has no check yet is written down.</T></In>
  </Fill>
);

export const S1502: React.FC = () => {
  const S = useS();
  const p = S.sp('title', 0, {damping: 14});
  const dolly = S.on('title') ? S.ease('title', 60) : 0;
  return (
    <Fill style={{alignItems: 'center', justifyContent: 'center', perspective: 1600}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.25 * (1 - dolly), transform: `translateZ(${-600 * dolly}px)`}}><MapPins at="title" /></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', opacity: Math.min(1, p * 1.4), transform: `scale(${0.9 + 0.1 * p})`}}>
        <T s={150} w={800} center lh={1}>Never <span style={{color: C.green}}>Twice</span></T>
      </div>
      <Fence x={400} y={360} w={1120} h={240} at="title" d={20} />
    </Fill>
  );
};
