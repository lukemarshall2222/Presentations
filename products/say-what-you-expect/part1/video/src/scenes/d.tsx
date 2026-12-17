// Say what went wrong, and code that should panic (S0601-S0704).
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {C, FONT, MONO, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Question, useGapDim} from '../motifs';
import {monoStack, R} from '../palette';
import {Hall, Car, CarTopG, Out, W, mix} from '../world';
import {Verdict} from '../verdict';
import * as X from '../code';

// ------------------------------------------------------------------ S0601 Assert only what you mean
export const S0601: React.FC = () => {
  const S = useS();
  const CC = 1100, CX = 930, PY = 640, PH = 150, CW = 430, LW = 470, RW = 130;   // the nose: front panel, fixed centre, the '!'
  const x0 = CC - CW / 2 - LW - 8, x1 = CC - CW / 2, x2 = CC + CW / 2 + 8;
  const swaps = [['Hello', 'fn', 'chg', 12], ['Hi', 'chg', 'wel', 0], ['Welcome', 'wel', 'part', 0], ['Hello', 'part', '', 0]] as const;
  const nose = S.ease('fn', 30, 16), lit = S.on('has') ? S.ease('has', 14) : 0, br = S.ease('fn', 24, 50);
  const tg = rustGeom(1150, 214, 26), bx = (tg.colX(8 + 14) + tg.colX(8 + 23)) / 2, kx = CC;
  const plate = (x: number, w: number, t: string, o: {c?: string; rot?: number; y?: number; op?: number; fixed?: boolean}) => (
    <div style={{position: 'absolute', left: x, top: PY + (o.y ?? 0), width: w, height: PH, opacity: o.op ?? 1, transform: `rotate(${o.rot ?? 0}deg)`, transformOrigin: '0% 0%', boxSizing: 'border-box', borderRadius: 16,
      background: o.fixed ? 'linear-gradient(180deg,#fff,#d3d8e1 60%,#aeb6c4)' : 'linear-gradient(180deg,#dbe9ff,#9fbce6 60%,#7f9fcf)', border: `4px solid ${o.fixed ? '#5c6474' : '#43608c'}`, boxShadow: '0 10px 20px rgba(0,0,0,0.4)'}}>
      {[12, w - 32].map(a => [12, PH - 32].map(b => <div key={a + '' + b} style={{position: 'absolute', left: a, top: b, width: 12, height: 12, borderRadius: 6, background: '#39414f'}} />))}
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 84, fontWeight: 800, color: o.c ?? W.ink}}>{t}</div></div>);
  return (<>
    <Hall y={900} line={false} stripe={false} />
    <H>Only the part you're sure of</H>
    <RustCard x={100} y={214} s={26} at="fn" code={X.GREETING} />
    <RustCard x={1150} y={214} s={26} at="fn" d={26} code={X.GREETING_TEST} hl={[{line: 1, at: 'has', from: 15, to: 32, color: C.gold}]} />
    <Verdict x={1150 + 34 * 15.6 + 72} y={275} v="ok" at="fn" d={60} s={0.76} />
    <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, nose * 1.5), transform: `translateY(${(1 - nose) * 60}px)`}}>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <defs><linearGradient id="nb601" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f6f9" /><stop offset="1" stopColor="#aab2c0" /></linearGradient><radialGradient id="hl601"><stop offset="0" stopColor="#fffbe8" /><stop offset="1" stopColor="#e2cf95" /></radialGradient></defs>
        <ellipse cx={CX} cy={966} rx={800} ry={16} fill="#000" opacity={0.4} />
        {[-1, 1].map(k => <g key={k}><rect x={CX + k * 600 - 64} y={800} width={128} height={166} rx={22} fill={W.tyre} /><rect x={CX + k * 600 - 50} y={806} width={10} height={154} fill="#2b303a" /><rect x={CX + k * 600 + 40} y={806} width={10} height={154} fill="#2b303a" /></g>)}
        {/* bonnet edge, wings, bumper */}
        <path d={`M${CX - 740},${PY + 60} C${CX - 730},${PY - 60} ${CX - 620},${PY - 128} ${CX - 420},${PY - 150} C${CX - 200},${PY - 172} ${CX + 200},${PY - 172} ${CX + 420},${PY - 150} C${CX + 620},${PY - 128} ${CX + 730},${PY - 60} ${CX + 740},${PY + 60} L${CX + 730},${PY + 250} C${CX + 730},${PY + 268} ${CX + 716},${PY + 274} ${CX + 700},${PY + 274} L${CX - 700},${PY + 274} C${CX - 716},${PY + 274} ${CX - 730},${PY + 268} ${CX - 730},${PY + 250} Z`} fill="url(#nb601)" stroke="#5c6474" strokeWidth={4} />
        <path d={`M${CX - 540},${PY - 26} C${CX - 300},${PY - 70} ${CX + 300},${PY - 70} ${CX + 540},${PY - 26}`} fill="none" stroke="#8d95a5" strokeWidth={4} />
        <path d={`M${CX - 728},${PY + 196} L${CX + 728},${PY + 196} L${CX + 724},${PY + 256} C${CX + 722},${PY + 268} ${CX + 712},${PY + 274} ${CX + 700},${PY + 274} L${CX - 700},${PY + 274} C${CX - 712},${PY + 274} ${CX - 722},${PY + 268} ${CX - 724},${PY + 256} Z`} fill="#4a5160" />
        <rect x={CX - 220} y={PY + 214} width={440} height={34} rx={8} fill="#20242c" /><path d={`M${CX - 200},${PY + 231} L${CX + 200},${PY + 231}`} stroke="#4a5160" strokeWidth={4} />
        <rect x={x0 - 14} y={PY - 14} width={x2 + RW - x0 + 28} height={PH + 28} rx={22} fill="#20242c" />
        {[[-700, -1], [560, 1]].map(([dx, k]) => <g key={k}><path d={k < 0 ? `M${CX - 722},${PY + 84} C${CX - 716},${PY + 20} ${CX - 690},${PY - 14} ${x0 - 28},${PY - 24} L${x0 - 28},${PY + 112} Z` : `M${CX + 722},${PY + 84} C${CX + 716},${PY + 20} ${CX + 690},${PY - 14} ${x2 + RW + 40},${PY - 30} L${x2 + RW + 40},${PY + 112} Z`} fill="url(#hl601)" stroke="#5c6474" strokeWidth={4} /><circle cx={CX + k * 598} cy={PY + 46} r={40} fill="#fffdf2" stroke="#b59f62" strokeWidth={4} /><circle cx={CX + k * 598} cy={PY + 46} r={22} fill="#fff" stroke="#d8c588" strokeWidth={3} /></g>)}
      </svg>
      {plate(x1, CW, 'Carol', {fixed: true, c: lit > 0.3 ? '#8a5a00' : W.ink})}{plate(x2, RW, '!', {})}
      {swaps.map(([t, a, b, d], i) => {
        if (!S.on(a) || (i === 3 && !S.on('part'))) return null;
        const inn = i === 0 ? 1 : S.ease(a, 20, 10 + d), out = b && S.on(b) ? S.ease(b, 18, i === 0 ? d - 2 : 0) : 0;
        if (out >= 1 || inn <= 0) return null;
        return <React.Fragment key={i}>{plate(x0 - (1 - inn) * 760, LW, t, {y: -out * 150, rot: -out * 24, op: 1 - out})}</React.Fragment>;
      })}
      {lit > 0 ? <div style={{position: 'absolute', left: x1 - 6, top: PY - 6, width: CW + 12, height: PH + 12, borderRadius: 20, border: `7px solid ${C.gold}`, boxSizing: 'border-box', boxShadow: `0 0 ${36 * lit}px ${rgba(C.gold, 0.8)}`, opacity: lit}} /> : null}
    </div>
    <Svg>
      <path d={`M${x1 + 6},${PY - 10} L${x1 + 6},${PY - 30} L${x1 + CW - 6},${PY - 30} L${x1 + CW - 6},${PY - 10} M${kx},${PY - 30} L${kx},410 L${bx},410 L${bx},${214 + 124}`} fill="none" stroke={C.gold} strokeWidth={lit > 0 ? 6 : 4} strokeLinejoin="round" strokeDasharray="1800 1800" strokeDashoffset={1800 * (1 - br)} opacity={0.65 + 0.35 * lit} />
    </Svg>
    {S.on('chg') && !S.on('part', 20) ? <Illus x={x0} y={PY + 216 - 14} t="for example" o={S.ease('chg', 12, 10)} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0602 Your own message
export const S0602: React.FC = () => {
  const S = useS();
  const ins = S.on('add') ? S.ease('add', 14) : 0, cs = 27, cg = rustGeom(100, 214, cs);
  const roll = S.ease('fail', 40), cx = mix(2300, 1452, roll), FY = 925, rear = cx - 304 * 0.95;
  const tagP = S.ease('fail', 24, 20), says = S.on('says') ? S.ease('says', 14) : 0, val = S.on('val') ? S.ease('val', 30) : 0;
  const TX = 110, TY = 585, TW = 960, TH = 290, sway = Math.sin(S.f / 16) * 0.35 + Math.sin((S.f - S.at('fail', 40)) / 5) * 2.4 * Math.exp(-Math.max(0, S.f - S.at('fail', 40)) / 18) * (S.on('fail', 40) ? 1 : 0);
  const ask = S.on('what') ? S.ease('what', 12) * (1 - says) : 0;
  const L = X.ASSERT_MSG.split('\n'), col = L[2].indexOf('{result}');
  const from = {x: cg.colX(col), y: cg.lineTop(2)}, to = {x: TX + 64 + 11 * 24, y: TY + 176};
  const mono = monoStack(MONO);
  return (<>
    <Hall y={860} line={false} stripe={false} />
    <H>Your own message</H>
    {ins < 1 ? <RustCard x={100} y={214} s={cs} at="brk" code={X.GREETING_TEST} hl={[{line: 1, at: 'fail', d: 16, color: C.red}]} style={{opacity: S.on('brk') ? 1 - ins : 0}} /> : null}
    {S.on('add') ? <RustCard x={100} y={214} s={cs} at="add" code={X.ASSERT_MSG} type="add" typeDur={70} hl={[{line: 2, at: 'add', d: 70, color: C.gold}]} /> : null}
    <RustCard x={1170} y={214} s={25} at="brk" code={X.GREETING_BUG} title="name left out" hl={[{line: 1, at: 'brk', d: 20, from: 4, to: 26, color: C.red}]} />
    <Illus x={1174} y={214 + 46 + 44 + 3 * 37.5 + 12} t="build output trimmed" o={S.ease('fail', 14)} />
    <Car x={cx} y={FY} s={0.95} roll={cx - 2300} crushK={1} roof="greeting" roofW={260} roofS={40} />
    {/* the tag, wired to the rear bumper */}
    {tagP > 0 ? <>
      <Svg><path d={`M${rear + 14},${FY - 42} C${rear - 10},${FY - 10} ${TX + TW + 46},${TY + 40} ${TX + TW - 42},${TY + 46}`} fill="none" stroke="#c9ced8" strokeWidth={5} opacity={tagP} /></Svg>
      <div style={{position: 'absolute', left: TX + (cx - 1452) * 1, top: TY, width: TW, height: TH, opacity: Math.min(1, tagP * 1.4), transform: `rotate(${sway}deg)`, transformOrigin: `${TW - 42}px 46px`}}>
        <svg width={TW} height={TH} style={{position: 'absolute', inset: 0, overflow: 'visible', filter: 'drop-shadow(0 14px 22px rgba(0,0,0,0.5))'}}>
          <path d={`M14,0 L${TW - 70},0 L${TW},60 L${TW},${TH - 14} Q${TW},${TH} ${TW - 14},${TH} L14,${TH} Q0,${TH} 0,${TH - 14} L0,14 Q0,0 14,0 Z`} fill="#eadfc4" stroke="#b7a67c" strokeWidth={3} />
          <rect x={0} y={0} width={22} height={TH} fill="#c8423c" /><circle cx={TW - 42} cy={46} r={17} fill="#2b303a" stroke="#b08a3c" strokeWidth={8} />
        </svg>
        <div style={{position: 'absolute', left: 64, top: 22, fontFamily: FONT, fontSize: 26, fontWeight: 800, letterSpacing: 3, color: '#a3342f'}}>FAILED</div>
        {says < 1 ? <div style={{opacity: 1 - says}}>
          <div style={{position: 'absolute', left: 64, top: 82, fontFamily: mono, fontSize: 33, fontWeight: 500, color: '#2b261d', whiteSpace: 'pre'}}>{X.GREET_DEFAULT}</div>
          <div style={{position: 'absolute', left: 64, top: 178, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: '#6a5f4d'}}>value:</div>
          <div style={{position: 'absolute', left: 190, top: 222, width: 640, height: 4, background: ask > 0 ? C.red : '#8d8266', transform: `scaleY(${1 + ask})`}} />
        </div> : null}
        {says > 0 ? <div style={{opacity: says}}>
          <div style={{position: 'absolute', left: 64, top: 98, fontFamily: mono, fontSize: 40, fontWeight: 700, color: '#2b261d', whiteSpace: 'pre', clipPath: `inset(-10% ${100 - 100 * S.lin('says', 34)}% -10% 0)`}}>{X.GREET_CUSTOM.slice(0, 30)}</div>
          <div style={{position: 'absolute', left: 64, top: 176, fontFamily: mono, fontSize: 40, fontWeight: 700, color: '#2b261d', whiteSpace: 'pre', clipPath: `inset(-10% ${100 - 100 * S.lin('says', 26, 34)}% -10% 0)`}}>{X.GREET_CUSTOM.slice(31, 42)}<span style={{color: val >= 1 ? '#a3342f' : 'transparent'}}>Hello!</span>`</div>
        </div> : null}
      </div></> : null}
    {val > 0 && val < 1 ? <div style={{position: 'absolute', left: mix(from.x, to.x, val), top: mix(from.y, to.y, val) - 60 * Math.sin(val * Math.PI), fontFamily: mono, fontSize: mix(cs, 40, val), lineHeight: 1.5, fontWeight: 700, color: val > 0.75 ? '#a3342f' : C.gold, whiteSpace: 'pre', background: val > 0.75 ? undefined : R.code, borderRadius: 8}}>{val < 0.5 ? '{result}' : 'Hello!'}</div> : null}
    {S.on('fmt') ? <Lab x={104} y={440} s={34} c={C.text} wt={600} o={S.ease('fmt', 14)}>after the required arguments: formatted like <span style={{fontFamily: mono, color: C.blue}}>println!</span></Lab> : null}
    {S.on('too') ? <Lab x={104} y={492} s={34} c={C.text} wt={600} o={S.ease('too', 14)}><span style={{fontFamily: mono, color: C.blue}}>assert_eq!</span> and <span style={{fontFamily: mono, color: C.blue}}>assert_ne!</span> take one too</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0701 #[should_panic]
export const S0701: React.FC = () => {
  const S = useS();
  const BY = 720, X0 = 470, X1 = 1690;
  const inn = S.ease('some', 26, 6), feed = S.on('fire') ? S.ease('fire', 14) : 0;
  const fire = S.f - S.at('fire', 16), t = interpolate(fire, [0, 3], [0, 1], CL), boom = fire > 0 ? Math.exp(-fire / 7) : 0;
  const buzz = fire > 3 ? Math.sin(fire * 2.4) * 9 * Math.exp(-(fire - 3) / 5) : 0;
  const sag = 175 * (1 - t) + buzz, mid = BY + sag * 0.5;
  const d = `M${X0},${BY} Q${(X0 + X1) / 2},${BY + sag} ${X1},${BY}`;
  const pass = S.on('pass') ? S.ease('pass', 12) : 0;
  return (<>
    <Hall y={900} line={false} stripe={false} />
    <H>When a panic is right</H>
    <RustCard x={100} y={214} s={24} at="guess" code={X.GUESS_NEW} title="impl Guess" hl={[{line: 1, at: 'guess', d: 16, from: 4, to: 31}, {line: 2, at: 'fire', d: 16, color: C.red}]} />
    <RustCard x={1210} y={214} s={26} at="two" code={X.GUESS_TEST} lineAt={[undefined, 'attr']} hl={[{line: 3, at: 'two', d: 10, from: 4, to: 20}, {line: 1, at: 'attr', color: C.orange}]} />
    <Verdict x={1210 + 24 * 15.6 + 72} y={275} v="ok" at="pass" d={12} />
    {S.on('turn') ? <div style={{opacity: S.ease('turn', 12)}}>
      <Lab x={1214} y={474} s={34} wt={600} c={C.text} o={0.35 + 0.65 * pass}>panics <span style={{color: C.dim}}>⇒</span> <span style={{fontFamily: monoStack(MONO), color: C.green, fontWeight: 700}}>ok</span></Lab>
      <Lab x={1214} y={522} s={34} wt={600} c={C.text} o={0.35 + 0.65 * (S.on('not') ? S.ease('not', 12) : 0)}>doesn't <span style={{color: C.dim}}>⇒</span> <span style={{fontFamily: monoStack(MONO), color: C.red, fontWeight: 700}}>FAILED</span></Lab></div> : null}
    <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, inn * 1.4), transform: `translateY(${(1 - inn) * 50}px)`}}>
      <Svg>
        <defs><linearGradient id="cy701" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe4ec" /><stop offset="0.45" stopColor="#98a1b0" /><stop offset="1" stopColor="#4f5766" /></linearGradient>
          <radialGradient id="fl701"><stop offset="0" stopColor="#fff6d8" /><stop offset="0.4" stopColor="#ffb14a" stopOpacity={0.8} /><stop offset="1" stopColor="#ff6b3d" stopOpacity={0} /></radialGradient></defs>
        {/* bench */}
        <rect x={70} y={860} width={1790} height={30} rx={4} fill="#8c95a5" /><rect x={70} y={860} width={1790} height={8} fill="#fff" opacity={0.25} />
        {[150, 1730].map(a => <rect key={a} x={a} y={890} width={40} height={130} fill="#39414f" />)}
        {/* the far anchor */}
        <path d={`M${X1 - 10},${BY - 70} L${X1 + 90},${BY - 70} L${X1 + 120},860 L${X1 - 30},860 Z`} fill="#5d6677" stroke="#2b303a" strokeWidth={4} /><rect x={X1 - 22} y={BY - 44} width={50} height={88} rx={8} fill="#aab1be" stroke="#2b303a" strokeWidth={4} /><circle cx={X1 + 52} cy={BY + 70} r={13} fill="#20242c" />
        {/* the belt */}
        <path d={d} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={66} transform="translate(4,10)" /><path d={d} fill="none" stroke="#3b4a66" strokeWidth={64} /><path d={d} fill="none" stroke="#56698f" strokeWidth={48} /><path d={d} fill="none" stroke="#3b4a66" strokeWidth={44} strokeDasharray="5 7" />
        {/* the pretensioner: gas generator, tube and reel */}
        <path d="M140,860 L170,770 L470,770 L500,860 Z" fill="#4a5364" stroke="#2b303a" strokeWidth={4} />
        <rect x={130} y={BY - 130} width={220} height={74} rx={37} fill="url(#cy701)" stroke="#2b303a" strokeWidth={4} /><rect x={150} y={BY - 130} width={26} height={74} fill="#c8423c" /><rect x={330} y={BY - 116} width={70} height={46} fill="#6d7688" stroke="#2b303a" strokeWidth={3} />
        <circle cx={420} cy={BY} r={96} fill="url(#cy701)" stroke="#2b303a" strokeWidth={4} /><g transform={`rotate(${t * -300} 420 ${BY})`}><circle cx={420} cy={BY} r={58} fill="#3b4250" /><path d={`M420,${BY - 50} L420,${BY + 50} M370,${BY} L470,${BY}`} stroke="#8b93a1" strokeWidth={12} /></g><circle cx={420} cy={BY} r={17} fill="#dfe4ec" />
        {boom > 0.02 ? <g opacity={boom}><circle cx={240} cy={BY - 94} r={170 * (1 - boom * 0.4)} fill="url(#fl701)" />{Array.from({length: 10}, (_, i) => <path key={i} d={`M${240 + Math.cos(i * 0.628) * 90},${BY - 94 + Math.sin(i * 0.628) * 60} L${240 + Math.cos(i * 0.628) * (110 + fire * 6)},${BY - 94 + Math.sin(i * 0.628) * (70 + fire * 4)}`} stroke="#ffd58a" strokeWidth={7} strokeLinecap="round" />)}</g> : null}
      </Svg>
      {/* the label sewn on the belt */}
      <div style={{position: 'absolute', left: (X0 + X1) / 2 - 210, top: mid - 41, width: 420, height: 82, borderRadius: 10, background: pass > 0.5 ? '#1f3b2d' : '#14171d', border: `3px solid ${pass > 0.5 ? C.green : C.orange}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 700, color: pass > 0.5 ? C.green : C.orange, boxShadow: '0 8px 18px rgba(0,0,0,0.45)', whiteSpace: 'pre'}}>{pass > 0.5 ? 'panicked' : '#[should_panic]'}</div>
      {S.on('two') && feed < 1 ? <div style={{position: 'absolute', left: mix(650, 190, feed), top: mix(590, BY - 118, feed), fontFamily: monoStack(MONO), fontSize: 46, fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.14), border: `3px solid ${C.gold}`, borderRadius: 12, padding: '2px 18px', opacity: S.lin('two', 8) * (1 - interpolate(feed, [0.85, 1], [0, 1], CL)), transform: `scale(${mix(1, 0.6, feed)})`}}>200</div> : null}
    </div>
    {S.on('pass') ? <Out x={520} y={924} w={960} s={28} c={C.green} lines={[X.GUESS_OK]} o={S.ease('pass', 14, 18)} hot={(_, l) => <>{l.slice(0, l.indexOf('should'))}<span style={{color: C.orange, fontWeight: 700}}>should panic</span>{l.slice(l.indexOf(' ...'), -2)}<span style={{color: C.green, fontWeight: 700}}>ok</span></>} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0702 No panic
export const S0702: React.FC = () => {
  const S = useS();
  const cut = ' || value > 100', L = X.GUESS_NEW.split('\n'), n = Math.round(cut.length * S.lin('lose', 46, 22));
  const a = L[1].indexOf(cut), l1 = L[1].slice(0, a) + cut.slice(0, cut.length - n) + L[1].slice(a + cut.length);
  const code = n >= cut.length ? X.GUESS_NEW_BUG : [L[0], l1, ...L.slice(2)].join('\n');
  const SY = 738, go = S.on('none') ? S.lin('none', 66) : 0, cx = mix(-300, 2260, go);
  const ty = 818, show = S.on('empty') ? S.ease('empty', 14, 24) : 0;
  const typed = S.on('note') ? Math.floor(X.GUESS_NOTE.length * S.lin('note', 60)) : 0, note = X.GUESS_NOTE;
  const at = note.indexOf('src/');
  return (<>
    <Hall y={640} line={false} stripe={false} lamps={[500, 1500]} />
    <H>And if nothing panics</H>
    <RustCard x={100} y={208} s={24} at={0} w={70 * 14.4 + 72} code={code} title="impl Guess" hl={[{line: 1, at: 'lose', from: 4, to: 31, color: C.red, out: 'none'}]} />
    <RustCard x={1290} y={208} s={26} at={0} code={X.GUESS_TEST} hl={[{line: 2, at: 'where', from: 3, to: 19, color: C.gold}]} />
    {/* the speed strip: flat, marked, with nothing at its end */}
    <Svg>
      <path d={`M-100,${SY - 46} L2020,${SY - 46} L2020,${SY + 34} L-100,${SY + 34} Z`} fill="#191d24" /><rect x={-100} y={SY - 46} width={2120} height={5} fill="#dfe3ea" opacity={0.55} /><rect x={-100} y={SY + 29} width={2120} height={5} fill="#dfe3ea" opacity={0.55} />
      {Array.from({length: 18}, (_, i) => <rect key={i} x={-40 + i * 84} y={SY - 9} width={48} height={8} fill={W.hazard} opacity={0.6} />)}
      {Array.from({length: 24}, (_, i) => <rect key={'e' + i} x={1560 + (i % 3) * 12} y={SY - 41 + Math.floor(i / 3) * 8.75} width={12} height={8.75} fill={(i % 3 + Math.floor(i / 3)) % 2 ? '#fff' : '#14171d'} />)}
    </Svg>
    {go > 0 && go < 1 ? <Car x={cx} y={SY + 4} s={0.66} roll={cx} roof="200" roofW={180} roofS={56} /> : null}
    {show > 0 ? <div style={{position: 'absolute', left: 260, top: ty, width: 1230, height: 168, opacity: show, transform: `translateY(${(1 - show) * 30}px)`, background: R.term, border: `2px solid ${rgba(C.slate, 0.35)}`, borderRadius: 16, boxSizing: 'border-box', padding: '20px 32px', fontFamily: monoStack(MONO), fontSize: 30, lineHeight: '54px', whiteSpace: 'pre', color: R.termText, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
      <div>{X.GUESS_BAD.slice(0, -6)}<span style={{color: C.red, fontWeight: 700}}>FAILED</span></div>
      {typed > 0 ? <div style={{marginTop: 8}}>{note.slice(0, Math.min(typed, at))}<span style={{color: S.on('where') ? C.gold : undefined}}>{note.slice(at, Math.max(at, typed))}</span></div>
        : <div style={{marginTop: 14, height: 46, width: 1040, border: `2.5px dashed ${rgba(C.slate, 0.6)}`, borderRadius: 8, boxSizing: 'border-box'}} />}
    </div> : null}
    <Verdict x={1490} y={ty + 47} v="FAILED" at="note" d={30} />
  </>);
};

// ------------------------------------------------------------------ S0703 The wrong message (pause)
export const S0703: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.1);
  const x = 84, y = 210, s = 28, g = rustGeom(x, y, s, 't');
  const L = X.GUESS_TWO.split('\n'), code = L.map((l, i) => i === 2 || i === 6 ? ' ' : l).join('\n');
  const p = S.ease('swap', 34, 14), bow = Math.sin(p * Math.PI), moving = p > 0 && p < 1;
  const plan = S.on('pass') ? S.ease('pass', 20) : 0;
  const msg = (t: string, a: number, b: number, dx: number, hot: boolean) => (
    <div style={{position: 'absolute', left: g.colX(0) + dx * bow, top: mix(g.lineTop(a), g.lineTop(b), p), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre'}}>
      {moving || hot ? <div style={{position: 'absolute', left: 7.4 * g.cw, right: -8, top: 1, bottom: 1, borderRadius: 7, background: hot ? '#43272c' : '#3a3424', border: `2px solid ${hot ? C.red : rgba(C.gold, 0.7)}`}} /> : null}
      <span style={{position: 'relative'}}>{paintRust(t)}</span></div>);
  // the plan of the lab
  const run = S.on('any') ? S.ease('any', 34) : 0, wr = S.on('wrong') ? S.ease('wrong', 14) : 0, want = S.ease('pass', 30, 18) * (S.on('pass') ? 1 : 0);
  const c0 = [330, 560], bg = [1380, 375], sm = [1380, 745];
  const q = (u: number, e: number[], k: number[]) => [(1 - u) * (1 - u) * c0[0] + 2 * u * (1 - u) * k[0] + u * u * e[0], (1 - u) * (1 - u) * c0[1] + 2 * u * (1 - u) * k[1] + u * u * e[1]];
  const kS = [900, 560], kB = [900, 540];
  const trail = (e: number[], k: number[], u: number, off: number) => Array.from({length: 30}, (_, i) => { const [a, b] = q(u * i / 29, e, k); return `${i ? 'L' : 'M'}${a},${b + off}`; }).join(' ');
  const pos = q(run, sm, kS), ahead = q(Math.min(1, run + 0.02), sm, kS), back = q(Math.max(0, run - 0.02), sm, kS), ang = run > 0 ? Math.atan2(ahead[1] - back[1], ahead[0] - back[0]) * 180 / Math.PI : 0;
  const wall = (wy: number, t: string, c: string, hot: number) => <g>
    <rect x={1490} y={wy - 120} width={90} height={240} rx={6} fill="#9a9da4" stroke="#4c5059" strokeWidth={4} /><rect x={1490} y={wy - 120} width={22} height={240} fill="#b9975a" stroke="#6b5326" strokeWidth={3} />
    {hot > 0 ? <rect x={1476} y={wy - 134} width={118} height={268} rx={12} fill="none" stroke={c} strokeWidth={7} opacity={hot} /> : null}
    <text x={1616} y={wy + 13} fontFamily={FONT} fontSize={40} fontWeight={800} fill={C.text}>{t}</text></g>;
  return (<>
    <div style={{opacity: dim}}><H>The wrong message</H></div>
    {plan < 1 ? <div style={{opacity: 1 - plan}}>
      <RustCard x={x} y={y} s={s} w={71 * 16.8 + 80} at={0} code={code} title="Guess::new" hl={[{line: 4, at: 'run', color: C.gold}]} />
      {msg(L[2], 2, 6, 46, S.on('says'))}{msg(L[6], 6, 2, -60, false)}
      <RustCard x={1396} y={y} s={26} at={0} d={8} code={X.GUESS_TEST} hl={[{line: 1, at: 'q', color: C.orange}, {line: 3, at: 'run', from: 4, to: 20}]} />
    </div> : null}
    <Question at="q" x={100} y={742} w={1190}>The panic carries the wrong message.<br />Does this test pass, or fail?</Question>
    <Ring x={1620} y={600} r={84} />
    {plan > 0 ? <div style={{opacity: plan}}>
      <div style={{position: 'absolute', left: 100, top: 214, width: 1740, height: 666, borderRadius: 20, background: 'linear-gradient(180deg,#2a303b,#20252e)', border: `3px solid ${W.steelD}`, boxSizing: 'border-box'}} />
      <Svg>
        {Array.from({length: 29}, (_, i) => <line key={i} x1={160 + i * 58} y1={218} x2={160 + i * 58} y2={876} stroke="#fff" strokeOpacity={0.035} strokeWidth={2} />)}{Array.from({length: 11}, (_, i) => <line key={'h' + i} x1={104} y1={272 + i * 58} x2={1836} y2={272 + i * 58} stroke="#fff" strokeOpacity={0.035} strokeWidth={2} />)}
        {/* where it was meant to go: faint marks to the right wall */}
        {[-20, 20].map(o => <path key={o} d={trail(bg, kB, want, o)} fill="none" stroke={C.dim} strokeWidth={7} strokeDasharray="20 16" opacity={0.6} />)}
        {wall(375, 'too big', C.dim, 0)}{wall(745, 'too small', C.red, wr)}
        {[-20, 20].map(o => <path key={'r' + o} d={trail(sm, kS, run, o)} fill="none" stroke="#0a0c10" strokeWidth={10} opacity={0.8} />)}
        <CarTopG x={pos[0]} y={pos[1]} rot={ang} s={1.15} />
        <circle cx={pos[0] - 14 * Math.cos(ang * Math.PI / 180)} cy={pos[1] - 14 * Math.sin(ang * Math.PI / 180)} r={34} fill={W.ink} /><text x={pos[0] - 14 * Math.cos(ang * Math.PI / 180)} y={pos[1] + 10 - 14 * Math.sin(ang * Math.PI / 180)} textAnchor="middle" fontFamily={MONO} fontSize={29} fontWeight={700} fill={C.gold}>200</text>
      </Svg>
      <Lab x={790} y={300} s={30} c={C.dim} o={want}>where 200 should have hit</Lab>
      {wr > 0 ? <Lab x={780} y={790} s={34} c={C.red} o={wr}>the wrong wall</Lab> : null}
      <Out x={100} y={912} w={960} s={28} c={C.green} lines={[X.GUESS_OK]} />
      <Verdict x={1060} y={943} v="ok" at="pass" d={20} />
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0704 expected
export const S0704: React.FC = () => {
  const S = useS();
  const gx = 100, gy = 210, gs = 29;
  const fs = 37, cw = fs * 0.6, MW = X.MSG_200.length * cw + 70, MH = 96, MX = 960, MY = 690, A = -7 * Math.PI / 180;
  const k0 = X.MSG_200.indexOf(X.WANT), sw = X.WANT.length * cw + 24, sh = 76;
  const away = S.on('swap') ? S.ease('swap', 22) : 0, lay = S.on('exp') ? S.ease('exp', 22, 10) : 0;
  // the strip's final place: over the same words of the tilted message
  const ox = -MW / 2 + 35 + k0 * cw - 12, oy = -sh / 2;
  const rot = (x: number, y: number) => [MX + x * Math.cos(A) - y * Math.sin(A), MY + x * Math.sin(A) + y * Math.cos(A)];
  const goal = [rot(ox, oy), rot(ox + sw, oy), rot(ox + sw, oy + sh), rot(ox, oy + sh)];
  const FXx = 240, FXy = 330, FW = 1620, FH = 620;
  const SX = 1300, SY = 372, start = [[SX, SY], [SX + sw, SY], [SX + sw, SY + sh], [SX, SY + sh]];
  // it comes over the words a little too big, then its corners lock one by one: every step is a convex quad, as the projection needs
  const hover = [rot(ox - 44, oy - 34), rot(ox + sw + 44, oy - 34), rot(ox + sw + 44, oy + sh + 34), rot(ox - 44, oy + sh + 34)], glide = S.on('pin') ? S.ease('pin', 22, 2) : 0;
  const pins = [0, 1, 2, 3].map(i => S.on('pin') ? S.ease('pin', 10, 26 + i * 11) : 0);
  const quad = start.map((q, i) => [mix(mix(q[0], hover[i][0], glide), goal[i][0], pins[i]), mix(mix(q[1], hover[i][1], glide), goal[i][1], pins[i])]);
  const uv = quad.map(([a, b]) => [(a - FXx) / FW, (b - FXy) / FH] as [number, number]);
  const locked = pins[3] >= 1;
  const strip = (c: string, ok: boolean, textO = 1) => <div style={{position: 'absolute', left: 0, top: 0, width: sw, height: sh, boxSizing: 'border-box', borderRadius: 10, background: ok ? 'rgba(95,217,154,0.34)' : 'rgba(190,220,255,0.26)', border: `4px solid ${c}`, fontFamily: monoStack(MONO), fontSize: fs, fontWeight: 700, lineHeight: `${sh - 10}px`, paddingLeft: 8, whiteSpace: 'pre', color: c}}><span style={{opacity: textO}}>{X.WANT}</span></div>;
  // the swapped version: the message comes in flat, the strip is offered, then slides off and lies underneath
  const bad = X.SWAP_NOTES[1].replace(/^ *panic message: "/, '').replace(/"$/, ''), BY = 600;
  const inn = S.on('swap') ? S.ease('swap', 24, 12) : 0, offer = S.on('swap') ? S.ease('swap', 24, 40) : 0, fall = S.on('fail') ? S.ease('fail', 20) : 0;
  const note = S.on('both') ? S.ease('both', 16) : 0, jig = offer > 0.9 && fall === 0 ? Math.sin(S.f * 1.5) * 7 : 0;
  const NX = 190, NY = 560, ng = 31, n1 = X.SWAP_NOTES[1];
  return (<>
    <Hall y={1060} line={false} stripe={false} lamps={[960]} />
    <H>Say which panic</H>
    <RustCard x={gx} y={gy} s={gs} at="say" code={S.on('exp') ? X.GUESS_EXPECTED : X.GUESS_TEST} w={57 * gs * 0.6 + 72} hl={[{line: 1, at: 'exp', from: 15, to: 54}, {line: 1, at: 'much', from: 27, to: 52, color: C.green}]} />
    {S.on('exp') && !S.on('swap') ? <Verdict x={gx + 57 * gs * 0.6 + 72} y={gy + 60} v="ok" at="pin" d={72} /> : null}
    <Verdict x={gx + 57 * gs * 0.6 + 72} y={gy + 60} v="FAILED" at="fail" d={14} />
    {/* the right message, lying on the bench at an angle */}
    {lay > 0 && away < 1 ? <div style={{position: 'absolute', inset: 0, opacity: away > 0 ? 1 - away : undefined, transform: away > 0 ? `translateX(${-away * 300}px)` : undefined}}>
      <div style={{position: 'absolute', left: MX - MW / 2, top: MY - MH / 2, width: MW, height: MH, opacity: lay, transform: `translateY(${(1 - lay) * 60}px) rotate(-7deg)`, borderRadius: 12, background: 'linear-gradient(180deg,#d7dce5,#a4adbb)', border: '4px solid #5c6474', boxSizing: 'border-box', boxShadow: '0 16px 30px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 31, top: 0, lineHeight: `${MH - 8}px`, fontFamily: monoStack(MONO), fontSize: fs, fontWeight: 700, color: W.ink, whiteSpace: 'pre'}}>{X.MSG_200}</div></div>
      {S.on('exp', 24) && away === 0 ? (glide > 0 ? <Fx x={FXx} y={FXy} w={FW} h={FH} effects={[cornerPin({topLeft: uv[0], topRight: uv[1], bottomRight: uv[2], bottomLeft: uv[3]})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: sw, height: sh, transformOrigin: '0 0', transform: `scale(${FW / sw},${FH / sh})`}}>{strip(locked ? '#0d6b3d' : '#bfe0ff', locked, locked ? 1 : Math.max(0, 1 - glide * 1.8))}</div></Fx>
        : <div style={{position: 'absolute', left: start[0][0], top: start[0][1], opacity: S.lin('exp', 12, 24)}}>{strip('#bfe0ff', false)}</div>) : null}
      <Svg>{goal.map(([a, b], i) => pins[i] >= 0.9 ? <g key={i}><circle cx={a} cy={b} r={13} fill={C.gold} stroke="#5b4212" strokeWidth={3} /><circle cx={a - 3} cy={b - 4} r={4} fill="#fff" opacity={0.7} /></g> : null)}</Svg>
      <Illus x={MX - MW / 2 + 10} y={MY + 190} t="for example" o={lay} />
    </div> : null}
    {/* the swapped version */}
    {inn > 0 && note < 1 ? <div style={{position: 'absolute', inset: 0, opacity: 1 - note}}>
      <div style={{position: 'absolute', left: mix(1960, 330, inn), top: BY, width: bad.length * cw + 70, height: MH, borderRadius: 12, background: 'linear-gradient(180deg,#d7dce5,#a4adbb)', border: `4px solid ${fall > 0 ? C.red : '#5c6474'}`, boxSizing: 'border-box', boxShadow: '0 16px 30px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 31, top: 0, lineHeight: `${MH - 8}px`, fontFamily: monoStack(MONO), fontSize: fs, fontWeight: 700, color: W.ink, whiteSpace: 'pre'}}>{bad}</div></div>
      {offer > 0 ? <div style={{position: 'absolute', left: mix(1300, 330 + 31 + bad.indexOf('greater') * cw - 12, offer) + jig, top: mix(mix(900, BY + MH + 16, offer), BY + 250, fall), transform: `rotate(${fall * 5}deg)`, opacity: Math.min(1, offer * 3)}}>{strip(offer > 0.9 && fall < 0.5 ? C.red : '#bfe0ff', false)}</div> : null}
    </div> : null}
    {note > 0 ? <Out x={NX} y={NY} w={X.SWAP_NOTES[1].length * ng * 0.6 + 68} s={ng} lines={X.SWAP_NOTES} o={note} hot={(i, l) => i === 0 ? l : i === 1 ? <>{l.slice(0, 22)}<span style={{color: C.red}}>{l.slice(22)}</span></> : <>{l.slice(0, 20)}<span style={{color: '#bfe0ff'}}>{l.slice(20)}</span></>} /> : null}
    {S.on('much') ? <Lab x={NX} y={800} s={38} c={C.text} wt={600} o={S.ease('much', 14)}><span style={{color: C.green, fontWeight: 800}}>put in:</span> enough to be unmistakable</Lab> : null}
    {S.on('leave') ? <><Lab x={NX} y={862} s={38} c={C.text} wt={600} o={S.ease('leave', 14)}><span style={{color: C.orange, fontWeight: 800}}>leave out:</span> what changes, like <span style={{fontFamily: monoStack(MONO), color: C.orange}}>got 200</span></Lab>
      <div style={{position: 'absolute', left: NX + 7 + ng * 0.8 + n1.indexOf('got 200') * ng * 0.6 - 4, top: NY + ng * 0.5 + 1.5 * ng + 4, width: 7 * ng * 0.6 + 8, height: ng * 1.5 - 4, border: `3px solid ${C.orange}`, borderRadius: 6, boxSizing: 'border-box', opacity: S.ease('leave', 12)}} /></> : null}
  </>);
};
