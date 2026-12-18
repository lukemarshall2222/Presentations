// "A channel".
import React from 'react';
import {C, FONT, H, In, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Lab, Illus, Fx, Val} from '../motifs';
import {RunMark, TH, Step} from '../marks';
import {Crew, Flag, InkMap, Land, Log, Mill, MillRoom, NearBank, Ripples, Sluice, Stream, Water, MP, HEAD, Tx, mono, mix, lerp, seg, smooth, cl01, dk, INK, PAPER, FARY, NEARY, WATER, WATERD, FOAM, MILL} from '../world';
import {CHAN, E0282, SEND_ONLY, SEND_OK, SEND_ERR, RECV, RECV_OUT, RECV_LEFT, RECV_ERR, TRY_LOOP, TRY_OUT, TRY_EMPTY, TRY_DISC} from '../code';
import {uvTranslate} from '@remotion/effects/translate';
import {zoomBlur} from '@remotion/effects/zoom-blur';

const MOUTH = MILL.x - 70; // where a log stops at the mill's intake
/** A crew rolling a log: the log's progress 0..1 from the bank into the water. */
const rollLog = (p: number, x0: number, x1: number) => ({x: lerp(x0, x1, p), y: lerp(FARY - 34, FARY + 70, smooth(p)) - Math.sin(p * Math.PI) * 20, rot: p * 220, float: seg(p, 0.7, 1)});

