// Scenes for section 3: The interface (S3-1, S3-2, S3-3, S3-4)
import React from 'react';
import {C, FONT, MONO, rgba, useS, H, Svg, In, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Cap, Draw, Tx, Pipe, Joint, Drop, Mark, CodeCard, Tok, Coupling, Stub, Led, Scope, pulsePath, lerp, clamp01, mix} from '../motifs';

type K = string | number;
const PROTO = 'void Log(enum eLogSubSystem sys, enum eLogLevel level, char *msg);';

// S3-1: dimension callouts, like the spec drawing of a fitting
export const F09: React.FC = () => {
  const S = useS();
  const CX = 230, CY = 430, FS = 34, cw = FS * 0.6, x0 = CX + 2 + 8 + 5 + 22;
  const span = (tok: string): [number, number] => { const i = PROTO.indexOf(tok); return [x0 + i * cw, x0 + (i + tok.length) * cw]; };
  const sLog = span('Log'), sSys = span('enum eLogSubSystem sys'), sLev = span('enum eLogLevel level'), sMsg = span('char *msg');
  const DY = 530;
  const dim = (sp: [number, number], k: K, c: string) => {
    const p = S.ease(k, 14);
    if (p <= 0) return null;
    const [a, b] = sp, m = (a + b) / 2, h = (b - a) / 2 * p;
    return (
      <g>
        <line x1={m - h} y1={DY} x2={m + h} y2={DY} stroke={c} strokeWidth={3} />
        <line x1={m - h} y1={DY - 14} x2={m - h} y2={DY + 14} stroke={c} strokeWidth={3} />
        <line x1={m + h} y1={DY - 14} x2={m + h} y2={DY + 14} stroke={c} strokeWidth={3} />
        <path d={`M${m - h},${DY} l12,-7 l0,14 z M${m + h},${DY} l-12,-7 l0,14 z`} fill={c} opacity={p} />
      </g>
    );
  };
  const chip = (n: string, x: number, k: K) => {
    const p = S.ease(k, 12);
    return (
      <g>
        <g opacity={S.ease('2.00s', 14)}>
          <circle cx={x} cy={300} r={26} fill={rgba(C.teal, 0.18)} stroke={C.teal} strokeWidth={3} />
          <Tx x={x} y={310} s={28} c={C.teal}>{n}</Tx>
        </g>
        {p > 0 ? <Draw d={`M${x},326 L${x},${CY - 6}`} p={p} c={rgba(C.teal, 0.8)} w={3} len={200} /> : null}
      </g>
    );
  };
  const listK = ['22.24s', '23.48s', '24.24s', '24.96s', '25.60s'];
  const list = ['eComms', 'eDisplay', 'eSystem', 'eSensor', 'eFirmwareUpdate'];
  const tb = S.ease('28.08s', 14);
  return (
    <>
      <H color={C.teal} at={0}>Three requirements, one line of C</H>
      <CodeCard x={CX} y={CY} w={1460} s={FS} gutter={C.teal} at="2.00s" lines={[{t: <>void <Tok at="3.52s" c={C.teal}>Log</Tok>(<Tok at="9.48s" c={C.teal}>enum eLogSubSystem sys</Tok>, <Tok at="12.76s" c={C.teal}>enum eLogLevel level</Tok>, <Tok at="16.00s" c={C.teal}>char *msg</Tok>);</>}]} />
      <Svg>
        {chip('1', (sLog[0] + sLog[1]) / 2, '3.52s')}
        {chip('2', (sSys[0] + sSys[1]) / 2, '9.48s')}
        {chip('3', (sLev[0] + sLev[1]) / 2, '12.76s')}
        {dim(sLog, '3.52s', C.gold)}
        {dim(sSys, '9.48s', C.gold)}
        {dim(sLev, '12.76s', C.gold)}
        {dim(sMsg, '16.00s', C.gold)}
        {/* the title block's frame */}
        {tb > 0 ? <g opacity={tb}>
          <rect x={1300} y={780} width={500} height={160} fill="none" stroke={C.dim} strokeWidth={3} />
          <line x1={1300} y1={860} x2={1800} y2={860} stroke={C.dim} strokeWidth={2} opacity={S.ease('29.52s', 10)} />
        </g> : null}
      </Svg>
      <Lb at="6.88s" x={sLog[0] - 40} y={DY + 26} s={28} c={C.gold}>whatever is<br />underneath</Lb>
      <Lb at="9.48s" x={sSys[0] + 50} y={DY + 26} s={28} c={C.gold}>which subsystem</Lb>
      <Lb at="12.76s" x={sLev[0] + 50} y={DY + 26} s={28} c={C.gold}>how important</Lb>
      <Lb at="17.28s" x={sMsg[0] - 10} y={DY + 26} s={28} c={C.gold}>a plain string</Lb>
      {/* parts list under the sys callout */}
      {S.on('18.96s') ? <div style={{position: 'absolute', left: sSys[0] + 50, top: DY + 76, width: 330, borderTop: `2px solid ${C.dim}`, opacity: S.ease('18.96s', 10)}}>
        {list.map((n, i) => <div key={n} style={{fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.text, padding: '3px 6px', borderBottom: `1px solid ${rgba(C.dim, 0.4)}`, opacity: S.ease(listK[i], 8), height: 40, boxSizing: 'border-box'}}>{S.on(listK[i]) ? n : ''}</div>)}
      </div> : null}
      <Illus x={sSys[0] + 400} y={DY + 84} t="for example" at="18.96s" />
      <Lb at="28.08s" x={1324} y={796} s={30} c={C.text}>prototype: will change</Lb>
      <Lb at="29.52s" x={1324} y={878} s={30} c={C.text}>shorthand for the team</Lb>
      <Illus x={1300} y={740} t="illustration" at="28.08s" />
    </>
  );
};

