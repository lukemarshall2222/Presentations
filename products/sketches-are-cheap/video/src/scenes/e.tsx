// Chapters 8 and 9: interfaces and a logging module; hiding the state.
import React from 'react';
import {whiteNoise} from '@remotion/effects/white-noise';
import {waves} from '@remotion/effects/waves';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {starburst} from '@remotion/effects/starburst';
import {mirror} from '@remotion/effects/mirror';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS} from '../kit';
import {Code} from '../lib';
import {P, lerp, clamp01, Fx, Illus, Pad, Figure, Flag, Pill, DBox, Mark, Lock, Sticky} from '../motifs';

const txt = (s: number, w = 700, c: string = C.text): React.CSSProperties => ({fontFamily: FONT, fontSize: s, fontWeight: w, color: c});
const mono = (s: number, c: string = C.text, w = 700): React.CSSProperties => ({fontFamily: MONO, fontSize: s, fontWeight: w, color: c});

// ---------------------------------------------------------------- S0801 Init, and who calls it
/** A thumbnail of each of the four drawings, for the pads. */
export const MiniDiagram: React.FC<{k: number}> = ({k}) => {
  const b = (x: number, y: number, w: number, h: number, c: string) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={5} fill={rgba(c, 0.2)} stroke={c} strokeWidth={2.5} />;
  const l = (x1: number, y1: number, x2: number, y2: number) => <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={P.paper} strokeWidth={2} opacity={0.7} />;
  const parts = [
    [b(130, 85, 80, 60, P.sw), ...[[40, 60], [250, 60], [40, 150], [250, 150]].flatMap(([x, y]) => [l(170, 115, x + 25, y + 12), b(x, y, 50, 24, P.hw)])],
    [...[0, 1, 2].flatMap(c => [0, 1].map(r => b(36 + c * 96, 60 + r * 70, 76, 48, r ? P.sw : P.hw))), l(112, 84, 132, 84), l(208, 84, 228, 84), l(74, 108, 74, 130)],
    [b(140, 50, 60, 30, P.sw), l(170, 80, 90, 110), l(170, 80, 250, 110), b(60, 110, 60, 30, P.sw), b(220, 110, 60, 30, P.sw), l(90, 140, 70, 165), l(90, 140, 120, 165), b(40, 165, 50, 26, P.hw), b(100, 165, 50, 26, P.hw)],
    [b(40, 50, 260, 34, P.sw), b(40, 96, 120, 34, P.sw), b(180, 96, 120, 34, P.sw), b(40, 142, 260, 34, P.hw)],
  ][k];
  return <svg width={340} height={220} style={{position: 'absolute', left: 0, top: 0}}>{parts}</svg>;
};
const INIT_TREE: [string, number, number][] = [['Main', 860, 280], ['Display', 560, 430], ['Logging', 1160, 430], ['Rendering', 400, 580], ['Flash', 720, 580], ['Serial port', 1160, 580]];
const INIT_EDGES: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]];
/** Animation S8-1: init lights cascade top-down; two callers press the same init and the light just
    stays on; a box fills with white-noise static until init resets it; the four drawings fan out and
    three fold into the pad. */