// ------------------------------------------------------------------ S0501 Don't share it, send it
export const S0501: React.FC = () => {
  const S = useS(), f = S.f;
  const run = S.on('river') ? (f - S.at('river')) : 0, SPD = 7, P = 320;
  const flowOn = S.ease('river', 30);
  const shift = run * SPD * Math.min(1, run / 30); // eases in
  const r0 = S.at('river', 14), roll = seg(f, r0, r0 + 24), dx = Math.max(0, f - r0 - 22) * SPD;
  const lx = Math.min(MOUTH - 110, 470 + dx - (f - r0 - 22 > 0 ? 0 : 0)), arrived = lx >= MOUTH - 110 ? 1 : 0;
  const L = rollLog(roll, 330, 470);
  const saying = S.ease('say', 18), say2 = S.ease('share', 18), reach = S.ease('reach', 18);
  const card = (t: React.ReactNode, sub: React.ReactNode, p: number, y: number) => p > 0 ? <div style={{position: 'absolute', left: 380, top: y, width: 860, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, background: 'rgba(16,18,22,.82)', border: `2px solid ${C.line}`, borderRadius: 18, padding: '18px 28px', boxSizing: 'border-box'}}>
    <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.text, lineHeight: 1.25}}>{t}</div>{sub ? <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 6}}>{sub}</div> : null}</div> : null;
  return (<>
    <Svg><Land /><Water texture={false} /></Svg>
    {/* the current: a periodic ripple layer, shifted by uvTranslate */}
    <Fx x={0} y={FARY} w={1920} h={NEARY - FARY} effects={[uvTranslate({u: (shift % P) / 1920, v: 0})]}>
      <svg width={1920} height={NEARY - FARY} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 1920 / P + 1}, (_, k) => <g key={k} transform={`translate(${k * P},0)`}><Ripples x={0} y={0} w={P} h={NEARY - FARY} n={12} seed="cur" o={0.35 + 0.65 * flowOn} /></g>)}
      </svg>
    </Fx>
    <Svg>
      <Mill part="back" spin={f * 6 * flowOn} />
      {S.on('river', 14) ? <Log x={arrived ? MOUTH - 110 : f > r0 + 22 ? lx : L.x} y={f > r0 + 22 ? FARY + 70 : L.y} rot={f > r0 + 22 ? 0 : L.rot} float={f > r0 + 22 ? 1 : L.float} band={C.orange} L={240} /> : null}
      <Mill part="front" lit={0.8} />
      <Crew x={lerp(230, 300, roll)} y={FARY - 4} s={0.62} color={TH.one} lean={roll > 0 && roll < 1 ? 26 : 0} hand={roll > 0 && roll < 1 ? [110, -170] : undefined} hand2={roll > 0 && roll < 1 ? [120, -150] : undefined} />
      <NearBank />
      <Tx x={300} y={FARY + 200} s={34} c={C.text} o={S.ease('out', 12, -30)}>upstream</Tx><Tx x={1120} y={NEARY + 110} s={34} c={C.text} o={S.ease('out', 12)}>downstream</Tx>
      {flowOn > 0 ? [0, 1, 2].map(k => <path key={k} d={`M${640 + k * 220},${NEARY + 160} h120 l-14,-12 m14,12 l-14,12`} stroke={C.text} strokeOpacity={0.55 * flowOn} strokeWidth={5} fill="none" strokeLinecap="round" />) : null}
    </Svg>
    {card(<>Don’t communicate by sharing memory;{say2 > 0 ? <span style={{opacity: say2, color: C.gold}}><br />share memory by communicating.</span> : null}</>, 'a saying among people who write Go', saying * (1 - S.ease('reach', 12)), 214)}
    {card(<>Don’t let two threads reach for the same thing. <span style={{color: C.gold}}>Hand it over.</span></>, null, reach * (1 - S.ease('chan', 12)), 214)}
    {S.on('chan') ? <In at="chan" x={380} y={214} w={860} from="up"><div style={{background: 'rgba(16,18,22,.82)', border: `2px solid ${C.line}`, borderRadius: 18, padding: '18px 28px', fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text}}>The tool for it: a <span style={{color: C.teal}}>channel</span></div></In> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Two ends
export const S0502: React.FC = () => {
  const S = useS(), f = S.f, MX = 60, MY = 260, k = 0.8;
  const ink = S.ease('one', 30, 6), tx = S.sp('tx'), rx = S.sp('rx'), many = S.ease('many', 26);
  const board = S.ease('kind', 14), bx = 930, by = 440;
  return (<>
    <H at="one" color={C.teal}>Two ends</H>
    <RustCard x={1110} y={196} s={26} code={CHAN} at="one" hl={[{line: 0, at: 'ends', from: 4, to: 12, color: C.gold}]} />
    <Svg>
      <InkMap x={MX} y={MY} s={k} spin={0} under={<>
        {['a', 'b', 'c'].map((n, i) => <Stream key={n} d={(MP as any)[n]} dash ink={0} sketch={S.ease('many', 18, i * 12)} />)}
        <Stream d={MP.main} ink={ink} />
      </>}>
        {tx > 0 ? <Flag x={HEAD.main[0]} y={HEAD.main[1]} t="tx" c={TH.one} up={tx} ink={INK} h={110} s={30} /> : null}
        {rx > 0 ? <Flag x={1004} y={300} t="rx" c={TH.main} up={rx} ink={INK} h={110} s={30} flip /> : null}
        {many > 0 ? ['a', 'b', 'c'].map((n, i) => <g key={n} opacity={S.ease('many', 14, 10 + i * 12) * 0.55}><circle cx={HEAD[n][0]} cy={HEAD[n][1]} r={10} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="4 4" /></g>) : null}
        {board > 0 ? <g transform={`translate(${bx},${by})`} opacity={board}><rect x={-6} y={-150} width={12} height={160} fill="#7a5c40" stroke={INK} strokeWidth={2} /><rect x={-74} y={-150} width={148} height={66} rx={6} fill={mix(PAPER, '#c9b48a', 0.5)} stroke={INK} strokeWidth={3} /><text x={0} y={-104} fontFamily={mono} fontSize={34} fontWeight={700} fill={INK} textAnchor="middle">T = ?</text></g> : null}
      </InkMap>
    </Svg>
    {S.on('tx') ? <Lab x={1110} y={330} s={32} c={TH.one} o={S.ease('tx', 12)}><span style={{fontFamily: mono}}>tx</span>: the transmitter,<br /><span style={{color: C.dim, fontSize: 28}}>where things go in</span></Lab> : null}
    {S.on('rx') ? <Lab x={1110} y={460} s={32} c={TH.main} o={S.ease('rx', 12)}><span style={{fontFamily: mono}}>rx</span>: the receiver,<br /><span style={{color: C.dim, fontSize: 28}}>where they come out</span></Lab> : null}
    {S.on('habit') ? <Lab x={1110} y={600} s={30} c={C.text} o={S.ease('habit', 12, 30)}><span style={{fontFamily: mono, color: C.teal}}>mpsc</span>: multiple producer,<br />single consumer</Lab> : null}
    {S.on('kind') ? <>
      <CompilerMessage x={60} y={786} s={22} at="kind" d={12} text={E0282} />
      <Illus x={1410} y={744} t="output trimmed" o={S.ease('kind', 12, 12)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0503 Send
/** One reach of the river, drawn at 0.6 in a window: crew and flag at the head, the mill (open or shut) at the mouth. */
const Reach: React.FC<{x: number; y: number; f: number; send: number; gate: number; back: number; ok: boolean; lit?: number; label: string}> = ({x, y, f, send, gate, back, ok, lit = 1, label}) => {
  const k = 0.6, cy = 250, W = 1920 * k, Hh = 560 * k, stop = gate > 0.5 ? MILL.x - 220 : MOUTH - 130;
  const lx = lerp(560, stop, smooth(send)), roll = seg(send, 0, 0.12);
  const id = `reach${label}`;
  return (
    <g transform={`translate(${x},${y})`}>
      <defs><clipPath id={id}><rect width={W} height={Hh} rx={16} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><g transform={`scale(${k}) translate(0,${-cy})`}>
        <Land /><Water flow={f * 3} />
        <Mill part="back" lit={lit} spin={f * 5 * lit} />
        {send > 0 ? <Log x={send < 0.12 ? lerp(420, 560, roll) : lx} y={send < 0.12 ? lerp(FARY - 30, FARY + 74, roll) : FARY + 74} rot={send < 0.12 ? roll * 200 : 0} float={cl01(send * 8)} t={'"hi"'} band={C.orange} L={240} ts={44} /> : <Log x={400} y={FARY - 40} t={'"hi"'} band={C.orange} L={240} ts={44} />}
        <Mill part="front" lit={lit} gate={gate} />
        <Flag x={250} y={FARY - 6} t="tx" c={TH.one} h={170} />
        <Crew x={150} y={FARY - 4} s={0.62} color={TH.one} lean={send > 0 && send < 0.12 ? 20 : 0} hand={send > 0 && send < 0.12 ? [110, -160] : undefined} />
        <NearBank />
        {back > 0 ? <g transform={`translate(${lerp(MILL.x - 60, 300, back)},${NEARY + 80})`}><circle r={44} fill={ok ? C.green : C.red} /><path d={ok ? 'M-20,0 l14,16 l28,-30' : 'M-16,-16 l32,32 m0,-32 l-32,32'} stroke={C.bg} strokeWidth={10} fill="none" strokeLinecap="round" /></g> : null}
      </g></g>
      <rect width={W} height={Hh} rx={16} fill="none" stroke={C.line} strokeWidth={3} />
    </g>
  );
};
export const S0503: React.FC = () => {
  const S = useS(), f = S.f, s = 23, x = 60, y = 226;
  const send1 = seg(f, S.at('send', -6), S.at('send', 84)), back1 = seg(f, S.at('send', 90), S.at('send', 140));
  const r2 = S.ease('nowhere', 18), gate2 = S.ease('nowhere', 20, 6), send2 = seg(f, S.at('nowhere', 30), S.at('nowhere', 110)), back2 = seg(f, S.at('nowhere', 114), S.at('nowhere', 160));
  const lit2 = 1 - S.ease('ended', 26);
  const RX = 700, W = 1152;
  const board = S.ease('move', 14, 10), str = S.ease('strings', 14);
  return (<>
    <H at="move" color={C.teal}>Send</H>
    <RustCard x={x} y={y} s={s} code={SEND_ONLY} hl={[{line: 5, at: 'send', from: 8, to: 20, color: C.gold}, {line: 3, at: 'move', d: 20, from: 18, to: 22, color: TH.one}]} />
    <Svg>
      {board > 0 ? <g transform={`translate(${x + 120},${y + 520})`} opacity={board}><rect x={-7} y={-40} width={14} height={150} fill="#7a5c40" /><rect x={-110} y={-96} width={260} height={78} rx={8} fill="#d8c7a4" stroke="#5a4530" strokeWidth={4} /><text x={20} y={-44} fontFamily={mono} fontSize={38} fontWeight={700} fill="#3b3027" textAnchor="middle">{str > 0.5 ? 'T = String' : 'T = ?'}</text></g> : null}
      <Reach x={RX} y={214} f={f} send={send1} gate={0} back={back1} ok label="a" />
      {r2 > 0 ? <g opacity={r2}><Reach x={RX} y={570} f={f} send={send2} gate={gate2} back={back2} ok={false} lit={lit2} label="b" /></g> : null}
    </Svg>
    {S.on('res') ? <Lab x={RX + 24} y={214 + 290} s={30} c={C.green} mono o={S.ease('res', 12, 60)}><span style={{background: 'rgba(16,18,22,.8)', padding: '2px 10px', borderRadius: 8}}>{SEND_OK}</span></Lab> : null}
    {S.on('nowhere', 114) ? <Lab x={RX + 24} y={570 + 290} s={30} c={C.red} mono o={S.ease('nowhere', 12, 150)}><span style={{background: 'rgba(16,18,22,.8)', padding: '2px 10px', borderRadius: 8}}>{SEND_ERR}</span></Lab> : null}
    {S.on('nowhere') ? <Lab x={RX + W - 340} y={570 + 16} s={26} c={C.text} o={r2}><span style={{background: 'rgba(16,18,22,.8)', padding: '2px 10px', borderRadius: 8}}>the receiver is gone</span></Lab> : null}
    {S.on('often') ? <Lab x={x} y={y + 620} s={28} c={C.dim} w={600} o={S.ease('often', 12)}>Run only this half:<br />1,000 runs on one laptop, <span style={{color: C.red}}>328 panicked</span> with <span style={{fontFamily: mono, color: C.red}}>SendError {'{ .. }'}</span></Lab> : null}
    {S.on('else') ? <Lab x={x} y={y + 352} s={28} c={TH.main} w={600} o={S.ease('else', 12)}>main has nothing else to do,<br />so it ends, and takes <span style={{fontFamily: mono}}>rx</span> with it</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0504 Receive
export const S0504: React.FC = () => {
  const S = useS(), f = S.f, s = 23, x = 60, y = 226, g = rustGeom(0, 0, s), G = rustGeom(x, y, s);
  const PX = 760, PY = 220, PW = 1100, PH = 600;
  const arr = S.at('something', 2), logX = f < arr - 40 ? null : lerp(-PW * 0.4, PW * 0.17, seg(f, arr - 40, arr));
  const lit = seg(f, arr, arr + 10), zb = interpolate(f, [arr, arr + 3, arr + 10], [0, 70, 0], CL);
  const stand = seg(f, arr + 4, arr + 20);
  const main: Step[] = [{at: 0, line: 3}, {at: 'recv', d: -6, line: 8}, {at: 'waits', line: 8, blocked: true}, {at: arr + 20, line: 8}, {at: 'got', d: -4, line: 9}];
  const fly = seg(f, S.at('wrap', 6), S.at('wrap', 36));
  const hiX = lerp(PX + PW * 0.17, G.colX(19), fly), hiY = lerp(PY + PH * 0.68 - 20, G.lineTop(8) - 2, fly) - Math.sin(fly * Math.PI) * 120;
  return (<>
    <H at="other" color={C.teal}>Receive</H>
    <RustCard x={x} y={y} s={s} code={RECV} hl={[{line: 8, at: 'recv', from: 19, to: 28, color: C.gold}]}>
      <RunMark geom={g} steps={main} ring={interpolate(f, [S.at('waits'), S.at('waits', 10), arr + 14, arr + 24], [0, 1, 1, 0], CL)} />
    </RustCard>
    <Fx x={PX} y={PY} w={PW} h={PH} effects={zb > 0.5 ? [zoomBlur({amount: zb, center: [0.18, 0.72], samples: 24})] : []}>
      <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
        <MillRoom x={0} y={0} w={PW} h={PH} lit={0.25 + 0.75 * lit} spin={f * 9 * lit} logX={logX} flow={f * 2}>
          <g>{stand < 1 ? <g opacity={1 - stand}><rect x={PW * 0.42 - 40} y={PH * 0.8 - 92} width={80} height={14} fill="#7a5c40" /><rect x={PW * 0.42 - 34} y={PH * 0.8 - 80} width={10} height={80} fill="#5a4030" /><rect x={PW * 0.42 + 24} y={PH * 0.8 - 80} width={10} height={80} fill="#5a4030" /><Crew x={PW * 0.42} y={PH * 0.8} s={0.8} sit folded color={TH.main} lean={-4} flip /></g> : null}
            {stand > 0 ? <g opacity={stand}><Crew x={PW * 0.4} y={PH * 0.8} s={0.85} color={TH.main} flip lean={14} hand={[150, -150]} hand2={[160, -130]} /></g> : null}</g>
        </MillRoom>
      </svg>
    </Fx>
    {S.on('waits') && f < arr ? <Lab x={PX + 30} y={PY + 24} s={28} c={C.text} o={S.ease('waits', 12)}><span style={{background: 'rgba(0,0,0,.5)', padding: '2px 10px', borderRadius: 8}}>blocked: waiting for something to arrive</span></Lab> : null}
    {fly > 0 && fly < 1 ? <div style={{position: 'absolute', left: hiX, top: hiY}}><Val t={'"hi"'} s={26} /></div> : null}
    {fly >= 1 ? <div style={{position: 'absolute', left: G.colX(19) - 4, top: G.lineTop(8) - 2, width: 9 * G.cw + 8, height: G.lh + 4, border: `3px solid ${C.gold}`, borderRadius: 8}} /> : null}
    {S.on('wrap') ? <Lab x={x} y={y + 13 * g.lh + 70} s={28} c={C.dim} o={S.ease('wrap', 12)}><span style={{fontFamily: mono, color: C.green}}>recv</span> gives back <span style={{fontFamily: mono, color: C.teal}}>Ok(value)</span>; <span style={{fontFamily: mono, color: C.blue}}>unwrap</span> takes it out</Lab> : null}
    {S.on('got') ? <TerminalCard x={PX} y={PY + PH + 26} s={26} at="got" w={360} lines={[{t: RECV_OUT, at: 'got', d: 18, c: C.green}]} /> : null}
    {S.on('left') ? <>
      <TerminalCard x={PX + 400} y={PY + PH + 26} s={24} at="left" cmd="" title="for example: every transmitter gone" w={700} lines={[{t: RECV_LEFT + '   sent before tx was dropped', at: 'left', d: 10}, {t: RECV_ERR + '   no more is coming', at: 'err', c: C.red}]} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0505 Or just have a look
export const S0505: React.FC = () => {
  const S = useS(), f = S.f, s = 22, x = 60, y = 220;
  const PX = 880, PY = 220, PW = 980, PH = 430;
  const glances = [S.at('value', 10), S.at('some', -6), S.at('look'), S.at('again')];
  const gl = glances.map(t => interpolate(f, [t, t + 6, t + 16, t + 24], [0, 1, 1, 0], CL));
  const g = Math.max(...gl), found = f >= glances[3] + 4;
  const stroke = found ? 0 : Math.sin(f / 4.5);
  const logX = f < glances[3] - 30 ? null : lerp(-PW * 0.4, PW * 0.17, seg(f, glances[3] - 30, glances[3] + 2));
  const views = S.ease('which', 14), v2 = S.ease('disc', 14);
  const out = TRY_OUT.split('\n');
  return (<>
    <H at="work" color={C.teal}>Or just have a look</H>
    <Illus x={x} y={y + 456} t="for example" o={S.ease('work', 12, 10)} />
    <RustCard x={x} y={y} s={s} code={TRY_LOOP} hl={[{line: 1, at: 'try', from: 10, to: 22, color: C.gold}, {line: 7, at: 'some', from: 12, to: 20, color: C.slate}, {line: 2, at: 'value', from: 8, to: 20, color: C.green}]} />
    <Svg>
      <MillRoom x={PX} y={PY} w={PW} h={PH} lit={0.85} spin={0} logX={logX} flow={f * 2}>
        {/* the whetstone on a stand, and the sawyer at it */}
        <g transform={`translate(${PW * 0.5},${PH * 0.8})`}><rect x={-60} y={-104} width={120} height={16} fill="#7a5c40" /><rect x={-52} y={-90} width={12} height={90} fill="#5a4030" /><rect x={40} y={-90} width={12} height={90} fill="#5a4030" /><rect x={-46} y={-126} width={92} height={24} rx={6} fill="#8d929c" /><rect x={-46} y={-126} width={92} height={7} rx={3} fill="#b8bdc6" /></g>
        <Crew x={PW * 0.5 + 110} y={PH * 0.8} s={0.66} color={TH.main} flip lean={18} look={1 - 2 * g} hand={[100 + 26 * stroke, -120]} hand2={[96 + 26 * stroke, -112]}
          over={<g transform={`translate(${100 + 26 * stroke},-126) rotate(-8)`}><rect x={-6} y={-8} width={120} height={14} fill="#c4cad4" /><rect x={-40} y={-10} width={40} height={18} rx={6} fill="#5d3b25" /></g>} />
        {g > 0 ? <line x1={PW * 0.5 + 110 - 20} y1={PH * 0.8 - 220} x2={lerp(PW * 0.5 + 90, PW * 0.18, g)} y2={lerp(PH * 0.8 - 220, PH * 0.72, g)} stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" opacity={g} /> : null}
      </MillRoom>
    </Svg>
    <TerminalCard x={PX} y={PY + PH + 24} s={s} at="try" cmd="" w={560} title="output" lines={out.map((t, i) => ({t, at: glances[i] + 10, c: i === 3 ? C.green : undefined}))} />
    {views > 0 ? <Svg>
      {[0, 1].map(i => { const p = i ? v2 : views; return p > 0 ? <g key={i} opacity={p} transform={`translate(${PX + 580},${PY + PH + 24 + i * 116})`}>
        <rect width={400} height={104} rx={12} fill="#1f1914" stroke={C.line} strokeWidth={2} />
        <rect x={14} y={14} width={120} height={76} fill="#10161b" />{i === 0 ? <><rect x={14} y={62} width={120} height={28} fill={WATER} /><Ripples x={14} y={62} w={120} h={28} n={5} flow={f * 2} seed="v" /></> : <rect x={14} y={70} width={120} height={20} fill="#57483a" />}
        <Tx x={150} y={48} s={23} m c={i ? C.red : C.gold} a="start">{i ? TRY_DISC : TRY_EMPTY}</Tx><Tx x={150} y={82} s={21} c={C.dim} a="start">{i ? 'disconnected for good' : 'empty for now'}</Tx></g> : null; })}
    </Svg> : null}
  </>);
};
void paintRust; void dk; void WATERD; void FOAM; void Sluice; void TH;
