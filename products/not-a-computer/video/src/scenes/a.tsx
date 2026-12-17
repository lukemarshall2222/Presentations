// Chapters 0 and 1: cold open; built for one job.
import React, {useContext} from 'react';
import {Freeze, useCurrentFrame, interpolate, Easing} from 'remotion';
import {getLength, getPointAtLength, getTangentAtLength} from '@remotion/paths';
import {lightLeak} from '@remotion/effects/light-leak';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS, FrameCtx, CL} from '../kit';
import {Foot} from '../lib';
import {P, DeviceRow, lerp, Illus, Fx, Device, BoardIcon, Chip, Mark, pulsePath, clamp01} from '../motifs';

// ---------------------------------------------------------------- S0001 Software that isn't a computer
/** Animation S0-1: the device row; an x-ray bar (duotone) sweeps across and shows the chip in each
    device; a desktop tower rolls onto the end of the shelf and the bar shows its crowded board. */
export const S0001: React.FC = () => {
  const S = useS();
  // one slow pass: it is still moving when the tower rolls in, so the tower is x-rayed too
  const sweep = S.lin('xray', S.at('tower', 60) - S.at('xray'));
  const barX = S.on('xray') ? lerp(-320, 1940, sweep) : -999;
  const tower = S.sp('tower');
  return (
    <>
      <In at="shelf" x={0} y={0} w={1920} h={1080} from="fade">
        <DeviceRow y={330} barX={barX} barW={300} blink={S.f} tower={S.on('tower') ? tower : 0} />
      </In>
      <In at="tower" d={8} x={1560} y={250} w={360}><T s={24} w={700} c={C.dim} center>computer: general-purpose</T></In>
      {S.on('xray') ? <Illus x={90} y={600} t="x-ray view: illustration" at="xray" /> : null}
      <In at="q" x={0} y={700} w={1920}>
        <T s={64} w={800} c={C.text} center>So what are <span style={{color: P.cu}}>these</span>?</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0002 It depends who you ask
/** A server rack with rows of blinking lights. */
const Rack: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={260} height={420}>
    <rect x={0} y={0} width={260} height={420} rx={14} fill={P.hwFill} stroke={P.hw} strokeWidth={4} />
    {Array.from({length: 8}, (_, r) => (
      <g key={r}>
        <rect x={18} y={18 + r * 50} width={224} height={38} rx={6} fill={rgba('#ffffff', 0.05)} stroke={rgba(P.hw, 0.6)} strokeWidth={2} />
        {[0, 1, 2, 3].map(k => <circle key={k} cx={200 + k * 0 - k * 14} cy={37 + r * 50} r={4.5} fill={(Math.floor(f / 7) + r * 3 + k * 5) % 4 === 0 ? P.ok : rgba(P.ok, 0.25)} />)}
        <rect x={32} y={32 + r * 50} width={90} height={10} rx={4} fill={rgba(P.hw, 0.5)} />
      </g>
    ))}
  </svg>
);
/** A phone outline. */
const Phone: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg style={{position: 'absolute', left: x - 60, top: y - 105, overflow: 'visible'}} width={120} height={210}>
    <rect x={4} y={4} width={112} height={202} rx={20} fill={C.bg} stroke={P.you} strokeWidth={5} />
    <rect x={16} y={26} width={88} height={150} rx={6} fill={rgba(C.blue, 0.25)} />
    <circle cx={60} cy={190} r={6} fill={P.you} />
  </svg>
);
/** Animation S0-2: split screen, two worlds with their own slow camera; the phone sits on the seam and
    is pulled each way; the seam opens on the definition; the title card gets one light leak. */
