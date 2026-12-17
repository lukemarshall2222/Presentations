// Part 1: cold open and "Two kinds of error".
import React from 'react';
import {C, FONT, MONO, H, useS, rgba, interpolate, CL} from '../kit';
import {paintRust} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {R, monoStack} from '../palette';
import {NavLights, Bell, Porthole, Crew, AbandonFlag, Siren} from '../ship';

// ------------------------------------------------------------------ S0001 Acknowledge it first
// read_username_from_file with `?` (check/cases/propagate_q, lines 4-9); shown first without the `?`s (illustration).
const RU = [
  ['fn read_username_from_file() -> Result<String, io::Error> {', ''],
  ['    let mut username_file = File::open("hello.txt")', ';'],
  ['    let mut username = String::new();', ''],
  ['    username_file.read_to_string(&mut username)', ';'],
  ['    Ok(username)', ''],
  ['}', ''],
];
export const S0001: React.FC = () => {
  const S = useS();
  const s = 34, lh = s * 1.5, X = 300, Y = 370, W = 1320;
  const stops = [0.32, 0.68];
  // the compile bar: runs to the first fallible call by {ack}, on to the second after {handle}, to the end on {ship}
  const reach1 = interpolate(S.f, [S.at('bar'), S.at('ack')], [0, stops[0]], CL);
  const reach2 = interpolate(S.f, [S.at('handle', 14), S.at('handle', 40)], [0, stops[1] - stops[0]], CL);
  const reach3 = interpolate(S.f, [S.at('ship'), S.at('ship', 30)], [0, 1 - stops[1]], CL);
  const bar = reach1 + reach2 + reach3;
  const halted1 = S.on('ack') && !S.on('handle');
  const halted2 = S.on('handle', 40) && !S.on('two');
  const q1 = S.ease('handle', 14), q2 = S.ease('two', 14);
  const state = (k: number) => k === 1 ? (S.on('handle') ? 'ok' : S.on('ack') ? 'bad' : '') : k === 3 ? (S.on('two') ? 'ok' : S.on('handle', 40) ? 'bad' : '') : '';
  const done = S.ease('ship', 16, 28);
  const barCol = done > 0 ? C.green : (halted1 || halted2) ? C.red : C.blue;
  return (<>
    <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: FONT, fontSize: 60, fontWeight: 800, color: C.text, opacity: S.ease('ack', 16)}}>
      handled <span style={{color: C.gold}}>before it compiles</span>
    </div>
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: RU.length * lh + 44, borderRadius: 18, background: R.code, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: S.ease('bar', 12)}}>
      {RU.map(([a, b], k) => {
        const st = state(k);
        const col = st === 'ok' ? C.green : st === 'bad' ? C.red : null;
        const qp = k === 1 ? q1 : k === 3 ? q2 : 0;
        return (
          <div key={k} style={{position: 'absolute', left: 0, right: 0, top: 22 + k * lh, height: lh, lineHeight: `${lh}px`, paddingLeft: 32, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', color: R.ident,
            background: col ? rgba(col, 0.14) : undefined, borderLeft: `6px solid ${col ?? 'transparent'}`}}>
            {paintRust(a)}
            {b ? <span style={{color: C.green, fontWeight: 700, opacity: qp, display: 'inline-block', transform: `translateY(${(1 - qp) * -18}px)`}}>?</span> : null}
            {b ? <span style={{color: R.punct, display: 'inline-block', transform: `translateX(${(qp - 1) * s * 0.6}px)`}}>{b}</span> : null}
          </div>
        );
      })}
    </div>
    <Illus x={X + W - 190} y={Y - 44} t="for example" o={S.ease('bar', 12) * 0.85} />
    {/* compile bar */}
    <div style={{position: 'absolute', left: X, top: Y + RU.length * lh + 90, width: W, height: 16, borderRadius: 8, background: rgba('#ffffff', 0.1), opacity: S.ease('bar', 12)}}>
      <div style={{width: `${bar * 100}%`, height: '100%', borderRadius: 8, background: barCol}} />
      {stops.map((t, k) => <div key={k} style={{position: 'absolute', left: `${t * 100}%`, top: -8, width: 4, height: 32, marginLeft: -2, background: rgba(C.dim, 0.5)}} />)}
    </div>
    <Lab x={X} y={Y + RU.length * lh + 124} s={28} c={barCol} o={S.ease('bar', 12)}>
      {done > 0 ? 'compiled: both failures answered' : halted1 || halted2 ? 'halted: this call can fail. What happens then?' : 'compiling…'}
    </Lab>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
export const S0002: React.FC = () => {
  const S = useS();
  const t = S.f - S.at('title');
  // one silent swing that dies away
  const swing = t < 0 ? 0 : 22 * Math.sin(t / 7) * Math.exp(-t / 22);
  const sub = 'panic!, Result, and reading what went wrong';
  const n = Math.floor(sub.length * S.lin('sub', 34));
  const ts = sub.slice(0, n);
  const paint = (str: string) => {
    // code words in mono and their roles' colours
    const out: React.ReactNode[] = [];
    const a = str.slice(0, Math.min(str.length, 6)), rest1 = str.slice(6);
    out.push(<span key="p" style={{fontFamily: monoStack(MONO), color: R.fn}}>{a}</span>);
    const i = rest1.indexOf('Result');
    if (i < 0) out.push(rest1);
    else { out.push(rest1.slice(0, i)); out.push(<span key="r" style={{fontFamily: monoStack(MONO), color: R.type}}>{rest1.slice(i, i + 6)}</span>); out.push(rest1.slice(i + 6)); }
    return out;
  };
  return (<>
    <Bell x={960} y={70} s={1.05} swing={swing} o={S.ease('title', 14)} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: FONT, fontSize: 150, fontWeight: 800, color: C.text, lineHeight: 1, opacity: S.ease('title', 22, 6), transform: `translateY(${(1 - S.ease('title', 22, 6)) * 30}px)`}}>
      Crash and <span style={{color: C.red}}>Burn</span>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', fontFamily: FONT, fontSize: 50, fontWeight: 600, color: C.dim, whiteSpace: 'pre'}}>
      {paint(ts)}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0101 Recoverable and unrecoverable
