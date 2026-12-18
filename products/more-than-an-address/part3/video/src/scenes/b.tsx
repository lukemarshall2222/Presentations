// "When you need it".
import React from 'react';
import {C, FONT, H, In, Svg, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, msgGeom, rustGeom} from '../rustkit';
import {Lab, Illus} from '../motifs';
import {Tank, Fish, Gauge, Socket, Plug, Bell, Speaker, Phone, StandIn, Board, Tx, lerp, cl, smooth, keys, wob, mono, FISH, STEEL} from '../world';
import {Wall} from './a';
import {TRAIT, MOCK_STRUCT, TEST_PLAIN, E0596, SEND_CELL, ASSERT_CELL, TEST_LINE, TEST_RESULT} from '../code';

const NOTE = ["Warning: You've used up", 'over 75% of your quota!'];
const DEVICES = [(x: number, y: number) => <Bell x={x} y={y} s={0.8} />, (x: number, y: number) => <Speaker x={x} y={y} s={0.8} />, (x: number, y: number) => <Phone x={x} y={y} s={0.85} />];

/** The tank's corner, the gauge on its side, and the wire to a socket at (sx, sy). */
const Rig: React.FC<{val: number; sx: number; sy: number; f: number; pulse?: number; gx?: number}> = ({val, sx, sy, f, pulse = -1, gx = 470}) => {
  const top = 330, h = 540;
  return (<g>
    <Tank x={90} y={top} w={300} h={h} f={f} hatch={0}><Fish x={240 + 20 * Math.sin(f / 40)} y={top + 330} s={1} c={FISH[0]} ph={f / 6} /></Tank>
    <path d={`M390,${top + h - 40} H${gx}`} stroke={STEEL} strokeWidth={16} />
    <Gauge x={gx} y={top} h={h - 40} val={val} f={f} />
    {[75, 90, 100].map(m => { const my = top + (h - 40) - (m / 110) * (h - 40); return <path key={m} d={`M${gx + 126},${my - 4} H${gx + 190}`} stroke="#2d2f36" strokeWidth={5} />; })}
    <path d={`M${gx + 190},${top + 20} V${sy} H${sx - 70}`} stroke="#2d2f36" strokeWidth={7} fill="none" />
    {pulse >= 0 && pulse <= 1 ? (() => { const L = (sy - top - 20) + (sx - 70 - gx - 190), d = pulse * L; const p = d < sy - top - 20 ? [gx + 190, top + 20 + d] : [gx + 190 + d - (sy - top - 20), sy]; return <circle cx={p[0]} cy={p[1]} r={10} fill={C.gold} opacity={0.9} />; })() : null}
  </g>);
};

// ------------------------------------------------------------------ S0201 A library that sends warnings
export const S0201: React.FC = () => {
  const S = useS();
  const A = (k: string, d = 0) => S.at(k, d);
  const val = keys(S.f, [[A('watches'), 30], [A('quota'), 64], [A('s75'), 75], [A('s90'), 90], [A('s100'), 100], [A('how'), 100], [A('how', 30), 80]]);
  const SX = 1400, SY = 740;
  const zoom = smooth(S.lin('send', 26));
  const pulse = S.f >= A('s75') && S.f < A('how', 20) ? ((S.f - A('s75')) % 40) / 30 : -1;
  // three users plugged in and out in turn
  const slot = (i: number) => { const t0 = A('up', 4 + i * 30); return keys(S.f, [[t0, 0], [t0 + 10, 1], [t0 + 22, 1], [t0 + 30, 0]]); };
  return (<>
    <Wall />
    <H>A library that sends warnings</H>
    <Svg>
      <Rig val={val} sx={SX} sy={SY} f={S.f} pulse={pulse} />
      <g>
        <Socket x={SX} y={SY} s={1 + 0.45 * zoom} label="Messenger" lit={S.ease('self', 10)} />
        {[0, 1, 2].map(i => { const p = slot(i); return p > 0 ? <g key={i} transform={`translate(${(1 - p) * 260},0)`} opacity={cl(p * 3)}><Plug x={SX + 60} y={SY} cx={SX + 200} cy={SY - 10} />{DEVICES[i](SX + 280, SY - 30)}</g> : null; })}
        {pulse >= 0 && pulse <= 1 && S.f < A('up') ? <Tx x={SX - 120} y={SY - 70} s={40} c={C.gold} o={1 - pulse}>?</Tx> : null}
      </g>
    </Svg>
    <In at="lib" x={860} y={260}><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim}}>warns at <b style={{color: C.gold}}>75%</b>, <b style={{color: C.gold}}>90%</b> and <b style={{color: C.gold}}>100%</b> of a maximum</span></In>
    <RustCard x={860} y={340} s={32} at="send" code={TRAIT} hl={[{line: 1, at: 'self', from: 12, to: 17, color: C.gold}]} />
    <In at="how" x={860} y={560} out="send"><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>how to send it? <span style={{color: C.dim}}>up to whoever uses it</span></span></In>
  </>);
};

