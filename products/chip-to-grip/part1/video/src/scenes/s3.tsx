// Scenes for section 3: What a robot is (S3-1 … S3-4)
import React from 'react';
import {paper} from '@remotion/effects/paper';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {C, FONT, MONO, rgba, useS, H, Svg} from '../kit';
import {Fx} from '../fx';
import {R, txt, lerp, clamp01, mix, Cap, Notes, Pill, Tx, ChipG, Loop, loopGeo, Cross} from '../motifs';

const INK = '#2a2620', PAPER = '#ece4d0';

/** The 1921 playbill (local 0..W × 0..Hh), shared by S3-1 and S3-2's first frame. */
const Playbill: React.FC<{W: number; Hh: number; k?: number; head?: number; date?: number; credit?: number; blocks?: number; turn?: number}> = ({W, Hh, k = 1, head = 1, date = 1, credit = 1, blocks = 1, turn = 0}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: Hh, background: PAPER, borderRadius: 6 * k, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 40 * k, width: W, textAlign: 'center', opacity: head, ...txt(30 * k, 700, INK), letterSpacing: 4 * k, textTransform: 'uppercase'}}>Rossum's Universal Robots</div>
    <div style={{position: 'absolute', left: 30 * k, top: 90 * k, width: W - 60 * k, height: 4 * k, background: INK}} />
    <div style={{position: 'absolute', left: 0, top: 110 * k, width: W, textAlign: 'center', ...txt(170 * k, 800, INK), lineHeight: 1.05, fontFamily: 'Georgia, serif'}}>R.U.R.</div>
    <div style={{position: 'absolute', left: 0, top: 310 * k, width: W, textAlign: 'center', opacity: date, ...txt(54 * k, 700, INK), fontFamily: 'Georgia, serif'}}>1921</div>
    <div style={{position: 'absolute', left: 0, top: 390 * k, width: W, textAlign: 'center', opacity: credit, ...txt(36 * k, 600, INK), fontStyle: 'italic'}}>by Karel Čapek</div>
    <div style={{position: 'absolute', left: 30 * k, top: 450 * k, width: W - 60 * k, height: 3 * k, background: rgba(INK, 0.6)}} />
    {blocks > 0 ? Array.from({length: 6}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: (60 + i * ((W / k - 120) / 6)) * k, top: (500 + (1 - Math.min(1, blocks * 6 - i)) * -30) * k, opacity: clamp01(blocks * 6 - i), width: 60 * k, height: 110 * k, transform: `scaleX(${1 - 2 * turn})`}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 60 * k, height: 110 * k, background: '#8d8a84', borderRadius: 8 * k}} />
        <div style={{position: 'absolute', left: 40 * k, top: 18 * k, width: 16 * k, height: 12 * k, background: INK, borderRadius: 3 * k}} />
      </div>
    )) : null}
  </div>
);