const ColHead: React.FC<{x: number; t: string; c: string; o: number}> = ({x, t, c, o}) => (
  <div style={{position: 'absolute', left: x, top: 270, width: 780, opacity: o}}>
    <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: c}}>{t}</div>
    <div style={{height: 6, borderRadius: 3, background: c, marginTop: 10, width: 780}} />
  </div>
);
const LX = 140, RX = 1000;
/** The two columns' pictures; shrink 0..1 moves each to a corner badge of its column. */
const ColPics: React.FC<{crew: number; mend: number; flag: number; shrink: number}> = ({crew, mend, flag, shrink}) => {
  const k = 1 - 0.58 * shrink;
  return (<>
    <div style={{position: 'absolute', left: LX + 390 + 300 * shrink, top: 560 - 250 * shrink, transform: `scale(${k})`, transformOrigin: '50% 50%'}}>
      <Porthole x={0} y={0} r={90} crack={1} mend={mend} />
      <Crew x={-190 + 70 * crew - 40 * mend} y={110} s={1.3} tool o={crew} />
    </div>
    <div style={{position: 'absolute', left: RX + 330 + 330 * shrink, top: 420 - 120 * shrink, transform: `scale(${k})`, transformOrigin: '0 0', opacity: Math.min(1, flag * 4)}}>
      <AbandonFlag x={0} y={0} s={1.25} raise={flag} />
    </div>
  </>);
};
export const S0101: React.FC = () => {
  const S = useS();
  const crew = S.ease('recover', 16), mend = S.ease('recover', 24, 18);
  const flag = S.ease('bug', 26);
  const shrink = S.ease('stop', 24, 30);
  return (<>
    <ColHead x={LX} t="recoverable" c={C.green} o={S.ease(0, 14)} />
    <ColHead x={RX} t="unrecoverable" c={C.red} o={S.ease(0, 14, 4)} />
    <ColPics crew={crew} mend={mend} flag={flag} shrink={shrink} />
    {S.on('recover', 40) ? <div style={{position: 'absolute', left: LX, top: 780 - 300 * shrink, width: 780, opacity: S.ease('recover', 14, 40)}}>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>file not found</div>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.green}}>⇒ report, retry</div>
    </div> : null}
    {S.on('stop') ? <div style={{position: 'absolute', left: RX, top: 780 - 300 * shrink, width: 780, opacity: S.ease('stop', 14)}}>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>index past the end</div>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.red}}>⇒ stop</div>
    </div> : null}
    {S.on('recover') ? <Illus x={LX + 600} y={880 - 300 * shrink} o={0.8 * (1 - shrink)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0102 No exceptions
export const S0102: React.FC = () => {
  const S = useS();
  const strike = S.ease('none', 14);
  const blink = S.f >= S.at('panic') ? interpolate(S.f - S.at('panic'), [0, 5, 12, 20], [0, 1, 0.25, 0.7], CL) : 0;
  return (<>
    <ColHead x={LX} t="recoverable" c={C.green} o={1} />
    <ColHead x={RX} t="unrecoverable" c={C.red} o={1} />
    <ColPics crew={1} mend={1} flag={1} shrink={1} />
    <div style={{position: 'absolute', left: LX, top: 480, width: 780}}>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>file not found</div>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.green}}>⇒ report, retry</div>
    </div>
    <div style={{position: 'absolute', left: RX, top: 480, width: 780}}>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>index past the end</div>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.red}}>⇒ stop</div>
    </div>
    {/* throw / catch across both columns, struck through on "no exceptions" */}
    {S.on('exc') ? <div style={{position: 'absolute', left: LX, top: 640, width: 1640, textAlign: 'center', opacity: S.ease('exc', 12) * (1 - S.lin('result', 12))}}>
      <span style={{position: 'relative', fontFamily: monoStack(MONO), fontSize: 64, fontWeight: 700, color: C.orange}}>
        throw  /  catch
        <span style={{position: 'absolute', left: -20, right: -20, top: '52%', height: 8, borderRadius: 4, background: C.red, transformOrigin: 'left', transform: `scaleX(${strike})`}} />
      </span>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim, marginTop: 8}}>{strike > 0.5 ? 'Rust has no exceptions' : 'exceptions, for both kinds'}</div>
    </div> : null}
    {S.on('result') ? <>
      <NavLights x={LX + 60} y={660} s={0.95} ok={S.ease('result', 14, 6)} err={S.ease('result', 14, 16)} gap={130} o={S.ease('result', 12)} />
      <div style={{position: 'absolute', left: LX + 380, top: 720, opacity: S.ease('result', 12, 10), fontFamily: monoStack(MONO), fontSize: 54, fontWeight: 700, color: R.type}}>Result&lt;T, E&gt;</div>
    </> : null}
    {S.on('panic') ? <>
      <Siren x={RX + 60} y={680} s={1.25} flash={blink} />
      <div style={{position: 'absolute', left: RX + 240, top: 720, opacity: S.ease('panic', 12, 4), fontFamily: monoStack(MONO), fontSize: 54, fontWeight: 700, color: R.fn}}>panic!</div>
    </> : null}
  </>);
};