// ------------------------------------------------------------------ S0202 Testing it
export const S0202: React.FC = () => {
  const S = useS();
  const A = (k: string, d = 0) => S.at(k, d);
  const val = keys(S.f, [[A('writes'), 40], [A('writes', 30), 80]]);
  const SX = 880, SY = 860, plug = S.sp('plug');
  const pen = keys(S.f, [[A('writes', 26), 0], [A('writes', 50), 0.62]]);
  return (<>
    <Wall />
    <H>Testing it: a stand-in</H>
    <Svg>
      <Rig val={val} sx={SX} sy={SY} f={S.f} gx={420} />
      <Socket x={SX} y={SY} s={0.8} label="Messenger" />
      {S.on('plug') ? <g transform={`translate(${(1 - plug) * 300},0)`} opacity={cl(plug * 2)}>
        <Plug x={SX + 50} y={SY} cx={SX + 110} cy={SY - 40} />
        <StandIn x={SX + 110} y={SY - 270} s={0.9} pen={pen} />
      </g> : null}
    </Svg>
    <RustCard x={1180} y={250} s={26} at="how" code={MOCK_STRUCT} />
    <RustCard x={1060} y={440} s={24} at="right" code={TEST_PLAIN} hl={[{line: 2, at: 'read', from: 0, to: 50}]} />
    <In at="read" d={10} x={1460} y={900}><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', gap: 16}}>one message? <span style={{display: 'inline-block', width: 80, height: 50, border: `3px dashed ${C.gold}`, borderRadius: 10}} /></div></In>
    <In at="mock" x={120} y={940}><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.teal}}>a mock object: a stunt double for the real one</span></In>
  </>);
};

// ------------------------------------------------------------------ S0203 It isn't allowed to write
export const S0203: React.FC = () => {
  const S = useS();
  const A = (k: string, d = 0) => S.at(k, d);
  const MX = 620, MY = 232, ms = 20, g = msgGeom(MX, MY, ms);
  const pen = keys(S.f, [[A('shared', 20), 0], [A('shared', 40), 1]]);
  const click = S.f - A('shared', 34), shake = click > 0 ? wob(click, 4, 6) * 4 : 0;
  const offer = keys(S.f, [[A('suggests', 10), 0], [A('suggests', 40), 1], [A('everyone', 70), 1], [A('everyone', 100), 0]]);
  const loose = smooth(cl((offer - 0.6) / 0.4));
  const SI = {x: 110, y: 330, s: 1};
  const tip = [SI.x + 240, SI.y + 218];
  const devX = [920, 1260, 1600], devY = 900;
  return (<>
    <Wall />
    <H>It isn't allowed to write</H>
    <Svg>
      <g transform={`translate(${shake},0)`}><StandIn x={SI.x} y={SI.y} pen={pen} glass={1} /></g>
      {click > 0 ? <circle cx={tip[0]} cy={tip[1] + 4} r={10 + Math.min(30, click)} fill="none" stroke={C.red} strokeWidth={3} opacity={cl(1 - click / 24)} /> : null}
      {/* everyone who uses the library */}
      {devX.map((x, i) => <g key={i} opacity={S.ease('suggests', 14, i * 4)}>
        <Socket x={x} y={devY} s={0.62} mut={0} />
        <g transform={`translate(${loose * 50},${loose * 18}) rotate(${loose * (i - 1) * 8},${x + 90},${devY})`}><Plug x={x + 36} y={devY} cx={x + 110} cy={devY - 30} />{DEVICES[i](x + 170, devY - 60)}</g>
      </g>)}
    </Svg>
    <Lab x={SI.x + 56} y={SI.y + 176} s={28} mono c={C.gold}>&amp;self</Lab>
    <CompilerMessage x={MX} y={MY} s={ms} at="nope" text={E0596} />
    {S.on('cant') ? <Svg><path d={`M${tip[0] + 10},${tip[1] - 10} C${tip[0] + 120},${tip[1] - 120} ${g.colX(18) - 60},${g.lineY(4) + 60} ${g.colX(18)},${g.lineY(4) + 10}`} stroke={C.red} strokeWidth={3} fill="none" strokeDasharray="8 6" opacity={S.ease('cant', 12)} /></Svg> : null}
    {S.on('cant') ? <div style={{position: 'absolute', left: g.colX(18) - 4, top: g.lineTop(3) - 2, width: 18 * ms * 0.6 + 8, height: g.lh * 2 + 4, border: `3px solid ${C.red}`, borderRadius: 6, opacity: S.ease('cant', 12)}} /> : null}
    {S.on('suggests') ? <div style={{position: 'absolute', left: lerp(1700, 1240, offer), top: 760, opacity: cl(offer * 3), fontFamily: mono, fontSize: 30, fontWeight: 700, color: C.bg, background: C.violet, padding: '8px 18px', borderRadius: 10}}>&amp;mut self</div> : null}
    <Lab x={g.colX(0)} y={g.lineTop(6) - 4} w={10} o={0} />
    <In at="right" x={110} y={760}><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.green}}>the design was right; the test must find a way</span></In>
  </>);
};