// ---------------------------------------------------------------- the relief valve (S3-2, S3-3)
const LEVELS = ['eDebug', 'eInfo', 'eWarning', 'eError', 'eCritical', 'eNoLogging'];
type VDrop = {y: number; o?: number; c?: string; label?: string; x?: number};
const Valve: React.FC<{x: number; y0: number; y1: number; set: number; marks?: boolean[]; lift?: number; drops?: VDrop[]; o?: number; dim?: number; needle?: number; glow?: number; name?: string; inlet?: number}> =
  ({x, y0, y1, set, marks = [true, true, true, true, true, true], lift = 0, drops = [], o = 1, dim = 0, needle = 1, glow = 0, name, inlet = 1}) => {
    if (o <= 0) return null;
    const my = (i: number) => y1 - 50 - i * (y1 - y0 - 90) / 5;
    const sy = my(set);
    return (
      <g opacity={o * (1 - 0.6 * dim)}>
        <rect x={x - 40} y={y0} width={80} height={y1 - y0} rx={14} fill={rgba(C.slate, 0.08)} stroke={C.slate} strokeWidth={4} />
        {/* the spring above the seat */}
        <path d={Array.from({length: 7}, (_, i) => `${i ? 'L' : 'M'}${x + (i % 2 ? 22 : -22)},${lerp(y0 + 16, sy - 14 - lift * 30, i / 6)}`).join(' ')} fill="none" stroke={rgba(C.slate, 0.7)} strokeWidth={3} />
        <rect x={x - 32} y={sy - 10 - lift * 30} width={64} height={14} rx={4} fill={C.slate} />
        {marks.map((m, i) => m ? <line key={i} x1={x - 62} y1={my(i)} x2={x - 42} y2={my(i)} stroke={i === 4 ? C.red : i === 5 ? C.dim : C.slate} strokeWidth={4} /> : null)}
        {needle > 0 ? <g opacity={needle}>
          {glow > 0 ? <circle cx={x + 58} cy={sy} r={22} fill={rgba(C.gold, 0.35 * glow)} /> : null}
          <path d={`M${x + 44},${sy} l22,-12 l0,24 z`} fill={C.gold} />
        </g> : null}
        {inlet > 0 ? <g opacity={inlet}><Pipe d={`M${x},${y1} L${x},${y1 + 50}`} w={22} /></g> : null}
        {drops.map((d, i) => d.o === 0 ? null : <Drop key={i} x={d.x ?? x} y={d.y} s={0.75} c={d.c || C.blue} o={d.o ?? 1} />)}
        {name ? <text x={x} y={y1 + 90} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={30} fontWeight={700}>{name}</text> : null}
      </g>
    );
  };
