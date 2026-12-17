// Scenes for section 10: Testing (S10-1 … S10-4)
import React from 'react';
import {C, FONT, MONO, rgba, useS, Svg, rnd} from '../kit';
import {Illus} from '../fx';
import {useP, txt, lerp, clamp01, mix, Lab, Cap, Tick, Cross, Q, Flame, Bot, Yard, ProbeField, Dock, Out, Ch} from '../motifs';

// ---------------------------------------------------------------- S10-1 · How much is enough? a finish line that keeps moving
export const F24: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 10, at: 's1', q: 'When is there enough evidence?'}, {n: 11, at: 's2', q: 'Check a simulated boundary case?', ring: '34.00s', ringT: 'very much unsolved'}];
  const a = S.at('5.20s'), b = S.at('12.48s');
  const nCards = S.f < a ? 0 : S.f < b ? Math.floor((S.f - a) / 20) + 1 : Math.floor((b - a) / 20) + 1 + Math.floor((S.f - b) / 9);
  const top = 960 - Math.min(nCards, 24) * 28;
  const lineY = S.on('7.52s') ? (S.on('12.48s') ? lerp(top - 130, -80, Math.pow(clamp01((S.f - b) / (S.at('14.08s') + 14 - b)), 1.6)) : Math.min(560, top - 130)) : 0;
  const run = (p: number, first: 'A' | 'B') => {
    // two messages heading for a receiver; returns positions
    const ta = first === 'A' ? p : p * 0.86, tb = first === 'A' ? p * 0.86 : p;
    return {a: clamp01(ta * 1.1), b: clamp01(tb * 1.1)};
  };
  const sim = S.on('18.72s') ? clamp01((S.f - S.at('18.72s')) / 40) : 0;
  const sr = run(sim, 'A');
  const yardOn = S.on('26.16s');
  const cyc = yardOn ? (S.f - S.at('26.16s')) / 36 : 0;
  const yFirst: 'A' | 'B' = Math.floor(cyc) % 2 === 0 ? 'A' : 'B';
  const yr = run(cyc % 1, yFirst);
  const msg = (x0: number, y0: number, x1: number, y1: number, t: number, lab: string, o = 1) => (
    <g opacity={o * (t < 1 ? 1 : 0.4)}>
      <circle cx={lerp(x0, x1, t)} cy={lerp(y0, y1, t)} r={20} fill={C.panel2} stroke={C.text} strokeWidth={3} />
      <text x={lerp(x0, x1, t)} y={lerp(y0, y1, t) + 9} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.text}>{lab}</text>
    </g>
  );
  return (
    <>
      <Dock area={2} at="0.88s" chs={chs} />
      <Out k="s2">
        <Svg>
          {Array.from({length: Math.min(nCards, 24)}, (_, k) => (
            <rect key={k} x={1150 + (k % 2) * 6} y={960 - (k + 1) * 28} width={300} height={24} rx={5} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={2} />
          ))}
          {S.on('7.52s') ? <line x1={1100} y1={lineY} x2={1500} y2={lineY} stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" opacity={l('7.52s', 10)} /> : null}
          {S.on('7.52s') ? <text x={1520} y={lineY + 10} fontFamily={FONT} fontWeight={700} fontSize={32} fill={C.gold} opacity={l('7.52s', 10)}>enough?</text> : null}
        </Svg>
        {S.on('5.20s') ? <Illus x={1150} y={975} at="5.20s" /> : null}
        <Lab x={1100} y={985} a="r" at="5.20s" s={28} c={C.teal} w={700}>test reports</Lab>
        <Lab x={330} y={560} at="12.48s" s={36} c={C.text} w={700} maxW={640}>state space explosion: the line climbs faster than the evidence</Lab>
      </Out>
      <Svg>
        {S.on('17.84s') ? (
          <g opacity={l('17.84s', 12)}>
            <rect x={320} y={300} width={620} height={480} rx={16} fill="#0c1426" stroke={C.slate} strokeWidth={4} />
            <rect x={760} y={480} width={120} height={120} rx={14} fill={S.on('18.72s', 36) ? rgba(C.red, 0.35 * l('18.72s', 10, 36)) : C.panel2} stroke={S.on('18.72s', 36) ? C.red : C.slate} strokeWidth={4} />
            {sim > 0 ? msg(400, 380, 760, 520, sr.a, 'A') : null}
            {sim > 0 ? msg(400, 700, 760, 560, sr.b, 'B') : null}
            {S.on('23.84s') ? <g opacity={l('23.84s', 10)}><text x={700} y={470} fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>1</text><text x={700} y={640} fontFamily={MONO} fontWeight={700} fontSize={30} fill={C.text}>2</text></g> : null}
          </g>
        ) : null}
        {yardOn ? (
          <g opacity={l('26.16s', 12)}>
            <Yard x={1040} y={300} w={780} h={480} />
            <rect x={1580} y={480} width={120} height={120} rx={14} fill={C.panel2} stroke={C.slate} strokeWidth={4} />
            {msg(1120, 380, 1580, 520, yr.a, 'A')}
            {msg(1120, 700, 1580, 560, yr.b, 'B')}
          </g>
        ) : null}
      </Svg>
      <Lab x={340} y={316} at="17.84s" s={28} c={C.slate} w={700}>simulation</Lab>
      <Lab x={630} y={800} a="c" at="18.72s" s={34} c={C.text} w={700}><span style={{fontFamily: MONO}}>A</span> then <span style={{fontFamily: MONO}}>B</span> <span style={{color: C.red}}>⇒ bad outcome</span></Lab>
      {yardOn ? <div style={{position: 'absolute', left: 1430, top: 800, transform: 'translateX(-50%)', ...txt(34, 700, C.text), opacity: l('26.16s', 12)}}><span style={{fontFamily: MONO}}>{yFirst === 'A' ? 'A' : 'B'}</span> then <span style={{fontFamily: MONO}}>{yFirst === 'A' ? 'B' : 'A'}</span>?</div> : null}
      <Lab x={1430} y={870} a="c" at="28.80s" s={30} c={C.dim} w={700} italic>no bad outcome shows up</Lab>
      {S.on('26.16s') ? <Illus x={1040} y={250} at="26.16s" /> : null}
      <Lab x={630} y={870} a="c" at="31.52s" s={40} c={C.amber} w={800}>right?</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S10-2 · Tests that generalize: a bracket, a drill course, probes on a hidden edge
export const F25: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 12, at: '0.00s', q: 'Tests that show a general capability'}, {n: 13, at: '0.00s', show: 's2', q: 'Reference missions, hard in the right way'}, {n: 14, at: '0.00s', show: 's3', q: 'Test sets that find the boundaries'}];
  const ax = e('s1', 20);
  const open = e('6.24s', 22), shut = e('8.00s', 22);
  const half = lerp(30, 600, open * (1 - shut));
  const bend = e('16.64s', 24);
  const runP = S.on('20.72s') ? clamp01((S.f - S.at('20.72s')) / 36) : 0;
  const easy = e('22.16s', 16);
  const land = e('28.28s', 30), gather = S.on('30.08s') ? clamp01((S.f - S.at('30.08s')) / 90) : 0;
  const edge = S.on('30.08s') ? clamp01((S.f - S.at('30.08s') - 50) / 40) : 0;
  const coursePt = (t: number) => {
    const x = lerp(400, 1040, t);
    const y = 600 + bend * 170 * Math.sin(t * Math.PI * 2.2);
    return {x, y};
  };
  const PARTS = [[1300, 360], [1470, 360], [1640, 360], [1300, 520], [1470, 520], [1640, 520]];
  return (
    <>
      <Dock area={2} at={-30} chs={chs} />
      <Out k="s2">
        <Svg>
          {ax > 0 ? <line x1={360} y1={600} x2={lerp(360, 1780, ax)} y2={600} stroke={C.line} strokeWidth={6} strokeLinecap="round" /> : null}
          {S.on('4.96s') ? <g opacity={l('4.96s', 10)}><line x1={1060} y1={600} x2={1060} y2={540} stroke={C.teal} strokeWidth={5} /><Tick x={1060} y={510} s={44} /></g> : null}
          {S.on('6.24s') ? <path d={`M${1060 - half},${470} L${1060 - half},${450} L${1060 + half},${450} L${1060 + half},${470}`} fill="none" stroke={C.teal} strokeWidth={5} opacity={l('6.24s', 8)} /> : null}
        </Svg>
        <Lab x={1780} y={620} a="r" at="s1" s={30} c={C.dim} w={700}>conditions</Lab>
        <Lab x={1060} y={380} a="c" at="6.24s" out="8.00s" s={34} c={C.teal} w={700}>a general capability</Lab>
        <Lab x={1060} y={660} a="c" at="8.00s" s={34} c={C.text} w={700}>nothing outside its own conditions</Lab>
      </Out>
      <Out k="s3">
        <Svg>
          {S.on('15.84s') ? (
            <g opacity={l('15.84s', 12)}>
              <Yard x={340} y={300} w={760} h={600} />
              {bend > 0 ? [[560, 520], [760, 690], [960, 470]].map(([x, y], k) => <rect key={k} x={x - 26} y={y - 26} width={52} height={52} rx={6} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} opacity={bend} />) : null}
              <polyline points={Array.from({length: 41}, (_, k) => { const q = coursePt(k / 40); return `${q.x},${q.y}`; }).join(' ')} fill="none" stroke={mix(C.teal, C.dim, easy)} strokeWidth={5} strokeDasharray="12 9" opacity={1 - 0.5 * easy} />
              {runP > 0 && easy < 1 ? <circle cx={coursePt(runP).x} cy={coursePt(runP).y} r={14} fill={C.teal} /> : null}
              {easy > 0 ? <line x1={400} y1={820} x2={lerp(400, 1040, easy)} y2={820} stroke={C.teal} strokeWidth={5} strokeDasharray="12 9" /> : null}
              {/* the system it exercises */}
              <rect x={1220} y={290} width={500} height={320} rx={18} fill="none" stroke={C.blue} strokeWidth={3} />
              {PARTS.map(([x, y], k) => {
                const hard = clamp01(runP * 6 - k);
                const litP = easy > 0 ? (k < 2 ? 1 : hard * (1 - easy)) : hard;
                return <rect key={k} x={x - 70} y={y - 55} width={140} height={110} rx={12} fill={rgba(C.blue, 0.08 + 0.4 * litP)} stroke={C.blue} strokeWidth={3} />;
              })}
            </g>
          ) : null}
        </Svg>
        {S.on('15.84s') ? <Illus x={340} y={914} at="15.84s" /> : null}
        <Lab x={1470} y={640} a="c" at="15.84s" s={28} c={C.blue} w={700}>the whole system</Lab>
        <Lab x={720} y={250} a="c" at="15.84s" s={28} c={C.teal} w={700}>reference mission</Lab>
        <Lab x={1470} y={700} a="c" at="20.72s" s={30} c={C.text} w={700} out="22.16s">a hard course: every part</Lab>
        <Lab x={1470} y={700} a="c" at="22.16s" s={30} c={C.dim} w={700}>an easy course: two parts</Lab>
      </Out>
      <Svg>
        {S.on('26.32s') ? <ProbeField x={340} y={300} w={900} h={600} land={land} gather={gather} edge={edge} o={l('26.32s', 12)} /> : null}
      </Svg>
      {S.on('26.32s') ? <Illus x={340} y={914} at="26.32s" /> : null}
      <Lab x={1300} y={300} at="26.32s" s={28} c={C.amber} w={700}>a boundary, hidden</Lab>
      <Lab x={1300} y={520} at="34.08s" s={46} c={C.text} w={800}>testing to learn</Lab>
      <Lab x={1300} y={590} at="35.84s" s={34} c={C.dim} w={700}>rather than testing to assure</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S10-3 · What do we measure? the hose test that only says pass