// ------------------------------------------------------------------ S3-1 · where the word comes from, and paper
export const F13: React.FC = () => {
  const S = useS();
  const PX = 560, PY = 230, PW = 640, PH = 720, pk = PW / 640;
  const toHead = S.on('1.76s') ? S.ease('1.76s', 18) : 0;
  const billO = S.on('1.76s') ? S.lin('1.76s', 14, 6) : 0;
  const away = S.on('19.68s') ? S.ease('19.68s', 20) : 0;
  const fxOn = S.on('4.16s') && !S.on('12.64s');
  const amt = fxOn ? Math.min(S.lin('4.16s', 30), 1 - S.lin('11.64s', S.at('12.64s') - S.at('11.64s'))) : 0;
  const blocks = S.on('9.60s') ? S.lin('9.60s', 30) : 0;
  const turn = S.on('11.44s') ? S.ease('11.44s', 12) : 0;
  const lift = S.on('14.00s') ? S.ease('14.00s', 20) : 0;
  return (
    <>
      <H color={C.blue} at="0.10s">Where the word comes from</H>
      <Notes items={[{t: 'illustration', at: '9.60s'}]} />
      {/* "robot", alone, then shrinking to the head of the playbill */}
      {toHead < 1 ? <div style={{position: 'absolute', left: 0, top: lerp(470, PY + 30, toHead), width: 1920, textAlign: 'center', opacity: (1 - toHead) * S.lin('0.28s', 10), ...txt(lerp(140, 30, toHead), 800, C.text)}}>robot</div> : null}
      {billO > 0 ? (
        <div style={{position: 'absolute', left: PX - away * 1300, top: PY, width: PW, height: PH, opacity: billO}}>
          <Fx x={0} y={0} w={PW} h={PH} effects={fxOn && amt > 0.001 ? [paper({amount: clamp01(amt), colorFront: '#b99c63', colorBack: '#f5e9cb', contrast: 0.35, roughness: 0.5, fiber: 0.45, fiberSize: 0.25, crumples: 0.35, crumpleSize: 0.4, folds: 0.6, foldCount: 4, drops: 0.45, seed: 21, scale: 0.8})] : []}>
            <Playbill W={PW} Hh={PH} k={pk} head={toHead} date={S.on('3.68s') ? S.lin('3.68s', 8) : 0} credit={S.on('6.16s') ? S.lin('6.16s', 10) : 0} blocks={blocks} turn={turn} />
          </Fx>
        </div>
      ) : null}
      {S.on('11.44s') && !S.on('19.68s') ? <Tx x={PX + PW + 40} y={PY + 540} at="11.44s" out="19.68s" s={30} w={700} c={C.text}>workers who rebel</Tx> : null}
      {/* robota lifts off */}
      {S.on('14.00s') && away < 1 ? (
        <div style={{opacity: 1 - away}}>
          <div style={{position: 'absolute', left: lerp(PX + 200, 1300, lift), top: lerp(PY + 60, 300, lift), opacity: lift, ...txt(lerp(40, 88, lift), 800, R.read), fontStyle: 'italic'}}>robota</div>
          <Tx x={1300} y={420} at="14.88s" s={38} w={600} c={C.text}>forced labour <span style={{color: R.dim}}>(Czech)</span></Tx>
          <Tx x={1300} y={500} at="17.44s" s={30} w={500} c={R.dim} style={{fontStyle: 'italic'}}>suggested by his brother, Josef</Tx>
        </div>
      ) : null}
      {/* today: a robot, more precisely */}
      {S.on('21.28s') ? (
        <div style={{position: 'absolute', left: 960 - 260, top: 330, width: 520, height: 170, opacity: S.lin('21.28s', 10), transform: `scale(${0.85 + 0.15 * S.sp('21.28s')})`, borderRadius: 24, border: `4px solid ${R.decide}`, background: rgba(R.decide, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(96, 800, C.text)}}>robot</div>
      ) : null}
      <Tx x={560} y={620} at="23.20s" center s={56} w={800} c={R.read} width={400}>senses</Tx>
      <Tx x={960} y={620} at="24.76s" center s={56} w={800} c={R.decide} width={400}>decides</Tx>
      <Tx x={1360} y={620} at="26.24s" center s={56} w={800} c={R.act} width={400}>moves</Tx>
      <Tx x={960} y={760} at="23.20s" center s={32} w={500} c={R.dim} width={1400}>a machine that senses its surroundings, decides what to do, and moves to do it</Tx>
    </>
  );
};

// ------------------------------------------------------------------ S3-2 · a hallway of framed pictures
const FRW = 480, FRH = 380, FRY = 280, SP = 620;
const ARR = ['0.00s', '3.12s', '9.12s', '20.56s', '29.24s', '35.08s', '38.80s', '41.44s', '47.88s'];
export const F14: React.FC = () => {
  const S = useS();
  // the camera walk: reach frame k on its word
  let cam = 0;
  for (let k = 1; k < ARR.length; k++) {
    const a = S.at(ARR[k]);
    const st = k === 1 ? S.at('0.88s') : Math.max(S.at(ARR[k - 1]) + 10, a - 36);
    if (S.f >= a) cam = k;
    else if (S.f >= st) { const u = (S.f - st) / (a - st); cam = k - 1 + (u * u * (3 - 2 * u)); break; }
    else break;
  }
  const fx = (k: number) => 960 + (k - cam) * SP - FRW / 2;
  const inView = (k: number) => Math.abs(k - cam) < 2.2;
  const Frame: React.FC<{k: number; year: string; cap: React.ReactNode; children?: React.ReactNode}> = ({k, year, cap, children}) => {
    if (!inView(k)) return null;
    const x = fx(k);
    const near = 1 - Math.min(1, Math.abs(k - cam));
    return (
      <div style={{position: 'absolute', left: x, top: FRY, width: FRW, height: 700, opacity: 0.45 + 0.55 * near}}>
        <div style={{position: 'absolute', left: -14, top: -14, width: FRW + 28, height: FRH + 28, borderRadius: 8, background: '#5a4a36', boxShadow: '0 16px 40px rgba(0,0,0,0.55)'}} />
        <div style={{position: 'absolute', left: 0, top: 0, width: FRW, height: FRH, background: '#1d2129', overflow: 'hidden'}}>{children}</div>
        <div style={{position: 'absolute', left: 0, top: FRH + 34, width: FRW, textAlign: 'center', ...txt(44, 800, C.text)}}>{year}</div>
        <div style={{position: 'absolute', left: -40, top: FRH + 94, width: FRW + 80, textAlign: 'center', ...txt(28, 600, R.dim), whiteSpace: 'normal', lineHeight: 1.25}}>{cap}</div>
      </div>
    );
  };
  const svg = (c: React.ReactNode) => <svg width={FRW} height={FRH} style={{position: 'absolute', left: 0, top: 0}}>{c}</svg>;
  const lift = S.on('17.04s') ? S.ease('17.04s', 24) : 0;
  const plan = S.on('26.88s') ? S.lin('26.88s', 12) : 0;
  const needle = S.on('32.16s') ? S.ease('32.16s', 30) : 0;
  const walk = S.on('35.08s') ? S.lin('35.08s', 50) : 0;
  const vac = S.on('38.80s') ? S.lin('38.80s', 60) : 0;
  const nudge = S.on('44.20s') ? Math.sin(S.lin('44.20s', 40) * Math.PI * 3) * (1 - S.lin('44.20s', 40)) : 0;
  const land = S.on('49.76s') ? S.ease('49.76s', 24) : 0;
  const ochre = S.on('50.84s') ? S.lin('50.84s', 12) : 0;
  return (
    <>
      <H color={C.blue} at="0.10s">A century of milestones</H>
      <Notes items={[{t: 'illustration', at: '0.24s'}, ...(cam > 3.5 && cam < 4.5 ? [{t: 'schematic', at: '29.24s'}] : [])]} />
      {/* the wall: picture rail and skirting */}
      <div style={{position: 'absolute', left: 0, top: 244, width: 1920, height: 6, background: rgba('#8a7a62', 0.6), opacity: S.lin('0.24s', 10)}} />
      <div style={{position: 'absolute', left: 0, top: 990, width: 1920, height: 10, background: rgba('#8a7a62', 0.5), opacity: S.lin('0.24s', 10)}} />
      <div style={{opacity: S.lin('0.24s', 12)}}>
        <Frame k={0} year="1921" cap="where the word was born">
          <div style={{position: 'absolute', left: 140, top: 20, width: 200, height: 340, transform: 'scale(1)'}}>
            <div style={{position: 'absolute', inset: 0, background: PAPER}} />
            <div style={{position: 'absolute', left: 0, top: 60, width: 200, textAlign: 'center', ...txt(52, 800, INK), fontFamily: 'Georgia, serif'}}>R.U.R.</div>
            <div style={{position: 'absolute', left: 0, top: 140, width: 200, textAlign: 'center', ...txt(28, 700, INK), fontFamily: 'Georgia, serif'}}>1921</div>
          </div>
        </Frame>
        <Frame k={1} year="1942" cap={S.on('5.36s') ? 'Isaac Asimov' : ''}>
          <div style={{position: 'absolute', left: 40, top: 40, ...txt(38, 800, C.text)}}>Three Laws</div>
          {[1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 40, top: 100 + i * 64, display: 'flex', alignItems: 'center', gap: 18}}><span style={{...txt(32, 800, R.read, true)}}>{i}</span><span style={{width: 300 - i * 40, height: 10, borderRadius: 5, background: rgba(R.paper, 0.5)}} /></div>)}
        </Frame>
        <Frame k={2} year="1961" cap="first industrial robot">
          {svg(
            <g>
              <rect x={40} y={250} width={150} height={100} rx={8} fill={rgba(R.paper, 0.1)} stroke={R.paper} strokeWidth={3} />
              <text x={115} y={375} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontSize={20} fontWeight={600}>die-casting</text>
              <rect x={300} y={300} width={90} height={50} fill={rgba(R.slate, 0.3)} stroke={R.slate} strokeWidth={3} />
              {(() => {
                const t1 = lerp(150, 120, lift), t2 = lerp(-70, -10, lift);
                const r = (d: number) => d * Math.PI / 180;
                const jx = 345 + 130 * Math.cos(r(t1)), jy = 300 - 130 * Math.sin(r(t1));
                const tx = jx + 130 * Math.cos(r(t1 + t2)), ty = jy - 130 * Math.sin(r(t1 + t2));
                return (
                  <g>
                    <line x1={345} y1={300} x2={jx} y2={jy} stroke={R.act} strokeWidth={18} strokeLinecap="round" />
                    <line x1={jx} y1={jy} x2={tx} y2={ty} stroke={R.act} strokeWidth={14} strokeLinecap="round" />
                    <circle cx={345} cy={300} r={12} fill={R.geo} /><circle cx={jx} cy={jy} r={10} fill={R.geo} />
                    <rect x={tx - 24} y={ty + 6} width={48} height={24} rx={4} fill={S.on('17.04s') ? '#ff8a3d' : '#7a3c1c'} />
                    {S.on('17.04s') ? [0, 1, 2].map(i => <path key={i} d={`M${tx - 18 + i * 18},${ty - 4} q-8,-14 0,-28 q8,-14 0,-28`} fill="none" stroke="#ff8a3d" strokeWidth={3} opacity={0.4 + 0.6 * Math.abs(Math.sin(S.f / 6 + i))} />) : null}
                  </g>
                );
              })()}
            </g>
          )}
          {S.on('12.04s') ? <div style={{position: 'absolute', right: 10, top: 10, padding: '6px 12px', background: '#f3efe6', transform: 'rotate(3deg)', opacity: S.lin('12.04s', 8), ...txt(24, 700, INK)}}>patented in the 1950s</div> : null}
          {S.on('15.48s') ? <div style={{position: 'absolute', right: 10, top: 74, padding: '6px 12px', background: '#f3efe6', transform: 'rotate(-2deg)', opacity: S.lin('15.48s', 8), ...txt(24, 700, INK)}}>at work on a car line, 1961</div> : null}
        </Frame>
        <Frame k={3} year="1966" cap="first mobile robot that reasons about its actions">
          {svg(
            <g>
              <rect x={170} y={220} width={140} height={110} rx={10} fill={rgba(R.paper, 0.1)} stroke={R.paper} strokeWidth={3} />
              <circle cx={200} cy={340} r={16} fill={C.bg} stroke={R.paper} strokeWidth={3} /><circle cx={280} cy={340} r={16} fill={C.bg} stroke={R.paper} strokeWidth={3} />
              <line x1={240} y1={220} x2={240} y2={150} stroke={R.paper} strokeWidth={4} />
              <rect x={218} y={120} width={44} height={32} rx={6} fill="none" stroke={R.paper} strokeWidth={3} /><circle cx={240} cy={136} r={8} fill={R.read} />
              {plan > 0 ? (
                <g opacity={plan}>
                  <path d="M60,20 L420,20 Q440,20 440,40 L440,90 Q440,110 420,110 L300,110 L270,130 L270,110 L60,110 Q40,110 40,90 L40,40 Q40,20 60,20 Z" fill="#f3efe6" />
                  <text x={240} y={76} textAnchor="middle" fill={INK} fontFamily={FONT} fontWeight={700} fontSize={28}>box ⇒ push ⇒ goal</text>
                </g>
              ) : null}
            </g>
          )}
        </Frame>
        <Frame k={4} year="1985" cap="robot-guided needle, brain surgery">
          {svg(
            <g>
              <circle cx={300} cy={210} r={120} fill="none" stroke={R.paper} strokeWidth={3} />
              <circle cx={320} cy={230} r={10} fill={R.bad} />
              <line x1={60} y1={60} x2={320} y2={230} stroke={R.dim} strokeWidth={3} strokeDasharray="10 8" />
              {(() => { const x = lerp(60, 300, needle), y = lerp(60, 217, needle); return <g><line x1={x - 90} y1={y - 59} x2={x} y2={y} stroke={C.text} strokeWidth={5} strokeLinecap="round" /><rect x={x - 130} y={y - 90} width={50} height={40} rx={6} fill={R.act} transform={`rotate(33 ${x - 105} ${y - 70})`} /></g>; })()}
            </g>
          )}
        </Frame>
        <Frame k={5} year="2000" cap="a walking humanoid">
          {svg((() => {
            const step = Math.floor(walk * 4); const x = 190 + walk * 100; const sw = Math.sin(walk * Math.PI * 4) * 16;
            void step;
            return (
              <g>
                <line x1={20} y1={340} x2={460} y2={340} stroke={R.dim} strokeWidth={3} />
                <rect x={x - 26} y={70} width={52} height={44} rx={6} fill="none" stroke={R.paper} strokeWidth={4} />
                <rect x={x - 18} y={84} width={36} height={12} rx={4} fill={R.read} />
                <line x1={x} y1={70} x2={x} y2={50} stroke={R.paper} strokeWidth={4} /><circle cx={x} cy={46} r={6} fill={R.paper} />
                <rect x={x - 40} y={124} width={80} height={110} rx={14} fill={rgba(R.paper, 0.1)} stroke={R.paper} strokeWidth={4} />
                <line x1={x - 16} y1={236} x2={x - 16 + sw} y2={336} stroke={R.paper} strokeWidth={14} strokeLinecap="round" />
                <line x1={x + 16} y1={236} x2={x + 16 - sw} y2={336} stroke={R.paper} strokeWidth={14} strokeLinecap="round" />
                <line x1={x - 44} y1={134} x2={x - 56 - sw * 0.5} y2={216} stroke={R.paper} strokeWidth={10} strokeLinecap="round" />
                <line x1={x + 44} y1={134} x2={x + 56 + sw * 0.5} y2={216} stroke={R.paper} strokeWidth={10} strokeLinecap="round" />
              </g>
            );
          })())}
        </Frame>
        <Frame k={6} year="2002" cap="a robot vacuum">
          {svg(<g><rect x={0} y={0} width={FRW} height={FRH} fill="#22262e" /><circle cx={lerp(-60, 540, vac)} cy={220} r={70} fill={rgba(R.paper, 0.12)} stroke={R.paper} strokeWidth={4} /><circle cx={lerp(-60, 540, vac) + 36} cy={220} r={10} fill={R.read} /></g>)}
        </Frame>
        <Frame k={7} year="2005" cap={S.on('44.20s') ? 'a four-legged robot keeps its balance' : 'a four-legged robot'}>
          {svg((() => {
            const a = nudge * 12;
            return (
              <g>
                <path d="M0,340 Q60,310 120,335 T240,330 T360,338 T480,326 L480,380 L0,380 Z" fill={rgba(R.paper, 0.15)} />
                <g transform={`rotate(${a} 240 300)`}>
                  <rect x={150} y={170} width={180} height={60} rx={14} fill={rgba(R.paper, 0.1)} stroke={R.paper} strokeWidth={4} />
                  {[170, 210, 270, 310].map((lx, i) => <path key={i} d={`M${lx},230 l${i % 2 ? 14 : -14},50 l${i % 2 ? -10 : 10},50`} fill="none" stroke={R.paper} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />)}
                </g>
                {S.on('44.20s') && S.lin('44.20s', 10) < 1 ? <path d="M40,200 l70,0" stroke={R.read} strokeWidth={6} markerEnd="" /> : null}
              </g>
            );
          })())}
        </Frame>
        <Frame k={8} year="2012" cap="a rover lands on Mars">
          {svg(
            <g>
              <rect x={0} y={290} width={FRW} height={90} fill={mix('#3a3f49', '#b5652f', ochre)} />
              <rect x={0} y={0} width={FRW} height={290} fill={mix('#1d2129', '#3b2418', ochre)} />
              <g transform={`translate(240,${lerp(90, 250, land)})`}>
                <rect x={-80} y={-36} width={160} height={46} rx={10} fill={rgba(R.paper, 0.15)} stroke={R.paper} strokeWidth={4} />
                {[-56, 0, 56].map(x => <circle key={x} cx={x} cy={22} r={18} fill={C.bg} stroke={R.paper} strokeWidth={4} />)}
                <line x1={40} y1={-36} x2={52} y2={-76} stroke={R.paper} strokeWidth={4} />
              </g>
            </g>
          )}
        </Frame>
      </div>
    </>
  );
};