// ------------------------------------------------------------------ S0204 Put it in a RefCell
export const S0204: React.FC = () => {
  const S = useS();
  const A = (k: string, d = 0) => S.at(k, d);
  const wrap = S.ease('put', 22, 10);
  const hatch = keys(S.f, [[A('bm'), 0], [A('bm', 12), 1], [A('push', 40), 1], [A('push', 52), 0]]);
  const pen = keys(S.f, [[A('bm', 14), 0], [A('bm', 30), 1], [A('push', 20), 1], [A('push', 36), 0]]);
  const note = S.lin('push', 30, 6);
  const read = S.ease('borrow', 14) * (1 - S.lin('passes', 12));
  const SI = {x: 100, y: 300};
  const fy = 232, fs = 30;
  return (<>
    <Wall />
    <H>Put it in a <span style={{fontFamily: mono}}>RefCell</span></H>
    <Svg>
      <StandIn x={SI.x} y={SI.y} pen={pen} glass={1} hatch={hatch} note={note} noteText={NOTE} />
      <Board x={390} y={214} s={0.85} readers={0} writer={hatch > 0.5} o={S.ease('put', 14, 20)} />
      {read > 0 ? <g opacity={read}><circle cx={SI.x + 300} cy={SI.y + 520} r={48} fill="none" stroke="#e6e2d8" strokeWidth={8} /><line x1={SI.x + 334} y1={SI.y + 554} x2={SI.x + 380} y2={SI.y + 600} stroke="#e6e2d8" strokeWidth={12} strokeLinecap="round" /></g> : null}
    </Svg>
    <Lab x={SI.x + 56} y={SI.y + 176} s={28} mono c={C.gold}>&amp;self</Lab>
    {/* the field, with RefCell< and > closing round its type */}
    <div style={{position: 'absolute', left: 700, top: fy, padding: '18px 30px', background: '#1b1e25', borderRadius: 16, border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, fontFamily: mono, fontSize: fs, whiteSpace: 'pre', color: C.text}}>
      sent_messages: <span style={{display: 'inline-block', color: C.teal, maxWidth: wrap * 8 * fs * 0.6 + 1, overflow: 'hidden', verticalAlign: 'bottom', transform: `translateX(${(1 - wrap) * -30}px)`, opacity: wrap}}>RefCell&lt;</span><span style={{color: C.teal}}>Vec</span>&lt;<span style={{color: C.teal}}>String</span>&gt;<span style={{display: 'inline-block', color: C.text, maxWidth: wrap * fs * 0.6 + 1, overflow: 'hidden', verticalAlign: 'bottom', opacity: wrap}}>&gt;</span>,
    </div>
    <RustCard x={700} y={360} s={24} at="shared" code={SEND_CELL} hl={[{line: 0, at: 'shared', from: 8, to: 13, out: 'bm'}, {line: 2, at: 'bm', from: 8, to: 21, out: 'borrow'}, {line: 3, at: 'push', from: 8, to: 36, out: 'borrow'}]} />
    <RustCard x={700} y={600} s={24} at="borrow" d={-10} code={ASSERT_CELL} hl={[{line: 1, at: 'borrow', from: 33, to: 41}]} />
    <TerminalCard x={700} y={806} s={22} at="passes" d={-24} cmd="cargo test" cmdAt={A('passes', -22)} lines={[{t: TEST_LINE, at: 'passes', d: 4}, {t: TEST_RESULT, at: 'passes', d: 8, c: C.green}]} />
    <Illus x={1600} y={814} t="output trimmed" o={S.ease('passes', 10, 10)} />
    <In at="one" x={110} y={900}><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, display: 'flex', alignItems: 'center', gap: 16}}>one message? <span style={{display: 'inline-block', padding: '0 22px', border: `3px solid ${C.green}`, borderRadius: 10, color: C.green, fontFamily: mono}}>1</span></div></In>
  </>);
};