export const S0002: React.FC = () => {
  const S = useS();
  const open = S.ease('def', 28);
  const pL = S.ease('left', 24), pR = S.ease('right', 24), pS = S.ease('seam', 20);
  const phoneX = 960 - 280 * pL + 480 * pR - 200 * pS;
  const camL = 1 + 0.06 * (S.f / S.dur), camR = 1.06 - 0.06 * (S.f / S.dur);
  const leak = S.lin('title', 48);
  const halfStyle = (side: 'l' | 'r'): React.CSSProperties => ({
    position: 'absolute', top: 0, height: 1080, width: 960, left: side === 'l' ? 0 : 960, overflow: 'hidden',
    transform: `translateX(${(side === 'l' ? -1 : 1) * 980 * open}px)`, background: side === 'l' ? rgba('#0f1a3a', 0.6) : rgba('#0c2420', 0.5),
  });
  return (
    <>
      {open < 1 ? (
        <In at="split" x={0} y={0} w={1920} h={1080} from="fade">
          <div style={halfStyle('l')}>
            <div style={{position: 'absolute', inset: 0, transform: `scale(${camL})`, transformOrigin: '50% 55%'}}>
              <Rack x={350} y={360} f={S.f} />
              <T s={34} w={800} c={P.you} center style={{position: 'absolute', left: 0, width: 960, top: 820}}>server developer</T>
            </div>
          </div>
          <div style={halfStyle('r')}>
            <div style={{position: 'absolute', inset: 0, transform: `scale(${camR})`, transformOrigin: '50% 55%'}}>
              <BoardIcon x={300} y={470} w={360} h={220} label="8-bit" />
              {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 340 + i * 40, top: 650, width: 18, height: 18, borderRadius: 9, background: (Math.floor(S.f / 15) + i) % 3 === 0 ? C.red : rgba(C.red, 0.3)}} />)}
              <T s={34} w={800} c={P.you} center style={{position: 'absolute', left: 0, width: 960, top: 820}}>8-bit developer</T>
            </div>
          </div>
          <div style={{position: 'absolute', left: 958, top: 0, width: 4, height: 1080, background: rgba(P.you, 0.5), transform: `scaleY(${1 - open})`}} />
          {S.on('left') ? <div style={{position: 'absolute', left: 120 - 980 * open, top: 280, opacity: S.lin('left', 12) * (1 - pS * 0.5)}}><T s={40} w={800} c={P.cu}>“embedded”</T></div> : null}
          {S.on('right') ? <div style={{position: 'absolute', left: 1180 + 980 * open, top: 280, width: 620, opacity: S.lin('right', 12) * (1 - pS * 0.5)}}><T s={36} w={800} c={P.cu}>“has an operating system: hardly embedded”</T></div> : null}
          <div style={{opacity: 1 - open}}><Phone x={phoneX} y={620} /></div>
          {S.on('seam') ? <div style={{position: 'absolute', left: 760, width: 400, top: 750, opacity: S.lin('seam', 12) * (1 - open)}}><T s={28} w={700} c={C.dim} center>no agreement</T></div> : null}
        </In>
      ) : null}
      {S.on('def') ? (
        <div style={{position: 'absolute', left: 210, width: 1500, top: lerp(470, 300, S.ease('title', 24)), opacity: S.lin('def', 16, 10), textAlign: 'center'}}>
          <T s={54} w={700} lh={1.3} center>An embedded system is a computerized system that is <span style={{color: P.sw, fontWeight: 800}}>purpose-built</span> for its application.</T>
        </div>
      ) : null}
      {S.on('title') ? (
        <>
          <div style={{position: 'absolute', left: 310, top: 540, width: 1300, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('title', 14)}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 150, color: C.text, whiteSpace: 'nowrap'}}>Not a <span style={{color: P.cu}}>Computer</span></div>
          </div>
          {leak > 0 && leak < 1 ? (
            <Fx x={110} y={440} w={1700} h={500} style={{opacity: 0.6 * Math.sin(Math.PI * leak), mixBlendMode: 'screen', WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)', maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)'}} effects={[lightLeak({progress: leak, seed: 4, hueShift: 0})]}>
              <div style={{position: 'absolute', inset: 0}} />
            </Fx>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Less of everything the job doesn't need
type Layer = {k: string; keep: boolean; draw: (o: number) => React.ReactNode};
const LAYERS: Layer[] = [
  {k: 'board', keep: true, draw: () => <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#1d3a33', border: `4px solid ${P.hw}`}} />},
  {k: 'ports', keep: false, draw: () => <>{[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: 20, top: 40 + i * 60, width: 60, height: 36, borderRadius: 6, background: '#5a6688', border: `3px solid ${P.you}`}} />)}<Lbl t="ports" x={10} y={0} /></>},
  {k: 'cards', keep: false, draw: () => <>{[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 130 + i * 140, top: 230, width: 110, height: 120, borderRadius: 8, background: '#3b4f86', border: `3px solid ${C.blue}`}} />)}<Lbl t="expansion cards" x={130} y={196} /></>},
  {k: 'mem', keep: false, draw: () => <>{[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 380 + i * 32, top: 40, width: 20, height: 170, borderRadius: 4, background: '#2f6a5e', border: `2px solid ${C.teal}`}} />)}<Lbl t="memory" x={370} y={6} /></>},
  {k: 'cpu', keep: true, draw: () => <Chip x={190} y={60} s={110} pins={6} label="CPU" />},
];
const Lbl: React.FC<{t: string; x: number; y: number}> = ({t, x, y}) => <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.text, whiteSpace: 'nowrap', textShadow: '0 2px 6px #000'}}>{t}</div>;
/** Animation S1-1: the motherboard as a CSS 3D exploded view, orbiting; a job card arrives and the
    parts the job does not need fall away; what is left collapses to a small board with three tags. */