const vY = (y0: number, y1: number, i: number) => y1 - 50 - i * (y1 - y0 - 90) / 5;

// S3-2: a pressure-relief valve with a set-point; the printf slab lifted out of the code space
export const F10: React.FC = () => {
  const S = useS();
  const VX = 1640, Y0 = 250, Y1 = 760;
  const marksK = ['3.36s', '5.44s', '6.64s', '7.36s', '8.00s', '10.08s'];
  const marks = marksK.map(k => S.on(k));
  const set = lerp(0, 2, S.ease('13.92s', 18));
  // eError drop: rises and lifts the seat at 17.28; eInfo drop at 18.32 stops below
  const eErr = S.ease('17.28s', 20), eInf = S.ease('18.32s', 16);
  const errY = lerp(Y1 + 30, vY(Y0, Y1, 3) - 30, eErr) - (S.on('17.28s', 20) ? S.ease('17.28s', 14, 20) * 150 : 0);
  const lift = S.on('17.28s') ? clamp01((S.f - S.at('17.28s') - 12) / 8) * (1 - clamp01((S.f - S.at('17.28s') - 34) / 10)) : 0;
  const infY = lerp(Y1 + 30, vY(Y0, Y1, 1), eInf);
  const vDim = S.ease('20.96s', 14);
  const pf = S.ease('23.36s', 14);
  const inlets = S.ease('24.44s', 14);
  const space = S.ease('26.32s', 16), full = S.ease('27.16s', 16), go = S.ease('29.36s', 18), alone = S.ease('31.60s', 12);
  const BX = 100, BW = 1720, BY = 920;
  return (
    <>
      <H color={C.lilac} at={0}>Levels, and no printf</H>
      <CodeCard x={100} y={240} w={820} s={26} gutter={C.lilac} at="0.48s" lines={[
        {t: 'enum eLogLevel {'}, {t: '  eDebug, eInfo, eWarning,'}, {t: '  eError, eCritical, eNoLogging'}, {t: '};'},
        {t: "// output if logging is on globally", at: '13.92s', c: C.gold, g: C.gold, type: 14},
        {t: "// and level >= the subsystem's output level", at: '13.92s', c: C.gold, g: C.gold, type: 18},
      ]} />
      <Illus x={940} y={248} t="for example" at="0.48s" />
      <Svg>
        <Valve x={VX} y0={Y0} y1={Y1} set={set} marks={marks} lift={lift} o={S.ease('1.76s', 14)} dim={vDim * (1 - 0)} needle={S.ease('13.92s', 10)} glow={S.on('19.92s') ? clamp01(1 - Math.abs(S.f - S.at('19.92s') - 8) / 10) : 0}
          drops={[{y: errY, o: S.on('17.28s') ? 1 - S.ease('17.28s', 10, 30) : 0, label: 'eError'}, {y: infY, o: S.on('18.32s') ? 1 - S.ease('18.32s', 10, 40) : 0}]} />
        {/* inlet shutoff, shown open */}
        {S.on('16.48s') ? <g opacity={S.ease('16.48s', 10) * (1 - vDim * 0.6)}>
          <circle cx={VX} cy={Y1 + 30} r={16} fill={C.panel} stroke={C.slate} strokeWidth={3} />
          <line x1={VX} y1={Y1 + 12} x2={VX} y2={Y1 + 48} stroke={C.green} strokeWidth={5} strokeLinecap="round" />
        </g> : null}
        {/* the code-space bar */}
        {space > 0 ? <g opacity={space}>
          <rect x={BX} y={BY} width={BW} height={50} rx={10} fill="none" stroke={C.line} strokeWidth={3} />
          <rect x={BX + 4} y={BY + 4} width={(BW - 8) * lerp(0.62, 1, full)} height={42} rx={8} fill={rgba(C.blue, 0.22)} />
          <g transform={`translate(0,${-go * 90})`} opacity={1 - alone}>
            <rect x={BX + 700} y={BY + 4} width={520} height={42} rx={8} fill={mix(rgba(C.gold, 0.4), rgba(C.red, 0.35), go)} stroke={go > 0 ? C.red : C.gold} strokeWidth={3} />
            <Tx x={BX + 960} y={BY + 36} s={26} c={C.text} mono>printf</Tx>
          </g>
        </g> : null}
      </Svg>
      {/* scale labels */}
      {LEVELS.map((n, i) => <Lb key={n} at={marksK[i]} x={VX - 300} y={vY(Y0, Y1, i) - 18} w={230} s={26} mono right c={i === 4 ? C.red : i === 5 ? C.dim : C.text} dim="20.96s">{n}</Lb>)}
      <Lb at="12.80s" x={1080} y={vY(Y0, Y1, 5) - 72} s={24} c={C.dim} out="20.96s">no message is ever this level</Lb>
      <Lb at="13.92s" x={VX + 74} y={vY(Y0, Y1, 2) - 52} s={24} c={C.gold} dim="20.96s">set-point</Lb>
      <Lb at="17.28s" d={18} x={VX + 50} y={vY(Y0, Y1, 3) - 140} s={24} c={C.green} out="20.96s">eError ✓ passes</Lb>
      <Lb at="18.32s" d={14} x={VX + 50} y={vY(Y0, Y1, 1) - 16} s={24} c={C.dim} out="20.96s">eInfo ✗ held</Lb>
      <Lb at="19.92s" x={VX + 74} y={vY(Y0, Y1, 2) + 8} s={24} c={C.gold} dim="20.96s">output level</Lb>
      {/* the Log card, the printf fitting, and LogWithNum */}
      <CodeCard x={100} y={560} w={1230} s={22} gutter={C.teal} at="22.32s" lines={[
        {t: <>void Log(enum eLogSubSystem sys, enum eLogLevel level, <Tok at="22.32s" c={C.teal}>char *msg</Tok>);</>},
        {t: <>void LogWithNum(enum eLogSubSystem sys, enum eLogLevel level, char *msg, <Tok at="34.12s" c={C.teal}>int number</Tok>);</>, at: '34.12s', type: 16},
      ]} />
      {pf > 0 ? <div style={{position: 'absolute', left: 300, top: 700 - go * 60, opacity: pf * (1 - alone), display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{padding: '16px 40px', borderRadius: 14, background: rgba(C.gold, 0.14), border: `3px solid ${go > 0 ? C.red : C.gold}`, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.gold}}>printf</div>
        {['%d', '%s', '…'].map((t, i) => <div key={t} style={{opacity: clamp01(inlets * 3 - i), padding: '6px 14px', borderRadius: 10, border: `2.5px solid ${C.gold}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold}}>{t}</div>)}
      </div> : null}
      {go > 0 ? <div style={{position: 'absolute', left: 820, top: 820 - go * 90, opacity: go * (1 - alone)}}><span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.red}}>✗ first to go</span></div> : null}
      <Lb at="26.32s" x={BX} y={BY - 44} s={26} c={C.dim} out="32.48s">code space</Lb>
      <Lb at="37.76s" x={1000} y={720} s={30} c={C.teal}>↑ one integer</Lb>
      <Illus x={1690} y={840} t="illustration" at="1.76s" />
    </>
  );
};

// S3-3: pause — three drops tried against two set-points
export const F11: React.FC = () => {
  const S = useS();
  const DX = 1200, CXv = 1560, Y0 = 380, Y1 = 760, FY = 920;
  const comSet = S.on('7.20s') ? lerp(0, 3, S.ease('7.20s', 18)) : 0;
  // drop 1 (Display, eDebug): rises 18.07, meets needle 20.43, out 21.55
  const d1r = S.ease('18.07s', 30), d1o = S.ease('21.55s', 24);
  const d1Y = d1o > 0 ? lerp(vY(Y0, Y1, 0) - 30, Y0 - 20, d1o) : lerp(Y1 + 30, vY(Y0, Y1, 0) - 10, d1r) - S.ease('20.43s', 10) * 20;
  const lift1 = S.ease('20.43s', 10) * (1 - S.ease('21.55s', 10, 10));
  // drop 2 (Comms, eWarning): rises 22.59, stops 23.91, drains 25.07
  const d2Y = lerp(Y1 + 30, vY(Y0, Y1, 2), S.ease('22.59s', 30)) + S.ease('25.07s', 20) * 140;
  const d2o = S.on('22.59s') ? 1 - S.ease('25.07s', 18) : 0;
  // drop 3 (Comms, eCritical): rises 27.31, lifts 29.15, through 30.59, arrives 36.31
  const d3r = S.ease('27.31s', 40), d3o = S.ease('30.59s', 24);
  const d3Y = d3o > 0 ? lerp(vY(Y0, Y1, 3) - 30, Y0 - 20, d3o) : lerp(Y1 + 30, vY(Y0, Y1, 3) - 10, d3r) - S.ease('29.15s', 10) * 20;
  const lift3 = S.ease('29.15s', 10) * (1 - S.ease('30.59s', 10, 10));
  // in the pipe: drop 1 then drop 3 travel along the foot
  const p1 = S.ease('21.55s', 40, 20), p3 = S.ease('30.59s', 30, 22), arr = S.ease('36.31s', 14);
  const runX = (p: number, x0: number, end: number) => lerp(x0, end, p);
  return (
    <>
      <H color={C.gold} at={0}>Which messages get through?</H>
      <CodeCard x={100} y={240} w={860} s={26} gutter={C.blue} lines={[
        {t: 'LogGlobalOn();', at: '1.84s'},
        {t: 'LogSetOutputLevel(eDisplay, eDebug);', at: '3.84s', type: 16},
        {t: 'LogSetOutputLevel(eComms, eError);', at: '7.68s', type: 16},
      ]} />
      <CodeCard x={100} y={430} w={860} s={26} gutter={C.blue} at="9.28s" lines={[
        {t: '1  Log(eDisplay, eDebug,    "redraw row 12");', hl: '18.07s', hlOut: '22.59s'},
        {t: '2  Log(eComms,   eWarning,  "retrying packet");', hl: '22.59s', hlOut: '27.31s'},
        {t: '3  Log(eComms,   eCritical, "link lost");', hl: '27.31s', hlOut: '31.39s'},
      ]} />
      <Lb at="11.84s" x={100} y={600} w={860} s={36} c={C.text} wrap>Which of these three messages reach the pipe?</Lb>
      <Svg>
        <Valve x={DX} y0={Y0} y1={Y1} set={0} marks={[true, true, true, true, true, true]} o={S.ease('0.6s', 14)} needle={S.ease('5.20s', 10)} lift={lift1} name="Display"
          drops={[{y: d1Y, o: S.on('18.07s') ? 1 - S.ease('21.55s', 6, 18) : 0}]} />
        <Valve x={CXv} y0={Y0} y1={Y1} set={comSet} o={S.ease('0.6s', 14, 4)} needle={S.ease('5.20s', 10)} lift={lift3} name="Comms" dim={S.ease('34.03s', 14)}
          drops={[{y: d2Y, o: d2o, c: C.slate}, {y: d3Y, o: S.on('27.31s') ? 1 - S.ease('30.59s', 6, 18) : 0, c: C.red}]} />
        {/* outlets from each valve's top, down to the copper pipe along the foot */}
        <g opacity={S.ease('11.84s', 14)}>
          <path d={`M${DX},${Y0} L${DX},${Y0 - 30} L${DX + 170},${Y0 - 30} L${DX + 170},${FY}`} fill="none" stroke={C.copper} strokeWidth={6} />
          <path d={`M${CXv},${Y0} L${CXv},${Y0 - 30} L${CXv + 170},${Y0 - 30} L${CXv + 170},${FY}`} fill="none" stroke={C.copper} strokeWidth={6} />
          <Pipe d={`M100,${FY} L1820,${FY}`} w={30} c={C.copper} />
          <Tx x={1810} y={FY + 56} s={26} c={C.copper} a="end">the pipe</Tx>
        </g>
        {p1 > 0 ? <Drop x={runX(p1, DX + 170, 1700)} y={FY} s={0.8} /> : null}
        {p3 > 0 ? <Drop x={runX(p3, CXv + 170, 1660) + arr * 130} y={FY} s={0.8} c={C.red} /> : null}
        {/* marks beside the calls */}
        <Mark x={1000} y={467} ok p={S.ease('21.55s', 12)} s={0.9} />
        <Mark x={1000} y={506} p={S.ease('25.07s', 12)} s={0.9} c={C.dim} />
        <Mark x={1000} y={545} ok p={S.ease('30.59s', 12)} s={0.9} />
      </Svg>
      <Lb at="5.20s" x={DX + 70} y={vY(Y0, Y1, 0) - 18} s={24} c={C.gold} mono>eDebug</Lb>
      <Lb at="7.20s" x={CXv + 70} y={vY(Y0, Y1, 3) - 18} s={24} c={C.gold} mono>eError</Lb>
      <Lb at="32.39s" x={100} y={780} s={28} c={C.teal}><span style={{padding: '4px 14px', border: `2px solid ${C.teal}`, borderRadius: 999}}>3 · by priority</span></Lb>
      <Ring x={1760} y={190} />
      <Illus x={100} y={980} t="illustration" at="0.6s" />
    </>
  );
};

// S3-4: a quarter-turn shutoff, then a plumb line that never swings
export const F12: React.FC = () => {
  const S = useS();
  const aside = S.ease('9.20s', 16);
  const asideGone = S.ease('10.80s', 12);
  const lever = S.ease('3.52s', 12) * 90;
  const snap = S.ease('8.16s', 12);
  const CX = 960, CY = 640;
  const swap = S.ease('19.12s', 18);
  const spin = S.ease('19.12s', 10) * 1.2 + S.ease('19.12s', 10, 12);
  const starts = [60, 260, 460, 660], PW = 90;
  const real: [number, number][] = starts.map((a, i) => i === 0 ? [a, a + PW] : i === 1 ? [a, a + PW + 60 * (1 - snap)] : [a + 60 * (1 - snap), a + PW + 60 * (1 - snap)]);
  const NAMES = ['Log', 'LogWithNum', 'LogSetOutputLevel', 'LogGlobalOn', 'LogGlobalOff'];
  const glow = S.on('31.64s') ? clamp01(1 - Math.abs(S.f - S.at('31.64s') - 10) / 10) : 0;
  const callers: [string, number][] = [['Display', 560], ['Comms', 860], ['Sensor', 1160]];
  return (
    <>
      <H color={C.teal} at={0}>An off switch, and the boundary</H>
      {/* first card: the global switch */}
      <CodeCard x={1060} y={240} w={720} s={30} gutter={C.teal} at="0.48s" out="9.20s" lines={[{t: 'void LogGlobalOn();'}, {t: 'void LogGlobalOff();'}]} />
      <Svg>
        {asideGone < 1 ? <g opacity={(1 - 0.7 * aside) * (1 - asideGone)} transform={`translate(${aside * 200},0)`}>
          <g opacity={S.ease('2.08s', 14)}>
            <Pipe d="M1000,560 L1820,560" w={30} />
            <circle cx={1420} cy={560} r={34} fill={C.panel} stroke={C.slate} strokeWidth={4} />
            <circle cx={1420} cy={560} r={14} fill={C.slate} />
            <g transform={`rotate(${lever} 1420 560)`}><rect x={1420} y={548} width={130} height={24} rx={12} fill={rgba(C.slate, 0.4)} stroke={C.slate} strokeWidth={3} /></g>
            <Tx x={1420} y={740} s={28} c={lever > 45 ? C.red : C.green}>{lever > 45 ? 'logging: off' : 'logging: on'}</Tx>
          </g>
        </g> : null}
        {asideGone < 1 ? <g opacity={S.ease('5.20s', 14) * (1 - 0.7 * aside) * (1 - asideGone)} transform={`translate(${-aside * 80},0)`}>
          <Scope x={100} y={440} w={820} h={300} label="timing">
            <path d={pulsePath(starts.map(a => [a, a + PW] as [number, number]), 0, 820, 230, 90)} fill="none" stroke={rgba(C.gold, 0.35)} strokeWidth={10} />
            <path d={pulsePath(real, 0, 820, 230, 90)} fill="none" stroke={C.gold} strokeWidth={5} />
          </Scope>
        </g> : null}
        {/* the coupling with five names engraved round its flange */}
        <g opacity={S.ease('10.80s', 16)}>
          <Coupling x={CX} y={CY} w={600} names={NAMES} ns={22} spin={spin} glow={glow} />
          {/* the Logging body round the coupling's lower half */}
          <rect x={CX - 280} y={CY + 58} width={560} height={112} rx={18} fill="none" stroke={rgba(C.blue, 0.7)} strokeWidth={3} strokeDasharray="12 9" />
          <Tx x={CX - 262} y={CY + 94} s={24} c={C.blue} a="start">Logging</Tx>
        </g>
        {/* callers connect down to the flange only */}
        {callers.map(([n, x], i) => {
          const p = S.ease('12.20s', 14, i * 3);
          return p > 0 ? <g key={n} opacity={p}>
            <rect x={x - 110} y={460} width={220} height={66} rx={12} fill={rgba(C.blue, 0.16)} stroke={C.blue} strokeWidth={3.5} />
            <Tx x={x} y={503} s={28}>{n}</Tx>
            <Draw d={`M${x},526 L${x},${CY - 2}`} p={p} c={C.blue} w={4} len={200} />
          </g> : null;
        })}
        {S.on('13.20s') ? <g opacity={S.ease('13.20s', 10) * (1 - S.ease('13.20s', 14, 26))}>
          <path d={`M1270,500 C1340,560 1320,${CY + 80} 1250,${CY + 90} L1300,${CY + 60}`} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="10 8" />
        </g> : null}
        {/* LogInit and the line down to the serial driver */}
        {S.on('15.04s') ? <g opacity={S.ease('15.04s', 10)}>
          <rect x={CX + 90} y={CY + 100} width={170} height={44} rx={10} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />
          <Tx x={CX + 175} y={CY + 131} s={24} mono>LogInit()</Tx>
        </g> : null}
        <Stub x={CX} y={CY + 150} len={60} o={S.ease('17.44s', 14)} slide={swap}>
          <rect x={-110} y={0} width={220} height={50} rx={10} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={3} />
          <Tx x={0} y={34} s={26}>serial driver</Tx>
        </Stub>
        <Stub x={CX} y={CY + 150 + (1 - swap) * -40} len={60} o={S.ease('19.12s', 14, 14)}>
          <Led x={0} y={6} s={1} c={C.gold} />
        </Stub>
        {/* the plumb line and its still bob */}
        {S.on('19.12s') ? <g>
          <Draw d={`M1460,215 L1460,${lerp(215, 590, S.ease('19.12s', 14))}`} p={1} c={C.dim} w={2.5} len={500} />
          <path d={`M1460,${lerp(215, 590, S.ease('19.12s', 14))} l-12,0 l12,26 l12,-26 z`} fill={C.gold} />
        </g> : null}
      </Svg>
      <CodeCard x={100} y={240} w={1250} s={22} gutter={C.teal} at="10.80s" lines={[
        {t: 'void Log(enum eLogSubSystem sys, enum eLogLevel level, char *msg);'},
        {t: 'void LogWithNum(enum eLogSubSystem sys, enum eLogLevel level, char *msg, int number);'},
        {t: 'void LogSetOutputLevel(enum eLogSubSystem sys, enum eLogLevel level);'},
        {t: 'void LogGlobalOn();'}, {t: 'void LogGlobalOff();'},
      ]} />
      <Lb at="12.20s" x={1400} y={300} s={30} c={C.text} out="19.12s">callers: the flange only</Lb>
      <Lb at="21.60s" x={1490} y={480} s={28} c={C.text} w={330} wrap>nothing above the bar moves</Lb>
      <Lb at="25.24s" x={100} y={930} w={1720} s={32} c={C.text} center>other subsystems don't depend on how logging is done</Lb>
      <Lb at="27.68s" x={100} y={972} w={1720} s={30} c={C.teal} center>they just call the interface</Lb>
      <Illus x={1660} y={980} t="illustration" at="2.08s" />
    </>
  );
};
