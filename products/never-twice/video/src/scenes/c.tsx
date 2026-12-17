import React from 'react';
import {Easing} from 'remotion';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {scanlines} from '@remotion/effects/scanlines';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill, interpolate, CL, rnd, Ring} from '../kit';
import {Foot, Box} from '../lib';
import {Bug, Fence, BugCard, FixArrow, Unrun, MapPins, Count, Fx, Lens, LEDGER} from '../motifs';

const Cap: React.FC<{at: string; d?: number; y?: number; c?: string; children: React.ReactNode}> = ({at, d = 0, y = 930, c = C.green, children}) => (
  <In at={at} d={d} x={100} y={y} w={1720}><T s={32} w={700} c={c} center>{children}</T></In>
);
const Burst: React.FC<{x: number; y: number; p: number; c?: string; r?: number}> = ({x, y, p, c = C.red, r = 50}) => (
  <g opacity={p > 0 ? 1 - Math.max(0, p - 0.7) * 2 : 0}>{Array.from({length: 10}, (_, i) => { const a = i * 0.628; return <line key={i} x1={x + 14 * Math.cos(a)} y1={y + 14 * Math.sin(a)} x2={x + (14 + r * p) * Math.cos(a)} y2={y + (14 + r * p) * Math.sin(a)} stroke={c} strokeWidth={6} strokeLinecap="round" />; })}</g>
);

// ================================================================ 5 The once-an-hour fault
export const S0501: React.FC = () => {
  const S = useS();
  const N = 24;
  const steps = [0, 1, 2, 3].map(i => S.on('bisect') ? S.ease('bisect', 14, i * 18) : 0);
  // remaining range after each step: keep the half that contains index 13
  let lo = 0, hi = N;
  const pos = (i: number) => { let l = 0, h = N, off = 0; for (let k = 0; k < 4; k++) { const mid = (l + h) >> 1; const keepRight = 13 >= mid; const inKept = keepRight ? i >= mid : i < mid; if (!inKept) return {gone: steps[k], dir: keepRight ? -1 : 1}; if (keepRight) l = mid; else h = mid; } return {gone: 0, dir: 0}; };
  const odo = S.on('cycle') ? Math.min(1, S.lin('cycle', 36)) : 0;
  const val = Math.round(1048 + (88213 - 1048) * odo);
  return (
    <Fill>
      <H color={C.gold} sub="a stress run in which an overrun was never reported">Bisected, and reproduced to the cycle</H>
      {Array.from({length: N}, (_, i) => {
        const {gone, dir} = pos(i);
        const last = i === 13 && steps[3] >= 1;
        return S.on('stack') ? <div key={i} style={{position: 'absolute', left: 160 + i * 66 + dir * gone * 900, top: 340 + (last ? 0 : 0), width: 58, height: 200, borderRadius: 8, background: last ? rgba(C.red, 0.3) : C.panel2, border: `2px solid ${last ? C.red : C.line}`, opacity: 1 - gone, transform: `rotate(${dir * gone * 25}deg)`}}>{last ? <div style={{position: 'absolute', top: 210, left: -40, width: 140}}><T s={24} mono w={700} c={C.red} center>33cb41c</T></div> : null}</div> : null;
      })}
      {['run A', 'run B'].map((t, i) => <In key={t} at="cycle" d={i * 4} x={160 + i * 520} y={620} w={480} h={130}><Card color={C.slate} pad="14px 22px"><T s={22} w={700} c={C.dim}>{t}: cycle counter</T><T s={48} w={800} mono>{val.toLocaleString('en-US')}</T></Card></In>)}
      <In at="what" x={1200} y={600} w={620}><T s={27} w={600} lh={1.35}>A charge at another event pushed the account past the Budget, and the Budget event took the overrun as <b style={{color: C.red}}>already reported</b>.</T></In>
      <Cap at="fix" y={880}>Now a flag records the report; a mutant that leaves it unset is killed by the proof.</Cap>
    </Fill>
  );
};

export const S0502: React.FC = () => {
  const S = useS();
  const head = S.on('ring') ? (S.f - S.at('ring')) * 4 : 0; // degrees, wraps
  const ang = head % 360;
  const freezeA = 140;
  const overwritten = S.on('lap') && head > freezeA + 360 - 1 || (S.on('lap') && S.f > S.at('lap') + 20);
  const cx = 560, cy = 620, r = 230;
  return (
    <Fill>
      <H color={C.slate} sub="found during the same hunt">Two blind spots in the judge</H>
      <Svg>
        {Array.from({length: 64}, (_, i) => { const a = i * 5.625; const on = a <= ang || head >= 360; return <path key={i} d={`M${cx + (r - 30) * Math.sin(a * Math.PI / 180)} ${cy - (r - 30) * Math.cos(a * Math.PI / 180)} L${cx + r * Math.sin(a * Math.PI / 180)} ${cy - r * Math.cos(a * Math.PI / 180)}`} stroke={on ? C.slate : C.line} strokeWidth={14} />; })}
        {!overwritten ? <circle cx={cx + (r - 15) * Math.sin(freezeA * Math.PI / 180)} cy={cy - (r - 15) * Math.cos(freezeA * Math.PI / 180)} r={18} fill={C.red} /> : null}
        <line x1={cx} y1={cy} x2={cx + (r + 20) * Math.sin(ang * Math.PI / 180)} y2={cy - (r + 20) * Math.cos(ang * Math.PI / 180)} stroke={C.gold} strokeWidth={6} />
        <text x={cx} y={cy + 12} fill={C.text} fontFamily={MONO} fontSize={30} textAnchor="middle">last 512 events</text>
      </Svg>
      <In at="ring" d={10} x={140} y={900} w={900}><T s={26} w={700} c={C.dim}>"never froze", judged from the ring alone</T></In>
      <In at="lap" x={760} y={420} w={380}><T s={28} w={800} c={C.red}>an earlier freeze, overwritten by the next lap</T></In>
      <In at="trigger" x={1200} y={420} w={600} h={330}><Card color={C.red} pad={24}><T s={26} w={800} c={C.red}>the injected overrun</T><T s={28} mono style={{marginTop: 16}}>fire when count == 3</T><T s={28} mono c={C.dim}>count: <span style={{color: C.text}}>0</span>  0  0  0</T><T s={26} w={700} c={C.dim} style={{marginTop: 18}}>the counter never moved, so it never fired</T></Card></In>
    </Fill>
  );
};

export const S0503: React.FC = () => {
  const S = useS();
  const lines = ['UsageFault: INVPC', 'in Task: control', 'returning to Thread mode', 'RETTOBASE: clear', "active: another Partition's dispatch vector"];
  const n = S.on('type') ? Math.floor(S.lin('type', 60) * (lines.length * 30 + 60)) : 0;
  const shown = lines.map((l, i) => l.slice(0, Math.max(0, n - i * 30)));
  const mag = S.on('mag') ? S.ease('mag', 30) : 0;
  const my = mag < 0.5 ? 0.62 : 0.8;
  return (
    <Fill>
      <H color={C.red} sub="once, in a short timing run; then three times in the next campaign">A usage fault in control</H>
      <Fx x={260} y={320} w={1400} h={560} effects={[scanlines({amount: 0.35, spacing: 4})]}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: '#06090f', border: `3px solid ${C.slate}`, padding: '34px 44px', boxSizing: 'border-box'}}>
          {shown.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 40, color: i >= 3 && S.on('mag') ? C.red : '#cfe8d6', lineHeight: 1.7}}>{l}</div>)}
        </div>
      </Fx>
      {S.on('mag') ? <Lens cx={interpolate(mag, [0, 1], [560, 760])} cy={mag < 0.5 ? 640 : 708} r={150} z={1.7} show={Math.min(1, S.lin('mag', 10))}>
        <div style={{position: 'absolute', left: 260, top: 320, width: 1400, height: 560, borderRadius: 20, background: '#06090f', padding: '34px 44px', boxSizing: 'border-box'}}>{lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 40, color: i >= 3 ? C.red : '#cfe8d6', lineHeight: 1.7}}>{l}</div>)}</div>
      </Lens> : null}
    </Fill>
  );
};