// ------------------------------------------------------------------ S3-3 · the Three Laws, and thermal vision
const LAWS = [
  {n: '1', k: '4.64s', e: '11.20s', t: 'A robot may not injure a human being or, through inaction, allow a human being to come to harm.'},
  {n: '2', k: '12.24s', e: '15.80s', t: 'It must obey orders given by human beings, unless they conflict with the first law.'},
  {n: '3', k: '18.40s', e: '21.60s', t: 'It must protect its own existence, unless that conflicts with the first two.'},
];
export const F15: React.FC = () => {
  const S = useS();
  const cut = S.on('28.40s');
  const fiction = S.on('25.12s') ? S.lin('25.12s', 14) : 0;
  const wire = S.on('26.92s') ? S.ease('26.92s', 12) : 0;
  const droop = S.on('27.32s') ? S.ease('27.32s', 18) : 0;
  const shrink = S.on('32.12s') ? S.ease('32.12s', 20) : 0;
  const tvAmt = cut ? 1 - (S.on('33.60s') ? S.lin('33.60s', S.at('34.20s') - S.at('33.60s')) : 0) : 0;
  const fxOn = cut && !S.on('34.20s');
  const ruleY = [330, 520, 660];
  return (
    <>
      <H color={C.blue} at="0.10s">The Three Laws, and why they stay fiction</H>
      <Notes items={[{t: 'illustration', at: '0.64s'}, ...(cut ? [{t: 'for example', at: '28.40s'}] : [])]} />
      {!cut ? (
        <>
          {/* the owner's manual, open at Safety */}
          <div style={{position: 'absolute', left: 150, top: 240, width: 940, height: 720, borderRadius: 14, background: mix('#e9e4d8', '#9a9a9a', fiction * 0.6), opacity: S.lin('0.64s', 12), boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 60, top: 26, ...txt(46, 800, INK)}}>Safety</div>
            <div style={{position: 'absolute', left: 60, top: 92, width: 820, height: 3, background: rgba(INK, 0.5)}} />
            {LAWS.map((l, i) => {
              if (!S.on(l.k)) return null;
              const p = S.lin(l.k, S.at(l.e) - S.at(l.k));
              return (
                <div key={l.n} style={{position: 'absolute', left: 140, top: ruleY[i] - 240, width: 740}}>
                  <div style={{position: 'absolute', left: -78, top: 0, width: 50, height: 50, borderRadius: 25, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, '#e9e4d8')}}>{l.n}</div>
                  <div style={{...txt(33, 600, INK), whiteSpace: 'normal', lineHeight: 1.3, clipPath: `inset(0 0 ${100 - p * 100}% 0)`}}>{l.t}</div>
                </div>
              );
            })}
            {S.on('4.64s') ? <svg width={60} height={56} style={{position: 'absolute', left: 860, top: 20}}><path d="M30,4 L56,52 L4,52 Z" fill={R.read} stroke={INK} strokeWidth={3} /><text x={30} y={46} textAnchor="middle" fill={INK} fontFamily={FONT} fontWeight={800} fontSize={30}>!</text></svg> : null}
            {fiction > 0 ? <div style={{position: 'absolute', left: 0, top: 600, width: 940, textAlign: 'center', opacity: fiction, ...txt(64, 800, rgba(INK, 0.8)), fontStyle: 'italic'}}>fiction</div> : null}
          </div>
          <Svg>
            {S.on('15.96s') ? <path d={`M200,${ruleY[1] + 25} C150,${ruleY[1] - 10} 150,${ruleY[0] + 60} 200,${ruleY[0] + 25}`} fill="none" stroke={R.bad} strokeWidth={4} opacity={S.lin('15.96s', 8)} /> : null}
            {S.on('21.64s') ? <g opacity={S.lin('21.64s', 8)} fill="none" stroke={R.bad} strokeWidth={4}><path d={`M200,${ruleY[2] + 25} C120,${ruleY[2] - 20} 120,${ruleY[0] + 80} 200,${ruleY[0] + 30}`} /><path d={`M200,${ruleY[2] + 25} C165,${ruleY[2] + 5} 165,${ruleY[1] + 45} 200,${ruleY[1] + 30}`} /></g> : null}
            {/* the robot beside it, its chip on its chest */}
            <g opacity={S.lin('3.64s', 12)}>
              <rect x={1400} y={300} width={180} height={130} rx={30} fill={rgba(R.paper, 0.08)} stroke={R.paper} strokeWidth={4} />
              <circle cx={1450} cy={360} r={16} fill={R.read} /><circle cx={1530} cy={360} r={16} fill={R.read} />
              <rect x={1360} y={450} width={260} height={300} rx={30} fill={rgba(R.paper, 0.08)} stroke={R.paper} strokeWidth={4} />
              <ChipG x={1490} y={580} w={110} h={84} pins={4} lit={0.4} />
              <rect x={1380} y={760} width={70} height={110} rx={14} fill="none" stroke={R.paper} strokeWidth={4} /><rect x={1530} y={760} width={70} height={110} rx={14} fill="none" stroke={R.paper} strokeWidth={4} />
            </g>
            {wire > 0 ? <path d={`M1090,560 C${lerp(1150, 1250, wire)},${560 + droop * 120} ${lerp(1150, 1320, wire)},${lerp(520, 760, droop)} ${lerp(1100, 1400, wire)},${lerp(570, 820, droop)}`} fill="none" stroke={R.decide} strokeWidth={4} strokeDasharray="10 8" /> : null}
            {droop > 0.8 ? <text x={1180} y={930} fill={R.bad} fontFamily={FONT} fontWeight={700} fontSize={30}>no pin to join</text> : null}
          </Svg>
          <Tx x={1490} y={890} at="3.64s" center s={26} w={600} c={R.dim} width={400}>home robot</Tx>
        </>
      ) : (
        <>
          {/* what the robot's camera sees */}
          <div style={{position: 'absolute', left: lerp(0, 380, shrink), top: lerp(0, 420, shrink), width: 1920, height: 1080, transform: `scale(${lerp(1, 0.26, shrink)})`, transformOrigin: '0 0'}}>
            <Fx x={0} y={0} w={1920} h={1080} effects={fxOn && tvAmt > 0.001 ? [thermalVision({amount: clamp01(tvAmt)})] : []}>
              <div style={{position: 'absolute', inset: 0, background: '#1e1e1e'}} />
              <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
                <rect x={0} y={0} width={1920} height={640} fill="#262626" />
                <rect x={0} y={640} width={1920} height={440} fill="#3a3a3a" />
                <rect x={0} y={630} width={1920} height={24} fill="#444444" />
                {/* hob: hottest */}
                <rect x={1050} y={600} width={520} height={40} rx={10} fill="#4a4a4a" />
                <ellipse cx={1180} cy={610} rx={110} ry={22} fill="#fbfbfb" />
                <ellipse cx={1440} cy={610} rx={90} ry={18} fill="#cfcfcf" />
                {/* kettle: hot */}
                <path d="M300,630 L320,380 Q330,340 380,340 L560,340 Q610,340 620,380 L640,630 Z" fill="#c4c4c4" />
                <path d="M640,420 Q720,430 720,500 Q720,580 640,590" fill="none" stroke="#b0b0b0" strokeWidth={22} />
                <rect x={410} y={310} width={120} height={36} rx={14} fill="#bdbdbd" />
                {/* window and cupboards: cool */}
                <rect x={760} y={120} width={360} height={300} rx={10} fill="#303030" />
                <rect x={1300} y={110} width={420} height={330} rx={10} fill="#2c2c2c" />
              </svg>
            </Fx>
          </div>
          {shrink < 0.5 ? (
            <div style={{opacity: 1 - shrink * 2}}>
              {[[470, 200, '98 °C', 'kettle'], [1180, 440, '180 °C', 'hob'], [960, 880, '21 °C', 'counter']].map(([x, y, v, n]) => (
                <div key={n as string} style={{position: 'absolute', left: (x as number) - 130, top: y as number, width: 260, textAlign: 'center', padding: '8px 0', borderRadius: 12, background: rgba('#000', 0.7), border: `2px solid ${rgba(C.text, 0.6)}`}}>
                  <div style={{...txt(40, 700, C.text, true)}}>{v}</div><div style={{...txt(22, 600, R.dim)}}>{n}</div>
                </div>
              ))}
              {S.on('29.28s') ? <div style={{position: 'absolute', left: 1440, top: 860, width: 340, padding: '14px 0', textAlign: 'center', borderRadius: 12, background: rgba('#000', 0.75), border: `2px solid ${R.bad}`, opacity: S.lin('29.28s', 8), ...txt(44, 700, R.bad, true)}}>harm: —</div> : null}
            </div>
          ) : null}
          {shrink > 0 ? (
            <>
              <div style={{position: 'absolute', left: 370, top: 410, width: 1920 * 0.26 + 20, height: 1080 * 0.26 + 20, borderRadius: 14, border: `5px solid ${R.read}`, opacity: shrink}} />
              <Svg>
                <g opacity={shrink}>
                  <line x1={900} y1={560} x2={1280} y2={560} stroke={R.read} strokeWidth={5} />
                  <polygon points="1300,560 1276,548 1276,572" fill={R.read} />
                  <ChipG x={1420} y={560} w={190} h={140} pins={5} lit={S.on('33.84s') ? S.lin('33.84s', 8) : 0.1} />
                </g>
              </Svg>
              <Tx x={630} y={360} at="32.12s" center s={30} w={700} c={R.read} width={600}>what its sensors tell it</Tx>
              <Tx x={1420} y={360} at="33.84s" center s={30} w={700} c={R.decide} width={600}>what its program decides</Tx>
              <Pill x={630} y={760} at="36.40s" c={R.read} s={38} solid>sensing</Pill>
              <Pill x={1420} y={760} at="37.32s" c={R.decide} s={38} solid>control</Pill>
            </>
          ) : null}
        </>
      )}
    </>
  );
};