export const S0801: React.FC = () => {
  const S = useS();
  const lit = (i: number) => S.on('cascade', 16 + [0, 1, 1, 2, 2, 2][i] * 18);
  const noise = S.on('reset') && !S.on('reset', 60) ? 1 : 0;
  const treeO = 1 - S.ease('keep', 16);
  const fan = S.ease('keep', 30, 10);
  const fold = S.ease('fold', 30);
  return (
    <>
      <H color={P.sw} sub="almost every module needs one">Init, and who calls it</H>
      {treeO > 0 ? (
        <div style={{opacity: treeO}}>
         <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(1.35)', transformOrigin: '880px 250px'}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {INIT_EDGES.map(([a, b]) => <path key={a + '-' + b} d={`M${INIT_TREE[a][1] + 100},${INIT_TREE[a][2] + 76} V${INIT_TREE[b][2] - 30} H${INIT_TREE[b][1] + 100} V${INIT_TREE[b][2]}`} stroke={rgba(C.slate, 0.7)} strokeWidth={3} fill="none" />)}
          </svg>
          {INIT_TREE.map(([t, x, y], i) => (
            <div key={t} style={{position: 'absolute', left: x, top: y}}>
              {i === 4 ? (
                <Fx x={0} y={0} w={200} h={76} effects={noise ? [whiteNoise({amount: 1, seed: S.f})] : []}><DBox id="x" r={[0, 0, 200, 76]} st={{t, c: noise ? P.bad : undefined}} /></Fx>
              ) : <DBox id="x" r={[0, 0, 200, 76]} st={{t}} />}
              <div style={{position: 'absolute', left: 206, top: 26, width: 22, height: 22, borderRadius: 11, background: lit(i) && !(i === 4 && noise) ? P.ok : rgba(P.ok, 0.15), boxShadow: lit(i) ? `0 0 16px ${P.ok}` : undefined}} />
              {lit(i) && i ? <div style={{position: 'absolute', left: 30, top: -26, ...mono(18, C.gold)}}>init()</div> : null}
            </div>
          ))}
          {S.on('twice') ? (
            <>
              <Svg><Arrow x1={560} y1={712} x2={750} y2={664} at="twice" color={C.gold} w={4} /><Arrow x1={1000} y1={712} x2={860} y2={664} at="twice" d={14} color={C.violet} w={4} /></Svg>
              <div style={{position: 'absolute', left: 420, top: 716, ...txt(22, 700, C.gold)}}>Display: init()</div>
              <div style={{position: 'absolute', left: 930, top: 716, ...txt(22, 700, C.violet)}}>Sensor: init()</div>
            </>
          ) : null}
         </div>
          {S.on('twice') ? <In at="twice" d={30} x={0} y={970} w={1920}><T s={34} w={800} c={P.ok} center>safe to call twice: the light just stays on</T></In> : null}
          {S.on('reset') ? <In at="reset" d={64} x={1290} y={830} w={600}><T s={32} w={800} c={P.ok}>init: back to a known good state</T></In> : null}
          {noise ? <div style={{position: 'absolute', left: 1290, top: 830, ...txt(32, 800, P.bad)}}>garbage state</div> : null}
        </div>
      ) : null}
      {S.on('keep') ? ['context', 'block', 'organigram', 'layering'].map((t, i) => {
        const stays = i === 1;
        const fx = lerp(960 - 170, 170 + i * 420, fan), fy = 520;
        const tx = stays ? lerp(fx, 760, fold) : lerp(fx, 1500, fold), ty = stays ? lerp(fy, 340, fold) : lerp(fy, 820, fold);
        const sc = stays ? lerp(1, 1.4, fold) : lerp(1, 0.2, fold);
        return (
          <div key={t} style={{position: 'absolute', left: tx, top: ty, width: 340, height: 260, transform: `rotate(${(i - 1.5) * 4 * (1 - fold)}deg) scale(${sc})`, transformOrigin: '0 0', opacity: stays ? 1 : 1 - fold * 0.8}}>
            <Pad x={0} y={0} w={340} h={220} />
            <MiniDiagram k={i} />
            <T s={30} w={800} center style={{position: 'absolute', top: 228, width: 340}}>{t}</T>
          </div>
        );
      }) : null}
      {S.on('fold') ? <In at="fold" d={20} x={0} y={940} w={1920}><T s={30} w={700} c={C.dim} center>keep whichever is most useful to the team (here, for example, the block diagram)</T></In> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0802 What logging must do
const MORSE = '·−·· −−− −−·'; // "LOG"
const PIPES = ['spare serial port', 'gone on the custom board: an LED or two', 'debug packet over the network', 'RAM buffer, read while stopped'];
/** Animation S8-2: a warning band and a stopwatch that lags; one LED blinking Morse; a flow of messages
    (waves) squeezing through a pipe that changes shape four times; three fittings for the requirements. */
export const S0802: React.FC = () => {
  const S = useS();
  const topO = 1 - S.ease('pipe', 16);
  const which = S.on('p4') ? 3 : S.on('p3') ? 2 : S.on('p2') ? 1 : 0;
  const neck = [70, 18, 46, 30][which];
  const pipeOn = S.on('pipe');
  const morseOn = S.on('morse');
  const blink = morseOn ? MORSE[Math.floor((S.f - S.at('morse')) / 9) % MORSE.length] : ' ';
  const lag = S.on('warn') && (Math.floor((S.f - S.at('warn')) / 30) % 2 === 1);
  // funnel: wide on the left, narrowing to the neck at x=1250
  const funnel = `M150,${640 - 170} C700,${640 - 170} 1000,${640 - neck} 1250,${640 - neck} L1700,${640 - neck} L1700,${640 + neck} L1250,${640 + neck} C1000,${640 + neck} 700,${640 + 170} 150,${640 + 170} Z`;
  return (
    <>
      <H color={C.gold} sub="requirements first, interface second">A logging module</H>
      <In at="warn" x={100} y={260} w={1720}><div style={{padding: '10px 24px', borderRadius: 12, background: `repeating-linear-gradient(135deg, ${rgba(C.amber, 0.22)} 0 18px, transparent 18px 36px)`, border: `2px solid ${C.amber}`, ...txt(30, 800, C.amber)}}>⚠ logging can slow the processor a lot, and change its timing</div></In>
      {topO > 0 ? (
        <div style={{opacity: topO}}>
          {S.on('warn') ? (
            <div style={{position: 'absolute', left: 160, top: 400}}>
              <svg width={160} height={180}><circle cx={80} cy={100} r={66} fill={P.pad} stroke={C.text} strokeWidth={6} /><rect x={68} y={14} width={24} height={20} rx={4} fill={C.text} /><line x1={80} y1={100} x2={80 + 50 * Math.sin((S.f * (lag ? 0.03 : 0.12))) } y2={100 - 50 * Math.cos(S.f * (lag ? 0.03 : 0.12))} stroke={lag ? P.bad : C.gold} strokeWidth={6} strokeLinecap="round" /></svg>
              <div style={{...txt(24, 700, lag ? P.bad : C.dim), width: 300}}>{lag ? 'log line written: loop lags' : 'loop running'}</div>
            </div>
          ) : null}
          {morseOn ? (
            <div style={{position: 'absolute', left: 700, top: 420, width: 900, opacity: S.lin('morse', 12)}}>
              <div style={{width: 90, height: 90, borderRadius: 45, background: blink !== ' ' ? P.bad : rgba(P.bad, 0.2), boxShadow: blink !== ' ' ? `0 0 40px ${P.bad}` : undefined, border: `4px solid ${P.bad}`}} />
              <div style={{position: 'absolute', left: 130, top: 10, ...mono(48, C.text), whiteSpace: 'nowrap'}}>{MORSE}</div>
              <div style={{position: 'absolute', left: 130, top: 76, ...txt(28, 700, C.dim), whiteSpace: 'nowrap'}}>at worst: one LED on one I/O line</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {pipeOn ? (
        <>
          <Fx x={0} y={0} w={1920} h={1080} style={{opacity: S.lin('pipe', 14)}} effects={[waves({colors: [rgba(C.gold, 0.85), rgba(C.gold, 0.08)], thickness: 18, gap: 16, amplitude: 14, wavelength: 220, phase: (S.f * 6) % 360, offset: S.f * 4, angle: 90, maskToSourceAlpha: true} as any)]}>
            <svg width={1920} height={1080} style={{position: 'absolute'}}><path d={funnel} fill="#16203d" /></svg>
          </Fx>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={funnel} fill="none" stroke={C.slate} strokeWidth={5} /></svg>
          <div style={{position: 'absolute', left: 170, top: 430, ...txt(28, 800, C.gold)}}>messages</div>
          {S.on('p1') ? <div style={{position: 'absolute', left: 1260, top: 640 - neck - 60, ...txt(28, 800, C.teal), whiteSpace: 'nowrap'}}>{PIPES[which]}</div> : null}
          {[['f1', 'swappable end: any implementation', 1640], ['f2', 'subsystem taps: one area at a time', 700], ['f3', 'priority valve: levels', 1100]].map(([k, t, x]) => S.on(k as string) ? (
            <div key={k as string} style={{position: 'absolute', left: (x as number) - 40, top: 820, transform: `scale(${S.sp(k as string)})`, transformOrigin: '40px 0'}}>
              <div style={{width: 80, height: 40, borderRadius: 8, background: C.teal, margin: '0 0 8px 0'}} />
              <div style={{...txt(24, 700), width: 300}}>{t}</div>
            </div>
          ) : null)}
          <Illus x={150} y={880} t="pipe: illustration" />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0803 The interface in one line
const LEVELS = ['debug', 'info', 'warning', 'error', 'critical', 'none'];
const SUBS = ['comms', 'display', 'system', 'sensor', 'firmware update'];
/** Animation S8-3: three requirement words fly into one line of C (kinetic typography); printf's fat
    code bar is snipped; LogWithNum joins; a mixing desk of per-subsystem levels, faders up to error as
    each is cleared; a breaker for the global switch. */
export const S0803: React.FC = () => {
  const S = useS();
  const fly = S.ease('line', 30, 6);
  const WORDS: [string, string, number][] = [['subsystem', 'sys', 610], ['priority', 'level', 1010], ['message', 'msg', 1340]];
  const deskO = S.ease('desk', 20);
  const lowerO = 1 - deskO;
  const snip = S.ease('printf', 20, 60);
  return (
    <>
      <H color={C.gold}>The interface in one line</H>
      {/* the line, built from the requirement words */}
      <div style={{position: 'absolute', left: 120, top: 270, ...mono(30), whiteSpace: 'pre', opacity: S.lin('line', 10, 20)}}>
        <span style={{color: C.violet}}>void</span> Log(<span style={{color: C.violet}}>enum</span> eLogSubSystem <span style={{color: C.gold}}>{fly > 0.9 ? 'sys' : '   '}</span>, <span style={{color: C.violet}}>enum</span> eLogLevel <span style={{color: C.gold}}>{fly > 0.9 ? 'level' : '     '}</span>, <span style={{color: C.violet}}>char</span> *<span style={{color: C.gold}}>{fly > 0.9 ? 'msg' : '   '}</span>);
      </div>
      {fly < 0.95 ? WORDS.map(([w, to, x], i) => (
        <div key={w} style={{position: 'absolute', left: lerp(200 + i * 420, x, fly), top: lerp(420, 274, fly), ...txt(lerp(48, 30, fly), 800, C.gold), transform: `scaleX(${lerp(1, 0.6, fly)})`, transformOrigin: '0 0', opacity: S.lin('line', 8)}}>{fly > 0.5 ? to : w}</div>
      )) : null}
      {S.on('num') ? <div style={{position: 'absolute', left: 120, top: 322, ...mono(30), whiteSpace: 'pre', opacity: S.lin('num', 12)}}><span style={{color: C.violet}}>void</span> LogWithNum(…, <span style={{color: C.violet}}>char</span> *msg, <span style={{color: C.violet}}>int</span> <span style={{color: C.gold}}>number</span>);</div> : null}
      {S.on('desk') ? <div style={{position: 'absolute', left: 120, top: 374, ...mono(30), whiteSpace: 'pre', opacity: S.lin('desk', 12)}}><span style={{color: C.violet}}>void</span> LogSetOutputLevel(<span style={{color: C.violet}}>enum</span> eLogSubSystem sys, <span style={{color: C.violet}}>enum</span> eLogLevel level);</div> : null}
      {S.on('global') ? <div style={{position: 'absolute', left: 120, top: 426, ...mono(30), whiteSpace: 'pre', opacity: S.lin('global', 12)}}><span style={{color: C.violet}}>void</span> LogGlobalOn(); <span style={{color: C.violet}}>void</span> LogGlobalOff();</div> : null}
      {/* levels and printf, before the desk */}
      {lowerO > 0 ? (
        <div style={{opacity: lowerO}}>
          {S.on('levels') ? LEVELS.map((l, i) => <div key={l} style={{position: 'absolute', left: 1440, top: 860 - i * 76, width: 300, padding: '8px 18px', borderRadius: 10, border: `2px solid ${i === 5 ? C.dim : [C.slate, C.blue, C.amber, P.bad, P.bad][i]}`, background: rgba(C.panel, 0.9), opacity: S.lin('levels', 10, i * 6), ...txt(28, 700)}}>{l}{i === 5 ? <span style={{color: C.dim, fontWeight: 500}}> · off</span> : null}</div>) : null}
          {S.on('printf') ? (
            <div style={{position: 'absolute', left: 140, top: 540, width: 1000, opacity: S.lin('printf', 12)}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
                <span style={{...mono(34, C.text), width: 200}}>printf</span>
                <div style={{height: 40, width: lerp(620, 180, snip), borderRadius: 8, background: P.bad}} />
                {snip > 0 && snip < 1 ? <span style={{fontSize: 44}}>✂</span> : null}
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 18}}>
                <span style={{...mono(34, C.text), width: 200}}>Log</span>
                <div style={{height: 40, width: 90, borderRadius: 8, background: P.ok}} />
              </div>
              <div style={{marginTop: 26, ...txt(24, 700, C.dim)}}>code space</div>
              <div style={{height: 18, width: 520, borderRadius: 9, background: rgba('#fff', 0.1), marginTop: 6}}><div style={{height: '100%', width: `${lerp(30, 92, S.ease('printf', 40, 10))}%`, borderRadius: 9, background: C.amber}} /></div>
              <Illus x={0} y={250} t="sizes: illustration" />
            </div>
          ) : null}
        </div>
      ) : null}
      {/* the mixing desk */}
      {deskO > 0 ? (
        <div style={{position: 'absolute', left: 120, top: 500, width: 1160, height: 470, borderRadius: 22, background: 'linear-gradient(180deg, #232b45, #151b30)', border: `3px solid ${C.slate}`, opacity: deskO}}>
          {LEVELS.slice(0, 5).map((l, i) => <div key={l} style={{position: 'absolute', left: 20, top: 330 - i * 66, width: 120, textAlign: 'right', ...txt(20, 700, C.dim)}}>{l}</div>)}
          {SUBS.map((s, i) => {
            const up = S.ease('clear', 24, 10 + i * 22);
            const y = lerp(330, 330 - 3 * 66, up);
            return (
              <div key={s} style={{position: 'absolute', left: 190 + i * 190, top: 40, width: 150, height: 400}}>
                <div style={{position: 'absolute', left: 70, top: 0, width: 10, height: 310, borderRadius: 5, background: '#0a0e1a'}} />
                <div style={{position: 'absolute', left: 25, top: y - 40 + 2, width: 100, height: 36, borderRadius: 8, background: up > 0.5 ? P.bad : C.slate, border: `2px solid ${C.text}`}} />
                <div style={{position: 'absolute', left: -20, top: 336, width: 190, textAlign: 'center', ...txt(22, 800)}}>{s}</div>
              </div>
            );
          })}
        </div>
      ) : null}
      {S.on('global') ? (() => {
        const on = !(S.on('global', 20) && !S.on('global', 50));
        return (
          <div style={{position: 'absolute', left: 1420, top: 560, width: 320, height: 300, borderRadius: 20, background: '#1e2438', border: `3px solid ${C.slate}`, opacity: S.lin('global', 12)}}>
            <div style={{position: 'absolute', left: 120, top: 60, width: 80, height: 150, borderRadius: 12, background: '#0a0e1a'}}><div style={{position: 'absolute', left: 8, top: on ? 8 : 78, width: 64, height: 64, borderRadius: 10, background: on ? P.ok : P.bad}} /></div>
            <div style={{position: 'absolute', left: 0, top: 226, width: 320, textAlign: 'center', ...mono(22, C.text)}}>{on ? 'LogGlobalOn' : 'LogGlobalOff'}</div>
          </div>
        );
      })() : null}
      <In at="pipe" d={6} x={0} y={990} w={1920}><T s={30} w={800} c={C.teal} center>every call goes through the interface; nobody else touches the pipe</T></In>
      {S.on('desk') ? <Illus x={120} y={986} t="mixing desk: illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0804 Version your code
/** One odometer drum: digits on a strip, blurred while spinning. */
const Drum: React.FC<{x: number; w: number; label: string; bytes: number; v: number; blur?: number}> = ({x, w, label, bytes, v, blur = 0}) => {
  const digits = String(Math.floor(v)).padStart(w > 300 ? 4 : 1, '0');
  return (
    <div style={{position: 'absolute', left: x, top: 420, width: w}}>
      <Fx x={0} y={0} w={w} h={150} effects={blur > 0.02 ? [zoomBlur({amount: 60 * blur, center: [0.5, 0.5], samples: 20})] : []}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: 'linear-gradient(180deg, #000 0%, #e9edf7 25%, #fff 50%, #e9edf7 75%, #000 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(96, '#111')}}>{digits}</div>
      </Fx>
      <div style={{marginTop: 170, textAlign: 'center', ...txt(30, 800)}}>{label}</div>
      <div style={{textAlign: 'center', ...txt(24, 600, C.dim)}}>{bytes} byte{bytes > 1 ? 's' : ''}</div>
    </div>
  );
};
/** Animation S8-4: About box, boot log, on request, fixed address; an odometer of three drums sized by
    bytes, the build drum spinning with zoom-blur; version badges that click, or refuse to. */
export const S0804: React.FC = () => {
  const S = useS();
  const topO = 1 - S.ease('ver', 16);
  const spin = S.on('ver') ? clamp01((S.f - S.at('ver', 20)) / (S.at('cheap', 20) - S.at('ver', 20))) : 0;
  const build = 4800 + Math.floor(spin * 545);
  const blur = spin > 0 && spin < 1 ? Math.sin(Math.PI * spin) : 0;
  const odoO = S.ease('ver', 20) * (1 - 0.6 * S.ease('factory', 16));
  const click = S.ease('factory', 24, 30);
  return (
    <>
      <H color={P.st} sub="which code is running?">Version your code</H>
      {topO > 0 ? (
        <div style={{opacity: topO}}>
          <In at="about" x={100} y={300} w={400} h={260}><div style={{height: '100%', borderRadius: 14, background: '#e9edf7', overflow: 'hidden'}}><div style={{height: 34, background: '#b9c0d3', display: 'flex', gap: 8, padding: '9px 12px'}}>{[P.bad, C.gold, P.ok].map(c => <div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />)}</div><div style={{padding: 24, ...txt(28, 800, '#1b2440')}}>About<div style={{...mono(26, '#333'), marginTop: 14}}>version 1.3.45</div></div></div></In>
          <In at="boot" x={540} y={300} w={420} h={260}><div style={{height: '100%', borderRadius: 14, background: '#070b16', border: `2px solid ${C.green}`, padding: 18, boxSizing: 'border-box', ...mono(22, '#cfe8d6', 500), lineHeight: 1.5}}>{['reset', 'clocks ok', 'version 1.3.45', 'sensor ok'].slice(0, Math.min(4, Math.max(0, Math.floor((S.f - S.at('boot')) / 8)))).map(l => <div key={l}>{l}</div>)}<div style={{...txt(20, 700, C.dim), marginTop: 6}}>at boot</div></div></In>
          <In at="req" x={1000} y={300} w={400} h={260}><div style={{height: '100%', borderRadius: 14, border: `2px solid ${C.teal}`, padding: 18, boxSizing: 'border-box'}}><div style={mono(26, C.teal)}>→ version?</div><div style={{...mono(26, C.text), marginTop: 30}}>← 1.3.45</div><div style={{...txt(20, 700, C.dim), marginTop: 40}}>on request</div></div></In>
          <In at="addr" x={1440} y={300} w={380} h={260}><div style={{height: '100%', borderRadius: 14, border: `2px solid ${P.st}`, overflow: 'hidden', position: 'relative'}}>{[0, 1, 2, 3, 4].map(i => <div key={i} style={{height: 40, borderBottom: `1px solid ${rgba(P.st, 0.4)}`, background: i === 3 ? rgba(P.st, 0.35) : undefined, ...mono(18, C.dim), padding: '9px 12px', boxSizing: 'border-box'}}>{i === 3 ? 'version (fixed address)' : ''}</div>)}<div style={{position: 'absolute', right: 20, top: 118, fontSize: 30}}>📍</div><div style={{position: 'absolute', left: 14, bottom: 10, ...txt(20, 700, C.dim)}}>compiled in</div></div></In>
          <Illus x={100} y={580} t="version number: for example" at="about" />
        </div>
      ) : null}
      {odoO > 0 ? (
        <div style={{opacity: odoO}}>
          <Drum x={420} w={180} label="major" bytes={1} v={1} />
          <div style={{position: 'absolute', left: 618, top: 470, ...mono(80, C.text)}}>.</div>
          <Drum x={670} w={180} label="minor" bytes={1} v={3} />
          <div style={{position: 'absolute', left: 868, top: 470, ...mono(80, C.text)}}>.</div>
          <Drum x={920} w={420} label="build" bytes={2} v={build} blur={blur} />
          <In at="cheap" d={10} x={1380} y={460} w={420}><T s={44} w={800} c={C.gold}>numbers are cheap</T><T s={22} w={600} c={C.dim}>value: for example</T></In>
        </div>
      ) : null}
      {S.on('factory') ? (
        <div style={{opacity: S.lin('factory', 14)}}>
          {[[0, 'v4', 'v4', true], [1, 'v4', 'v3', false]].map(([i, a, b, ok]) => {
            const y = 820 + (i as number) * 0, x0 = 300 + (i as number) * 700;
            const meet = ok ? click : Math.min(click, 0.8);
            return (
              <div key={i as number}>
                <div style={{position: 'absolute', left: lerp(x0, x0 + 110, meet), top: y, ...txt(26, 800), padding: '10px 18px', borderRadius: '12px 0 0 12px', background: '#3a2f5c', border: `2px solid ${P.st}`}}>EEPROM {a}</div>
                <div style={{position: 'absolute', left: lerp(x0 + 420, x0 + 300, meet), top: y, ...txt(26, 800), padding: '10px 18px', borderRadius: '0 12px 12px 0', background: '#1d3466', border: `2px solid ${P.sw}`}}>code {b}</div>
                {click >= 1 ? <div style={{position: 'absolute', left: x0 + 500, top: y + 8, ...txt(32, 800, ok ? P.ok : P.bad)}}>{ok ? '✓ click' : '✗ refuses'}</div> : null}
              </div>
            );
          })}
          <Illus x={1000} y={900} t="mismatch: for example" />
        </div>
      ) : null}
      {S.on('test') ? <div style={{position: 'absolute', left: 560, top: 680, transform: `rotate(-4deg) scale(${lerp(1.6, 1, S.ease('test', 10))})`, opacity: S.lin('test', 8), padding: '10px 26px', border: `5px solid ${P.ok}`, borderRadius: 12, background: rgba(C.bg, 0.85), ...txt(40, 900, P.ok)}}>others just call the interface</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0901 As little state as possible
/** Animation S9-1: one module gold-plated (starburst rays behind it) next to a pencil neighbour; they
    don't fit; logging's small pocket of state; a structure handed down a call chain; an open file. */
export const S0901: React.FC = () => {
  const S = useS();
  const topO = 1 - S.ease('state', 16);
  const rays = S.on('gold') && !S.on('state') ? S.lin('gold', 20) * (1 - S.lin('fit', 30, 60)) : 0;
  const join = S.ease('fit', 26);
  return (
    <>
      <H color={P.st}>As little state as possible</H>
      {topO > 0 ? (
        <div style={{opacity: topO}}>
          {rays > 0 ? (
            <Fx x={260} y={260} w={700} h={640} style={{opacity: 0.55 * rays, WebkitMaskImage: 'radial-gradient(circle, black 30%, transparent 68%)', maskImage: 'radial-gradient(circle, black 30%, transparent 68%)'}} effects={[starburst({rays: 24, colors: ['#f5c542', '#0d1226'], rotation: S.f * 0.01, smoothness: 0.08})]}>
              <div style={{position: 'absolute', inset: 0}} />
            </Fx>
          ) : null}
          {/* the gold module, with a notch that doesn't match */}
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M${460 + join * 140},480 h300 v60 l40,30 l-40,30 v60 h-300 Z`} fill={rgba(C.gold, 0.35)} stroke={C.gold} strokeWidth={5} />
            <path d={`M${1160 - join * 80},480 h300 v180 h-300 v-50 l-25,-40 l25,-40 Z`} fill="none" stroke={P.paper} strokeWidth={4} strokeDasharray="3 6" />
            {join > 0.9 ? <rect x={1070} y={540} width={14} height={70} fill={P.bad} opacity={0.9} /> : null}
          </svg>
          <div style={{position: 'absolute', left: 500 + join * 140, top: 545, ...txt(30, 800, C.gold)}}>gold-plated</div>
          <div style={{position: 'absolute', left: 1170 - join * 80, top: 545, width: 280, textAlign: 'center', ...txt(28, 700, P.paper)}}>neighbour: a sketch</div>
          <In at="fit" d={30} x={0} y={760} w={1920}><T s={34} w={800} c={P.bad} center>defined too early: it may not fit</T></In>
          {S.on('gold') ? <Illus x={260} y={880} t="illustration" /> : null}
        </div>
      ) : null}
      {S.on('state') ? (
        <div style={{opacity: S.lin('state', 14) * (1 - S.ease('file', 16))}}>
          <DBox id="logging" r={[160, 300, 360, 240]} st={{t: ''}} />
          <div style={{position: 'absolute', left: 160, top: 316, width: 360, textAlign: 'center', ...txt(30, 800)}}>Logging</div>
          <div style={{position: 'absolute', left: 190, top: 390, width: 300, height: 100, borderRadius: 14, border: `2.5px solid ${P.st}`, background: rgba(P.st, 0.14), opacity: S.lin('state', 12, 14)}}>
            <div style={{position: 'absolute', left: 14, top: 12, ...txt(20, 700, P.st)}}>on/off</div>
            <div style={{position: 'absolute', left: 26, top: 44, width: 30, height: 30, borderRadius: 15, background: P.ok}} />
            <div style={{position: 'absolute', left: 100, top: 12, ...txt(20, 700, P.st)}}>level per subsystem</div>
            {[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: 104 + i * 36, top: 46, width: 26, height: 26, borderRadius: 4, background: rgba(P.st, 0.3 + i * 0.12)}} />)}
          </div>
          {S.on('pass') ? Array.from({length: 7}, (_, i) => {
            const on = S.on('pass', 10 + i * 10);
            return on ? (
              <div key={i} style={{position: 'absolute', left: 580 + i * 180, top: 380 + (i % 2) * 90, opacity: S.lin('pass', 8, 10 + i * 10)}}>
                <div style={{...mono(22, C.text), padding: '6px 12px', borderRadius: 8, border: `2px solid ${P.sw}`, background: rgba(P.sw, 0.12)}}>f{i + 1}(log, …)</div>
                {Math.floor((S.f - S.at('pass', 10)) / 10) === i ? <div style={{position: 'absolute', left: 40, top: -34, width: 40, height: 28, borderRadius: 6, background: P.st}} /> : null}
              </div>
            ) : null;
          }) : null}
          <In at="pass" d={80} x={160} y={640} w={1600}><T s={30} w={800} c={C.dim}>pass the state to every function that might log: too much, for logging</T></In>
        </div>
      ) : null}
      {S.on('file') ? (
        <div style={{position: 'absolute', left: 700, top: 300, width: 520, opacity: S.lin('file', 14)}}>
          <div style={{width: 520, borderRadius: 16, border: `3px solid ${P.st}`, background: '#1f1a33', padding: 24, boxSizing: 'border-box'}}>
            <div style={{...mono(28, C.text)}}>FILE *handle</div>
            {['read position', 'write position', 'buffer', 'where it sits on the drive'].map((t, i) => <div key={t} style={{marginTop: 12, opacity: S.lin('file', 10, 14 + i * 8), ...txt(28, 700, P.st)}}>• {t}</div>)}
          </div>
          <div style={{marginTop: 20, ...txt(28, 700, C.dim)}}>an open file: state, passed around</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0902 Objects in C
const FILES = [[140, 330], [140, 560], [140, 790], [1540, 330], [1540, 560], [1540, 790]];
/** Animation S9-2: a public variable on a notice board with spaghetti from every file; static puts it
    behind frosted glass (backdrop-filter), the strands fall away; static's two meanings; loose
    marbles roll into one struct, kept private; LogInit hands a malloc'd copy to the caller. */
export const S0902: React.FC = () => {
  const S = useS();
  const glass = S.ease('static', 24);
  const fall = S.ease('static', 30, 20);
  const two = S.on('two') && !S.on('struct');
  const phase2 = S.ease('struct', 20);
  const roll = S.ease('struct', 40, 14);
  const lift = S.ease('init', 30, 30);
  return (
    <>
      <H color={P.st}>Objects in C: public, private</H>
      <div style={{opacity: 1 - phase2}}>
        {FILES.map(([x, y], i) => (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 220, height: 120, borderRadius: 12, border: `2px solid ${i === 0 ? P.st : C.slate}`, background: P.pad, ...mono(22, C.text), padding: 14, boxSizing: 'border-box'}}>{i === 0 ? 'log.c' : `file${i}.c`}</div>
        ))}
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {FILES.map(([x, y], i) => {
            if (i === 0) return <path key={i} d={`M360,390 C540,390 600,520 720,540`} stroke={P.st} strokeWidth={5} fill="none" />;
            const sx = x < 900 ? x + 220 : x, sy = y + 60;
            const ex = 960 + (x < 900 ? -240 : 240), ey = 540;
            const dropY = fall * 300 * (1 + i * 0.2);
            return <path key={i} d={`M${sx},${sy} C${(sx + ex) / 2},${sy - 80 + i * 30} ${(sx + ex) / 2},${ey + 80 - i * 20 + dropY} ${lerp(ex, (sx + ex) / 2, fall)},${ey + dropY}`} stroke="#f3d58a" strokeWidth={4} fill="none" opacity={1 - 0.8 * fall} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 700, top: 440, width: 520, height: 200, borderRadius: 14, background: '#c8a77a', border: '6px solid #8a6a40', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        </div>
        {glass > 0 ? <div style={{position: 'absolute', left: 640 + 640 * (1 - glass), top: 400, width: 640, height: 280, borderRadius: 16, backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', background: rgba('#dfe7ff', 0.14), border: `2px solid ${rgba('#ffffff', 0.4)}`}} /> : null}
        <div style={{position: 'absolute', left: 700, top: 440, width: 520, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{background: '#fffbe8', padding: '14px 20px', ...mono(26, '#2b2418'), boxShadow: '0 4px 8px rgba(0,0,0,0.4)'}}>{S.on('static') ? <><span style={{color: '#7a3db8'}}>static</span> tBoolean gLogOnPrivate;</> : 'tBoolean gLogOnPublic;'}</div>
        </div>
        <div style={{position: 'absolute', left: 700, top: 660, width: 520, textAlign: 'center', ...txt(30, 800, S.on('static') ? P.st : C.amber)}}>{S.on('static') ? 'private: only log.c sees it' : 'public: anyone, with extern'}</div>
        {two ? (
          <div style={{position: 'absolute', left: 560, top: 760, width: 800, display: 'flex', justifyContent: 'space-between', opacity: S.lin('two', 14)}}>
            <div style={{width: 380, display: 'flex', gap: 12, alignItems: 'center'}}><div style={{position: 'relative', width: 60, height: 70}}><Lock x={0} y={0} s={0.9} c={P.st} /></div><span style={txt(24, 700)}>outside a function: hide from other files</span></div>
            <div style={{width: 380, display: 'flex', gap: 12, alignItems: 'center'}}><svg width={60} height={60}><path d="M4,30 C20,30 20,10 30,10 C44,10 44,34 30,34 C18,34 22,16 56,30" stroke={C.gold} strokeWidth={5} fill="none" /></svg><span style={txt(24, 700)}>inside a function: keep the value between calls</span></div>
          </div>
        ) : null}
      </div>
      {phase2 > 0 ? (
        <div style={{opacity: phase2}}>
         <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(1.4)', transformOrigin: '200px 300px'}}>
          {[0, 1, 2, 3, 4].map(i => {
            const x = lerp(200 + i * 90, 300 + (i % 3) * 60, roll), y = lerp(300 + (i % 2) * 140, 520 + Math.floor(i / 3) * 50, roll);
            return <div key={i} style={{position: 'absolute', left: x + lerp(0, 380, lift), top: y - lerp(0, 120, lift), width: 44, height: 44, borderRadius: 22, background: `radial-gradient(circle at 35% 35%, #fff, ${P.st})`}} />;
          })}
          <div style={{position: 'absolute', left: 260 + lerp(0, 380, lift), top: 480 - lerp(0, 120, lift), width: 280, height: 150, borderRadius: 16, border: `4px solid ${P.st}`, background: rgba(P.st, 0.08)}}>
            <div style={{position: 'absolute', left: 0, top: 158, width: 280, textAlign: 'center', ...mono(20, P.st)}}>{S.on('init') ? 'malloc → caller' : 'gLogData (private)'}</div>
          </div>
         </div>
          {S.on('init', 30) ? <div style={{position: 'absolute', left: 1260, top: 440, ...txt(28, 700, C.dim), opacity: S.lin('init', 12, 30)}}>logOn = FALSE<br />every level: no logging</div> : null}
          {S.on('init', 50) ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d="M1216,620 C1280,620 1300,580 1360,580 L1420,580" stroke={P.paper} strokeWidth={12} strokeLinecap="round" fill="none" /><text x={1430} y={590} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={26}>the caller passes it around</text></svg> : null}
          <Code x={1000} y={700} w={760} s={24} at="struct" title="log.c (private)" code={`struct sLogStruct {
  tBoolean logOn;
  enum eLogLevel outputLevel[NUM_LOG_SUBSYSTEMS];
};
static struct sLogStruct gLogData;`} />
          <Illus x={200} y={260} t="marbles: illustration" />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0903 The singleton
const SINGLETON = `class Singleton {
public:
  static Singleton* GetInstance() {
    if (instance_ == nullptr) { instance_ = new Singleton; }
    return instance_;
  }
protected:
  Singleton() {}  // no one can create this except itself
private:
  static Singleton* instance_;  // the one single instance
};
Singleton* Singleton::instance_ = nullptr;`;
/** Animation S9-3: the singleton in a hall of mirrors (mirror), seeming many; callers using new hit a
    closed door, GetInstance callers all reach the one object; the mirrors fold, instances: 1; the code
    card lights its three parts; on lazy allocation, the object is a dashed outline until first use. */
export const S0903: React.FC = () => {
  const S = useS();
  const fold = S.ease('callers', 40, 40);
  const lazy = S.on('lazy');
  const lazyP = lazy ? S.lin('lazy', 60, 20) : 1;
  const filled = !lazy || lazyP > 0.6;
  const obj = (o: number, sc: number, x: number) => (
    <div style={{position: 'absolute', left: x - 90 * sc, top: 560 - 90 * sc, width: 180 * sc, height: 180 * sc, borderRadius: 30 * sc, border: `${4 * sc}px ${filled ? 'solid' : 'dashed'} ${C.gold}`, background: filled ? rgba(C.gold, 0.2) : 'transparent', opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26 * sc, 800)}}>Log</div>
  );
  return (
    <>
      <H color={C.gold} sub="a class with exactly one instance">The singleton</H>
      <Fx x={60} y={260} w={880} h={640} effects={fold < 0.98 ? [mirror({direction: 'horizontal', position: 0.5})] : []}>
        <div style={{position: 'absolute', left: -60, top: -260, width: 1920, height: 1080}}>
          {[3, 2, 1].map(k => obj((1 - fold) * (0.5 - k * 0.12), 1 - k * 0.18, 500 - k * 120 * (1 - fold)))}
          {obj(1, 1, 500)}
        </div>
      </Fx>
      {fold < 1 && S.on('one') ? <div style={{position: 'absolute', left: 60, top: 260, width: 880, height: 640, borderRadius: 20, border: `2px solid ${rgba('#bfe3ff', 0.4 * (1 - fold))}`, background: `linear-gradient(90deg, transparent 48%, ${rgba('#bfe3ff', 0.2 * (1 - fold))} 50%, transparent 52%)`}} /> : null}
      {S.on('callers') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[[180, 330, 420, 490], [820, 330, 580, 490], [820, 800, 580, 630]].map(([x, y, x2, y2], i) => <Arrow key={i} x1={x} y1={y} x2={x2} y2={y2} at="callers" d={20 + i * 8} color={C.teal} w={4} />)}
            <Arrow x1={160} y1={560} x2={300} y2={560} at="callers" d={10} color={P.bad} w={4} />
          </svg>
          <div style={{position: 'absolute', left: 310, top: 500, width: 36, height: 120, borderRadius: 6, background: P.hw, opacity: S.lin('callers', 10, 10)}} />
          <div style={{position: 'absolute', left: 80, top: 510, ...mono(20, P.bad), opacity: S.lin('callers', 10, 10)}}>new Singleton ✗</div>
          <div style={{position: 'absolute', left: 120, top: 290, ...mono(20, C.teal), opacity: S.lin('callers', 10, 20)}}>GetInstance()</div>
          <div style={{position: 'absolute', left: 760, top: 290, ...mono(20, C.teal), opacity: S.lin('callers', 10, 28)}}>GetInstance()</div>
          {fold > 0.95 ? <Pill x={400} y={700} c={C.gold} s={30} mono solid>instances: {filled ? 1 : 0}</Pill> : null}
        </>
      ) : null}
      <Code x={980} y={260} w={900} s={21} at="code" title="C++ (cleaned up)" code={SINGLETON} hl={[{at: 'check', a: 3, b: 6}, {at: 'ctor', a: 7, b: 8}, {at: 'ptr', a: 9, b: 12}]} />
      {lazy ? <Pill x={300} y={800} c={C.dim} s={24}>{filled ? 'first call: allocated' : 'never called: no memory'}</Pill> : null}
      {S.on('one') ? <Illus x={60} y={920} t="hall of mirrors: illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0904 A back door, guarded
/** Animation S9-4: the logging module as a building with a front door; two figures go round the back
    and a back door opens (LogInternalState); the #error stamp comes down in speckled ink; a build switch
    toggles the seal; a checklist tab. */
export const S0904: React.FC = () => {
  const S = useS();
  const walk = S.ease('back', 40, 10);
  const door = S.ease('back', 16, 50);
  const stampP = S.ease('stamp', 14, 10);
  const prod = S.on('stamp', 40) ? Math.floor((S.f - S.at('stamp', 40)) / 45) % 2 === 0 : false;
  const sealO = S.on('stamp') ? (S.on('stamp', 40) ? (prod ? 1 : 0.12) : stampP) : 0;
  return (
    <>
      <H color={P.st}>A back door, guarded</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M200,560 L450,380 L700,560 Z" fill="#232b45" stroke={C.slate} strokeWidth={4} />
        <rect x={230} y={560} width={440} height={340} fill="#1b2240" stroke={C.slate} strokeWidth={4} />
        <rect x={290} y={740} width={90} height={160} rx={8} fill={P.sw} />
        <rect x={470} y={620} width={170} height={130} rx={8} fill={rgba(P.st, 0.2)} stroke={P.st} strokeWidth={3} />
        <rect x={610} y={790} width={60} height={110} fill={door > 0 ? '#0a0f1f' : '#3a3058'} stroke={P.st} strokeWidth={3} />
        {door > 0 ? <rect x={610} y={790} width={60 * (1 - door)} height={110} fill="#3a3058" /> : null}
      </svg>
      <div style={{position: 'absolute', left: 270, top: 910, ...txt(24, 700, P.sw)}}>front door: the interface</div>
      <div style={{position: 'absolute', left: 476, top: 640, width: 160, textAlign: 'center', ...txt(20, 700, P.st)}}>private variables</div>
      <div style={{position: 'absolute', left: 340, top: 470, ...txt(36, 800)}}>Logging</div>
      {S.on('back') ? (
        <>
          <Figure x={lerp(1000, 760, walk)} y={760} s={0.9} c={C.teal} />
          <Figure x={lerp(1100, 860, walk)} y={760} s={0.9} c={C.amber} />
          <div style={{position: 'absolute', left: lerp(1000, 760, walk) - 15, top: 720, ...txt(22, 700, C.teal), width: 120, textAlign: 'center'}}>a test</div>
          <div style={{position: 'absolute', left: lerp(1100, 860, walk) - 10, top: 640, ...txt(22, 700, C.amber), width: 200}}>code reusing the module's RAM</div>
          {door > 0.5 ? <div style={{position: 'absolute', left: 560, top: 920, ...mono(22, P.st)}}>LogInternalState() →</div> : null}
        </>
      ) : null}
      <Code x={1140} y={270} w={700} s={24} at="ptr" title="log.c" code={`static struct sLogStruct gLogData;
struct sLogStruct* LogInternalState() {
#if PRODUCTION
#error "Internal state of logging protected!"
#else
  return &gLogData;
#endif
}`} hl={[{at: 'stamp', a: 3, b: 4, c: P.bad}]} />
      {S.on('stamp') ? (
        <Fx x={440} y={720} w={300} h={170} style={{opacity: sealO, transform: `rotate(-12deg) scale(${lerp(1.8, 1, stampP)})`}} effects={[speckle({density: 0.18, size: 5, randomness: 1})]}>
          <div style={{position: 'absolute', inset: 10, border: `8px solid ${P.bad}`, borderRadius: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{...mono(44, P.bad, 700)}}>#error</div><div style={{...txt(22, 900, P.bad)}}>PRODUCTION</div>
          </div>
        </Fx>
      ) : null}
      {S.on('stamp', 40) ? (
        <div style={{position: 'absolute', left: 1180, top: 720, display: 'flex', alignItems: 'center', gap: 16}}>
          <span style={txt(26, 700, prod ? C.dim : P.ok)}>development</span>
          <div style={{width: 90, height: 44, borderRadius: 22, background: '#0a0e1a', border: `2px solid ${C.slate}`, position: 'relative'}}><div style={{position: 'absolute', top: 4, left: prod ? 50 : 4, width: 32, height: 32, borderRadius: 16, background: prod ? P.bad : P.ok}} /></div>
          <span style={txt(26, 700, prod ? P.bad : C.dim)}>production</span>
        </div>
      ) : null}
      {S.on('check') ? <div style={{position: 'absolute', left: 700, top: 400, transform: `rotate(5deg) scale(${S.sp('check')})`}}><Sticky x={0} y={0} w={240} t={<>☑ state checked<br />☐ …</>} s={24} /></div> : null}
      {S.on('back') ? <Illus x={200} y={300} t="building: illustration" /> : null}
    </>
  );
};