export const S0504: React.FC = () => {
  const S = useS();
  const instr = ['restore the Job\'s registers', 'restore the stack pointer', 'interrupts back on', 'one more instruction', 'return to the Job'];
  const pc = S.on('step') ? interpolate(S.f, [S.at('step'), S.at('step') + 40], [0, 4.99], {...CL, posterize: 8} as any) : 0;
  const lapse = S.on('lapse') ? S.ease('lapse', 30) : 0;
  const hit = S.on('hit');
  return (
    <Fill>
      <H color={C.red} sub="a few instructions at the end of a dispatch stub">The window</H>
      <div style={{opacity: 1 - lapse}}>
        {instr.map((t, i) => <In key={t} at="step" d={i * 3} x={300} y={330 + i * 100} w={760} h={84}><div style={{width: '100%', height: '100%', borderRadius: 12, background: Math.floor(pc) === i ? rgba(C.gold, 0.2) : C.panel2, border: `2px solid ${Math.floor(pc) === i ? C.gold : C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 24}}><T s={28} w={700}>{t}</T></div></In>)}
        {S.on('window') ? <Svg><path d="M1090 540 L1130 540 L1130 800 L1090 800" fill="none" stroke={C.red} strokeWidth={6} /><text x={1150} y={680} fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={34}>the window</text><Arrow x1={1700} y1={640} x2={1140} y2={660} at="window" d={10} color={C.violet} w={6} /><text x={1460} y={600} fill={C.violet} fontFamily={FONT} fontWeight={700} fontSize={26}>a higher dispatch</text></Svg> : null}
      </div>
      {lapse > 0 ? <Svg>
        <g opacity={lapse}>
          <line x1={140} y1={640} x2={1780} y2={640} stroke={C.line} strokeWidth={4} />
          {Array.from({length: 900}, (_, i) => { const x = 140 + rnd('t' + i) * 1640; return <line key={i} x1={x} y1={600} x2={x} y2={680} stroke={rgba(C.violet, 0.35)} strokeWidth={1.5} />; })}
          <text x={140} y={720} fill={C.dim} fontFamily={MONO} fontSize={24}>0</text><text x={1780} y={720} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">1 hour</text>
          {hit ? <><line x1={1213} y1={580} x2={1213} y2={700} stroke={C.red} strokeWidth={5} /><circle cx={1213} cy={640} r={40 + 10 * Math.sin(S.f / 5)} fill="none" stroke={C.red} strokeWidth={5} /></> : null}
        </g>
      </Svg> : null}
      {lapse > 0 ? <In at="lapse" d={10} x={140} y={420} w={1640}><T s={34} w={700} center>hundreds of thousands of dispatches</T></In> : null}
      <In at="hit" d={10} x={140} y={780} w={1640}><T s={32} w={800} c={C.red} center>about once an hour, one lands in the window</T></In>
    </Fill>
  );
};

export const S0505: React.FC = () => {
  const S = useS();
  const spin = S.on('loop') ? S.ease('loop', 40, 10) : 0;
  const v = Math.round(362283 * spin);
  const shut = S.on('shutter') ? S.ease('shutter', 20) : 0;
  const tok = S.on('token') ? S.ease('token', 30, 6) : 0;
  return (
    <Fill>
      <H color={C.red} sub="three steps, the first one wrong">The fixes</H>
      <In at="loop" x={100} y={320} w={540} h={600}><Card color={C.red} pad={26}>
        <T s={28} w={800} c={C.red}>1 · the vector re-pends itself</T>
        <svg width={480} height={210} style={{marginTop: 10}}><circle cx={240} cy={105} r={80} fill="none" stroke={C.red} strokeWidth={8} strokeDasharray="440 60" transform={`rotate(${S.f * 18} 240 105)`} /></svg>
        <div style={{position: 'relative', height: 90}}><CameraMotionBlur shutterAngle={180} samples={6}><T s={64} w={800} mono c={C.text}>{v.toLocaleString('en-US')}</T></CameraMotionBlur></div>
        <T s={24} w={700} c={C.dim}>entries in 0.7 s: a livelock</T>
        {spin >= 1 ? <T s={70} w={800} c={C.red} style={{position: 'absolute', right: 30, bottom: 20}}>✗</T> : null}
      </Card></In>
      <In at="shutter" x={690} y={320} w={540} h={600}><Card color={C.green} pad={26}>
        <T s={28} w={800} c={C.green}>2 · faults masked across the return</T>
        <div style={{position: 'relative', marginTop: 30, height: 300}}>
          {['interrupts back on', 'one more instruction', 'return'].map((t, i) => <div key={t} style={{height: 80, marginBottom: 12, borderRadius: 10, background: C.panel2, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 18}}><T s={24} w={700}>{t}</T></div>)}
          <div style={{position: 'absolute', left: -10, right: -10, top: 0, height: 290 * shut, background: 'repeating-linear-gradient(0deg, rgba(95,224,138,0.35) 0 12px, rgba(95,224,138,0.15) 12px 24px)', border: `3px solid ${C.green}`, borderRadius: 10}} />
        </div>
      </Card></In>
      <In at="token" x={1280} y={320} w={540} h={600}><Card color={C.green} pad={26}>
        <T s={28} w={800} c={C.green}>3 · at the first instruction: defer</T>
        <div style={{position: 'relative', height: 360, marginTop: 20}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 200, height: 100, borderRadius: 12, border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={22} w={700}>deferred vector</T></div>
          <div style={{position: 'absolute', left: 260, top: 220, width: 220, height: 100, borderRadius: 12, border: `3px solid ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={22} w={700}>preempted stub</T></div>
          <div style={{position: 'absolute', left: 60 + tok * 270, top: 110 + tok * 70, width: 120, height: 44, borderRadius: 22, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={18} w={800} c={C.bg}>owed unwind</T></div>
        </div>
      </Card></In>
    </Fill>
  );
};

export const S0506: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color={C.green} sub="the build that widens the window, kept as a test">The fence</H>
      <In at="split" x={100} y={340} w={840} h={520}><Card color={C.green} pad={34}><T s={30} w={800} c={C.green}>with the fix</T><T s={160} w={800} mono c={C.green}><Count at="split" to={189} dur={60} /></T><T s={30} w={600}>occurrences handled in 180 s</T></Card></In>
      <In at="stop" x={980} y={340} w={840} h={520}><Card color={C.red} pad={34}><T s={30} w={800} c={C.red}>without it</T><T s={160} w={800} mono c={C.red}>141 ms</T><T s={30} w={600}>until the first fault</T></Card></In>
    </Fill>
  );
};

// ================================================================ 6 The first audit
export const S0601: React.FC = () => {
  const S = useS();
  const mx = interpolate(S.f, [S.at('mag'), S.at('pin') + 30], [180, 1500], CL);
  const my = 450 + 120 * Math.sin((mx / 1500) * 6);
  return (
    <Fill>
      <H color="#e8eefc" sub="13 November · the evaluation branch, line by line">A reviewer reads</H>
      <div style={{opacity: 0.6}}><MapPins at="mag" /></div>
      {S.on('mag') ? <Svg><circle cx={mx} cy={my} r={70} fill={rgba('#ffffff', 0.08)} stroke="#e8eefc" strokeWidth={8} /><line x1={mx + 50} y1={my + 50} x2={mx + 110} y2={my + 110} stroke="#e8eefc" strokeWidth={14} strokeLinecap="round" /></Svg> : null}
      {[0, 1, 2].map(i => {
        const x = 420 + i * 460, y = 820;
        return (
          <React.Fragment key={i}>
            <In at="darts" d={i * 14} x={x} y={y} w={320} h={110} from="pop"><Card color="#e8eefc" pad="14px 20px"><T s={26} w={800}>finding {i + 1}</T><T s={20} w={600} c={C.dim}>{S.on('pin', i * 8) ? '📌 pinned: one commit, one mutant' : 'two attempts to refute…'}</T></Card></In>
            <Svg>{[0, 1].map(k => { const p = S.on('darts', i * 14 + 6 + k * 8) ? S.ease('darts', 10, i * 14 + 6 + k * 8) : 0; const tx = x + 160 + (k ? 120 : -120), ty = y - 30; return p > 0 ? <line key={k} x1={tx + (k ? 120 : -120) * (1 - Math.min(1, p * 1.5)) + (p > 0.66 ? (k ? 60 : -60) * (p - 0.66) * 3 : 0)} y1={ty - 120 * (1 - Math.min(1, p * 1.5))} x2={tx + (k ? 140 : -140) * (1 - Math.min(1, p * 1.5)) + (p > 0.66 ? (k ? 90 : -90) * (p - 0.66) * 3 : 0)} y2={ty - 150 * (1 - Math.min(1, p * 1.5))} stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={1 - Math.max(0, p - 0.8) * 5} /> : null; })}</Svg>
          </React.Fragment>
        );
      })}
    </Fill>
  );
};

export const S0602: React.FC = () => {
  const S = useS();
  const on = (i: number) => S.on('cascade', i * 1.2) && !S.on('fix', 20 + i * 0.8);
  return (
    <Fill>
      <H color="#e8eefc" sub="the boot's clear-all for the event-routing channels">All 32 channels switched on</H>
      <In at="panel" x={260} y={330} w={1400} h={460}><div style={{display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 18, padding: 30, borderRadius: 20, background: C.panel, border: `2px solid ${C.line}`}}>{Array.from({length: 32}, (_, i) => <div key={i} style={{height: 80, borderRadius: 12, background: on(i) ? rgba(C.red, 0.5) : '#1a2036', border: `3px solid ${on(i) ? C.red : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, color: on(i) ? C.text : C.dim}}>{on(i) ? 'ON' : i}</div>)}</div></In>
      <In at="cascade" d={10} x={260} y={820} w={1400}><T s={28} w={700} c={C.red} center>it wrote the enable register, not the clear register</T></In>
      <Cap at="fix" d={50} y={890}>Now it writes the clear register, and a boot check reads them back ✓</Cap>
    </Fill>
  );
};

export const S0603: React.FC = () => {
  const S = useS();
  const reach = S.on('reach') ? S.ease('reach', 30) : 0;
  const glass = S.on('glass') ? S.ease('glass', 16) : 0;
  return (
    <Fill>
      <H color="#e8eefc" sub="the window onto a peripheral's transfer registers">A booth with an open side window</H>
      <In at="booth" x={760} y={330} w={500} h={460}><div style={{width: '100%', height: '100%', borderRadius: 24, border: `4px solid ${C.amber}`, background: rgba(C.amber, 0.08), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}><T s={34} w={800} c={C.amber}>the Kernel</T><T s={24} w={600} c={C.dim} center>checks every transfer<br />it programs</T></div></In>
      <div style={{position: 'absolute', left: 1252, top: 450, width: 18, height: 180, background: glass > 0 ? rgba('#bfe6ff', 0.6 * glass) : 'transparent', border: `3px solid ${glass > 0 ? C.green : C.red}`}} />
      {glass > 0.5 ? <div style={{position: 'absolute', left: 1280, top: 500, fontSize: 40}}>🔒</div> : null}
      <In at="booth" x={1500} y={430} w={300} h={140}><Node color={C.violet} s={30}>a Partition</Node></In>
      <Svg><path d={`M1500 520 C 1420 520, 1380 ${520 + 0}, ${1500 - 230 * reach} 540`} fill="none" stroke={glass > 0.5 ? rgba(C.red, 0.35) : C.red} strokeWidth={8} strokeLinecap="round" />{reach > 0.9 && glass < 0.5 ? <text x={1100} y={860} fill={C.red} fontFamily={FONT} fontWeight={800} fontSize={30} textAnchor="middle">a plain memory write programs the transfer: the checks are bypassed</text> : null}</Svg>
      <Cap at="glass" d={10} y={900}>Now read-only to the Partition, and a boot check confirms it.</Cap>
    </Fill>
  );
};

export const S0604: React.FC = () => {
  const S = useS();
  const ps = ['UARTE', 'SAADC', 'PWM', 'RADIO'];
  return (
    <Fill>
      <H color="#e8eefc" sub="for four classes of peripheral">A count in the wrong unit</H>
      {ps.map((p, i) => {
        const crack = S.on('crack') ? S.ease('crack', 12, i * 5) : 0;
        return (
          <React.Fragment key={p}>
            <In at="rulers" d={i * 4} x={160 + i * 420} y={360} w={360} h={160} from="pop"><div style={{opacity: 1 - crack * 0.55}}><Node color={C.slate} s={38}>{p}</Node></div></In>
            <In at="rulers" d={10 + i * 4} x={160 + i * 420} y={560} w={360} h={70}>
              <div style={{position: 'relative', width: '100%', height: '100%'}}>
                {[0, 1].map(h => <div key={h} style={{position: 'absolute', top: 0, left: h * 180, width: 180, height: 70, background: `repeating-linear-gradient(90deg, ${C.gold} 0 3px, transparent 3px 22px), ${rgba(C.gold, 0.25)}`, border: `2px solid ${C.gold}`, transformOrigin: h ? 'left bottom' : 'right bottom', transform: `rotate(${(h ? 1 : -1) * crack * 16}deg) translateY(${crack * 30}px)`}} />)}
                <div style={{position: 'absolute', top: 76, width: '100%'}}><T s={22} w={700} c={C.gold} center>"bytes"</T></div>
              </div>
            </In>
          </React.Fragment>
        );
      })}
      <Cap at="crack" d={30} y={820}>Those classes now have no mediated registers; an application that owns one is refused.</Cap>
    </Fill>
  );
};

export const S0605: React.FC = () => {
  const S = useS();
  const note = S.on('pipe', 20) ? S.ease('pipe', 40, 20) : 0;
  const gate = S.on('gate');
  const bounce = gate ? S.ease('gate', 20, 6) : 0;
  const nx = gate ? 1200 - 300 * bounce : 1300 - 700 * note;
  return (
    <Fill>
      <H color="#e8eefc" sub="any role on a message channel">A forged rejection</H>
      <In at="pipe" x={140} y={400} w={360} h={200}><Node color={C.blue} s={34} sub="receives">Partition A</Node></In>
      <In at="pipe" x={1420} y={400} w={360} h={200}><Node color={C.violet} s={34} sub="sends">Partition B</Node></In>
      <In at="pipe" x={500} y={470} w={920} h={60} from="fade"><div style={{width: '100%', height: '100%', borderRadius: 30, background: rgba(C.teal, 0.12), border: `3px solid ${C.teal}`}} /></In>
      {S.on('pipe', 20) ? <div style={{position: 'absolute', left: nx, top: 452, width: 190, height: 96, borderRadius: 10, background: '#f4e6c0', transform: 'rotate(-4deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: gate && bounce >= 1 ? 0.5 : 1}}><T s={24} w={800} c="#5a3d00">"rejected!"</T></div> : null}
      {S.on('fire') && !gate ? <In at="fire" x={140} y={630} w={420}><T s={28} w={800} c={C.red}>A's fault response fires</T></In> : null}
      {gate ? <In at="gate" x={1080} y={380} w={40} h={240} from="down"><div style={{width: '100%', height: '100%', background: C.green, borderRadius: 8}} /></In> : null}
      <Cap at="gate" d={20} y={820}>Now only the receiving role can report, and only after a delivery.</Cap>
    </Fill>
  );
};

export const S0606: React.FC = () => {
  const S = useS();
  const hollow = new Set([5, 19, 33, 47, 71, 90, 112, 131]);
  return (
    <Fill>
      <H color="#e8eefc" sub="already visible in a committed record">144 against 136</H>
      <In at="count" x={260} y={320} w={600} h={190}><Card color={C.blue} pad={22}><T s={26} w={700} c={C.dim}>overlapping releases</T><T s={90} w={800} mono><Count at="count" to={144} dur={30} /></T></Card></In>
      <In at="count" d={6} x={1060} y={320} w={600} h={190}><Card color={C.red} pad={22}><T s={26} w={700} c={C.dim}>logged misses</T><T s={90} w={800} mono c={C.red}><Count at="count" d={6} to={136} dur={30} /></T></Card></In>
      <Svg>{Array.from({length: 144}, (_, i) => { const p = S.on('count', 10 + i * 0.3); if (!p) return null; const x = 160 + i * 11.2; const h = hollow.has(i); return <rect key={i} x={x} y={600} width={8} height={130} fill={h && S.on('gap') ? 'none' : rgba(C.blue, 0.75)} stroke={h && S.on('gap') ? C.red : 'none'} strokeWidth={2} />; })}</Svg>
      <In at="gap" x={160} y={760} w={1600}><T s={28} w={600}>When a Job ended, the deadline of a release held behind it was switched off, so its miss was never logged.</T></In>
      <In at="fix" x={160} y={860} w={1600}><Chip color={C.gold} size={30}>the fix: keep the slot armed while a release is held · remember it</Chip></In>
    </Fill>
  );
};

export const S0607: React.FC = () => {
  const S = useS();
  const knock = S.on('plates', 30) ? S.ease('plates', 20, 30) : 0;
  const tilt = S.on('tilt') ? S.ease('tilt', 16) : 0;
  const fixed = S.on('fix');
  const plates = ['Job A, level 2', 'Job B, level 4', 'Job C, level 6', 'Job D, level 7'];
  return (
    <Fill>
      <H color="#e8eefc" sub="one Kernel entry can end two Jobs at once">Two plates knocked off, one lifted</H>
      {plates.map((t, i) => {
        const off = (i >= 2) ? knock : 0;
        const wobble = !fixed && i === 1 ? tilt : 0;
        return <In key={t} at="plates" x={560 + off * (i === 3 ? 380 : 300)} y={760 - i * 120 - off * 60} w={700} h={96}><div style={{width: '100%', height: '100%', borderRadius: 48, background: rgba(C.blue, 0.2 + i * 0.05), border: `3px solid ${wobble ? C.red : C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${wobble * -7}deg)`, opacity: 1 - off * 0.5}}><T s={28} w={700}>{t}{fixed && i > 0 ? `  · below: Job ${'ABC'[i - 1]}` : ''}</T></div></In>;
      })}
      {tilt > 0 && !fixed ? <In at="tilt" x={1300} y={560} w={520}><T s={28} w={800} c={C.red}>one unwound; execution returns into the second Job's context</T></In> : null}
      <Cap at="fix" d={8} y={900}>Now each level records the one below it, and the unwind chains.</Cap>
    </Fill>
  );
};

export const S0608: React.FC = () => {
  const S = useS();
  const tiles: [string, string, React.ReactNode][] = [
    ['lock', 'a source left masked after its Job was ended', <div style={{fontSize: 90}}>🔒</div>],
    ['sp', 'entries that trusted the stack pointer', <svg width={220} height={120}><rect x={20} y={40} width={120} height={70} fill="none" stroke={C.blue} strokeWidth={5} /><line x1={80} y1={110} x2={190} y2={10} stroke={C.red} strokeWidth={6} /><rect x={160} y={0} width={50} height={30} fill={rgba(C.red, 0.4)} /></svg>],
    ['card', 'the released Task punished, not the sender', <div style={{width: 70, height: 100, background: C.red, borderRadius: 8, transform: `rotate(${S.on('card') ? 12 : 0}deg)`}} />],
    ['bell', 'a safe state waiting for a doorbell that is cut', <div style={{fontSize: 90}}>⏰</div>],
  ];
  return (
    <Fill>
      <H color="#e8eefc" sub="from the same reading">Four more</H>
      {tiles.map(([cue, t, ic], i) => <In key={cue} at={cue} x={100 + (i % 2) * 870} y={320 + Math.floor(i / 2) * 330} w={840} h={300}><Card color="#e8eefc" pad={26}><div style={{display: 'flex', alignItems: 'center', gap: 30, height: '100%'}}><div style={{width: 230, display: 'flex', justifyContent: 'center'}}>{ic}</div><T s={32} w={700}>{t}</T></div></Card></In>)}
    </Fill>
  );
};

export const S0609: React.FC = () => {
  const S = useS();
  const peel = S.on('peel') ? S.ease('peel', 30) : 0;
  return (
    <Fill>
      <H color="#e8eefc" sub="the reviewer read the evidence too">Killed by a resource limit</H>
      <In at="x" x={560} y={330} w={800} h={480}><Card color={C.red} pad={34}>
        <T s={30} w={800}>mutant: lock-by-other-than-top</T>
        <T s={26} w={600} c={C.dim} style={{marginTop: 8}}>result of the proof run</T>
        <div style={{position: 'relative', marginTop: 40, height: 220}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#2a1c22', border: `3px dashed ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={44} w={800} c={C.amber}>resource limit</T></div>
          <div style={{position: 'absolute', inset: 0, perspective: 1200}}><div style={{width: '100%', height: '100%', borderRadius: 18, background: rgba(C.red, 0.9), display: 'flex', alignItems: 'center', justifyContent: 'center', transformOrigin: 'left center', transform: `rotateY(${-150 * peel}deg)`, backfaceVisibility: 'hidden'}}><T s={60} w={800} c="#fff">✗ killed</T></div></div>
        </div>
      </Card></In>
      <In at="peel" d={34} x={260} y={840} w={1400}><T s={28} w={600} c={C.dim} center>a proof that runs out of resources says nothing about the mutant</T></In>
      <Cap at="fix" d={10} y={910}>Restructured so both mutants fail a named condition.</Cap>
    </Fill>
  );
};

export const S0610: React.FC = () => {
  const S = useS();
  const retype = S.on('retype') ? S.lin('retype', 40) : 0;
  const rows = [['the pending set is as modelled', 'stated and proven, with a mutant'], ['exception priorities are as modelled', 'stated and proven, with a mutant'], ['the loaded memory view is as modelled', 'stated and proven, with a mutant'], ['PRIMASK is held through the entry', 'the supervisor call runs at the Kernel\'s level']];
  return (
    <Fill>
      <H color="#e8eefc" sub="the verification plan">Proven, or held by inspection?</H>
      {rows.map(([a, b], i) => {
        const done = retype >= (i + 1) / rows.length;
        return <In key={a} at="marks" d={i * 4} x={200} y={340 + i * 130} w={1500} h={100}><div style={{position: 'relative', height: '100%', borderRadius: 12, background: C.panel2, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 26px'}}>
          <T s={30} w={600} style={{background: !done && S.on('marks', 6 + i * 4) ? (S.on('mag') ? rgba(C.red, 0.25) : rgba(C.gold, 0.35)) : 'transparent', padding: '2px 8px'}}>{done ? b : a}</T><div style={{flex: 1}} />
          <T s={24} w={700} c={done ? C.green : S.on('mag') ? C.red : C.gold}>{done ? 'corrected' : S.on('mag') ? (i === 3 ? 'wrong as written' : 'by inspection') : 'proven'}</T></div></In>;
      })}
    </Fill>
  );
};

// ================================================================ 7 When the proof would not go through
export const S0701: React.FC = () => {
  const S = useS();
  const fork = S.on('fork') ? S.ease('fork', 24) : 0;
  return (
    <Fill>
      <H color="#8a9cff" sub="a question, not a verdict">A proof that will not go through</H>
      <In at="icon" x={760} y={330} w={400} h={260} from="pop"><svg width={400} height={260} viewBox="0 0 100 65"><path d="M10 34 L32 56 L52 34" fill="none" stroke="#8a9cff" strokeWidth={6} strokeLinecap="round" /><path d="M66 22 L86 4" fill="none" stroke="#8a9cff" strokeWidth={6} strokeLinecap="round" /><text x={59} y={40} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={22} textAnchor="middle" opacity={S.lin('icon', 10, 16)}>?</text></svg></In>
      <Svg><Arrow x1={960} y1={610} x2={960 - 420 * fork} y2={760} at="fork" color={C.dim} w={6} /><Arrow x1={960} y1={610} x2={960 + 420 * fork} y2={760} at="fork" color={C.red} w={8} /></Svg>
      <In at="fork" d={14} x={300} y={780} w={500}><T s={34} w={700} c={C.dim} center>the proof is missing something</T></In>
      <In at="fork" d={14} x={1120} y={780} w={500}><T s={38} w={800} c={C.red} center>the code is wrong</T><T s={24} w={600} c={C.dim} center>this chapter</T></In>
    </Fill>
  );
};

export const S0702: React.FC = () => {
  const S = useS();
  const floors: [string, string][] = [['the timer entry (Kernel level)', C.amber], ['a pending dispatch', C.violet], ['the running Job', C.blue]];
  const fixed = S.on('fix');
  return (
    <Fill>
      <H color="#8a9cff" sub="needed by the deadline theorem">Served ahead of a dispatch</H>
      <In at="floors" x={300} y={300} w={1100} h={600}><div style={{position: 'relative', width: '100%', height: '100%', border: `3px solid ${C.line}`, borderRadius: 16}}>
        {floors.map(([t, c], i) => <div key={t} style={{position: 'absolute', left: 0, right: 0, top: i * 200, height: 200, borderBottom: i < 2 ? `3px solid ${C.line}` : 'none', display: 'flex', alignItems: 'center', paddingLeft: 30, gap: 20}}><T s={30} w={800} c={c}>{t}</T>
          {i === 0 && S.on('served') ? <Chip color={fixed ? '#6f7896' : C.red} size={28} style={{textDecoration: fixed ? 'line-through' : undefined}}>serves the Budget event first</Chip> : null}
          {i === 1 && S.on('served') ? <Chip color={C.violet} size={26}>waiting…</Chip> : null}</div>)}
      </div></In>
      <In at="floors" d={10} x={1440} y={320} w={400}><T s={26} w={600} lh={1.35}>"a Job takes its Budget event only when nothing is waiting to be dispatched"</T></In>
      <In at="served" d={10} x={1440} y={560} w={400}><T s={30} w={800} c={C.red}>not true of the kernel</T></In>
      <Cap at="fix" d={10} y={920}>The kernel changed: the Budget event is switched off at the entry that pends a dispatch.</Cap>
    </Fill>
  );
};

export const S0703: React.FC = () => {
  const S = useS();
  const split = S.on('zero') ? S.ease('zero', 20, 10) : 0;
  const ghost = S.on('slot', 16) && !S.on('pop', 6);
  return (
    <Fill>
      <H color="#8a9cff" sub="two found by stating what the code must do">Zero, and a slot never given back</H>
      <In at="zero" x={100} y={320} w={820} h={130}><Card color={C.slate} pad="18px 26px"><T s={24} w={700} c={C.dim}>frame address</T><T s={50} w={800} mono>0x0000_0000</T></Card></In>
      <In at="zero" d={8} x={100 - split * 20} y={480 + split * 0} w={390} h={170}><Card color={C.amber} pad={20}><T s={22} w={700} c={C.dim}>the Kernel</T><T s={30} w={800}>Job started</T></Card></In>
      <In at="zero" d={8} x={530 + split * 20} y={480 + split * 40} w={390} h={170}><Card color={C.red} pad={20}><T s={22} w={700} c={C.dim}>the stub</T><T s={30} w={800} c={C.red}>no dispatch</T></Card></In>
      <In at="slot" x={1040} y={320} w={780}><T s={28} w={800}>a send that failed</T></In>
      <div style={{position: 'absolute', left: 1040, top: 400, display: 'flex', gap: 16}}>{[0, 1, 2, 3].map(i => <In key={i} at="slot" d={i * 3} x={i * 190} y={0} w={170} h={170}><div style={{width: '100%', height: '100%', borderRadius: 16, border: `3px ${i === 2 && ghost ? 'dashed' : 'solid'} ${i < 2 ? C.teal : i === 2 && ghost ? C.red : C.line}`, background: i < 2 ? rgba(C.teal, 0.25) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={22} w={700} c={i === 2 && ghost ? C.red : C.dim}>{i < 2 ? 'message' : i === 2 && ghost ? 'taken, empty' : 'free'}</T></div></In>)}</div>
      <Cap at="pop" d={6} y={880}>Now the slot is put back.</Cap>
    </Fill>
  );
};

const SlotCard: React.FC<{v: string; c: string; ghost?: boolean}> = ({v, c, ghost}) => (
  <div style={{width: 420, height: 230, borderRadius: 20, background: C.panel2, border: `4px solid ${c}`, padding: 24, boxSizing: 'border-box', position: 'relative'}}>
    <T s={26} w={700} c={C.dim}>deadline slot</T><T s={44} w={800} c={c} style={{opacity: ghost ? 0.5 : 1}}>{v}</T>
  </div>
);
export const S0704: React.FC = () => (
  <Fill>
    <H color="#8a9cff" sub="back to the audit's fix">Kept armed while a release is held</H>
    <FixArrow x1={360} y1={380} x2={1180} y2={380} a="audit fix" b="?" at="arrow" bend={-50} />
    <In at="arrow" d={20} x={1300} y={300} w={420} h={230}><SlotCard v="armed" c={C.gold} /></In>
    <In at="kinds" x={160} y={600} w={760} h={170}><Card color={C.blue} pad={24}><T s={30} w={800} c={C.blue}>held release</T><T s={26} w={600}>arms the deadline slot now</T></Card></In>
    <In at="kinds" d={12} x={1000} y={600} w={760} h={170}><Card color={C.violet} pad={24}><T s={30} w={800} c={C.violet}>deferred release</T><T s={26} w={600}>is held too, but arms the slot <b>later</b></T></Card></In>
  </Fill>
);

export const S0705: React.FC = () => {
  const S = useS();
  const alarm = S.on('ans', 30) && !S.on('fix', 20);
  return (
    <Fill>
      <H color={C.amber} sub="pause and try">What is in the slot?</H>
      <In at="q" x={160} y={330} w={760}><T s={30} w={600} lh={1.4}>A Job ends in time. A deferred release is held. The slot stays armed.</T></In>
      <In at="q" x={1200} y={320} w={420} h={230}><SlotCard v={S.on('ans') ? 'the ended Job\'s deadline' : '?'} c={S.on('ans') ? C.red : C.gold} ghost={S.on('ans')} /></In>
      <Ring x={540} y={700} r={70} />
      {alarm ? <In at="ans" d={30} x={1180} y={600} w={480}><T s={34} w={800} c={C.red} style={{transform: `rotate(${Math.sin(S.f) * 2}deg)`}}>⏰ false "miss"</T></In> : null}
      <In at="ans" x={160} y={820} w={900}><T s={28} w={700} c={C.red}>A Job that finished in time is reported as a miss.</T></In>
      <Cap at="fix" d={10} y={910}>Found by trying to prove the slot is cleared at a Job's end. Now cleared unless a release is pending.</Cap>
    </Fill>
  );
};

export const S0706: React.FC = () => {
  const S = useS();
  const lit = S.on('bit');
  const strip = (y: number, label: string, on: boolean, c: string) => (
    <div style={{position: 'absolute', left: 260, top: y}}>
      <T s={26} w={700} c={c} style={{marginBottom: 10}}>{label}</T>
      <div style={{display: 'flex', gap: 6}}>{Array.from({length: 32}, (_, i) => <div key={i} style={{width: 38, height: 54, borderRadius: 6, background: i === 29 && on ? rgba(C.gold, 0.9) : '#151b30', border: `2px solid ${i === 29 ? C.gold : C.line}`}} />)}</div>
    </div>
  );
  return (
    <Fill>
      <H color="#8a9cff" sub="the stubs' machine code, proved against a model of the instruction set">A bit nobody modelled</H>
      <In at="reg" x={0} y={0} w={1920} h={1080} from="fade">
        {strip(380, 'CONTROL register, on the chip', lit, C.text)}
        {strip(560, "CONTROL register, in the stub models", false, C.dim)}
        <div style={{position: 'absolute', left: 260 + 29 * 44 - 2, top: 352, width: 46, height: 0}}><T s={22} mono w={700} c={C.gold}>FPCA</T></div>
      </In>
      <In at="bit" x={260} y={720} w={1400}><T s={28} w={600}>the stub's floating-point push sets it</T></In>
      {S.on('diff') ? <Svg><rect x={260 + 29 * 44 - 10} y={408} width={56} height={240} rx={10} fill="none" stroke={C.red} strokeWidth={5} /></Svg> : null}
      <Cap at="diff" d={10} y={880}>Both models corrected; every build compares its stubs with the proven code.</Cap>
    </Fill>
  );
};

export const S0707: React.FC = () => {
  const S = useS();
  const narrow = S.on('narrow') ? S.ease('narrow', 24) : 0;
  const w = 460 - 300 * narrow;
  const walk = S.on('walk') ? S.ease('walk', 30) : 0;
  const bounce = narrow > 0.9;
  const nx = bounce ? 560 + 60 * Math.sin(Math.min(1, S.lin('narrow', 20, 20)) * Math.PI) : 300 + walk * 900;
  return (
    <Fill>
      <H color="#8a9cff" sub="restructuring the register code for Kani">A guard too wide</H>
      <div style={{position: 'absolute', left: 960 - w / 2, top: 360, width: w, height: 420, borderLeft: `14px solid ${C.amber}`, borderRight: `14px solid ${C.amber}`, boxSizing: 'border-box'}} />
      <In at="door" x={760} y={300} w={400}><T s={26} w={700} c={C.amber} center>address guard</T></In>
      <In at="door" x={1400} y={480} w={420} h={160}><Node color={C.red} s={28} sub="out of bounds" subS={20}>system control block</Node></In>
      {S.on('walk') ? <div style={{position: 'absolute', left: nx, top: 540, width: 200, height: 90, borderRadius: 45, background: C.panel2, border: `3px solid ${C.text}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={22} mono w={700}>exception 52</T></div> : null}
      <Cap at="narrow" d={20} y={880}>Both guards narrowed; both mistakes are now registered mutants.</Cap>
    </Fill>
  );
};

export const S0708: React.FC = () => {
  const S = useS();
  const row = (cue: string, y: number, label: string, fn: (p: number) => number) => {
    const p = S.on(cue) ? S.ease(cue, 40) : 0;
    const x = fn(p);
    return <g key={cue} opacity={S.on(cue) ? 1 : 0.15}><line x1={300} y1={y} x2={1620} y2={y} stroke={C.line} strokeWidth={4} /><circle cx={x} cy={y} r={16} fill={C.red} /><text x={300} y={y - 30} fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28}>{label}</text></g>;
  };
  return (
    <Fill>
      <H color="#8a9cff" sub="proving the Config Checker's arithmetic">Off the end of the number line</H>
      <Svg>
        {row('lines', 420, 'a priority above 8: underflows', p => p < 0.5 ? 700 - 800 * p : 1620 - (p - 0.5) * 200)}
        {row('shift', 600, 'a shift by 64: nothing left', p => 700 + 900 * p)}
        {row('wrap', 780, 'a base near the top of memory: wraps to the bottom', p => p < 0.6 ? 1300 + 520 * p : 300 + (p - 0.6) * 300)}
      </Svg>
      {S.on('seal') ? <In at="seal" x={1640} y={380} w={220} h={220} from="pop"><div style={{width: '100%', height: '100%', borderRadius: 110, border: `8px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-12deg)'}}><T s={30} w={800} c={C.green} center>proven<br />on every input</T></div></In> : null}
    </Fill>
  );
};

export const S0709: React.FC = () => {
  const S = useS();
  const lines = ['push {r4-r7, lr}', 'mov r7, sp', 'sub sp, sp, #12288', 'bl measure', 'add sp, sp, #12288', 'pop {r4-r7, pc}'];
  const scan = S.on('scan') ? S.lin('scan', 60) : 0;
  const cur = Math.floor(scan * lines.length);
  const grow = S.on('grow') ? S.ease('grow', 40) : 0;
  const bytes = Math.round(3224 + (15864 - 3224) * grow);
  return (
    <Fill>
      <H color="#8a9cff" sub="the Link Checker bounds every stack by decoding every instruction">The instruction it did not read</H>
      {lines.map((l, i) => { const isSub = i === 2; const skip = isSub && S.on('skip'); return <In key={l} at="scan" d={i * 2} x={140} y={330 + i * 90} w={820} h={74}><div style={{height: '100%', borderRadius: 10, background: cur === i ? rgba(C.gold, 0.2) : '#0d1328', border: `2px solid ${skip ? C.red : cur === i ? C.gold : C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 22, opacity: skip && Math.floor(S.f / 4) % 2 ? 0.35 : 1}}><T s={30} mono>{l}</T>{skip ? <T s={22} w={800} c={C.red} style={{marginLeft: 24}}>not read</T> : null}</div></In>; })}
      <In at="grow" x={1060} y={330} w={760} h={520}><Card color={C.amber} pad={28}><T s={26} w={700} c={C.dim}>the pacemaker's therapy stack bound</T>
        <T s={90} w={800} mono c={grow > 0.98 ? C.amber : C.text}>{bytes.toLocaleString('en-US')}</T><T s={26} w={700} c={C.dim}>bytes</T>
        <div style={{marginTop: 30, height: 40, width: `${(bytes / 15864) * 100}%`, borderRadius: 20, background: C.amber}} /></Card></In>
      <Cap at="fix" d={10} y={900}>Now an unread way of changing the stack pointer fails the build.</Cap>
    </Fill>
  );
};

export const S0710: React.FC = () => {
  const S = useS();
  const blocks = ['entry', 'cmp · branch', 'jump table data', 'case A', 'case B', 'return'];
  const cert = S.on('walk');
  return (
    <Fill>
      <H color="#8a9cff" sub="data inside code, and unread branches">Jump tables read as instructions</H>
      {blocks.map((b, i) => { const data = i === 2; return <In key={b} at="garble" d={i * 3} x={300} y={320 + i * 105} w={700} h={88}><div style={{height: '100%', borderRadius: 12, background: data ? (cert ? '#1a1f30' : rgba(C.red, 0.15)) : C.panel2, border: `2px solid ${data ? (cert ? C.line : C.red) : C.line}`, display: 'flex', alignItems: 'center', paddingLeft: 22}}><T s={28} mono c={data && !cert ? C.red : data ? C.dim : C.text}>{data && !cert ? 'adds r3, #0x27 ; ldrb ?? ; …' : b}</T></div></In>; })}
      <Svg>{cert ? [[0, 1], [1, 3], [1, 4], [3, 5], [4, 5]].map(([a, b], k) => <Arrow key={k} x1={1010} y1={364 + a * 105} x2={1010} y2={364 + b * 105} at="walk" d={k * 6} color={C.green} w={5} bend={-80 - k * 30} />) : null}</Svg>
      <In at="walk" d={10} x={1300} y={460} w={520}><T s={30} w={700} c={C.green}>walked from the entry, with a checked certificate of the flow</T></In>
    </Fill>
  );
};

export const S0711: React.FC = () => {
  const S = useS();
  const up = S.on('term') ? S.ease('term', 24) : 0;
  const segs: [string, number, string][] = [['execution time', 260, C.blue], ['blocking', 120, C.red], ['Kernel overheads', 160, C.amber], ['higher Tasks', 220, C.violet]];
  let x = 300;
  return (
    <Fill>
      <H color={C.gold} sub="the Analyzer's response-time sum">A missing term</H>
      <In at="bar" x={0} y={0} w={1920} h={1080} from="fade">
        {segs.map(([t, w, c], i) => { const left = x; x += w; return <div key={t} style={{position: 'absolute', left, top: 460, width: w - 6, height: 120, borderRadius: 10, background: rgba(c, 0.6), border: `3px solid ${c}`}}><div style={{position: 'absolute', top: i % 2 ? -44 : 130, width: 220}}><T s={22} w={700} c={c}>{t}</T></div></div>; })}
      </In>
      <div style={{position: 'absolute', left: x, top: 460 + (1 - up) * 260, width: 200, height: 120, borderRadius: 10, background: rgba(C.gold, 0.7), border: `3px solid ${C.gold}`, opacity: up}}><div style={{position: 'absolute', top: 130, width: 300}}><T s={22} w={800} c={C.gold}>lower Tasks' timer work</T></div></div>
      <Svg><line x1={1150} y1={420} x2={1150} y2={640} stroke={C.green} strokeWidth={5} strokeDasharray="12 10" /><text x={1160} y={410} fill={C.green} fontFamily={FONT} fontWeight={700} fontSize={26}>where it stood</text></Svg>
      <In at="term" d={20} x={300} y={760} w={1400}><T s={28} w={600}>The timer entry runs above every Task, so a lower Task's timed events take time from a higher one.</T></In>
    </Fill>
  );
};

// ================================================================ 8 Hardening the Kernel
export const S0801: React.FC = () => {
  const S = useS();
  const page = (d: number, date: string, x: number) => { const p = S.on('pages', d) ? S.ease('pages', 22, d) : 0; return (
    <div style={{position: 'absolute', left: x, top: 330, width: 520, height: 460, perspective: 1400}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: C.panel2, border: `3px solid #e8eefc`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><T s={140} w={800}>{date.split(' ')[0]}</T><T s={44} w={700} c={C.dim}>{date.split(' ')[1]}</T></div>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: '#1d2440', border: `3px solid ${C.line}`, transformOrigin: 'top center', transform: `rotateX(${-170 * p}deg)`, backfaceVisibility: 'hidden'}} />
    </div>); };
  return (
    <Fill>
      <H color="#e8eefc" sub="and nearly everything they found, they found by reading">Two more audits</H>
      {page(0, '29 November', 360)}{page(14, '3 December', 1040)}
    </Fill>
  );
};

export const S0802: React.FC = () => {
  const S = useS();
  const swing = S.on('swing') ? S.ease('swing', 24) : 0;
  return (
    <Fill>
      <H color="#e8eefc" sub="rated high by the audit">A stack fault blamed on the Kernel</H>
      <In at="queue" x={160} y={380} w={420} h={160}><Node color={C.amber} s={30} sub="has just ended a Job">a Kernel entry</Node></In>
      <In at="queue" d={8} x={160} y={580} w={420} h={130}><Node color={C.red} s={28} soft>a stack fault, waiting behind it</Node></In>
      <In at="blame" x={1300} y={300} w={460} h={150}><Node color={C.red} s={30}>the Kernel → safe state</Node></In>
      <In at="blame" x={1300} y={560} w={460} h={150}><Node color={C.violet} s={30}>the Partition → restart</Node></In>
      <Svg><Arrow x1={590} y1={640} x2={1290} y2={interpolate(swing, [0, 1], [380, 630])} at="blame" color={swing > 0.5 ? C.violet : C.red} w={8} /></Svg>
      {S.on('pins') ? <Svg>{Array.from({length: 6}, (_, i) => { const p = S.sp('pins', i * 5); return <g key={i} transform={`translate(${700 + i * 100}, ${860 - (1 - p) * 60})`} opacity={Math.min(1, p * 1.5)}><circle r={14} fill={C.violet} /><circle r={22} fill="none" stroke={C.green} strokeWidth={5} /></g>; })}</Svg> : null}
      <In at="pins" d={30} x={700} y={900} w={1000}><T s={26} w={700} c={C.dim}>witness build: six stack violations, six restarts, no Kernel fault</T></In>
    </Fill>
  );
};

export const S0803: React.FC = () => {
  const S = useS();
  const live = S.on('live') ? S.ease('live', 24) : 0;
  const clock = (x: number, a: number, sepia: number, label: string) => (
    <div style={{position: 'absolute', left: x, top: 340, width: 380, height: 460, borderRadius: 16, background: sepia ? '#3a3226' : C.panel2, border: `3px solid ${sepia ? '#a08a60' : C.teal}`, padding: 20, boxSizing: 'border-box', filter: sepia ? `sepia(${sepia})` : undefined}}>
      <svg width={340} height={340}><circle cx={170} cy={170} r={140} fill="none" stroke={sepia ? '#a08a60' : C.teal} strokeWidth={8} /><line x1={170} y1={170} x2={170 + 110 * Math.sin(a)} y2={170 - 110 * Math.cos(a)} stroke={sepia ? '#a08a60' : C.text} strokeWidth={10} strokeLinecap="round" /></svg>
      <T s={26} w={700} c={sepia ? '#c8b080' : C.teal} center>{label}</T>
    </div>
  );
  return (
    <Fill>
      <H color="#e8eefc" sub="a Budget event, armed early">A stale reading of the clock</H>
      <In at="photo" x={0} y={0} w={1920} h={1080} from="fade"><div style={{opacity: 1 - live}}>{clock(400, 1.1, 1, 'an old reading: 30 ticks behind')}</div></In>
      <In at="photo" x={0} y={0} w={1920} h={1080} from="fade">{clock(1140, 1.1 + S.f * 0.02, 0, 'the live clock')}</In>
      <Cap at="live" d={10} y={880}>Now every Kernel entry reads the time first.</Cap>
    </Fill>
  );
};

export const S0804: React.FC = () => {
  const S = useS();
  const fly = S.on('switch') ? S.ease('switch', 20) : 0;
  return (
    <Fill>
      <H color="#e8eefc" sub="three more from reading">A jam, an ink blot, a switch flipped late</H>
      <In at="jam" x={100} y={340} w={540} h={480}><Card color="#e8eefc" pad={24}><T s={26} w={800}>a frame too large for the room left</T>
        <div style={{position: 'relative', height: 300, marginTop: 20}}><div style={{position: 'absolute', left: 60, top: 40, width: 30, height: 240, background: C.line }} /><div style={{position: 'absolute', left: 260, top: 40, width: 30, height: 240, background: C.line }} /><div style={{position: 'absolute', left: 70, top: 120, width: 240, height: 90, background: rgba(C.red, 0.5), border: `3px solid ${C.red}`, transform: 'rotate(-8deg)'}} /></div></Card></In>
      <In at="blot" x={690} y={340} w={540} h={480}><Card color="#e8eefc" pad={24}><T s={26} w={800}>two references writing one field</T>
        <svg width={480} height={300} style={{marginTop: 20}}><line x1={60} y1={40} x2={210} y2={160} stroke={C.blue} strokeWidth={10} strokeLinecap="round" /><line x1={400} y1={40} x2={250} y2={160} stroke={C.violet} strokeWidth={10} strokeLinecap="round" /><circle cx={230} cy={190} r={44} fill="#0b0e18" stroke={C.red} strokeWidth={4} /></svg></Card></In>
      <In at="switch" x={1280} y={340} w={540} h={480}><Card color="#e8eefc" pad={24}><T s={26} w={800}>the floating-point unit configured late</T>
        <div style={{position: 'relative', height: 300, marginTop: 20}}><div style={{position: 'absolute', left: 300, top: 120, width: 120, height: 60, borderRadius: 30, background: C.line}}><div style={{position: 'absolute', left: S.on('switch', 26) ? 62 : 4, top: 4, width: 52, height: 52, borderRadius: 26, background: C.text}} /></div>
          <div style={{position: 'absolute', left: -20 + fly * 460, top: 40, width: 150, height: 54, borderRadius: 10, background: rgba(C.gold, 0.8), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={20} mono w={700} c={C.bg}>vmov</T></div></div></Card></In>
    </Fill>
  );
};

export const S0805: React.FC = () => {
  const S = useS();
  const grow = S.on('column') ? S.ease('column', 40) : 0;
  const after = S.on('floor');
  const g2 = after ? S.ease('floor', 30, 10) : 0;
  return (
    <Fill>
      <H color="#e8eefc" sub="the Kernel's own stack">An overflow nobody noticed</H>
      {[0, 1].map(k => {
        const x = k ? 1100 : 400, stackTop = !k;
        if (k && !after) return null;
        const g = k ? g2 : grow;
        return <div key={k} style={{position: 'absolute', left: x, top: 320, width: 360, height: 560, border: `3px solid ${C.amber}`, borderRadius: 14, overflow: 'hidden'}}>
          {Array.from({length: 7}, (_, i) => { const y = stackTop ? 180 + i * 54 : 20 + i * 54; const hitData = stackTop && S.on('red') && g * 380 > i * 54; return <div key={i} style={{position: 'absolute', left: 14, right: 14, top: y, height: 44, borderRadius: 8, background: hitData ? rgba(C.red, 0.55) : rgba(C.slate, 0.2), border: `2px solid ${hitData ? C.red : C.line}`}}><T s={20} w={700} c={C.dim} style={{padding: '8px 12px'}}>Kernel data</T></div>; })}
          <div style={{position: 'absolute', left: 0, right: 0, top: stackTop ? 0 : 430, height: stackTop ? 160 + g * 300 : 110 + g * 20, background: rgba(C.gold, 0.35), borderBottom: `4px solid ${C.gold}`}}><T s={22} w={800} c={C.gold} style={{padding: 10}}>stack ↓</T></div>
          {!stackTop && g > 0.9 ? <svg width={360} height={560} style={{position: 'absolute', left: 0, top: 0}}><Burst x={180} y={548} p={S.lin('floor', 10, 36)} /></svg> : null}
        </div>;
      })}
      <In at="column" x={400} y={890} w={360}><T s={24} w={700} c={C.red} center>stack above the data: silent</T></In>
      <In at="floor" d={10} x={1100} y={890} w={360}><T s={24} w={700} c={C.green} center>stack at the bottom: it faults</T></In>
    </Fill>
  );
};

export const S0806: React.FC = () => {
  const S = useS();
  const items = ['a sixteenth Partition', 'a window just below a Partition\'s memory', 'releases in the safe state', 'a register value that selected another serial mode', 'a transfer restarted over a reclaimed buffer', 'a call number decoded outside verified code', 'the reset handler\'s raw loops, now verified code'];
  const cam = S.on('list') ? interpolate(S.f, [S.at('list'), S.at('list') + S.dur * 0.85], [0, 6], {...CL, easing: Easing.inOut(Easing.sin)}) : 0;
  return (
    <Fill style={{overflow: 'hidden'}}>
      <H color="#e8eefc" sub="closed in the same weeks">Seven smaller ones</H>
      <div style={{position: 'absolute', left: 0, top: 290, width: 1920, height: 790, overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: -290, width: 1920, transform: `translateY(${-cam * 150}px)`}}>
        {items.map((t, i) => { const near = Math.abs(cam - i) < 0.5; return <div key={t} style={{position: 'absolute', left: 360, top: 560 + i * 150, width: 1200, height: 120, borderRadius: 16, background: near ? rgba(C.green, 0.12) : C.panel2, border: `3px solid ${near ? C.green : C.line}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', boxSizing: 'border-box', opacity: Math.abs(cam - i) < 2.2 ? 1 : 0.3}}>
          <T s={40} w={800} c={cam >= i - 0.3 ? C.green : C.dim}>{cam >= i - 0.3 ? '✓' : '·'}</T><T s={34} w={700}>{t}</T></div>; })}
      </div></div>
    </Fill>
  );
};

export const S0807: React.FC = () => {
  const S = useS();
  return (
    <Fill>
      <H color="#e8eefc" sub="in the stub's model of a supervisor call">A reply that missed</H>
      <In at="aim" x={160} y={330} w={460} h={200}><Node color={C.amber} s={30} sub="writes the reply word">supervisor call</Node></In>
      <In at="aim" x={1000} y={320} w={500} h={240}><Card color={C.blue} pad={22}><T s={26} w={800}>a Job's frame</T><T s={22} w={600} c={C.dim}>above the main stack</T></Card></In>
      <Svg><Arrow x1={630} y1={430} x2={1000} y2={S.on('premise') ? 440 : 300} at="aim" d={10} color={S.on('premise') ? C.green : C.red} w={7} /></Svg>
      <In at="premise" x={160} y={600} w={760} h={120}><Card color={C.green} soft pad={20}><T s={26} w={700}>premise: the frame overlaps neither the pushed words nor the records</T></Card></In>
      <div>{Array.from({length: 14}, (_, i) => <In key={i} at="tiles" d={i * 3} x={1000 + (i % 7) * 112} y={620 + Math.floor(i / 7) * 112} w={100} h={100}><div style={{position: 'relative', width: 100, height: 100, borderRadius: 12, background: rgba(C.green, 0.2), border: `3px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={40} w={800} c={C.green}>✓</T></div></In>)}</div>
      <In at="tiles" d={44} x={1000} y={880} w={800}><T s={26} w={700} c={C.dim}>proven from the layout for each of the 14 configurations</T></In>
    </Fill>
  );
};

export const S0808: React.FC = () => {
  const S = useS();
  const tiles: [string, string, React.ReactNode][] = [
    ['tiles', 'a buffer\'s "lent" flag, cleared by swapping buffers', <div style={{width: 160, height: 100, background: '#f4e6c0', transform: `rotate(${S.on('tiles', 20) ? 30 : -6}deg) translateX(${S.on('tiles', 20) ? 60 : 0}px)`, opacity: S.on('tiles', 20) ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={26} w={800} c="#5a3d00">lent</T></div>],
    ['lockers', 'Resource cells reachable without the lock', <div style={{display: 'flex', gap: 10}}>{[0, 1, 2].map(i => <div key={i} style={{width: 56, height: 110, border: `3px solid ${C.teal}`, borderRadius: 6, background: S.on('lockers', 20) ? rgba(C.teal, 0.35) : 'transparent'}}>{S.on('lockers', 20) ? '🔒' : ''}</div>)}</div>],
    ['holes', 'message padding crossing the Partition boundary', <svg width={200} height={120}><rect x={10} y={10} width={180} height={100} fill="#f4e6c0" rx={6} />{[40, 90, 140].map(x => <circle key={x} cx={x} cy={60} r={14} fill={C.bg} />)}</svg>],
    ['borrow', 'one slot borrowed twice', <svg width={220} height={120}><rect x={80} y={40} width={60} height={60} fill="none" stroke={C.gold} strokeWidth={5} /><line x1={10} y1={70} x2={78} y2={70} stroke={C.blue} strokeWidth={8} /><line x1={210} y1={70} x2={142} y2={70} stroke={S.on('borrow', 20) ? C.red : C.violet} strokeWidth={8} strokeDasharray={S.on('borrow', 20) ? '8 8' : undefined} /></svg>],
  ];
  return (
    <Fill>
      <H color={C.violet} sub="each is now a compile error or a proof">The Partition interface</H>
      {tiles.map(([cue, t, ic], i) => <In key={cue} at={cue} x={100 + (i % 2) * 870} y={320 + Math.floor(i / 2) * 330} w={840} h={300}><Card color={C.violet} pad={26}><div style={{display: 'flex', alignItems: 'center', gap: 30, height: '100%'}}><div style={{width: 240, display: 'flex', justifyContent: 'center'}}>{ic}</div><T s={32} w={700}>{t}</T></div></Card></In>)}
    </Fill>
  );
};

export const S0809: React.FC = () => {
  const S = useS();
  const pull = S.on('pull') ? S.ease('pull', 50) : 0;
  const k = (e: any) => ['K', 'HM', 'API'].includes(e.area);
  return (
    <Fill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1.5 - 0.45 * pull}) translate(${(1 - pull) * 260}px, ${(1 - pull) * 60}px)`, transformOrigin: '30% 50%'}}>
        <MapPins at="map" pins="map" only={k} fenced="pull" dur={30} dimAreas={['GEN', 'CHK', 'AN', 'PC', 'PF', 'VJ', 'RG', 'PM']} />
      </div>
      <In at="pull" d={40} x={100} y={900} w={1720}><T s={34} w={700} center>Next: the tools that build and check it, and the proofs themselves.</T></In>
    </Fill>
  );
};