export const S0101: React.FC = () => {
  const S = useS();
  const ex = S.ease('explode', 30) * (1 - S.ease('job', 30, 40));
  const fall = S.ease('job', 26, 10);
  const orbit = interpolate(S.f, [0, S.at('clock')], [-38, -13], CL);
  const gone3d = S.lin('clock', 14);
  const boardIn = S.sp('clock');
  return (
    <>
      <H color={P.hw}>Less of everything the job doesn't need</H>
      {gone3d < 1 ? (
        <div style={{position: 'absolute', left: 200, top: 430, width: 600, height: 440, perspective: 1700, opacity: 1 - gone3d}}>
          <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(56deg) rotateZ(${orbit}deg) scale(${1 - 0.4 * S.ease('job', 30, 40)})`}}>
            {LAYERS.map((L, i) => {
              const gone = !L.keep ? fall : 0;
              return (
                <div key={L.k} style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `translateZ(${i * 72 * ex - gone * 260}px)`, opacity: 1 - gone, filter: !L.keep && fall > 0 ? `grayscale(${Math.min(1, fall * 3)})` : undefined}}>
                  {L.draw(1)}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
      <In at="explode" d={20} x={130} y={900} w={760} out="job"><T s={28} w={600} c={C.dim} center>a general-purpose computer: a little of everything</T></In>
      <In at="job" x={1100} y={280} w={560} from="down" out="clock">
        <div style={{borderRadius: 18, background: '#f4f6fb', padding: '22px 30px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', borderTop: `10px solid ${P.cu}`}}>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 22, color: '#59607a', letterSpacing: 3}}>THE JOB</div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#1a2140'}}>heat food for a set time</div>
        </div>
      </In>
      {!S.on('clock') ? <Illus x={1100} y={440} t="for example" at="job" /> : null}
      {S.on('clock') ? (
        <div style={{opacity: Math.min(1, boardIn * 1.5), transform: `scale(${0.7 + 0.3 * boardIn})`, transformOrigin: '400px 560px'}}>
          <BoardIcon x={250} y={450} w={300} h={200} label="MCU" />
          <T s={26} w={700} c={C.dim} center style={{position: 'absolute', left: 200, width: 400, top: 670}}>what the job needs</T>
        </div>
      ) : null}
      <Svg>
        <Arrow x1={560} y1={500} x2={830} y2={330} at="clock" d={6} color={P.hw} w={4} />
        <Arrow x1={560} y1={550} x2={830} y2={560} at="mem" color={P.hw} w={4} />
        <Arrow x1={560} y1={600} x2={830} y2={790} at="pins" color={P.hw} w={4} />
      </Svg>
      <In at="clock" d={10} x={860} y={260} w={960} h={150}><SlowTag /></In>
      <In at="mem" x={860} y={490} w={960} h={150}><MemTag /></In>
      <In at="pins" x={860} y={720} w={960} h={150}><PinTag /></In>
    </>
  );
};
const tagBox: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 34, height: '100%', boxSizing: 'border-box', padding: '0 30px', borderRadius: 20, background: rgba(P.hw, 0.1), border: `2px solid ${rgba(P.hw, 0.55)}`};
const SlowTag: React.FC = () => {
  const S = useS();
  const a = lerp(60, -50, S.ease('clock', 30, 14));
  return (
    <div style={tagBox}>
      <svg width={110} height={110}>
        <circle cx={55} cy={60} r={46} fill="none" stroke={P.time} strokeWidth={6} />
        <line x1={55} y1={60} x2={55 + 38 * Math.sin(a * Math.PI / 180)} y2={60 - 38 * Math.cos(a * Math.PI / 180)} stroke={P.time} strokeWidth={6} strokeLinecap="round" />
        <circle cx={55} cy={60} r={6} fill={P.time} />
      </svg>
      <svg width={60} height={100}><rect x={10} y={14} width={40} height={80} rx={6} fill="none" stroke={P.ok} strokeWidth={5} /><rect x={22} y={6} width={16} height={8} fill={P.ok} /><rect x={16} y={50} width={28} height={38} rx={3} fill={P.ok} /></svg>
      <T s={38} w={700}>slower, <span style={{color: P.ok}}>to save battery</span></T>
    </div>
  );
};
const MemTag: React.FC = () => {
  const S = useS();
  const w = lerp(420, 150, S.ease('mem', 24, 10));
  return (
    <div style={tagBox}>
      <div style={{width: 430, height: 34, borderRadius: 17, border: `3px solid ${rgba(C.teal, 0.5)}`, position: 'relative'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: w, borderRadius: 17, background: C.teal}} />
      </div>
      <svg width={70} height={70}><circle cx={35} cy={35} r={28} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={5} /><text x={35} y={47} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={34}>$</text></svg>
      <T s={34} w={700}>less memory, <span style={{color: C.gold}}>cheaper to make</span></T>
    </div>
  );
};
const PinTag: React.FC = () => {
  const S = useS();
  const gaps = [2, 5, 6, 9];
  return (
    <div style={tagBox}>
      <svg width={360} height={80}>
        <rect x={0} y={30} width={360} height={46} rx={8} fill={P.hwFill} stroke={P.hw} strokeWidth={3} />
        {Array.from({length: 12}, (_, i) => {
          const miss = gaps.includes(i);
          const o = miss ? 1 - S.lin('pins', 10, 8 + i) : 1;
          return miss ? <rect key={i} x={12 + i * 29} y={2} width={16} height={28} fill="none" stroke={rgba(P.cu, 0.6 * (1 - o) + 0.0)} strokeDasharray="4 4" strokeWidth={2} /> : <rect key={i} x={12 + i * 29} y={2} width={16} height={28} fill={P.cu} />;
        })}
        {gaps.map(i => <rect key={'g' + i} x={12 + i * 29} y={2} width={16} height={28} fill={P.cu} opacity={1 - S.lin('pins', 10, 8 + i)} />)}
      </svg>
      <T s={34} w={700} lh={1.15}>only some speeds,<br /><span style={{color: P.cu}}>only some peripherals</span></T>
    </div>
  );
};

// ---------------------------------------------------------------- S0102 The software has limits too
const PULSES: [number, number][] = [[60, 70], [220, 120], [420, 50], [540, 160], [780, 70], [920, 110], [1110, 60]];
const RUN_W = 1260;
/** Animation S1-2: three identical pulse trains merge under mix-blend-mode: difference and go black;
    one stretched pulse lights a gold sliver, then is undone. Then a deadline window and three responses. */
export const S0102: React.FC = () => {
  const S = useS();
  const merge = S.ease('blend', 26);
  // the comparison stretch: grows, holds, then is undone, all before {rt}
  const stretch = S.on('blend') ? interpolate(S.f, [S.at('blend', 40), S.at('blend', 56), S.at('rt', -40), S.at('rt', -24)], [0, 1, 1, 0], CL) : 0;
  const alt = PULSES.map(([a, b], i) => (i === 3 ? [a, b + 70 * stretch] : [a, b]) as [number, number]);
  const X0 = 360, rowY = [290, 400, 510], H0 = 80;
  const yOf = (i: number) => lerp(rowY[i], rowY[1], merge);
  const trace = (p: [number, number][], c: string, w = 6) => <path d={pulsePath(RUN_W, H0, 6, p)} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" />;
  const black = merge >= 0.999;
  return (
    <>
      <H color={P.time}>The software has limits too</H>
      <In at="det" x={100} y={262} w={240}><T s={30} w={800} c={P.time}>deterministic</T></In>
      {S.on('det') ? (
        <div style={{position: 'absolute', left: X0, top: 0, width: RUN_W, height: 600, isolation: 'isolate', opacity: S.lin('det', 12)}}>
          {/* run 1: normal; runs 2 and 3 overlap exactly, so together they are one layer, blended by difference */}
          <svg width={RUN_W} height={H0 + 10} style={{position: 'absolute', left: 0, top: yOf(0), overflow: 'visible'}}>{trace(PULSES, P.time)}</svg>
          <svg width={RUN_W} height={H0 + 10} style={{position: 'absolute', left: 0, top: yOf(1), overflow: 'visible', mixBlendMode: black ? 'difference' : 'normal'}}>{trace(alt, P.time)}</svg>
          {!black ? <svg width={RUN_W} height={H0 + 10} style={{position: 'absolute', left: 0, top: yOf(2), overflow: 'visible'}}>{trace(PULSES, P.time)}</svg> : null}
        </div>
      ) : null}
      {['run 1', 'run 2', 'run 3'].map((t, i) => S.on('det') ? <div key={t} style={{position: 'absolute', left: 230, top: yOf(i) + 10, opacity: (1 - merge) * S.lin('det', 12, i * 4), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>{t}</div> : null)}
      <In at="blend" d={28} x={360} y={500} w={1260}><T s={32} w={700} c={C.text} center>no difference: <span style={{color: P.time}}>the same each time</span></T></In>
      {stretch > 0.05 ? <div style={{position: 'absolute', left: X0 + 540 + 160 - 10, top: 330, opacity: stretch}}><T s={24} w={700} c={P.time}>run 2 stretched, for comparison</T></div> : null}
      {/* real-time */}
      <In at="rt" x={100} y={660} w={240}><T s={30} w={800} c={P.bad}>real-time</T></In>
      <RealTime />
    </>
  );
};
const RealTime: React.FC = () => {
  const S = useS();
  if (!S.on('rt')) return null;
  const Y = 840, ev = 400, w0 = 520, w1 = 1080;
  const win = S.ease('rt', 20, 10);
  const block = (cue: string, x: number, c: string, label: string, ok: boolean, dy = 0) => {
    if (!S.on(cue)) return null;
    const p = S.sp(cue);
    return (
      <g>
        <rect x={x - 30} y={lerp(660, Y - 84, p)} width={60} height={74} rx={10} fill={rgba(c, 0.85)} />
        <text x={x} y={Y + 62 + dy} textAnchor="middle" fill={c} fontFamily={FONT} fontWeight={800} fontSize={32} opacity={S.lin(cue, 10, 8)}>{ok ? '✓ ' : '✗ '}{label}</text>
      </g>
    );
  };
  return (
    <Svg>
      <line x1={360} y1={Y} x2={1700} y2={Y} stroke={C.line} strokeWidth={5} strokeLinecap="round" />
      <rect x={w0} y={Y - 110} width={(w1 - w0) * win} height={110} fill={rgba(P.time, 0.13)} stroke={rgba(P.time, 0.8)} strokeWidth={3} />
      {win > 0.5 ? <text x={w1 - 10} y={Y - 120} textAnchor="end" fill={P.time} fontFamily={FONT} fontWeight={800} fontSize={30}>deadline window</text> : null}
      <line x1={ev} y1={Y - 140} x2={ev} y2={Y - 8} stroke={P.bad} strokeWidth={6} />
      <polygon points={`${ev - 12},${Y - 24} ${ev + 12},${Y - 24} ${ev},${Y - 2}`} fill={P.bad} />
      <text x={ev} y={Y - 152} textAnchor="middle" fill={P.bad} fontFamily={FONT} fontWeight={800} fontSize={30}>event</text>
      {block('ok', 860, P.ok, 'fast enough', true)}
      {block('fast', 610, P.ok, 'earlier: nothing extra', true, 46)}
      {block('late', 1260, P.bad, 'late is wrong', false)}
    </Svg>
  );
};

// ---------------------------------------------------------------- S0103 When something breaks
const SWIM = 'M 160 450 C 420 350, 640 520, 900 430 S 1300 350, 1480 440 S 1640 480, 1700 440';
const SWIM_L = getLength(SWIM);
/** The heart monitor's trace. It takes its frame from useCurrentFrame, so <Freeze> holds it in the video;
    in stills (pinned frames) the parent passes the frame in. */
const EcgTrace: React.FC<{pinned?: number; fault: boolean}> = ({pinned, fault}) => {
  const live = useCurrentFrame();
  const f = pinned ?? live;
  const W = 560, mid = 150;
  const beat = (x: number) => `L${x},${mid} L${x + 14},${mid - 70} L${x + 28},${mid + 50} L${x + 40},${mid} `;
  let d = `M0,${mid} `;
  const off = (f * 4) % 140;
  for (let x = -off; x < W; x += 140) d += `L${x + 50},${mid} ` + beat(x + 50);
  d += `L${W},${mid}`;
  return (
    <svg width={W} height={260} style={{position: 'absolute', left: 0, top: 0}}>
      <clipPath id="ecgc"><rect x={0} y={0} width={W} height={260} /></clipPath>
      <path d={d} fill="none" stroke={fault ? rgba(P.ok, 0.25) : P.ok} strokeWidth={5} strokeLinejoin="round" clipPath="url(#ecgc)" />
    </svg>
  );
};
/** Animation S1-3: the whale swims along a path (getPointAtLength / getTangentAtLength), one tag module
    fails and the rest dim; the heart monitor fails quietly under <Freeze>, then fails loudly. */
export const S0103: React.FC = () => {
  const S = useS();
  const pinnedCtx = useContext(FrameCtx);
  const swimT = clamp01((S.f - S.at('whale')) / (S.dur - S.at('whale')));
  const pt = getPointAtLength(SWIM, SWIM_L * swimT);
  const tg = getTangentAtLength(SWIM, SWIM_L * swimT);
  const ang = Math.atan2(tg.y, tg.x) * 180 / Math.PI;
  const failed = S.on('fail');
  const frozen = S.on('quiet', 14) && !S.on('loud');
  const fz = S.at('quiet', 14);
  const tf = frozen ? fz : S.f;
  const loud = S.lin('loud', 10);
  const alarm = S.on('loud') ? (Math.sin((S.f - S.at('loud')) / 5) > 0 && S.f - S.at('loud') < 60 ? 1 : 0.3) : 0;
  return (
    <>
      <H color={P.bad}>When something breaks</H>
      <In at="whale" x={0} y={0} w={1920} h={1080} from="fade">
        <Svg><path d={SWIM} fill="none" stroke={rgba(C.blue, 0.25)} strokeWidth={3} strokeDasharray="10 14" /></Svg>
        <div style={{position: 'absolute', left: pt.x - 110, top: pt.y - 80, width: 220, height: 160, transform: `rotate(${ang}deg) scaleX(-1.25) scaleY(1.25)`}}>
          <Device kind="whale" x={0} y={0} />
        </div>
        {/* the tag's four modules, riding above the whale */}
        <div style={{position: 'absolute', left: pt.x - 70, top: pt.y - 160, display: 'flex', gap: 10, padding: '8px 12px', borderRadius: 12, background: rgba(P.hwFill, 0.9), border: `2px solid ${P.hw}`}}>
          {[0, 1, 2, 3].map(i => {
            const dead = failed && i === 1;
            const on = (Math.floor(S.f / 10) + i) % 2 === 0;
            return <div key={i} style={{width: 20, height: 20, borderRadius: 10, background: dead ? P.bad : on ? (failed ? rgba(P.ok, 0.55) : P.ok) : rgba(P.ok, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 800, color: C.bg, fontFamily: FONT}}>{dead ? '✗' : ''}</div>;
          })}
        </div>
      </In>
      <In at="fail" d={10} x={900} y={650} w={900} out="cols"><T s={38} w={700} c={C.dim} lh={1.35}><span style={{color: P.bad}}>one sensor failed</span><br />graceful degradation: <span style={{color: P.ok}}>less, but still working</span></T></In>
      {/* satellite in the corner, one panel dark */}
      <In at="fail" d={14} x={1590} y={180} w={260} h={140} from="fade">
        <div style={{transform: 'scale(0.8)', transformOrigin: '0 0', position: 'relative'}}>
          <Device kind="satellite" x={0} y={0} />
          <div style={{position: 'absolute', left: 148, top: 62, width: 64, height: 36, background: rgba(C.bg, 0.85), border: `2px solid ${P.bad}`}} />
        </div>
      </In>
      {/* the heart monitor */}
      <In at="quiet" x={180} y={600} w={620} h={330}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: '#070b16', border: `4px solid ${P.you}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 30, top: 20}}>
            <Freeze frame={fz} active={frozen}><EcgTrace pinned={pinnedCtx !== null ? tf : undefined} fault={S.on('loud')} /></Freeze>
          </div>
          {S.on('loud') ? (
            <div style={{position: 'absolute', left: 20, right: 20, top: 110, padding: '16px 0', borderRadius: 12, background: P.bad, opacity: loud, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 36, color: '#fff'}}>LEAD FAULT: CHECK SENSOR</div>
          ) : null}
        </div>
        <div style={{position: 'absolute', right: -10, top: -26, width: 44, height: 44, borderRadius: 22, background: alarm ? rgba(P.bad, alarm) : rgba(P.bad, 0.15), boxShadow: alarm === 1 ? `0 0 30px ${P.bad}` : undefined}} />
      </In>
      {frozen ? <div style={{position: 'absolute', left: 180, top: 940, width: 620, opacity: S.lin('quiet', 10, 20)}}><T s={30} w={800} c={C.dim} center>failed quietly</T></div> : null}
      {S.on('loud') ? <div style={{position: 'absolute', left: 180, top: 940, width: 620, opacity: loud}}><T s={30} w={800} c={P.bad} center>stop, and say so</T></div> : null}
      <Illus x={590} y={560} t="illustration" at="loud" />
      <In at="cols" x={900} y={620} w={900} h={300}>
        <div style={{display: 'flex', gap: 24, height: '100%'}}>
          {[['nobody can reach it', 'keep going', P.ok], ['someone must know', 'stop loudly', P.bad]].map(([a, b, c]) => (
            <div key={a} style={{flex: 1, borderRadius: 20, border: `2px solid ${rgba(c, 0.6)}`, background: rgba(c, 0.08), padding: '30px 26px', boxSizing: 'border-box'}}>
              <T s={32} w={600} c={C.dim}>{a}</T>
              <T s={46} w={800} c={c} style={{marginTop: 14}}>→ {b}</T>
            </div>
          ))}
        </div>
      </In>
      <Foot at="cols" d={20} y={950} c={C.dim} s={28}>Different problems, not a backward field.</Foot>
    </>
  );
};
void Easing; void Mark;
