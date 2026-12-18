// "Sharing a list".
import React from 'react';
import {C, H, Svg, useS, rgba} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {Slot, Line, Plate, slotDot, port, P2, OWN, REF} from '../memory';
import {LD, ldPt, ListBase, aDot, bDot, cDot, into5} from '../listdiagram';
import {BOX_MAIN, E0382_BOX, REF_ENUM, REF_FN, E0515_HEAD, RC_ENUM, RC_MAIN, SAME_OUT, KINDS_OUT, CLONE_LINES} from '../code';
import {SnowPlan, Cairn, Gate, WalkerTop, HutOutside, SnowGround, Walker, Tx, lerp, smooth, cl, keys, mono, PAPER, INK, PARKA, LOG, LOG_L} from '../world';

const Badge: React.FC<{x: number; y: number; n: number; c: string; p?: number}> = ({x, y, n, c, p = 1}) => p <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${p})`}><circle r={19} fill={c} /><text y={8} textAnchor="middle" fontFamily={mono} fontWeight={700} fontSize={24} fill="#111">{n}</text></g>
);

// ------------------------------------------------------------------ S0501 Two lists with one tail
export const S0501: React.FC = () => {
  const S = useS();
  const f = S.f;
  // the trail sits where the diagram's blocks will be
  const P5: P2 = [LD.b5.x + LD.b5.w / 2, LD.b5.y + 70], P10: P2 = [LD.b10.x + LD.b10.w / 2, LD.b10.y + 70], PN: P2 = [LD.nil.x + LD.nil.w / 2, LD.nil.y + 70];
  const PA: P2 = [190, 360], PB: P2 = [400, 470], PC: P2 = [400, 610], J: P2 = [700, 450];
  const morph = smooth(S.lin('one', 30, 6));
  const trailO = 1 - morph;
  const pa = S.ease('a', 30), pb = S.ease('b', 26), pc = S.ease('c', 26);
  const pathA = `M${PA[0] + 40},${PA[1] + 20} C520,360 600,450 ${J[0]},${J[1]} L${P5[0] - 70},${P5[1] - 10} L${P10[0] - 70},${P10[1] - 10} L${PN[0] - 90},${PN[1] - 10}`;
  const pathB = `M${PB[0] + 50},${PB[1] - 10} C520,470 600,460 ${J[0]},${J[1]}`;
  const pathC = `M${PC[0] + 50},${PC[1] - 20} C520,580 620,480 ${J[0]},${J[1]}`;
  const pulse = (k: number, d: number) => { const t = S.lin('c', 60, d); return t > 0 && t < 1 ? t : -1; };
  const pulses = [{path: pathB, t: pulse(0, 34)}, {path: pathC, t: pulse(1, 64)}];
  return (<>
    <H at="use">Two lists, one tail</H>
    {trailO > 0 ? <Svg>
      <g opacity={trailO}>
        <clipPath id="s0501"><rect x={100} y={210} width={1720} height={500} rx={24} /></clipPath>
        <g clipPath="url(#s0501)"><g transform="translate(100,210)"><SnowPlan w={1720} h={500} /></g></g>
        <path d={pathA} pathLength={1000} fill="none" stroke="#8a7458" strokeWidth={14} strokeLinecap="round" strokeDasharray={`${1000 * pa} 1000`} />
        <path d={pathB} pathLength={1000} fill="none" stroke="#8a7458" strokeWidth={12} strokeLinecap="round" strokeDasharray={`${1000 * pb} 1000`} />
        <path d={pathC} pathLength={1000} fill="none" stroke="#8a7458" strokeWidth={12} strokeLinecap="round" strokeDasharray={`${1000 * pc} 1000`} />
        {pulses.map((p, i) => p.t >= 0 ? <g key={i}>
          <path d={p.path + ` L${P5[0] - 70},${P5[1] - 10} L${P10[0] - 70},${P10[1] - 10}`} pathLength={1000} fill="none" stroke={C.gold} strokeWidth={10} strokeLinecap="round" strokeDasharray={`60 2000`} strokeDashoffset={-940 * p.t} />
        </g> : null)}
        <Cairn x={P5[0]} y={P5[1]} t="5" p={S.ease('a', 14, 10)} glow={S.ease('pairs', 12) * (1 - S.lin('a', 10))} />
        <Cairn x={P10[0]} y={P10[1]} t="10" p={S.ease('a', 14, 22)} />
        <Gate x={PN[0]} y={PN[1]} p={S.ease('a', 14, 34)} />
        <Cairn x={PB[0]} y={PB[1]} t="3" p={pb} s={0.9} />
        <Cairn x={PC[0]} y={PC[1]} t="4" p={pc} s={0.9} />
        <g opacity={S.ease('a', 12)}><rect x={PA[0] - 34} y={PA[1] - 40} width={68} height={56} rx={8} fill="#1b1e25" /><Tx x={PA[0]} y={PA[1]} s={40} m c={C.gold}>a</Tx></g>
        <Tx x={PB[0] - 90} y={PB[1] - 4} s={40} m c={C.gold} o={pb}>b</Tx>
        <Tx x={PC[0] - 90} y={PC[1] - 4} s={40} m c={C.gold} o={pc}>c</Tx>
      </g>
    </Svg> : null}
    {morph > 0 ? <Svg>
      <g opacity={morph}>
        <ListBase b={1} c={1} />
        <Line from={aDot} to={into5(0.25)} />
        <Line from={bDot} to={into5(0.5)} b={S.ease('one', 20, 20)} />
        <Line from={cDot} to={into5(0.75)} b={S.ease('one', 20, 28)} />
      </g>
    </Svg> : null}
    <Lab x={110} y={740} w={1700} s={30} c={C.text} wt={600} o={S.ease('pairs', 14) * (1 - S.lin('a', 10))}>each item: a number, and a pointer to the rest</Lab>
    <Lab x={110} y={740} s={30} c={C.gold} wt={600} o={S.ease('one', 14, 20)}>one tail, shared by two lists</Lab>
  </>);
};

// ------------------------------------------------------------------ S0502 A box can't do it
export const S0502: React.FC = () => {
  const S = useS();
  const k = 0.72, ox = 260, oy = 196 - 220 * k, P = ldPt(ox, oy, k);
  const mv = S.ease('moved', 26), asks = S.ease('asks', 26);
  const mg = msgGeom(100, 560, 21);
  const EL = E0382_BOX.split('\n');
  const err = S.ease('err', 12, 40);
  const ghostA = S.ease('moved', 14, 20);
  const to: P2 = [LD.a.x + LD.a.w, LD.a.y + LD.a.h / 2 + 4];
  return (<>
    <H at="box">A box can't do it</H>
    <Svg>
      <g transform={`translate(${ox},${oy}) scale(${k})`}>
        <ListBase b={S.ease('made', 14)} c={S.ease('asks', 14)} aGhost={ghostA} lit5={S.ease('only', 10) * (1 - S.lin('made', 10))} />
        {/* the box's single owning line: its dot slides from a to b's block */}
        <Line from={aDot} to={into5(0.4)} from2={bDot} swing={mv} b={S.ease('box', 20, 10)} />
        {/* c's line gets as far as the empty a, and stops, open-ended */}
        {asks > 0 ? <Line from={cDot} to={to} b={asks * 0.999} head={false} c1={[120, 0]} c2={[90, 60]} color={C.red} /> : null}
        {asks > 0.98 ? <circle cx={to[0]} cy={to[1]} r={12} fill="none" stroke={C.red} strokeWidth={4} /> : null}
        <Badge x={LD.a.x - 70} y={LD.a.y + 8} n={1} c={C.blue} p={S.sp('err', 30)} />
        <Badge x={LD.b.x + LD.b.w + 30} y={LD.b.y - 4} n={2} c={C.gold} p={S.sp('err', 38)} />
        <Badge x={to[0] + 40} y={to[1] + 40} n={3} c={C.red} p={S.sp('err', 46)} />
      </g>
    </Svg>
    <Lab x={P([LD.b5.x, 0])[0]} y={P([0, LD.b5.y + LD.b5.h])[1] + 18} s={26} c={C.gold} o={S.ease('only', 12) * (1 - S.lin('made', 10))}>a box: the only owner</Lab>
    {err > 0 ? null : <RustCard code={BOX_MAIN} x={100} y={560} s={26} at="box" d={20} hl={[{line: 1, at: 'made', out: 'asks', color: C.gold, from: 4, to: 30}, {line: 2, at: 'asks', color: C.red, from: 4, to: 30}]} />}
    <CompilerMessage text={E0382_BOX} x={100} y={560} s={21} at="err" d={40} stagger={2} />
    {err > 0 ? <Svg>
      {[[4, 1, C.blue, 60], [6, 2, C.gold, 66], [8, 3, C.red, 72]].map(([ln, n, c, d]) => <Badge key={n as number} x={mg.colX(EL[ln as number].length) + 34} y={mg.lineY(ln as number)} n={n as number} c={c as string} p={S.sp('err', d as number)} />)}
    </Svg> : null}
    <Illus x={100} y={560 + 9 * 21 * 1.5 + 44 + 12} t="output trimmed" o={err} />
  </>);
};

// ------------------------------------------------------------------ S0503 References?
export const S0503: React.FC = () => {
  const S = useS();
  const f = S.f;
  const R0 = {x: 860, y: 300, w: 780, h: 500};
  const DY0 = R0.y + 170, DY1 = R0.y + 350, DX = R0.x + R0.w;
  const room = S.ease('build', 20);
  const bu = S.at('build'), en = S.at('ends');
  const carry = keys(f, [[bu + 30, 0], [en - 6, 0.82]]);
  const tail = {x: R0.x + 90, y: R0.y + 220, w: 160, h: 80};
  const chip: P2 = [lerp(R0.x + 330, DX - 40, carry), R0.y + 262];
  // the door: hinged at the top of the gap, swinging shut downwards, stopped by the line
  const shut = keys(f, [[en, 0], [en + 22, 1]]);
  const g1 = rustGeom(80, 250, 26);
  return (<>
    <H at="refs">References?</H>
    <RustCard code={REF_ENUM} x={80} y={250} s={26} at="refs" hl={[{line: 1, at: 'refs', d: 10, out: 'life', color: C.blue, from: 14, to: 15}, {line: 1, at: 'life', color: C.gold, from: 15, to: 17}, {line: 1, at: 'life', d: 8, color: C.gold, from: 23, to: 25}, {line: 0, at: 'life', d: 16, color: C.gold, from: 10, to: 12}]} />
    <Lab x={80} y={g1.lineTop(4) + 50} w={700} s={28} c={C.text} wt={600} o={S.ease('live', 14)}>every piece must live as long as the list</Lab>
    <Lab x={80} y={g1.lineTop(4) + 100} w={700} s={28} c={C.gold} wt={600} o={S.ease('nobody', 14)}>nobody in it owns anything</Lab>
    <RustCard code={REF_FN} x={80} y={560} s={26} at="build" hl={[{line: 1, at: 'build', d: 20, out: 'ends', color: C.teal, from: 8, to: 12}, {line: 2, at: 'ends', color: C.red, from: 4, to: 18}]} />
    <Illus x={80} y={560 + 4 * 39 + 44 + 12} t="for example" o={S.ease('build', 12, 20)} />
    {room > 0 ? <Svg>
      <g opacity={room}>
        {/* the function's room, in plan */}
        <rect x={R0.x} y={R0.y} width={R0.w} height={R0.h} rx={8} fill="#2a2018" />
        {Array.from({length: 12}, (_, i) => <line key={i} x1={R0.x} x2={R0.x + R0.w} y1={R0.y + 20 + i * 40} y2={R0.y + 20 + i * 40} stroke="#21180f" strokeWidth={3} />)}
        <path d={`M${DX},${DY0} L${DX},${R0.y} L${R0.x},${R0.y} L${R0.x},${R0.y + R0.h} L${DX},${R0.y + R0.h} L${DX},${DY1}`} fill="none" stroke={LOG_L} strokeWidth={22} />
        <Tx x={R0.x + 24} y={R0.y + 50} s={26} m a="start" c={C.blue}>starts_with_three</Tx>
        <Slot {...tail} name="tail" s={30} val="5" p={S.ease('build', 14, 12)} />
        {carry > 0 || S.on('build', 30) ? <>
          <Line from={[chip[0] - 140, chip[1]]} to={port(tail, 'r')} kind="ref" c1={[-120, 0]} c2={[80, 0]} />
          <g transform={`translate(${chip[0] - 160},${chip[1] - 34})`}>
            <rect x={0} y={0} width={240} height={68} rx={12} fill={rgba(C.gold, 0.14)} stroke={rgba(C.gold, 0.8)} strokeWidth={3} />
            <text x={120} y={44} textAnchor="middle" fontFamily={mono} fontSize={28} fontWeight={700} fill={C.gold}>Cons(3, &amp;)</text>
          </g>
        </> : null}
        {/* the door: a slab sliding down the gap, stopped on the chip and its line */}
        <rect x={DX - 16} y={DY0} width={32} height={lerp(0, chip[1] - 36 - DY0, shut)} rx={4} fill="#8a6244" stroke="#3a2617" strokeWidth={3} />
        {shut > 0.95 ? <circle cx={DX} cy={chip[1] - 36} r={20} fill="none" stroke={C.red} strokeWidth={4} opacity={S.ease(en, 10, 22)} /> : null}
      </g>
    </Svg> : null}
    <CompilerMessage text={E0515_HEAD} x={860} y={850} s={24} at="err" />
    <Illus x={860} y={850 + 80} t="output trimmed" o={S.ease('err', 12, 8)} />
    <Lab x={DX - 230} y={DY1 + 20} s={24} c={C.red} o={S.ease('ends', 12, 26)}>tail can't come out</Lab>
  </>);
};

// ------------------------------------------------------------------ S0504 With Rc
export const S0504: React.FC = () => {
  const S = useS();
  const k = 0.72, ox = 260, oy = 196 - 220 * k;
  const EX = 100, EY = 560, es = 26, ge = rustGeom(EX, EY, es);
  const sw = S.ease('change', 24, 34);
  const plate = [{n: 1, at: S.at('a', 10)}, {n: 2, at: S.at('another', 16)}, {n: 3, at: S.at('same', 16)}];
  const OUT = SAME_OUT.split('\n');
  const only = S.ease('only', 12);
  return (<>
    <H at="change">With Rc</H>
    <Svg>
      <g transform={`translate(${ox},${oy}) scale(${k})`}>
        <ListBase a={S.ease('a', 12)} b={S.ease('another', 14)} c={S.ease('same', 14)} lit5={only} lit10={only} />
        {/* the frame round the first block, with room for its plate */}
        <rect x={LD.b5.x - 22} y={LD.b5.y - 112} width={LD.b5.w + 44} height={LD.b5.h + 134} rx={20} fill="none" stroke={rgba(C.gold, 0.6)} strokeWidth={3} strokeDasharray="12 10" opacity={S.ease('change', 14, 30)} />
        <Plate x={LD.b5.x + LD.b5.w / 2} y={LD.b5.y - 58} strong={plate} p={S.ease('change', 14, 36)} />
        <Line from={aDot} to={into5(0.25)} b={S.ease('a', 20)} />
        <Line from={bDot} to={into5(0.5)} b={S.ease('another', 20)} />
        <Line from={cDot} to={into5(0.75)} b={S.ease('same', 20)} />
      </g>
    </Svg>
    <Lab x={260 + 0.72 * 760} y={196 + 0.72 * 420 + 10} s={26} c={C.gold} o={only}>only ever one 5 and one 10</Lab>
    <RustCard code={RC_ENUM} x={EX} y={EY} s={es} at="change" lineAt={[undefined, 1e6, undefined, undefined]}>
      {/* drawn piece by piece so the type can be swapped */}
      <div style={{position: 'absolute', left: ge.colX(4) - EX, top: ge.lineTop(1) - EY, lineHeight: `${ge.lh}px`, fontFamily: mono, fontSize: es, whiteSpace: 'pre', background: '#1b1e25'}}>
        <span style={{color: C.teal}}>Cons</span><span style={{color: '#cfd3dc'}}>(</span><span style={{color: C.teal}}>i32</span><span style={{color: '#cfd3dc'}}>, </span>
        <span style={{display: 'inline-block', position: 'relative', width: `${lerp(3, 2, sw) * 0.6}em`, verticalAlign: 'top'}}>
          <span style={{position: 'absolute', left: 0, color: C.teal, opacity: 1 - sw, transform: `translateY(${-sw * 40}px)`}}>Box</span>
          <span style={{position: 'absolute', left: 0, color: C.teal, opacity: sw, transform: `translateY(${(1 - sw) * -40}px)`}}>Rc</span>
          <span>&nbsp;</span>
        </span>
        <span style={{color: '#cfd3dc'}}>&lt;</span><span style={{color: C.teal}}>List</span><span style={{color: '#cfd3dc'}}>&gt;),</span>
      </div>
    </RustCard>
    <RustCard code={RC_MAIN} x={EX} y={EY + 4 * es * 1.5 + 44 + 24} s={24} at="a" d={-10}
      hl={[{line: 0, at: 'a', color: C.teal, out: 'clone', from: 4, to: 9}, {line: 1, at: 'clone', color: C.gold, from: 20, to: 33}, {line: 2, at: 'same', color: C.gold, from: 20, to: 33}]} />
    <TerminalCard x={1180} y={EY} s={24} at="compiles" cmdAt="compiles" lines={OUT.map((t, i) => ({t, at: 'compiles', d: 26 + i * 8}))} />
    <Illus x={1180} y={EY + 46 + 44 + 3 * 36 + 12} t="for example" o={S.ease('compiles', 12, 30)} />
  </>);
};

// ------------------------------------------------------------------ S0505 What a clone costs
export const S0505: React.FC = () => {
  const S = useS();
  const f = S.f;
  // left: a second hut, log by log, never finished in time
  const logs = keys(f, [[S.at('often', 20), 0], [S.at('glance', 90), 0.85]], false);
  const carry = (f / 46) % 1;
  // right: one more signature
  const sig = S.lin('rc', 16, 10);
  const OUT = KINDS_OUT.split('\n');
  const CL3 = CLONE_LINES.split('\n');
  const g = rustGeom(100, 790, 28);
  const gl = S.at('glance');
  const sc = S.at('scan');
  const ry = keys(f, [[sc, g.lineY(0)], [sc + 50, g.lineY(2)]]);
  const stopAt = (i: number) => i === 1 ? 0 : S.ease(gl, 10, i === 0 ? 4 : 36);
  return (<>
    <H at="often">What a clone costs</H>
    <Svg>
      {/* left half */}
      <clipPath id="s0505l"><rect x={80} y={210} width={860} height={520} rx={22} /></clipPath>
      <g clipPath="url(#s0505l)">
        <g transform="translate(80,210) scale(0.45)"><SnowGround y={700} /></g>
        <HutOutside x={300} y={640} s={0.62} light={0.8} smoke={1} f={f} />
        {logs > 0 ? <HutOutside x={720} y={640} s={0.62} logs={logs} light={0} smoke={0} /> : null}
        <Walker x={lerp(520, 600, Math.sin(carry * Math.PI))} y={645} s={0.42} color={PARKA[3]} walk={f / 4} hl={[-70, -250]} hr={[70, -250]}>
          <rect x={-150} y={-290} width={300} height={34} rx={16} fill={LOG_L} /><circle cx={-150} cy={-273} r={17} fill={LOG} />
        </Walker>
      </g>
      <rect x={80} y={210} width={860} height={520} rx={22} fill="none" stroke={C.line} strokeWidth={4} />
      {/* right half */}
      <rect x={980} y={210} width={860} height={520} rx={22} fill="#241b14" stroke={C.line} strokeWidth={4} />
      <g transform="translate(1060,330)">
        <rect x={0} y={0} width={380} height={300} rx={6} fill={PAPER} />
        <text x={24} y={42} fontFamily="Figtree" fontWeight={800} fontSize={22} letterSpacing={3} fill="#7d6a48">REGISTER</text>
        {[0, 1, 2, 3].map(i => <line key={i} x1={24} x2={356} y1={110 + i * 56} y2={110 + i * 56} stroke="#c9bb96" strokeWidth={2} />)}
        <text x={30} y={100} fontFamily="'Snell Roundhand', 'Brush Script MT', cursive" fontSize={38} fill={INK}>r</text>
        <clipPath id="s0505s"><rect x={24} y={120} width={340 * sig} height={50} /></clipPath>
        <text x={30} y={156} fontFamily="'Snell Roundhand', 'Brush Script MT', cursive" fontSize={38} fill={INK} clipPath="url(#s0505s)">r2</text>
      </g>
      <Plate x={1660} y={470} s={1.4} strong={[{n: 1}, {n: 2, at: S.at('thats', 4)}]} />
      <Tx x={1660} y={560} s={24} c={C.dim}>count</Tx>
    </Svg>
    <div style={{position: 'absolute', left: 110, top: 230, fontFamily: mono, fontSize: 32, fontWeight: 700, color: C.blue, background: 'rgba(16,18,22,.8)', padding: '4px 14px', borderRadius: 10, opacity: S.ease('often', 12)}}>v.clone()</div>
    <div style={{position: 'absolute', left: 1010, top: 230, fontFamily: mono, fontSize: 32, fontWeight: 700, color: C.blue, background: 'rgba(16,18,22,.8)', padding: '4px 14px', borderRadius: 10, opacity: S.ease('rc', 12)}}>Rc::clone(&amp;r)</div>
    <Lab x={110} y={670} s={26} c={C.red} o={S.ease('slow', 12)}>copies all the data: slow when it's big</Lab>
    <Lab x={1010} y={670} s={26} c={C.gold} o={S.ease('adds', 12)}>adds one to the count; no data copied</Lab>
    <TerminalCard x={1000} y={770} s={24} at="rc" d={20} cmdAt="rc" lines={OUT.map((t, i) => ({t, at: 'rc', d: 46 + i * 10, c: i ? C.green : C.red}))} />
    <Illus x={1000} y={770 + 46 + 44 + 3 * 36 + 10} t="for example" o={S.ease('rc', 12, 50)} />
    <Lab x={110} y={760} s={26} c={C.text} wt={600} o={S.ease('dot', 12) * (1 - S.lin('people', 10))}>a.clone() works too</Lab>
    <RustCard code={CLONE_LINES} x={100} y={790} s={28} at="people" hl={[0, 2].map(i => ({line: i, at: S.at('glance', i === 0 ? 14 : 40), color: C.red, from: 0, to: 19}))} />
    <Svg>
      {S.on('scan') ? <g>
        <line x1={80} x2={80} y1={g.lineY(0) - 20} y2={ry} stroke={C.gold} strokeWidth={4} />
        {[0, 2].map(i => stopAt(i) > 0 ? <circle key={i} cx={80} cy={g.lineY(i)} r={10 * stopAt(i)} fill={C.gold} /> : null)}
      </g> : null}
    </Svg>
    <Illus x={100} y={g.lineY(2) + 44} t="for example" o={S.ease('people', 12, 10)} />
    <Lab x={590} y={g.lineTop(1) + 4} s={24} c={C.dim} o={S.ease(gl, 12, 30)}>no copy here: skip it</Lab>
  </>);
};
