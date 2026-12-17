// Scenes for section 6: When a proof fails (S6-1 … S6-4)
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, M, FONT, MONO, rgba, useS, In, H, Chip, Ring, rnd} from '../kit';
import {TimeChip} from '../creusot';
import {Fx, Illus} from '../fx';
import {Analyser, LibCard, libGeo, TOK, Sheet, sheetGeo, Slip, CellMark, Lead, Prompt, Tick, Bench, txt, lerp, clamp01, bell, typed} from '../motifs';
import {Notebook} from './s4';

/** The correction slip laid over the ensures line's `+ 1`, showing `+ 2` in red. */
const Correction: React.FC<{g: ReturnType<typeof libGeo>; s: number; p?: number; red?: number; from?: {x: number; y: number}}> = ({g, s, p = 1, red = 1, from}) => {
  const b = g.box(TOK.plus1);
  const x = from ? lerp(from.x, b.x - 6, p) : b.x - 6, y = from ? lerp(from.y, b.y + 2, p) : b.y + 2;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: b.w + 12, height: b.h - 4, borderRadius: 4, background: '#f1e7b8', border: '2px solid #c9b46a', boxShadow: '0 6px 14px rgba(0,0,0,0.45)', transform: `rotate(${(1 - p) * -8}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <span style={{...txt(s, 800, C.red, true), opacity: red}}>+ 2</span>
    </div>
  );
};

// ---------------------------------------------------------------- S6-1 · Break it on purpose
export const F15: React.FC = () => {
  const S = useS();
  const s = 34;
  const g0 = libGeo(0, 0, s);
  const W = Math.round(g0.padL + 32 * g0.cw + s);
  const mv = S.ease('s2', 22);
  const X = lerp((1920 - W) / 2, 100, mv), Y = 250;
  const g = libGeo(X, Y, s);
  const peel = S.ease('3.20s', 10);
  const lay = S.ease('3.60s', 14);
  const SX = 1100, SY = 260, SW = 680;
  const apart = S.ease('16.32s', 16) * 40;
  const named = S.on('19.60s');
  return (
    <>
      <H color={C.red}>Break it on purpose</H>
      <LibCard x={X} y={Y} s={s} tint={S.on('6.88s') ? [{tok: TOK.body, c: C.blue, glow: 0.8}] : []} />
      {/* the pad and the slip */}
      {S.on('3.20s') && lay < 1 ? <div style={{position: 'absolute', left: X + W + 40, top: Y + 60, width: 160, height: 110, borderRadius: 6, background: '#e6dba8', border: '2px solid #c9b46a', opacity: 1 - lay}} /> : null}
      {S.on('3.20s') ? <Correction g={g} s={s} p={lay} red={S.lin('5.84s', 8)} from={{x: X + W + 50, y: Y + 70 - 30 * peel}} /> : null}
      {/* + 2 ≠ + 1 */}
      {S.on('7.44s') ? (() => {
        const a = g.box(TOK.plus1), b = g.box(TOK.bodyPlus1);
        return (
          <>
            <Lead x1={a.cx} y1={a.y + a.h - 2} x2={b.cx} y2={b.y + 4} at="7.44s" c={C.red} w={3} bend={-40} />
            <div style={{position: 'absolute', left: b.x + b.w + 24, top: g.ly(6) - 26, opacity: S.lin('7.44s', 8, 8), padding: '0 10px', borderRadius: 8, background: C.bg, ...txt(40, 800, C.red, true)}}>≠</div>
          </>
        );
      })() : null}
      {S.on('9.76s') ? (
        <div style={{position: 'absolute', left: X + W - 40, top: g.ly(4) + 30, opacity: S.lin('9.76s', 8), transform: `rotate(${6 - 4 * S.sp('9.76s')}deg)`, transformOrigin: 'top left'}}>
          <div style={{width: 3, height: 30, marginLeft: 20, background: C.dim}} />
          <div style={{padding: '4px 14px', borderRadius: 8, background: '#efe9de', border: `2px solid ${C.red}`, ...txt(28, 800, C.red)}}>mislabelled</div>
        </div>
      ) : null}
      {/* the run */}
      <In at="10.80s" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: X, top: Y + g.h + 30, width: W, padding: '14px 22px', borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
          <div style={{...txt(30, 500, C.text, true)}}><span style={{color: C.green}}>$ </span>{typed('cargo creusot', S.lin('10.80s', 14))}</div>
          {S.on('13.44s') ? <div style={{...txt(30, 700, C.red, true), marginTop: 6}}>✗ a goal was not proved</div> : null}
        </div>
      </In>
      {S.on('13.44s') ? <div style={{position: 'absolute', left: X + W - 120, top: Y + g.h + 150, opacity: S.lin('13.44s', 8)}}><Illus x={0} y={0} t="sketch" /></div> : null}
      {/* the results sheet returns, its cells covered */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s2', 10), transform: `translateX(${(1 - S.sp('s2')) * 200}px)`}}>
          <Sheet x={SX} y={SY} w={SW} divider={S.ease('18.32s', 14)} rows={[
            {cell: <Slip t={named ? 'overflow' : undefined} />},
            {cell: <Slip t={named ? 'ensures' : undefined} />, dy: apart},
          ]} />
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2 · Pause: which goal still proves?
/** A seal strip pressed across a code line. torn: a red torn seal. */
const Seal: React.FC<{g: ReturnType<typeof libGeo>; line: number; a: number; b: number; p: number; torn?: boolean; label?: string}> = ({g, line, a, b, p, torn, label}) => {
  if (p <= 0) return null;
  const x0 = g.cx(a) - 12, x1 = g.cx(b) + 12, y = g.ly(line);
  const col = torn ? C.red : C.green;
  const w = (x1 - x0);
  return (
    <div style={{position: 'absolute', left: x0, top: y - 10, width: w, height: 20, opacity: Math.min(1, p * 2), transform: `scale(${lerp(1.25, 1, clamp01(p))})`}}>
      {torn ? (
        <>
          <div style={{position: 'absolute', left: 0, top: 0, width: w * 0.45, height: 20, background: rgba(col, 0.4), clipPath: 'polygon(0 0, 100% 0, 88% 30%, 100% 60%, 86% 100%, 0 100%)', transform: 'rotate(-4deg)'}} />
          <div style={{position: 'absolute', left: w * 0.55, top: 0, width: w * 0.45, height: 20, background: rgba(col, 0.4), clipPath: 'polygon(12% 0, 100% 0, 100% 100%, 10% 100%, 0 65%, 14% 35%)', transform: 'rotate(5deg)'}} />
        </>
      ) : <div style={{position: 'absolute', inset: 0, background: rgba(col, 0.3), borderTop: `2px dashed ${col}`, borderBottom: `2px dashed ${col}`}} />}
      {label ? <div style={{position: 'absolute', left: w + 14, top: -8, ...txt(24, 700, col), fontStyle: 'italic'}}>{label}</div> : null}
    </div>
  );
};
export const F16: React.FC = () => {
  const S = useS();
  const X = 100, Y = 300, s = 32;
  const g = libGeo(X, Y, s);
  const SX = 1100, SY = 360, SW = 680;
  const sg = sheetGeo(SX, SY, SW, 1, 40);
  const lit = S.on('1.44s') && !S.on('s1') ? S.lin('1.44s', 8) : 0;
  const lift1 = S.ease('7.32s', 16), lift2 = S.ease('20.52s', 16);
  return (
    <>
      <H color={C.gold}>Which goal still proves?</H>
      <Ring x={1760} y={160} />
      <LibCard x={X} y={Y} s={s} />
      <Correction g={g} s={s} />
      <Sheet x={SX} y={SY} w={SW} divider={1} rows={[
        {cell: <><CellMark kind="ok" p={lift1} /><Slip lift={lift1} /></>, lit},
        {cell: <><CellMark kind="q" p={lift2} /><Slip lift={lift2} /></>, lit, dy: 40},
      ]} />
      {S.on('2.48s') ? <div style={{position: 'absolute', left: SX, top: SY + 500, width: SW, textAlign: 'center', opacity: S.lin('2.48s', 8) * (1 - S.lin('s1', 10)), ...txt(36, 600, C.gold), fontStyle: 'italic'}}>which still proves?</div> : null}
      {/* the seals */}
      <Seal g={g} line={6} a={4} b={9} p={S.on('9.08s') ? S.sp('9.08s') : 0} label="unchanged" />
      <Seal g={g} line={3} a={0} b={27} p={S.on('11.48s') ? S.sp('11.48s') : 0} label="unchanged" />
      <Seal g={g} line={4} a={0} b={29} p={S.on('17.40s') ? S.sp('17.40s') : 0} torn />
      {S.on('15.96s') ? (
        <>
          <Lead x1={g.cx(9) + 160} y1={g.ly(6)} x2={SX + 20} y2={sg.name(0).y + 10} at="15.96s" c={C.green} w={3} bend={-40} />
          <Lead x1={g.cx(27) + 160} y1={g.ly(3)} x2={SX + 20} y2={sg.name(0).y - 10} at="15.96s" d={4} c={C.green} w={3} bend={-20} />
        </>
      ) : null}
      {S.on('21.64s') ? <Lead x1={g.cx(29) + 14} y1={g.ly(4)} x2={SX + 20} y2={sg.name(1).y} at="21.64s" c={C.red} w={3} bend={30} /> : null}
      {S.on('19.56s') ? <div style={{position: 'absolute', left: X, top: Y + g.h + 30, opacity: S.lin('19.56s', 10), ...txt(32, 600, C.red), fontStyle: 'italic'}}>only the promise about the result is wrong</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-3 · Looking inside with -i (irisWipe)
const Pointer: React.FC<{x: number; y: number; o?: number; click?: number}> = ({x, y, o = 1, click = 0}) => (
  <svg style={{position: 'absolute', left: x, top: y, opacity: o, overflow: 'visible'}} width={40} height={50}>
    {click > 0 ? <circle cx={4} cy={4} r={10 + 24 * click} fill="none" stroke={C.text} strokeWidth={2} opacity={1 - click} /> : null}
    <path d="M2,2 L2,38 L12,29 L19,45 L25,42 L18,27 L31,27 Z" fill="#f3efe6" stroke="#16181d" strokeWidth={2.5} strokeLinejoin="round" />
  </svg>
);
const Bars: React.FC<{x: number; y: number; n: number; w: number; o?: number; c?: string; gap?: number}> = ({x, y, n, w, o = 1, c = '#5a606c', gap = 36}) => (
  <>{Array.from({length: n}, (_, i) => <div key={i} style={{position: 'absolute', left: x, top: y + i * gap, width: w * (0.45 + 0.5 * rnd('b' + i + x)), height: 12, borderRadius: 6, background: c, opacity: o}} />)}</>
);
/** The Why3 IDE window, as a sketch: goal tree on the left, task top right, messages bottom right. */
export const IdeWindow: React.FC<{x: number; y: number; w: number; h: number; s?: number; title?: number; tree?: number; ok1?: number; q2?: number; dashedOk?: number; allGreen?: boolean; task?: number; hyp?: number; pre?: number; goal?: number; red?: number; msgs?: number; selected?: number}> =
  ({x, y, w, h, s = 1, title = 1, tree = 1, ok1 = 1, q2 = 1, dashedOk = 0, allGreen, task = 0, hyp = 0, pre = 0, goal = 0, red = 0, msgs = 0, selected = 0}) => {
    const LW = w * 0.34, TH = 50;
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${s})`, transformOrigin: '0 0'}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#1e2128', border: `2px solid ${C.slate}`, boxShadow: '0 20px 60px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: w, height: TH, background: '#2b2f38', borderBottom: `1px solid ${C.line}`}}>
            {[C.red, C.amber, C.green].map((c, i) => <div key={i} style={{position: 'absolute', left: 18 + i * 26, top: 17, width: 16, height: 16, borderRadius: 8, background: rgba(c, 0.7)}} />)}
            <div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center', opacity: title, ...txt(26, 700, C.text)}}>Why3 IDE</div>
          </div>
          {/* left pane: the goal tree */}
          <div style={{position: 'absolute', left: 0, top: TH, width: LW, height: h - TH, borderRight: `1px solid ${C.line}`, background: '#191b21'}}>
            {tree > 0 ? (
              <div style={{opacity: tree}}>
                <div style={{position: 'absolute', left: 20, top: 24, ...txt(28, 700, C.text, true)}}>▾ add_one</div>
                {['[integer overflow]', '[add_one ensures]'].map((t, i) => (
                  <div key={i} style={{position: 'absolute', left: 14, top: 78 + i * 56, width: LW - 28, height: 46, borderRadius: 6, background: i === 1 && selected > 0 ? rgba(C.blue, 0.25 * selected) : 'transparent'}}>
                    <div style={{position: 'absolute', left: 60, top: 8, ...txt(24, 600, '#c9ced8', true)}}>{t}</div>
                    <div style={{position: 'absolute', left: 32, top: 23}}>
                      {i === 0 ? (ok1 > 0 ? <Tick x={0} y={0} s={30} p={ok1} /> : null)
                        : allGreen ? <Tick x={0} y={0} s={30} />
                        : dashedOk > 0 ? <Tick x={0} y={0} s={30} dashed o={dashedOk} />
                        : q2 > 0 ? <Tick x={0} y={0} s={30} kind="q" c={C.blue} p={q2} /> : null}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          {/* top right: the task */}
          <div style={{position: 'absolute', left: LW, top: TH, width: w - LW, height: (h - TH) * 0.62, borderBottom: `1px solid ${C.line}`}}>
            {task > 0 ? (
              <div style={{opacity: task}}>
                <div style={{position: 'absolute', left: 16, top: 10, padding: '4px 16px', borderRadius: '8px 8px 0 0', background: '#2b2f38', ...txt(22, 700, C.text)}}>Task</div>
                <div style={{position: 'absolute', left: 16, right: 16, top: 46, height: 1, background: C.line}} />
                <Bars x={36} y={74} n={3} w={(w - LW) * 0.55} o={hyp} gap={34} />
                {pre > 0 ? <div style={{position: 'absolute', left: 36, top: 176, opacity: hyp, ...txt(28, 700, pre > 0.5 ? C.gold : '#8b919c', true)}}>a@ &lt; i64::MAX@</div> : null}
                {goal > 0 ? <div style={{position: 'absolute', left: 30, top: 228, width: ((w - LW) * 0.6) * goal, height: 3, background: C.text}} /> : null}
                {goal > 0 ? <div style={{position: 'absolute', left: 36, top: 246, opacity: goal, padding: '2px 10px', borderRadius: 8, border: red > 0 ? `3px solid ${rgba(C.red, red)}` : '3px solid transparent', ...txt(32, 700, C.text, true)}}>a@ + 1 = a@ + 2</div> : null}
              </div>
            ) : null}
          </div>
          {/* bottom right: messages */}
          <div style={{position: 'absolute', left: LW, top: TH + (h - TH) * 0.62, width: w - LW, height: (h - TH) * 0.38, background: msgs > 0 ? rgba(C.slate, 0.06 * msgs) : undefined}}>
            {msgs > 0 ? <Bars x={36} y={30} n={3} w={(w - LW) * 0.7} o={msgs} c="#4a505c" gap={32} /> : null}
          </div>
        </div>
      </div>
    );
  };

export const F17: React.FC = () => {
  const S = useS();
  // the eyepiece: closes to a pinpoint on "fails,", opens on "opens" over about a second
  const close = S.ease('3.76s', 16);
  const open = S.ease('5.00s', 30);
  const r = S.on('5.00s') ? lerp(6, 1000, open) : lerp(1400, 6, close);
  const irisOn = S.on('3.76s') && !S.on('5.00s', 32);
  const vig = S.on('5.00s', 32);
  const IX = 220, IY = 230, IW = 1480, IH = 740;
  const capP = S.ease('34.48s', 16);
  const inside = S.on('4.40s');
  const ptr = S.ease('15.84s', 14);
  const clickP = S.on('15.84s', 14) ? S.lin('15.84s', 10, 14) : 0;
  const LW = IW * 0.34;
  const ptrX = lerp(IX + LW + 200, IX + 150, ptr), ptrY = lerp(IY + 500, IY + 50 + 78 + 56 + 26, ptr);
  return (
    <>
      <H color={C.blue}>Looking inside with -i</H>
      {/* the bench view before the eyepiece */}
      {!inside ? (
        <>
          <Sheet x={100} y={300} w={680} s={0.6} rows={[{cell: <CellMark kind="ok" />}, {cell: <CellMark kind="q" />}]} />
          <In at="1.20s" x={620} y={320} from="fade">
            <div style={{padding: '16px 26px', borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, ...txt(40, 500, C.text, true)}}>
              <span style={{color: C.green}}>$ </span>{typed('cargo creusot add_one', S.lin('1.20s', 12))}
              {S.on('1.68s') ? <span style={{color: S.on('2.16s') ? C.gold : C.text, fontWeight: 800, textShadow: S.on('2.16s') ? `0 0 14px ${rgba(C.gold, 0.7)}` : undefined}}>{typed(' -i', S.lin('1.68s', 6))}</span> : null}
            </div>
          </In>
        </>
      ) : null}
      {/* the IDE window (sketch) */}
      {inside && capP < 1 ? (
        <>
          <IdeWindow x={IX} y={IY} w={IW} h={IH} title={S.lin('6.56s', 8)} tree={S.lin('9.28s', 10)} ok1={S.on('12.48s') ? S.lin('12.48s', 8) : 0}
            q2={S.on('14.64s') && !S.on('32.48s') ? S.lin('14.64s', 8) : 0} dashedOk={S.lin('32.48s', 8)} selected={S.on('15.84s', 14) ? 1 : 0}
            task={S.lin('17.60s', 8)} hyp={S.lin('20.20s', 10)} pre={S.on('21.28s') ? 1 : 0} goal={S.ease('23.28s', 12)} red={S.lin('27.92s', 8)} msgs={S.lin('29.60s', 10)} />
          {S.on('32.48s') ? <div style={{position: 'absolute', left: IX + 30, top: IY + IH - 70, opacity: S.lin('32.48s', 8), ...txt(28, 600, C.green), fontStyle: 'italic'}}>if everything proves</div> : null}
          {S.on('15.84s') && !S.on('29.60s') ? <Pointer x={ptrX} y={ptrY} click={clickP} o={1 - S.lin('29.00s', 10)} /> : null}
          {S.on('6.56s') ? <Illus x={IX + IW - 160} y={IY + IH + 14} t="sketch" /> : null}
        </>
      ) : null}
      {/* the eyepiece's iris (heavy effect, about 1.7 s), then a static soft rim */}
      {irisOn ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={[irisWipe({center: [0.5, 0.53], points: 64, outerRadius: Math.max(6, r), feather: Math.max(1, Math.min(160, r * 0.25))})]}>
          <div style={{position: 'absolute', inset: 0, background: '#050608'}} />
        </Fx>
      ) : null}
      {vig ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: 'radial-gradient(circle 1080px at 50% 53%, transparent 85%, rgba(5,6,8,0.95) 100%)'}} /> : null}
      {/* the cap */}
      {capP > 0 ? (
        <div style={{position: 'absolute', left: 960 - 395, top: lerp(-1000, 600 - 395, capP), width: 790, height: 790, boxSizing: 'border-box', borderRadius: 395, background: 'radial-gradient(circle at 40% 35%, #3b414e, #1b1e24 70%)', border: `6px solid ${C.slate}`, boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
          {S.on('36.88s') ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: S.lin('36.88s', 8), ...txt(48, 700, C.text)}}><span style={{fontFamily: MONO, color: C.gold}}>-i</span>: only on failure</div> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-4 · --ide-always and --replay (callback: S6-3's IDE window, small)
export const F18: React.FC = () => {
  const S = useS();
  const half = S.ease('s1', 18);
  const chipT = S.on('12.48s') ? 'cargo creusot add_one --ide-always' : '--ide-always';
  const chipP = S.on('12.48s') ? S.lin('12.48s', 16) : S.lin('1.76s', 16);
  const slides = S.ease('10.08s', 12), back = S.ease('10.72s', 12);
  const wander = S.on('7.88s') ? S.lin('7.88s', 40) : 0;
  // s1: the analyser, the notebook, a search scatter
  const AX = 1260, AY = 420;
  const scatterStart = S.on('18.88s') ? '18.88s' : '17.12s';
  const stop = S.on('22.24s');
  const nDots = S.on('17.12s') && !stop ? Math.min(60, Math.floor((S.f - S.at(scatterStart)) / 1.5)) : 0;
  const clear = stop ? 1 - S.lin('22.24s', 8) : 1;
  const readback = (i: number) => S.on('24.00s', i * 14) ? S.ease('24.00s', 14, i * 14) : 0;
  const NBX = 960, NBY = 640;
  return (
    <>
      <H color={C.slate}>--ide-always and --replay</H>
      <Bench y={900} />
      {/* --ide-always */}
      <div style={{opacity: 1 - half}}>
        <div style={{position: 'absolute', left: 100, top: 260, opacity: S.lin('1.76s', 6)}}>
          <Chip mono color={C.blue} size={32}>{typed(chipT, chipP)}</Chip>
        </div>
        {S.on('3.92s') ? (
          <div style={{opacity: S.lin('3.92s', 8), transform: `scale(${lerp(0.8, 1, S.sp('3.92s'))})`, transformOrigin: '400px 400px'}}>
            <IdeWindow x={100} y={350} w={1000} h={560} s={0.6} allGreen={S.on('6.28s')} ok1={S.on('6.28s') ? 1 : 0} q2={0} />
            {S.on('7.88s') ? <Pointer x={100 + 600 * 0.34 * (0.3 + 0.5 * Math.sin(wander * 5))} y={350 + 0.6 * (130 + 60 * Math.sin(wander * 7))} o={1 - S.lin('9.28s', 8)} /> : null}
          </div>
        ) : null}
        {/* the stage that holds one slide */}
        {S.on('9.28s') ? (
          <div style={{position: 'absolute', left: 140, top: 720, width: 520, height: 140, opacity: S.lin('9.28s', 8)}}>
            <div style={{position: 'absolute', left: 0, top: 70, width: 520, height: 50, borderRadius: 10, background: '#3b414e', border: `3px solid ${C.slate}`}} />
            <div style={{position: 'absolute', left: 190, top: 40, width: 140, height: 34, border: `3px solid ${C.slate}`, borderBottom: 'none', borderRadius: '6px 6px 0 0'}} />
          </div>
        ) : null}
        {S.on('10.08s') ? [0, 1, 2].map(i => {
          const fits = i === 0;
          const tx = fits ? lerp(700, 335, slides) : lerp(700 + i * 150, 520 + i * 40, slides) + back * (180 + i * 120);
          return <div key={i} style={{position: 'absolute', left: tx, top: 730, width: 130, height: 40, borderRadius: 4, background: rgba('#dfe8f0', 0.15), border: `2px solid ${rgba('#dfe8f0', 0.6)}`, opacity: fits ? 1 : 1 - 0.5 * back, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, '#c9ced8', true)}}>Coma</div>;
        }) : null}
        {S.on('10.72s') ? <div style={{position: 'absolute', left: 140, top: 870, opacity: S.lin('10.72s', 8), ...txt(26, 600, C.dim)}}>one Coma file: name one function</div> : null}
      </div>
      {/* --replay */}
      {S.on('s1') ? (
        <div style={{opacity: S.lin('s1', 10)}}>
          <LibCard x={100} y={560} s={22} fx={{6: {bg: S.on('18.88s') ? rgba(C.orange, 0.25 * S.lin('18.88s', 6)) : undefined}}} />
          {S.on('18.88s') ? <div style={{position: 'absolute', left: 520, top: 520, opacity: S.lin('18.88s', 6), padding: '2px 10px', borderRadius: 6, border: `2px solid ${C.orange}`, ...txt(22, 700, C.orange)}}>edit</div> : null}
          <Analyser x={AX} y={AY} name="analyser" screen={<>
            {Array.from({length: nDots}, (_, i) => <div key={i} style={{position: 'absolute', left: 10 + rnd('sx' + i) * 480, top: 10 + rnd('sy' + i) * 125, width: 8, height: 8, borderRadius: 4, background: rgba(C.slate, 0.6), opacity: clear}} />)}
            {S.on('15.44s') ? <div style={{position: 'absolute', right: 16, top: 12, width: 40, height: 40}}><Tick x={20} y={20} s={40} kind="q" /></div> : null}
            {[0, 1, 2].map(i => readback(i) > 0 ? <div key={i} style={{position: 'absolute', left: 30, top: 24 + i * 38, display: 'flex', alignItems: 'center', gap: 10, opacity: readback(i)}}><span style={{...txt(24, 800, C.green)}}>✓</span><span style={{display: 'inline-block', width: 160 - i * 20, height: 4, background: C.slate}} /></div> : null)}
          </>} />
          <Notebook x={NBX} y={NBY} ticks={1} />
          <div style={{position: 'absolute', left: NBX, top: NBY + 160, ...txt(24, 700, C.teal, true)}}>proof.json</div>
          {[0, 1, 2].map(i => {
            const p = readback(i);
            if (p <= 0 || p >= 1) return null;
            return <div key={'f' + i} style={{position: 'absolute', left: lerp(NBX + 40, AX + 50, p), top: lerp(NBY + 30 + i * 26, AY + 80 + i * 38, p), ...txt(22, 800, C.green)}}>✓ ——</div>;
          })}
          {S.on('19.72s') && !stop ? <TimeChip x={AX + 120} y={AY + 330} t="searching…" pending at="19.72s" /> : null}
          {S.on('21.52s') ? <div style={{position: 'absolute', left: 960, top: 260, opacity: S.lin('21.52s', 6)}}><Chip mono color={C.teal} size={32}>{typed('--replay', S.lin('21.52s', 10))}</Chip></div> : null}
          {S.on('27.60s') ? (
            <div style={{position: 'absolute', left: 960, top: 420, opacity: S.lin('27.60s', 8)}}>
              <div style={{padding: '8px 18px', borderRadius: 10, border: `2px dashed ${C.dim}`, ...txt(30, 600, C.dim)}}>new search</div>
              <div style={{position: 'absolute', left: -8, top: 24, width: 220 * S.ease('27.60s', 10), height: 4, background: C.red, transform: 'rotate(-6deg)'}} />
            </div>
          ) : null}
          {S.on('28.88s') ? (
            <div style={{position: 'absolute', left: NBX + 240, top: NBY + 40, opacity: S.lin('28.88s', 8), display: 'flex', alignItems: 'center', gap: 14}}>
              <svg width={36} height={110}><rect x={10} y={20} width={16} height={86} rx={4} fill="#3b414e" stroke={C.slate} strokeWidth={2} /><rect x={8} y={2 + (1 - S.ease('28.88s', 10)) * -20} width={20} height={40} rx={5} fill={C.teal} /></svg>
              <div style={{...txt(28, 700, C.teal), fontStyle: 'italic'}}>not updated</div>
            </div>
          ) : null}
          <Illus x={AX} y={AY - 60} />
        </div>
      ) : null}
    </>
  );
};