// ------------------------------------------------------------------ S3-4 · the loop with a body
const DEF = [
  {k: '5.72s', t: 'a ', u: 'reprogrammable', e: ', '},
  {k: '6.88s', t: '', u: 'multi-functional', e: ' '},
  {k: '7.68s', t: '', u: 'manipulator', e: ', '},
  {k: '8.76s', t: 'designed to move material, '},
  {k: '10.48s', t: 'parts, tools or specialised devices '},
  {k: '13.12s', t: 'through variable programmed motions, '},
  {k: '15.28s', t: 'for a variety of tasks.'},
];
export const F16: React.FC = () => {
  const S = useS();
  const fold = S.on('17.44s') ? S.ease('17.44s', 16) : 0;
  const body = S.on('36.72s') ? S.ease('36.72s', 22) : 0;
  const LX = lerp(960, 1590, body), LY = lerp(570, 300, body), LK = lerp(1, 0.42, body);
  const g = loopGeo(960, 570, 1);
  const showB = (k: string) => (S.on(k) ? S.ease(k, 12) : 0);
  // the vacuum: drives across the room, its cone finds the chair leg; then into the new room
  const room = {x: 160, y: 380, w: 1120, h: 600};
  const drive = S.on('38.96s') ? S.ease('38.96s', 50) : 0;
  const into = S.on('46.56s') ? S.ease('46.56s', 22) : 0;
  const away = S.on('47.20s') ? S.ease('47.20s', 18) : 0;
  let vx = lerp(380, 900, drive), vy = lerp(860, 620, drive), va = -25;
  if (S.on('41.04s')) va = lerp(-25, 10, S.ease('41.04s', 18));
  if (into > 0) { vx = lerp(900, 1480, into); vy = lerp(620, 760, into); va = lerp(10, 15, into); }
  if (away > 0) va = lerp(15, -160, away);
  const seen = S.on('42.68s');
  const wheel = S.on('38.40s') ? S.f * 0.6 : 0;
  const newRoom = S.on('44.96s') ? S.lin('44.96s', 12) : 0;
  const mapped = S.on('46.56s') ? S.lin('46.56s', 40) : 0;
  const retPulse = S.on('42.68s') ? Math.sin(Math.PI * S.lin('42.68s', 16)) : 0;
  return (
    <>
      <H color={C.blue} at="0.10s">A robot: the loop with a body</H>
      <Notes items={[{t: 'illustration', at: '36.72s'}]} />
      {/* the definition, then folded to one line */}
      <div style={{position: 'absolute', left: 140, top: lerp(250, 230, fold), width: 1640, height: lerp(420, 70, fold), borderRadius: 20, background: rgba(R.paper, 0.06), border: `2px solid ${rgba(R.paper, 0.4)}`, opacity: S.lin('0.24s', 10) * (1 - body), overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 36, top: lerp(26, 16, fold), ...txt(lerp(30, 26, fold), 700, R.dim)}}>Robot Institute of America, 1979{fold > 0.5 ? <span style={{color: C.text, fontWeight: 500}}>: “a reprogrammable, multi-functional manipulator …”</span> : null}</div>
        <div style={{position: 'absolute', left: 36, top: 90, width: 1560, opacity: 1 - fold * 2, ...txt(44, 600, C.text), whiteSpace: 'normal', lineHeight: 1.45}}>
          “{DEF.map((d, i) => S.on(d.k) ? (
            <span key={i} style={{opacity: S.lin(d.k, 8)}}>{d.t}{d.u ? <span style={{color: R.act, textDecoration: 'underline', textDecorationThickness: 4, textUnderlineOffset: 8}}>{d.u}</span> : null}{d.e || ''}</span>
          ) : null)}{S.on('16.16s') ? '”' : ''}
        </div>
      </div>
      {/* the Loop with a robot's labels */}
      {S.on('19.44s') ? (
        <Svg>
          <g opacity={S.lin('19.44s', 10)} transform={`translate(${LX},${LY}) scale(${LK}) translate(-960,-570)`}>
            <Loop cx={960} cy={570} k={1} labels={['sensors', 'controller', 'actuators']} ls={38} mem={false} clock={false}
              show={[showB('20.68s'), showB('21.60s'), showB('22.60s')]} lit={[S.on('20.68s') ? 0.6 : 0, S.on('21.60s') ? 0.6 : 0, S.on('22.60s') ? 0.6 : 0]}
              fwd={[S.on('25.68s') ? S.ease('25.68s', 12) : 0, S.on('27.68s') ? S.ease('27.68s', 12) : 0]} ret={S.on('31.68s') ? S.ease('31.68s', 14) : 0} retPulse={retPulse}
              power={S.on('23.68s') ? S.ease('23.68s', 14) * (1 - body) : 0} powerLines={S.on('29.84s') ? S.ease('29.84s', 12) : 0} />
            {S.on('25.68s') && body < 0.5 ? <text x={(g.r.x + g.d.x) / 2 - 60} y={(g.r.y + g.d.y) / 2 - 20} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28} opacity={S.lin('25.68s', 8) * (1 - body * 2)}>feed</text> : null}
            {S.on('27.68s') && body < 0.5 ? <text x={(g.d.x + g.a.x) / 2 + 60} y={(g.d.y + g.a.y) / 2 - 20} textAnchor="middle" fill={C.text} fontFamily={FONT} fontWeight={700} fontSize={28} opacity={S.lin('27.68s', 8) * (1 - body * 2)}>drive</text> : null}
          </g>
        </Svg>
      ) : null}
      <Tx x={960} y={960} at="31.68s" out="36.72s" center s={34} w={700} c={C.text} width={1400}>the same read, decide, act loop</Tx>
      {/* the room seen from above, with the vacuum */}
      {body > 0 ? (
        <Svg>
          <g opacity={body}>
            <rect x={room.x} y={room.y} width={room.w} height={room.h} fill={rgba(R.paper, 0.04)} stroke={R.paper} strokeWidth={5} />
            <line x1={room.x + room.w} y1={640} x2={room.x + room.w} y2={800} stroke={C.bg} strokeWidth={8} />
            <rect x={220} y={420} width={360} height={130} rx={20} fill={rgba(R.paper, 0.1)} stroke={R.paper} strokeWidth={3} />
            <text x={400} y={495} textAnchor="middle" fill={R.dim} fontFamily={FONT} fontWeight={600} fontSize={24}>sofa</text>
            <ellipse cx={560} cy={800} rx={170} ry={90} fill="none" stroke={rgba(R.paper, 0.35)} strokeWidth={3} />
            {/* the chair: one leg the cone has not yet seen */}
            <rect x={1010} y={420} width={140} height={140} rx={10} fill="none" stroke={rgba(R.paper, 0.4)} strokeWidth={2} strokeDasharray="8 6" />
            {[[1020, 430], [1140, 430], [1020, 550], [1140, 550]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={i === 2 && seen ? R.bad : R.paper} />)}
            {/* the room beyond the door: unmapped, then mapped */}
            {newRoom > 0 ? (
              <g opacity={newRoom}>
                <rect x={1280} y={560} width={500} height={420} fill="none" stroke={R.paper} strokeWidth={4} strokeDasharray="14 12" opacity={0.6} />
                {mapped > 0 ? <path d={`M1280,560 L1780,560 L1780,980 L1280,980`} fill="none" stroke={R.geo} strokeWidth={5} strokeDasharray={`${1340 * mapped} 1340`} /> : null}
                {S.on('47.20s') ? <rect x={1620} y={820} width={70} height={70} rx={6} fill={rgba(R.bad, 0.3)} stroke={R.bad} strokeWidth={3} opacity={S.lin('47.20s', 6)} /> : null}
              </g>
            ) : null}
            {/* the vacuum */}
            <g transform={`translate(${vx},${vy}) rotate(${va})`}>
              <path d="M40,-30 L260,-120 L260,120 L40,30 Z" fill={rgba(R.read, seen ? 0.35 : 0.18)} stroke={rgba(R.read, 0.7)} strokeWidth={2} />
              <circle r={64} fill={C.panel} stroke={R.paper} strokeWidth={4} />
              <rect x={-26} y={-18} width={44} height={36} rx={6} fill={rgba(R.decide, 0.4)} stroke={R.decide} strokeWidth={3} />
              {[-1, 1].map(sd => <g key={sd}><rect x={-22} y={sd * 52 - 9} width={44} height={18} rx={5} fill={R.act} /><line x1={-22 + ((wheel * 6) % 44)} y1={sd * 52 - 9} x2={-22 + ((wheel * 6) % 44)} y2={sd * 52 + 9} stroke={C.bg} strokeWidth={3} /></g>)}
              <circle cx={50} cy={0} r={9} fill={R.read} />
            </g>
          </g>
        </Svg>
      ) : null}
      {body > 0.5 ? (
        <div style={{position: 'absolute', left: vx - 120, top: vy + 80, width: 240, textAlign: 'center'}}>
          <span style={{padding: '4px 14px', borderRadius: 10, background: rgba('#000', 0.75), border: `2px solid ${seen && !S.on('44.96s') ? R.bad : R.read}`, ...txt(28, 700, seen && !S.on('44.96s') ? R.bad : R.read, true)}}>{seen && !S.on('44.96s') ? 'obstacle' : 'clear'}</span>
        </div>
      ) : null}
      <Tx x={1530} y={500} at="44.96s" center s={28} w={600} c={R.dim} width={500}>a room it has never seen</Tx>
      <Pill x={1640} y={925} at="49.20s" c={R.read} s={30}>not in its program</Pill>
    </>
  );
};
void Cross; void Cap; void MONO;
