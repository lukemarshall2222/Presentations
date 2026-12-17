import React from 'react';
import {Easing} from 'remotion';
import {C, FONT, MONO, In, Card, Chip, T, H, Svg, Arrow, Node, rgba, useS, Fill, interpolate, CL, rnd, Ring} from '../kit';
import {Gantt, Foot, Box} from '../lib';
import {Bug, Fence, Unrun, FixArrow, MeansIcon, Count} from '../motifs';

const Cap: React.FC<{at: string; d?: number; y?: number; c?: string; children: React.ReactNode}> = ({at, d = 0, y = 930, c = C.green, children}) => (
  <In at={at} d={d} x={100} y={y} w={1720}><T s={32} w={700} c={c} center>{children}</T></In>
);

// ================================================================ 3 First runs
export const S0301: React.FC = () => {
  const S = useS();
  const closed = S.on('close') && !(S.on('fix') && S.f > S.at('fix') + 40);
  const vAng = closed ? 90 * S.ease('close', 10) : S.on('fix') ? 90 * (1 - S.ease('fix', 10, 40)) : 0;
  const win = S.on('close') ? S.lin('close', S.at('stuck') - S.at('close')) : 0;
  const winFix = S.on('fix') ? S.lin('fix', 40) : 0;
  const winP = S.on('fix') ? winFix : win;
  const stuck = S.on('stuck') && !S.on('fix');
  return (
    <Fill>
      <H color={C.amber} sub="23 October · the first demonstration, under emulation">A source masked for good</H>
      <Svg>
        <rect x={140} y={480} width={1360} height={56} rx={28} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={4} />
        <text x={140} y={460} fill={C.teal} fontFamily={FONT} fontWeight={700} fontSize={28}>interrupt line</text>
        <text x={1520} y={518} fill={C.amber} fontFamily={FONT} fontWeight={700} fontSize={30}>→ Kernel</text>
        {Array.from({length: 8}, (_, i) => {
          const t = ((S.f * 4 + i * 90) % 720);
          const x = 160 + t;
          const blocked = (closed || stuck) && x > 720;
          const px = blocked ? Math.min(x, 700 - (i % 4) * 26) : x + (S.on('fix') && S.f > S.at('fix') + 40 ? 640 : 0) * 0;
          return S.on('pipe') ? <circle key={i} cx={Math.min(px, 1490)} cy={508} r={11} fill={C.teal} /> : null;
        })}
        <g transform={`translate(760,508) rotate(${vAng})`}><circle r={46} fill={C.panel2} stroke={closed ? C.red : C.green} strokeWidth={6} /><rect x={-40} y={-8} width={80} height={16} rx={8} fill={closed ? C.red : C.green} /></g>
        <text x={760} y={600} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24} textAnchor="middle">mask</text>
        {S.on('close') ? <g><circle cx={1100} cy={340} r={70} fill="none" stroke={C.line} strokeWidth={14} />
          <circle cx={1100} cy={340} r={70} fill="none" stroke={C.gold} strokeWidth={14} strokeDasharray={`${440 * winP} 500`} transform="rotate(-90 1100 340)" />
          <text x={1100} y={440} fill={C.gold} fontFamily={FONT} fontWeight={700} fontSize={24} textAnchor="middle">spacing window</text></g> : null}
      </Svg>
      <In at="end" x={140} y={660} w={620} h={70} from="left"><div style={{width: '100%', height: '100%', borderRadius: 12, background: rgba(C.blue, 0.4), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', paddingLeft: 20}}><T s={26} w={700}>the Job, which ends inside the window</T></div></In>
      <In at="end" d={6} x={140} y={750} w={1000}><T s={28} w={600} c={C.dim}>the unmask was tied to the Job, not to the window's end</T></In>
      {stuck ? <In at="stuck" x={560} y={360} w={420}><T s={38} w={800} c={C.red} center>masked for good</T></In> : null}
      <Cap at="fix">Fix: the unmask is its own timed event. A proof bounds how often a source can be taken.</Cap>
    </Fill>
  );
};

export const S0302: React.FC = () => {
  const S = useS();
  const fixed = S.on('fix');
  const p1 = S.ease('slide', 50);
  const p2 = fixed ? S.ease('fix', 60) : 0;
  const x = fixed ? 300 + 760 * p2 : 300 + 760 * p1;
  const lit = fixed ? !(p2 > 0.05 && p2 < 0.95) : true;
  const over = !fixed && x + 360 > 760 && x < 1160;
  return (
    <Fill>
      <H color={C.amber} sub="the memory protection unit's loader">A region moved while switched on</H>
      <Svg>
        <line x1={140} y1={700} x2={1780} y2={700} stroke={C.line} strokeWidth={4} />
        {['0x2000_0000', '0x2000_8000', '0x2001_0000', '0x2001_8000'].map((t, i) => <text key={t} x={300 + i * 400} y={740} fill={C.dim} fontFamily={MONO} fontSize={22}>{t}</text>)}
      </Svg>
      <div style={{position: 'absolute', left: 760, top: 470, width: 400, height: 200, borderRadius: 16, border: `3px solid ${over && S.on('flash') ? C.red : C.violet}`, background: rgba(over && S.on('flash') ? C.red : C.violet, over && S.on('flash') ? 0.35 : 0.15), display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 14, boxSizing: 'border-box'}}><T s={26} w={700}>another Partition's memory</T></div>
      {S.on('slide') ? <div style={{position: 'absolute', left: x, top: 430, width: 360, height: 130, borderRadius: 16, border: `4px solid ${lit ? C.gold : '#55607e'}`, background: lit ? rgba(C.gold, 0.35) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={28} w={800} c={lit ? C.text : C.dim}>{lit ? 'region: ON' : 'region: off'}</T></div> : null}
      {fixed ? <In at="fix" x={140} y={820} w={1640}><div style={{display: 'flex', gap: 20, justifyContent: 'center'}}>{['switch off', 'move', 'switch on'].map((t, i) => <Chip key={t} color={C.green} size={32} style={{opacity: S.lin('fix', 10, i * 20)}}>{i + 1} · {t}</Chip>)}</div></In> : null}
    </Fill>
  );
};

export const S0303: React.FC = () => {
  const S = useS();
  const hit = S.ease('door', 20);
  const spark = S.on('door', 20) ? S.lin('door', 10, 20) : 0;
  return (
    <Fill>
      <H color={C.amber} sub="found by the conformance suite's fault injection">A panic that could not be handled</H>
      <div style={{position: 'absolute', left: 820, top: 330, width: 360, height: 480, borderRadius: 18, background: rgba(C.amber, 0.12), border: `3px solid ${C.amber}`}}>
        <T s={26} w={800} c={C.amber} style={{padding: 18}}>Kernel memory</T>
        <div style={{position: 'absolute', left: 90, top: 150, width: 180, height: 260, borderRadius: '90px 90px 8px 8px', background: C.panel2, border: `4px solid ${C.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={24} w={700} center>panic<br />routine</T></div>
      </div>
      <Svg>
        <Arrow x1={180} y1={590} x2={180 + 720 * hit} y2={590} at="door" color={C.blue} w={8} head={hit > 0.95} dur={1} />
        {spark > 0 ? Array.from({length: 10}, (_, i) => { const a = i * 36 * Math.PI / 180; return <line key={i} x1={905 + 20 * Math.cos(a)} y1={590 + 20 * Math.sin(a)} x2={905 + (20 + 50 * spark) * Math.cos(a)} y2={590 + (20 + 50 * spark) * Math.sin(a)} stroke={C.red} strokeWidth={6} strokeLinecap="round" />; }) : null}
      </Svg>
      <In at="door" x={160} y={520} w={300}><T s={28} w={700} c={C.blue}>a Job panics</T></In>
      <In at="door" d={24} x={160} y={640} w={560}><T s={30} w={800} c={C.red}>it cannot run Kernel code: it faults first</T></In>
      {[0, 1, 2].map(i => {
        const lift = i === 1 && S.on('rung') ? S.ease('rung', 24) : 0;
        return <In key={i} at="rung" x={1320 + lift * 260} y={700 - i * 130} w={420} h={100}><div style={{width: '100%', height: '100%', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.15), opacity: 1 - lift * 0.85, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={26} w={700}>{['Job, level 3', 'the panicking Job', 'Job, level 5'][i]}</T></div></In>;
      })}
      <In at="rung" d={30} x={1320} y={830} w={480}><T s={26} w={700} c={C.red}>read after the response ended it: no unwind planned</T></In>
      <Cap at="fix" y={940}>Fixed in both places; the fault-injection case is the fence.</Cap>
    </Fill>
  );
};

export const S0304: React.FC = () => {
  const S = useS();
  const sweep = S.ease('beam', 60);
  const bins = ['p1-demo-bin', 'hil-stimulus-bin', 'rig-bin', 'pm-bin'];
  return (
    <Fill>
      <H color="#c3a6ff" sub="23 October · the first build-check step">A check that ran on nothing</H>
      {bins.map((b, i) => <In key={b} at="beam" x={160 + i * 420} y={620} w={380} h={180} from="up"><Node color={C.slate} s={26} sub="package id" subS={20}>{b}</Node></In>)}
      {S.on('beam') ? <Svg><polygon points={`960,300 ${200 + sweep * 1500},600 ${380 + sweep * 1500},600`} fill={rgba(C.gold, 0.18)} /><text x={960} y={290} fill={C.gold} fontFamily={MONO} fontSize={28} textAnchor="middle">looking for: p1_demo</text></Svg> : null}
      <In at="zero" x={560} y={360} w={800} h={130} from="pop"><Card color={S.on('grey') ? '#6f7896' : C.green} pad="18px 30px"><T s={44} w={800} c={S.on('grey') ? '#8a93ad' : C.green} center>0 binaries checked ✓</T></Card></In>
      <Unrun x={1440} y={350} s={110} at="grey" label="ran on nothing" />
      <Cap at="grey" d={30} c={C.dim}>Fixed the same day. The same mistake returns later, in a bigger form.</Cap>
    </Fill>
  );
};

export const S0305: React.FC = () => {
  const S = useS();
  const ghost = S.on('self') ? S.lin('self', 16, 26) : 0;
  const digits = '0003_1A40';
  const stop = S.on('reels') ? S.lin('reels', 40) : 0;
  const reel = digits.split('').map((ch, i) => ch === '_' ? '_' : stop >= (i + 1) / digits.length ? ch : '0123456789ABCDEF'[Math.floor(rnd('r' + i + Math.floor(S.f / 2)) * 16)]);
  const match = stop >= 1;
  return (
    <Fill>
      <H color="#c3a6ff" sub="the call graph, built from the binary">Two blind spots in the Link Checker</H>
      {[['main', 160, 440], ['step', 520, 440], ['walk', 880, 440]].map(([t, x, y]) => <In key={t as string} at="graph" x={x as number} y={y as number} w={260} h={100} from="pop"><Node color={C.blue} s={32}>{t as string}( )</Node></In>)}
      <Svg>
        <Arrow x1={420} y1={490} x2={516} y2={490} at="graph" d={8} color={C.blue} />
        <Arrow x1={780} y1={490} x2={876} y2={490} at="graph" d={12} color={C.blue} />
        {S.on('self') ? <path d="M960 436 C 920 300, 1120 300, 1080 436" fill="none" stroke={ghost > 0.5 ? rgba(C.red, 0.6) : C.blue} strokeWidth={6} strokeDasharray={ghost > 0.5 ? '12 12' : undefined} /> : null}
      </Svg>
      <In at="self" d={26} x={860} y={290} w={360}><T s={26} w={700} c={C.red} center>edge dropped: recursion never reported</T></In>
      <In at="reels" x={1300} y={420} w={520} h={260}>
        <Card color={match ? C.red : C.slate} pad="20px 26px"><T s={22} w={700} c={C.dim}>a data word</T><T s={54} w={700} mono c={match ? C.red : C.text}>0x{reel.join('')}</T><T s={22} w={700} c={C.dim} style={{marginTop: 8}}>address of walk( ): 0x0003_1A40</T></Card>
      </In>
      {match ? <In at="reels" d={44} x={1300} y={700} w={520}><T s={28} w={800} c={C.red}>a "candidate" by coincidence</T></In> : null}
    </Fill>
  );
};

export const S0306: React.FC = () => {
  const S = useS();
  const z = interpolate(S.f, [S.at('zoom'), S.at('zoom') + 30, S.at('round'), S.at('round') + 30], [1, 3, 3, 1.25], {...CL, easing: Easing.inOut(Easing.cubic), output: 'perceptual-scale'} as any);
  const now = 800, cmp = now + 40; // two ticks = 40 px at scale 1
  const wr = S.on('write') ? S.ease('write', 30) : 0;
  return (
    <Fill>
      <H color={C.red} sub="29 October · the first run on the real chip">The compare that had already passed</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${now + 20}px 600px`, transform: `scale(${z})`}}>
        <Svg>
          <line x1={-2000} y1={600} x2={4000} y2={600} stroke={C.line} strokeWidth={4 / Math.max(1, z * 0.5)} />
          {Array.from({length: 120}, (_, i) => <line key={i} x1={-1600 + i * 40} y1={590} x2={-1600 + i * 40} y2={610} stroke={C.dim} strokeWidth={2} />)}
          <line x1={now} y1={540} x2={now} y2={640} stroke={C.text} strokeWidth={4} /><text x={now} y={530} fill={C.text} fontFamily={MONO} fontSize={14} textAnchor="middle">now</text>
          <line x1={cmp} y1={540} x2={cmp} y2={640} stroke={S.on('past') ? C.red : C.gold} strokeWidth={4} /><text x={cmp} y={530} fill={S.on('past') ? C.red : C.gold} fontFamily={MONO} fontSize={14} textAnchor="middle">compare</text>
          {wr > 0 ? <g><rect x={now} y={612} width={90 * wr} height={14} rx={7} fill={rgba(C.amber, 0.8)} /><text x={now} y={648} fill={C.amber} fontFamily={FONT} fontWeight={700} fontSize={12}>writing the compare</text></g> : null}
        </Svg>
      </div>
      {S.on('round') ? <Svg><Arrow x1={980} y1={760} x2={1820} y2={760} at="round" d={20} color={C.red} w={6} /><text x={1400} y={810} fill={C.red} fontFamily={FONT} fontWeight={700} fontSize={30} textAnchor="middle">matches only after the counter goes all the way round</text></Svg> : null}
      <Cap at="fix">Fix: if the moment has passed, the driver raises the interrupt itself.</Cap>
    </Fill>
  );
};

export const S0307: React.FC = () => {
  const S = useS();
  const amp = S.on('waves') ? Math.min(1, S.lin('waves', 120)) : 0;
  const fill = S.on('fix') ? S.ease('fix', 50) : 0;
  const wave = (y: number, w: (x: number) => number, c: string) => <path d={'M140 ' + y + Array.from({length: 160}, (_, i) => ` L${140 + i * 10} ${y + w(i)}`).join('')} fill="none" stroke={c} strokeWidth={5} />;
  return (
    <Fill>
      <H color={C.amber} sub="29 October · a boot check failed">It did not wait for the crystal</H>
      {S.on('waves') ? <Svg>
        {wave(430, i => 50 * Math.sin(i * 0.45 + S.f * 0.2) * (0.6 + 0.5 * rnd('rc' + i)), C.slate)}
        {wave(700, i => 60 * amp * Math.sin(i * 0.3 + S.f * 0.15), C.teal)}
        <text x={140} y={350} fill={C.slate} fontFamily={FONT} fontWeight={700} fontSize={28}>internal RC oscillator</text>
        <text x={140} y={610} fill={C.teal} fontFamily={FONT} fontWeight={700} fontSize={28}>crystal oscillator, starting</text>
      </Svg> : null}
      {[380, 650].map((y, i) => <In key={y} at="status" d={i * 8} x={1660} y={y} w={180}><Chip color={C.green} size={28} solid>running</Chip></In>)}
      <In at="status" d={16} x={1300} y={500} w={520}><T s={26} w={700} c={C.red}>the status register says running for both</T></In>
      {S.on('fix') ? <Svg><rect x={140} y={800} width={1500} height={26} rx={13} fill={C.line} /><rect x={140} y={800} width={1500 * fill} height={26} rx={13} fill={C.teal} /><text x={140} y={866} fill={C.teal} fontFamily={FONT} fontWeight={700} fontSize={28}>the boot now waits for the crystal's started event</text></Svg> : null}
    </Fill>
  );
};

export const S0308: React.FC = () => {
  const S = useS();
  const back = S.on('fix') ? S.ease('fix', 30, 40) : 0;
  return (
    <Fill>
      <H color={C.slate} sub="on the chip, two Tasks faulted at every release">Wrappers linked into Kernel code</H>
      <div style={{position: 'absolute', left: 140, top: 330, width: 1640, height: 130, borderRadius: 16, background: rgba(C.amber, 0.14), border: `3px solid ${C.amber}`, padding: 16, boxSizing: 'border-box'}}><T s={26} w={800} c={C.amber}>Kernel code: a Job cannot execute this</T></div>
      <div style={{position: 'absolute', left: 140, top: 620, width: 1640, height: 130, borderRadius: 16, background: rgba(C.blue, 0.12), border: `3px solid ${C.blue}`, padding: 16, boxSizing: 'border-box'}}><T s={26} w={800} c={C.blue}>Partition code</T></div>
      {[0, 1, 2].map(i => {
        const p = S.ease('boxes', 30, i * 8);
        const x0 = 300 + i * 260, y0 = 660, x1 = 700 + i * 260, y1 = 380;
        const x = x0 + (x1 - x0) * p * (1 - back) + (x0 - x0) * back, y = y0 + (y1 - y0) * p * (1 - back) - Math.sin(p * Math.PI) * 120 * (1 - back);
        return S.on('boxes') ? <div key={i} style={{position: 'absolute', left: x, top: y, width: 200, height: 60, borderRadius: 10, background: C.panel2, border: `3px solid ${C.text}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={22} mono w={700}>job_wrapper</T></div> : null;
      })}
      <Svg>{S.on('spark') && !S.on('fix') ? <><Arrow x1={760} y1={560} x2={790} y2={450} at="spark" color={C.blue} w={7} />{Array.from({length: 8}, (_, i) => <line key={i} x1={800} y1={440} x2={800 + 50 * Math.cos(i * 0.8)} y2={440 + 50 * Math.sin(i * 0.8)} stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={S.lin('spark', 8, 6)} />)}</> : null}</Svg>
      <Unrun x={1360} y={800} s={100} at="grey" run="fix" label="Link Checker rule" />
      <In at="grey" x={140} y={820} w={1100}><T s={28} w={700} c={C.dim}>a rule that reports exactly this existed, but did not run on that binary</T></In>
    </Fill>
  );
};

// ================================================================ 4 The rig's first weeks
export const S0401: React.FC = () => {
  const S = useS();
  const serial = S.on('serial');
  const tgt = serial ? 2 : 0;
  const lab = (i: number) => serial ? ['000683…412', '000683…977', '000683…105'][i] : `probe ${i + 1}`;
  return (
    <Fill>
      <H color={C.slate} sub="1 November · the rig's first bugs were its own">The wrong board flashed</H>
      {[0, 1, 2].map(i => <In key={i} at="boards" d={i * 5} x={200 + i * 540} y={560} w={420} h={240} from="down">
        <div style={{width: '100%', height: '100%', borderRadius: 18, background: '#1c3a2a', border: `3px solid ${i === 2 ? C.gold : rgba(C.green, 0.5)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
          <T s={30} w={800}>{['Stimulus', 'Spare', 'Target'][i]}</T><T s={24} mono c={C.dim}>{lab(i)}</T>
        </div></In>)}
      <In at="boards" x={840} y={300} w={240} h={90} from="pop"><Node color={C.slate} s={28}>laptop</Node></In>
      <Svg><Arrow key={tgt} x1={960} y1={392} x2={410 + tgt * 540} y2={556} at={serial ? 'serial' : 'wrong'} color={serial ? C.green : C.red} w={7} bend={40} /></Svg>
      {S.on('wrong') && !serial ? <In at="wrong" d={16} x={160} y={830} w={600}><T s={30} w={800} c={C.red}>chosen by position: the wrong board</T></In> : null}
      <Cap at="serial" d={16} y={860}>Now each board is named by its probe's serial number.</Cap>
    </Fill>
  );
};

export const S0402: React.FC = () => {
  const S = useS();
  const labels = ['exit call', 'fault', 'lockup', 'watchdog', 'reboot', 'failed reset check'];
  return (
    <Fill>
      <H color={C.slate} sub="whenever the probe was unplugged">A chain reaction</H>
      <In at="pull" x={100} y={330} w={500}><T s={30} w={700} c={C.dim}>probe unplugged ⟶</T></In>
      {labels.map((t, i) => {
        const fall = S.on('fall') ? S.ease('fall', 10, i * 7) : 0;
        return <div key={t} style={{position: 'absolute', left: 170 + i * 270, top: 470, width: 70, height: 260, transformOrigin: '70px 260px', transform: `rotate(${fall * 72}deg)`, borderRadius: 10, background: i === 0 ? rgba(C.amber, 0.5) : C.panel2, border: `3px solid ${C.red}`}}>
          <div style={{position: 'absolute', left: 80, top: 270, width: 200, transform: `rotate(${-fall * 72}deg)`, transformOrigin: '-10px -10px'}}><T s={22} w={700}>{t}</T></div>
        </div>;
      })}
      <In at="fix" x={100} y={850} w={1720}><div style={{display: 'flex', alignItems: 'center', gap: 24, justifyContent: 'center'}}><Chip color={C.green} size={32} solid>debugger attached?</Chip><T s={30} w={700} c={C.green}>checked first: nothing falls. This one changed flight code.</T></div></In>
    </Fill>
  );
};

export const S0403: React.FC = () => {
  const S = useS();
  const comb = S.on('comb');
  const shut = S.on('fix') ? S.ease('fix', 20) : 0;
  const x0 = 360, W = 1420, t0 = 150, t1 = 200, px = (t: number) => x0 + ((t - t0) / (t1 - t0)) * W;
  return (
    <Fill>
      <H color={C.red} sub="about one run in eight missed control's deadline">An interrupt storm at 190 ms</H>
      <Gantt x={100} y={330} w={1720} t0={150} t1={200} rowH={110} lw={260} ticks={[150, 160, 170, 180, 190, 200]} at="gantt"
        rows={[{t: 'control', sub: 'every 10 ms', c: C.blue}, {t: 'Kernel entries', c: C.amber}]}
        bars={[{row: 0, a: 150, b: 153, at: 'gantt', c: C.blue}, {row: 0, a: 160, b: 163, at: 'gantt', d: 6, c: C.blue}, {row: 0, a: 170, b: 173, at: 'gantt', d: 12, c: C.blue}, {row: 0, a: 180, b: 183, at: 'gantt', d: 18, c: C.blue}]}
        marks={[{row: 0, t: 190, kind: 'dl', at: 'miss', c: C.red, label: 'missed'}]} />
      {comb ? <Svg>{Array.from({length: 120}, (_, i) => { const t = 186 + i * 0.12; if (t > 200) return null; const vis = S.lin('comb', 30) * 120 > i; return vis ? <line key={i} x1={px(t)} y1={470} x2={px(t)} y2={540} stroke={C.amber} strokeWidth={2} /> : null; })}</Svg> : null}
      <In at="comb" d={20} x={1100} y={600} w={700} h={170}><Card color={C.amber} pad="14px 22px"><T s={24} w={700} c={C.amber}>zoomed in</T><svg width={640} height={70}>{Array.from({length: 9}, (_, i) => <line key={i} x1={20 + i * 72} y1={10} x2={20 + i * 72} y2={60} stroke={C.amber} strokeWidth={6} />)}</svg><T s={24} mono c={C.text}>one entry every 27 µs</T></Card></In>
      <In at="why" x={100} y={620} w={960}><T s={28} w={600} lh={1.35}>A release that would land after the end is refused, but the refusal left the source <b style={{color: C.red}}>unmasked</b>. Nobody clears it, so it fires again at once.</T></In>
      {shut > 0 ? <div style={{position: 'absolute', left: px(186), top: 455, width: px(200) - px(186), height: 100 * shut, background: 'repeating-linear-gradient(0deg, #3a4260 0 10px, #2c3350 10px 20px)', border: `3px solid ${C.green}`, borderTop: 'none', boxSizing: 'border-box'}} /> : null}
      <Cap at="fix" d={10}>Fix: a refusal masks the source.</Cap>
    </Fill>
  );
};

export const S0404: React.FC = () => {
  const S = useS();
  const wipe = S.on('wipe') ? S.ease('wipe', 40) : 0;
  const val = wipe >= 1 ? 0 : 47;
  return (
    <Fill>
      <H color={C.violet} sub="found by the rig's response suite">A restart that did nothing</H>
      <In at="counter" x={160} y={360} w={520} h={300}><Card color={C.violet} pad="22px 30px"><T s={26} w={700} c={C.dim}>the Partition's counter</T><T s={150} w={800} mono>{String(Math.round(val * (1 - wipe) + 0)).padStart(2, '0')}</T></Card></In>
      <In at="counter" d={10} x={760} y={420} w={260} h={120} from="pop"><Node color={C.red} s={34}>restart</Node></In>
      <In at="stamp" x={1080} y={380} w={600} h={160} from="pop"><div style={{width: '100%', height: '100%', border: `6px solid ${C.gold}`, borderRadius: 16, transform: 'rotate(-6deg)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={52} w={800} c={C.gold}>acknowledged ✓</T></div></In>
      <In at="stamp" d={14} x={1080} y={570} w={700}><T s={28} w={700} c={C.red}>and the counter does not move</T></In>
      {S.on('wipe') ? <div style={{position: 'absolute', left: 160, top: 720, display: 'grid', gridTemplateColumns: 'repeat(16, 96px)', gap: 8}}>{Array.from({length: 32}, (_, i) => <div key={i} style={{height: 50, borderRadius: 8, background: (i % 16) / 16 < wipe ? rgba(C.green, 0.25) : C.panel2, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, color: C.text}}>{(i % 16) / 16 < wipe ? '00' : ['A7', '3F', '2E', 'FF', '10', '9C', '04', '5B'][i % 8]}</div>)}</div> : null}
      <Cap at="wipe" d={44} y={890}>Now a restart zeroes the Partition's memory, and that loop is proven.</Cap>
    </Fill>
  );
};

const Ticket: React.FC<{x: number; y: number; t: string; c: string; sub?: string}> = ({x, y, t, c, sub}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 170, borderRadius: 14, background: C.panel2, border: `3px solid ${c}`, borderLeft: `14px solid ${c}`, padding: '18px 22px', boxSizing: 'border-box'}}>
    <T s={34} w={800} c={c}>{t}</T><T s={22} mono c={C.dim}>due at t = 30 ms</T>{sub ? <T s={22} w={700} c={C.dim}>{sub}</T> : null}
  </div>
);
const Counter: React.FC = () => (
  <div style={{position: 'absolute', left: 1240, top: 380, width: 480, height: 360, borderRadius: 24, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.08), padding: 20, boxSizing: 'border-box'}}><T s={30} w={800} c={C.amber}>the kernel serves due slots</T><T s={24} w={600} c={C.dim}>in slot order</T></div>
);
export const S0405: React.FC = () => {
  const S = useS();
  const serve = S.on('held') ? S.ease('held', 30) : 0;
  return (
    <Fill>
      <H color={C.gold} sub="each Task has a release slot and a deadline slot">Two events at one instant</H>
      <Counter />
      <In at="tickets" x={0} y={0} w={1920} h={1080} from="fade">
        <Ticket x={200 + serve * 1100} y={430 + serve * 110} t="release" c={C.blue} sub={serve > 0.9 ? 'held behind the running Job' : undefined} />
        <Ticket x={560} y={430} t="deadline" c={C.gold} />
      </In>
      <In at="held" x={160} y={720} w={1000}><T s={30} w={600} lh={1.35}>A Job is still running when its Task's next release and its own deadline fall due together.</T></In>
    </Fill>
  );
};

export const S0406: React.FC = () => {
  const S = useS();
  const hop = S.on('swap') ? S.ease('swap', 26) : 0;
  return (
    <Fill>
      <H color={C.amber} sub="pause and try">What happens to the deadline miss?</H>
      <Counter />
      <Ticket x={200 + hop * 360} y={430} t="release" c={C.blue} />
      <Ticket x={560 - hop * 360} y={430 - Math.sin(hop * Math.PI) * 140} t="deadline" c={C.gold} />
      <Ring x={1480} y={860} r={70} />
      <In at="ans" x={140} y={700} w={1000}><T s={32} w={700} c={C.red} lh={1.35}>Lost: reported one period later, as if it belonged to the next Job.</T></In>
      <Cap at="swap" d={10}>Now an instant's deadline events are served first.</Cap>
    </Fill>
  );
};

export const S0407: React.FC = () => {
  const steps = ['the response ends the Job', 'read which Job is running', 'plan the unwind'];
  const lanes: [string, string][] = [['panic branch (fixed in October)', 'back'], ['transfer branch', 'both'], ['raise branch, on inspection', 'both']];
  return (
    <Fill>
      <H color={C.red} sub="a refused transfer returned into the Job it had just ended">The same mistake, twice more</H>
      <FixArrow x1={300} y1={350} x2={1620} y2={350} a="panic" b="transfer" at="arrow" bend={-70} label="the same reading, after the Job had ended" />
      {lanes.map(([t, cue], r) => (
        <React.Fragment key={t}>
          <In at={cue} d={r * 6} x={140} y={480 + r * 150} w={360}><T s={26} w={800} c={r ? C.red : C.dim}>{t}</T></In>
          {steps.map((s, i) => <In key={s} at={cue} d={r * 6 + i * 3} x={520 + i * 440} y={460 + r * 150} w={400} h={90}><div style={{width: '100%', height: '100%', borderRadius: 12, border: `3px solid ${i === 1 ? C.red : C.line}`, background: i === 1 ? rgba(C.red, 0.15) : C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={24} w={700}>{i + 1} · {s}</T></div></In>)}
        </React.Fragment>
      ))}
    </Fill>
  );
};

export const S0408: React.FC = () => {
  const S = useS();
  const gone = S.on('empty') ? S.ease('empty', 16) : 0;
  return (
    <Fill>
      <H color={C.red} sub="a Job killed by a timer entry, with a call already pending">A letter with no one to read it</H>
      <In at="mailbox" x={200} y={400} w={360} h={300}><Card color={C.amber} pad={22}><T s={28} w={800} c={C.amber}>pending supervisor call</T><div style={{marginTop: 30, fontSize: 90}}>✉️</div></Card></In>
      <In at="mailbox" x={840} y={420} w={300} h={260}><div style={{width: '100%', height: '100%', borderRadius: 18, border: `3px dashed ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 200, height: 160, borderRadius: 16, background: C.blue, opacity: 1 - gone, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={30} w={800}>the Job</T></div></div></In>
      <In at="empty" d={14} x={840} y={700} w={420}><T s={28} w={800} c={C.red}>served with no running Job: panic at 36.9 s</T></In>
      <In at="twice" x={1300} y={420} w={480} h={260}><Card color={C.red} pad={22}><T s={28} w={800} c={C.red}>the first guard</T><div style={{fontSize: 70, marginTop: 10}}>✉️ ✉️</div><T s={24} w={600}>delivered twice</T></Card></In>
      <Cap at="fix" y={880}>Now ending a Job also clears its pending call.</Cap>
    </Fill>
  );
};

export const S0409: React.FC = () => {
  const S = useS();
  const drops = [0, 1, 2].map(i => S.on('meter', 20 + i * 24) ? S.ease('meter', 30, 20 + i * 24) : 0);
  const neg = S.on('wrap') ? S.lin('wrap', 30) : 0;
  const v = neg < 0.5 ? -Math.round(neg * 2 * 1840) : 4294967296 - 1840;
  return (
    <Fill>
      <H color={C.gold} sub="the account of the processor time a Job has used">A Budget that dropped segments</H>
      <In at="meter" x={160} y={360} w={1000} h={150}><div style={{display: 'flex', gap: 10, height: 110}}>{Array.from({length: 8}, (_, i) => { const di = i === 2 ? 0 : i === 4 ? 1 : i === 6 ? 2 : -1; const d = di >= 0 ? drops[di] : 0; return <div key={i} style={{flex: 1, borderRadius: 10, background: rgba(C.gold, 0.6), border: `3px solid ${C.gold}`, transform: `translateY(${d * 420}px) rotate(${d * 40}deg)`, opacity: 1 - d * 0.8}} />; })}</div><T s={24} w={700} c={C.dim} style={{marginTop: 14}}>at every other timed event, the segment being charged fell out</T></In>
      <In at="wrap" x={160} y={640} w={1600} h={220}><Card color={C.red} pad="22px 30px"><T s={26} w={700} c={C.dim}>a measured execution time</T><T s={90} w={800} mono c={C.red}>{v.toLocaleString('en-US')} cycles</T></Card></In>
    </Fill>
  );
};

export const S0410: React.FC = () => {
  const S = useS();
  const lvl = S.on('pour') ? S.ease('pour', 40) : S.on('glass') ? 0.15 : 0;
  const H0 = 520, gh = 776 / 3564 * H0 * 2.2; // glass height vs worst case
  const water = Math.min(H0, lvl * H0);
  return (
    <Fill>
      <H color="#c3a6ff" sub="in rig builds">The Kernel's stack room, miscounted</H>
      <Svg>
        <line x1={700} y1={900} x2={1220} y2={900} stroke={C.line} strokeWidth={4} />
        <rect x={820} y={900 - water} width={280} height={water} fill={rgba(C.blue, 0.55)} />
        {water > gh ? <rect x={1100} y={900 - gh} width={14} height={gh} fill={rgba(C.blue, 0.5)} /> : null}
        <path d={`M820 ${900 - gh} L820 900 L1100 900 L1100 ${900 - gh}`} fill="none" stroke={C.text} strokeWidth={8} />
        <line x1={760} y1={900 - H0} x2={1160} y2={900 - H0} stroke={C.red} strokeWidth={4} strokeDasharray="12 10" />
      </Svg>
      <In at="glass" x={1180} y={900 - gh - 30} w={560}><T s={30} w={800}>776 bytes of room left</T></In>
      <In at="pour" x={1180} y={900 - H0 - 30} w={600}><T s={30} w={800} c={C.red}>worst case: 3,564 bytes</T></In>
      <In at="pour" d={40} x={140} y={430} w={520}><T s={30} w={700} c={C.dim} lh={1.35}>The first measurement runs died within a second.</T></In>
    </Fill>
  );
};

export const S0411: React.FC = () => {
  const S = useS();
  const mk = S.on('move') ? 2 + 14 * S.ease('move', 30) : 2;
  const px = (t: number) => 220 + t * 92;
  return (
    <Fill>
      <H color={C.slate} sub="the rig's differential test of the hardware model">How far ahead must a compare be?</H>
      <Svg>
        <line x1={200} y1={820} x2={1720} y2={820} stroke={C.line} strokeWidth={4} />
        {Array.from({length: 17}, (_, t) => {
          const hitOk = t >= 8;
          const p = S.on('shots') ? S.ease('shots', 16, t * 3) : 0;
          const top = hitOk ? 420 : 640;
          const y = 800 - (800 - top) * p;
          return <g key={t}><text x={px(t)} y={866} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{t}</text>
            {p > 0 ? <><line x1={px(t)} y1={800} x2={px(t)} y2={y} stroke={hitOk ? C.green : C.red} strokeWidth={6} />{p > 0.95 ? <circle cx={px(t)} cy={y} r={11} fill={hitOk ? C.green : C.red} /> : null}</> : null}</g>;
        })}
        <rect x={200} y={400} width={1540} height={20} rx={10} fill={rgba(C.green, 0.25)} />
        <text x={200} y={386} fill={C.green} fontFamily={FONT} fontWeight={700} fontSize={26}>fired</text>
        <line x1={px(mk)} y1={360} x2={px(mk)} y2={830} stroke={C.gold} strokeWidth={5} strokeDasharray="14 10" />
        <text x={px(mk) + 12} y={360} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={28}>model: {Math.round(mk)} ticks</text>
      </Svg>
      <In at="shots" d={60} x={200} y={900} w={1500}><T s={28} w={700} c={C.dim}>ticks ahead of the counter when written · 0 to 7 never fired, 8 and more always did</T></In>
    </Fill>
  );
};

export const S0412: React.FC = () => {
  const S = useS();
  const peel = S.on('peel') ? S.ease('peel', 30) : 0;
  const regs: [string, string, boolean][] = [['0x53C', 'AMOUNT', true], ['0x540', 'LIST', false], ['0x54C', 'AMOUNT', true], ['0x550', 'LIST', false]];
  return (
    <Fill>
      <H color={C.slate} sub="the serial bus peripheral, in the target's register table">Labels on the wrong registers</H>
      {regs.map(([a, real, ro], i) => (
        <In key={a} at="boxes" d={i * 4} x={180 + i * 410} y={480} w={360} h={260}>
          <div style={{width: '100%', height: '100%', borderRadius: 16, background: C.panel2, border: `3px solid ${ro ? C.amber : C.teal}`, padding: 20, boxSizing: 'border-box'}}>
            <T s={40} w={800} mono>{a}</T><T s={26} w={700} c={C.dim}>{real}{ro ? ' 🔒 read-only' : ''}</T>
          </div>
        </In>
      ))}
      {[0, 2].map(i => S.on('boxes') ? <div key={i} style={{position: 'absolute', left: 230 + i * 410 + peel * 410, top: 640 - Math.sin(peel * Math.PI) * 80, width: 180, height: 60, borderRadius: 10, background: C.gold, transform: `rotate(${-8 + 8 * peel}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('boxes', 10, 16)}}><T s={28} w={800} c={C.bg}>"LIST"</T></div> : null)}
      <In at="peel" d={30} x={180} y={800} w={1600}><T s={30} w={700} c={C.green}>moved four bytes along, onto the real list registers</T></In>
    </Fill>
  );
};

export const S0413: React.FC = () => {
  const S = useS();
  const fl = S.on('flip') ? S.lin('flip', 24) : 0;
  const shown = 'FFFF_FFFF'.split('').map((c, i) => c === '_' ? '_' : fl >= (i + 1) / 9 ? '0' : 'F');
  return (
    <Fill>
      <H color={C.violet} sub="Partition memory is zeroed at reset, not loaded">A declared value that was never there</H>
      <In at="decl" x={160} y={340} w={700} h={150}><Card color={C.violet} pad="18px 26px"><T s={24} w={700} c={C.dim}>declared initial value</T><T s={48} w={700} mono>0xFFFF_FFFF</T></Card></In>
      <In at="decl" d={10} x={1000} y={340} w={760} h={220}><Card color={C.slate} pad="18px 26px"><T s={24} w={700} c={C.dim}>in RAM, at run time</T>
        <div style={{display: 'flex', gap: 6, marginTop: 10}}>{shown.map((c, i) => <div key={i} style={{width: c === '_' ? 20 : 64, height: 90, borderRadius: 8, background: c === '_' ? 'transparent' : '#0d1328', border: c === '_' ? 'none' : `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: c === '0' ? C.red : C.text}}>{c}</div>)}</div></Card></In>
      <In at="tick" x={160} y={640} w={1600} h={120}><div style={{display: 'flex', alignItems: 'center', gap: 24, height: '100%', borderRadius: 16, background: C.panel2, border: `2px solid ${C.line}`, padding: '0 26px'}}>
        <T s={28} w={700}>rig test row: record "not written"</T><div style={{flex: 1}} /><T s={44} w={800} c={S.on('tick', 20) ? C.red : C.green}>{S.on('tick', 20) ? '☐' : '☑'}</T></div></In>
      <Cap at="tick" d={26} y={820}>Now a declared value must be all zero bytes: a compile error otherwise.</Cap>
    </Fill>
  );
};

export const S0414: React.FC = () => {
  const S = useS();
  const tiles: [string, string][] = [['a probe that faulted itself', '⚡'], ['a record overwritten on reboot', '⟲'], ['a counter read before it wrapped', '⏱'], ['a word lost under the flash loader', '▤'], ['a debugger that caught a reset', '⏸']];
  return (
    <Fill>
      <H color={C.slate} sub="the differential and boot-check builds">Five smaller rig defects</H>
      {tiles.map(([t, ic], i) => {
        const jit = interpolate(S.f % 24, [0, 24], [0, 1], {posterize: 6} as any);
        return <In key={t} at="grid" d={i * 6} x={100 + i * 348} y={420} w={324} h={380}><Card color={C.slate} pad={24}>
          <div style={{fontSize: 96, textAlign: 'center', transform: `translate(${(jit - 0.5) * 18}px, ${Math.sin(jit * 6.28) * 10}px)`}}>{ic}</div>
          <T s={28} w={700} center style={{marginTop: 26}}>{t}</T></Card></In>;
      })}
    </Fill>
  );
};

export const S0415: React.FC = () => {
  const S = useS();
  const stopAt = S.at('belt') + 30;
  const lever = S.on('lever') ? S.ease('lever', 10) : 0;
  const fixed = S.on('fix');
  const running = S.f < stopAt || (S.on('lever', 12) && !fixed) || (fixed && false);
  const off = running ? S.f * 6 : stopAt * 6;
  return (
    <Fill>
      <H color={C.amber} sub="after about one restart in ninety">A stop that became a start</H>
      <div style={{position: 'absolute', left: 160, top: 480, width: 1200, height: 120, borderRadius: 60, border: `4px solid ${C.slate}`, overflow: 'hidden', background: `repeating-linear-gradient(90deg, #2a3150 0 40px, #1b2140 40px 80px)`, backgroundPosition: `${off % 80}px 0`}} />
      <In at="belt" x={160} y={420} w={600}><T s={28} w={800} c={C.slate}>a transfer channel</T></In>
      <In at="belt" d={24} x={1420} y={440} w={200} h={200} from="pop"><div style={{width: '100%', height: '100%', borderRadius: 100, background: C.red, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={40} w={800}>STOP</T></div></In>
      <In at="lever" x={1420} y={700} w={380} h={170}><Card color={C.violet} pad={20}><T s={24} w={700} c={C.violet}>the Partition's shortcut</T><div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 10}}><T s={30} w={800}>END</T><div style={{width: 80, height: 14, background: C.text, borderRadius: 7, transform: `rotate(${-30 + 60 * lever}deg)`}} /><T s={30} w={800} c={C.red}>START</T></div></Card></In>
      <In at="lever" d={16} x={160} y={660} w={1100}><T s={30} w={800} c={C.red}>{fixed ? '' : 'the belt restarts within 150 µs of the stop'}</T></In>
      <Cap at="fix" y={900}>Now the kernel clears the shortcuts before the stop, and the stop order is proven.</Cap>
    </Fill>
  );
};