export const F26: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 15, at: '0.00s', q: 'Did the model catch every emergent behavior?'}, {n: 16, at: '0.00s', show: 's2', q: 'Measure how well a robot does a task'}, {n: 17, at: '0.00s', show: 's3', q: 'Both pass: which is better?'}, {n: 18, at: '0.00s', show: 's4', q: 'What does optimal mean?', ring: '39.44s', ringT: 'no answer yet'}];
  const click = e('23.28s', 8);
  const col3 = e('25.04s', 18);
  const ruler = e('13.28s', 22);
  const scl = e('35.12s', 20);
  return (
    <>
      <Dock area={2} at={-30} chs={chs} />
      <Out k="s3">
        {S.on('4.16s') ? (
          <div style={{position: 'absolute', left: 330, top: 290, width: 560, height: 340, borderRadius: 16, border: `3px solid ${C.violet}`, background: C.panel, opacity: l('4.16s', 12)}}>
            <div style={{position: 'absolute', left: 26, top: 18, ...txt(30, 800, C.violet)}}>model</div>
            {[0, 1, 2].map(k => (
              <div key={k} style={{position: 'absolute', left: 90, top: 86 + k * 76, ...txt(30, 600, C.text)}}>emergent behavior found</div>
            ))}
            <svg width={80} height={340} style={{position: 'absolute', left: 14, top: 0, overflow: 'visible'}}>{[0, 1, 2].map(k => <Flame key={k} x={36} y={106 + k * 76} s={0.55} />)}</svg>
          </div>
        ) : null}
        <Lab x={610} y={660} a="c" at="6.32s" s={48} c={C.text} w={800}><span style={{fontFamily: MONO}}>3</span> of <span style={{color: C.amber}}>?</span></Lab>
        {S.on('11.12s') ? (
          <div style={{position: 'absolute', left: 1010, top: 290, width: 480, height: 220, borderRadius: 16, border: `3px solid ${C.slate}`, background: C.panel, opacity: l('11.12s', 12)}}>
            <div style={{position: 'absolute', left: 26, top: 18, ...txt(30, 800, C.slate)}}>the task, in words</div>
            <svg width={480} height={220} style={{position: 'absolute', left: 0, top: 0}}>
              {[0, 1].map(r => <path key={r} d={Array.from({length: 28}, (_, k) => `${k ? 'L' : 'M'}${30 + k * 14},${100 + r * 50 + 7 * Math.sin(k * 1.7 + r)}`).join(' ')} fill="none" stroke={C.text} strokeWidth={3.5} />)}
            </svg>
          </div>
        ) : null}
        <Svg>
          {S.on('13.28s') ? <Bot x={1240} y={860} s={1.1} o={l('13.28s', 10)} /> : null}
          {ruler > 0 ? <rect x={1380} y={lerp(900, 600, ruler)} width={50} height={260} rx={6} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} opacity={ruler} /> : null}
        </Svg>
        {S.on('13.28s') ? <Illus x={1010} y={950} at="13.28s" /> : null}
        <Lab x={1460} y={720} at="13.28s" d={10} s={32} c={C.text} w={700} maxW={380}>no tool to measure how well</Lab>
      </Out>
      {/* the hose test */}
      <div style={{opacity: S.on('s4') ? 1 - 0.55 * l('s4', 12) : 1}}>
        <Svg>
          {S.on('20.64s') ? (
            <g opacity={l('20.64s', 12)}>
              <rect x={330} y={800} width={820} height={22} rx={6} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
              {[0, 1].map(i => (
                <g key={i}>
                  {[0, 1, 2].map(r => <ellipse key={r} cx={470} cy={430 + i * 200 + 0} rx={110 - r * 22} ry={60 - r * 12} fill="none" stroke={C.slate} strokeWidth={7} />)}
                </g>
              ))}
            </g>
          ) : null}
        </Svg>
        {S.on('20.64s') ? <Illus x={330} y={840} at="20.64s" /> : null}
        {[0, 1].map(i => S.on('23.28s', -12) ? (
          <div key={i} style={{position: 'absolute', left: 620, top: 395 + i * 200, display: 'flex', gap: 0, opacity: l('23.28s', 8, -12), borderRadius: 10, border: `2.5px solid ${C.slate}`, overflow: 'hidden'}}>
            {['pass', 'fail'].map((t, k) => (
              <div key={t} style={{width: 110, height: 66, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 800, k === 0 && click > 0.5 ? C.bg : C.dim), background: k === 0 ? rgba(C.teal, click) : 'transparent'}}>{t}</div>
            ))}
          </div>
        ) : null)}
        {col3 > 0 ? (
          <div style={{position: 'absolute', left: 880, top: 330, width: 230 * col3, height: 430, overflow: 'hidden', borderRadius: 12, border: `2.5px dashed ${C.amber}`}}>
            <div style={{position: 'absolute', left: 30, top: 10, ...txt(30, 800, C.amber), whiteSpace: 'nowrap'}}>how well?</div>
          </div>
        ) : null}
        <Lab x={470} y={290} a="c" at="20.64s" s={28} c={C.slate} w={700}>two hoses, same task</Lab>
      </div>
      {S.on('33.52s') ? (
        <div style={{position: 'absolute', left: 1240, top: 330, width: 580, height: 230, borderRadius: 16, border: `3px solid ${C.violet}`, background: C.panel, opacity: l('33.52s', 12), padding: '24px 28px', boxSizing: 'border-box'}}>
          <div style={{...txt(24, 700, C.violet), letterSpacing: 2}}>REQUIREMENT</div>
          <div style={{...txt(36, 700, C.text), marginTop: 14}}>The robot must avoid obstacles <span style={{color: C.gold, borderBottom: `3px solid ${C.gold}`}}>optimally</span>.</div>
        </div>
      ) : null}
      <Svg>
        {scl > 0 ? (
          <g opacity={scl} transform={`translate(${(1 - scl) * 60} 0)`}>
            <line x1={1300} y1={640} x2={1760} y2={640} stroke={C.slate} strokeWidth={5} />
            {Array.from({length: 11}, (_, k) => <line key={k} x1={1300 + k * 46} y1={622} x2={1300 + k * 46} y2={658} stroke={C.slate} strokeWidth={3} />)}
            <Q x={1530} y={720} s={48} />
          </g>
        ) : null}
      </Svg>
      {S.on('33.52s') ? <Illus x={1240} y={280} at="33.52s" t="for example" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S10-4 · From samples to the whole: a tornado chart of factors
const EFF = [0.08, 0.95, 0.05, 0.12, 0.04, 0.78, 0.1, 0.06, 0.15, 0.03, 0.09, 0.07];
const RANK = EFF.map((v, i) => i).sort((a, b) => EFF[b] - EFF[a]);
export const F27: React.FC = () => {
  const {S, e, l} = useP();
  const chs: Ch[] = [{n: 19, at: '0.00s', q: 'Predict performance from few samples', ring: '22.32s', ringT: 'no general approach yet'}, {n: 20, at: '0.00s', show: 's2', q: 'Frameworks that capture interaction', ring: '39.60s', ringT: 'not addressed yet'}];
  const grow = e('10.56s', 24);
  const sort = e('11.84s', 30);
  const regroup = e('16.24s', 30);
  const arcs = e('30.72s', 30);
  const flick = S.on('36.80s') ? 0.5 + 0.5 * Math.sin(S.f * 0.9) : 1;
  const RY = (i: number) => lerp(300 + i * 50, 300 + RANK.indexOf(i) * 50, sort);
  const AX = 1080;
  const SAMP = Array.from({length: 8}, (_, k) => ({x: 380, y: 320 + k * 72}));
  const BL = [[420, 420], [760, 420], [420, 680], [760, 680]] as const;
  return (
    <>
      <Dock area={2} at={-30} chs={chs} />
      <Out k="s2">
        <Svg>
          {S.on('4.40s') ? <line x1={380} y1={300} x2={380} y2={880} stroke={C.line} strokeWidth={4} opacity={l('4.40s', 10)} /> : null}
          {S.on('7.52s') ? EFF.map((v, i) => {
            const y = RY(i);
            const w = grow * v * 560;
            return (
              <g key={i} opacity={l('7.52s', 10, i)}>
                <rect x={560} y={y + 6} width={120} height={34} rx={8} fill={C.panel2} stroke={C.slate} strokeWidth={2} />
                {w > 0 ? <rect x={AX - w / 2} y={y + 8} width={w} height={30} rx={6} fill={rgba(C.amber, 0.75)} /> : null}
              </g>
            );
          }) : null}
          {S.on('16.24s') ? <line x1={AX} y1={290} x2={AX} y2={900} stroke={C.line} strokeWidth={3} opacity={0} /> : null}
          {S.on('4.40s') ? SAMP.map((p, k) => {
            const row = k < 4 ? 0 : 1;
            const tx = AX - 230 + (k % 4) * 150, ty = 300 + row * 50 + 23;
            return <circle key={k} cx={lerp(p.x, tx, regroup)} cy={lerp(p.y, ty, regroup)} r={11} fill={C.teal} stroke={C.bg} strokeWidth={3} opacity={l('4.40s', 8, k * 2)} />;
          }) : null}
        </Svg>
        <Lab x={380} y={890} a="c" at="4.40s" s={28} c={C.teal} w={700}>samples</Lab>
        <Lab x={620} y={250} a="c" at="7.52s" s={28} c={C.slate} w={700}>12 factors</Lab>
        <Lab x={AX} y={250} a="c" at="10.56s" s={28} c={C.amber} w={700}>effect</Lab>
        {S.on('7.52s') ? <Illus x={1440} y={300} at="7.52s" t="for example" /> : null}
        <Lab x={1440} y={420} at="11.84s" s={32} c={C.text} w={700} maxW={400}>a few factors with an outsize effect</Lab>
        <Lab x={1440} y={560} at="16.24s" s={32} c={C.teal} w={700} maxW={400}>samples spent on those two only</Lab>
      </Out>
      <Svg>
        {S.on('27.84s') ? (
          <g opacity={l('27.84s', 12)}>
            <rect x={330} y={330} width={620} height={500} rx={16} fill="none" stroke={C.slate} strokeWidth={4} />
            {BL.map(([x, y], k) => <rect key={k} x={x - 70} y={y - 50} width={140 + 0} height={100} rx={12} fill={rgba(C.violet, 0.15)} stroke={C.violet} strokeWidth={3} />)}
            <line x1={490} y1={420} x2={690} y2={420} stroke={C.violet} strokeWidth={3} />
            <line x1={420} y1={470} x2={420} y2={630} stroke={C.violet} strokeWidth={3} />
            <line x1={760} y1={470} x2={760} y2={630} stroke={C.violet} strokeWidth={3} />
          </g>
        ) : null}
        {arcs > 0 ? (
          <g fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray="12 9">
            <path d="M420,370 C420,180 760,180 760,370" opacity={clamp01(arcs * 3)} />
            <path d="M370,700 C200,700 200,420 350,420" opacity={clamp01(arcs * 3 - 0.5)} />
            <path d="M830,680 C1050,760 1200,700 1320,620" opacity={clamp01(arcs * 3 - 1)} />
            <path d="M830,420 C1000,330 1150,380 1320,460" opacity={clamp01(arcs * 3 - 1.5) * flick} />
            <path d="M760,730 C760,930 420,930 420,730" opacity={clamp01(arcs * 3 - 2)} />
          </g>
        ) : null}
        {arcs > 0 ? <ellipse cx={1550} cy={560} rx={230} ry={170} fill={rgba(C.amber, 0.08)} stroke={C.amber} strokeWidth={3} opacity={arcs} /> : null}
        {S.on('36.80s') ? <Q x={1120} y={340} s={60} o={flick} /> : null}
      </Svg>
      <Lab x={640} y={900} a="c" at="27.84s" s={30} c={C.slate} w={700}>what a framework captures</Lab>
      <Lab x={1550} y={540} a="c" at="30.72s" s={34} c={C.amber} w={700}>the world</Lab>
      {S.on('27.84s') ? <Illus x={330} y={960} at="27.84s" /> : null}
    </>
  );
};
