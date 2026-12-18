// "Using it up" and the first half of "Changing it on the way".
import React from 'react';
import {lines as linesFx} from '@remotion/effects/lines';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, FONT, H, Svg, useS, rgba, Arrow, Ring} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, paintRust, paintRustc, rustGeom, termGeom, msgGeom} from '../rustkit';
import {Fx, Lab, Illus, Val, Badge, Question, useGapDim} from '../motifs';
import {Book, Code, Counter, Handle, KeyFrame, Piece, Plate, Slip, Tx, reading, seg, steps, lerp, mix, mono, smooth, cl, BOARD, BOARD2, EDGE, INK, GILT, BRASS, BRASS2, WOOD, WOOD2, PAPER, HOLE} from '../world';
import {SUM_LET, SUM_ASSERT, SUM_NEXT, E0382, E0382_USE, LINE, LOUDER, LOUDER_OUT, COLLECT, NO_TYPE, E0283, E0283_HELP, ORDER, ORDER_OUT} from '../code';

// ------------------------------------------------------------------ S0301 sum
const Bar: React.FC<{x: number; y: number; n: number; u: number; w?: number; c: string; o?: number}> = ({x, y, n, u, w = 120, c, o = 1}) => (
  <g opacity={o} transform={`translate(${x},${y - n * u})`}>
    <rect x={6} y={6} width={w} height={n * u} rx={8} fill="#000" opacity={0.3} /><rect width={w} height={n * u} rx={8} fill={c} /><rect width={w * 0.16} height={n * u} rx={6} fill="#fff" opacity={0.28} /><rect x={w * 0.84} width={w * 0.16} height={n * u} rx={6} fill="#000" opacity={0.22} />
    {Array.from({length: n - 1}, (_, i) => <line key={i} x1={0} x2={w} y1={(i + 1) * u} y2={(i + 1) * u} stroke="#000" strokeOpacity={0.35} strokeWidth={3} />)}
    <Tx x={w / 2} y={n * u - u / 2 + 18} s={50} c="#16181d" m>{n}</Tx>
  </g>
);
export const S0301: React.FC = () => {
  const S = useS();
  const u = 92, FY = 880, cols = [C.gold, C.teal, C.blue];
  const p = seg(S, 'again', 'left', -4, -14) * 3, m = [0, 1, 2].map(i => smooth((p - i) / 0.8));
  const SX = [190, 370, 550], TX = 1010, done = m.map(v => v >= 1), sum = done[2] ? 6 : done[1] ? 3 : done[0] ? 1 : 0;
  const base = [0, 1, 3], none = S.ease('left', 18), used = S.ease('consume', 16), br = S.ease('total', 16);
  const reach = S.on('sum') ? 1 : 0, arm = p < 3 ? Math.sin(Math.min(1, (p % 1) / 0.8) * Math.PI) : 0; void reach; void arm;
  return (<>
    <H at="some" color={C.gold}>Methods that do the asking</H>
    <Svg>
      <rect x={130} y={FY - 3 * u - 80} width={620} height={3 * u + 104} rx={22} fill={rgba(C.teal, 0.07 * (1 - used))} stroke={mix(C.teal, '#59606e', used)} strokeWidth={4} strokeDasharray={used > 0.2 ? '14 12' : undefined} />
      <line x1={110} x2={770} y1={FY + 2} y2={FY + 2} stroke="#4a5060" strokeWidth={6} /><line x1={940} x2={1230} y1={FY + 2} y2={FY + 2} stroke="#4a5060" strokeWidth={6} />
      {[1, 2, 3].map((n, i) => { const x = lerp(SX[i], TX, m[i]), y = lerp(FY, FY - base[i] * u, m[i]) - Math.sin(m[i] * Math.PI) * (70 + (i === 2 ? 0 : 120)); return <Bar key={n} x={x} y={y} n={n} u={i === 2 ? u : u} c={cols[i]} o={S.ease('some', 14, 8 + i * 5)} />; })}
      {SX.map((x, i) => m[i] > 0.2 ? <rect key={x} x={x} y={FY - (i + 1) * u} width={120} height={(i + 1) * u - 4} rx={8} fill="none" stroke="#59606e" strokeWidth={3} strokeDasharray="8 10" opacity={0.6 * m[i]} /> : null)}
      {br > 0 ? <path d={`M${TX + 140},${FY - 6 * u} H${TX + 168} V${FY} H${TX + 140}`} fill="none" stroke={C.green} strokeWidth={7} strokeDasharray={700} strokeDashoffset={700 * (1 - br)} /> : null}
    </Svg>
    <Lab x={130} y={FY + 22} w={620} center s={32} mono c={mix(C.teal, '#8a91a0', used)} o={S.ease('some', 14)}>v1_iter</Lab>
    <Lab x={130} y={FY - 3 * u - 20} w={620} center s={40} c={C.dim} o={S.ease('up', 14)}>used up</Lab>
    {/* the requests */}
    {[0, 1, 2, 3].map(i => { const q = i < 3 ? cl((p - i) / 0.3) : S.lin('left', 14), o = i < 3 ? (p > i && p < i + 0.95 ? 1 : 0) : (S.on('left') ? 1 - 0.0 : 0); return o > 0 ? <div key={i} style={{position: 'absolute', left: 778, top: FY - 74, opacity: Math.min(1, q * 2)}}><div style={{fontFamily: mono, fontSize: 32, fontWeight: 700, color: C.blue}}>.next()</div></div> : null; })}
    {none > 0 ? <Slip x={lerp(690, 790, none)} y={FY - 136} w={130} h={50} s={30} t="None" o={none} c="#6d6350" /> : null}
    <div style={{position: 'absolute', left: 1330, top: FY - 3.6 * u, width: 300, opacity: S.ease('again', 12), fontFamily: FONT, fontWeight: 700, color: br > 0 ? C.green : C.dim, fontSize: 34}}>{br > 0.1 ? 'total' : 'so far'}<div style={{fontFamily: mono, fontSize: 170, lineHeight: '180px', color: br > 0 ? C.green : C.gold}}>{sum}</div></div>
    <Code code={SUM_LET} x={1010} y={136} s={32} o={S.ease('sum', 14)} hl={[[0, 25, 30, S.ease('sum', 12, 8)]]} />
    {S.on('total') ? <Code code={SUM_ASSERT} x={1330} y={790} s={30} o={S.ease('total', 14, 10)} border={C.green} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 Ask again (pause)
export const S0302: React.FC = () => {
  const S = useS();
  const X = 100, Y = 240, s = 36, g = rustGeom(X, Y, s), dim = useGapDim(0);
  const L1 = [SUM_LET.slice(0, 17), SUM_LET.slice(17, 24), SUM_LET.slice(24, 29), SUM_LET.slice(29)]; // …, v1_iter, .sum(, );
  const op = smooth(S.lin('took', 14, -14)), sl = smooth(S.lin('took', 24)), shut = smooth(S.lin('took', 14, 26));
  const wide = 7 * g.cw * op * (1 - shut), x0 = g.colX(17), x1 = g.colX(29) - 7 * g.cw * 0;
  const ghost = S.ease('empty', 16), y2 = g.lineTop(2), c0 = SUM_NEXT.indexOf('v1_iter');
  const fresh = S.ease('fresh', 22);
  void dim;
  return (<>
    <H at="after" color={C.red}>Asking again</H>
    <div style={{position: 'absolute', left: X, top: Y, width: 1180, height: 44 + 3 * g.lh, boxSizing: 'border-box', borderRadius: 18, background: '#1b1e25', border: `2px solid ${rgba(C.violet, 0.45)}`, borderTop: `5px solid ${C.violet}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)', opacity: Math.min(1, S.sp('after') * 1.5)}} />
    <div style={{opacity: Math.min(1, S.sp('after') * 1.5)}}>
      <Piece t={L1[0]} x={g.colX(0)} y={g.lineTop(0)} s={s} /><Piece t={L1[2]} x={g.colX(24)} y={g.lineTop(0)} s={s} /><Piece t={L1[3]} x={g.colX(29) + wide} y={g.lineTop(0)} s={s} />
      <Piece t={L1[1]} x={lerp(x0, x1, sl)} y={g.lineTop(0) + Math.sin(sl * Math.PI) * 46} s={s} k={lerp(1, 0.1, shut)} o={1 - shut} style={{transformOrigin: '0 50%'}} />
    </div>
    {S.on('next') ? <div style={{opacity: S.ease('next', 12)}}>
      <Piece t={SUM_NEXT.slice(0, c0)} x={g.colX(0)} y={y2} s={s} /><Piece t={SUM_NEXT.slice(c0 + 7)} x={g.colX(c0 + 7)} y={y2} s={s} />
      <Piece t="v1_iter" x={g.colX(c0)} y={y2} s={s} o={1 - ghost} />
      {ghost > 0 ? <Svg><text x={g.colX(c0)} y={y2 + g.lh * 0.67} fontFamily={mono} fontSize={s} fontWeight={700} fill="none" stroke={C.red} strokeWidth={2.6} strokeDasharray="5 3" opacity={ghost}>v1_iter</text></Svg> : null}
    </div> : null}
    <Question at="q" y={560} x={100} w={1180}>The iterator was just summed. What does <span style={{fontFamily: mono, color: C.blue}}>next</span> give now?</Question>
    <Ring x={1560} y={600} r={84} />
    {S.on('moved') ? <>
      <CompilerMessage text={E0382 + '\n  |\n' + E0382_USE} x={100} y={500} s={26} at="moved" w={1180} />
      <Illus x={1306} y={516} t="output trimmed" o={S.ease('moved', 12, 12)} />
    </> : null}
    {/* the vector, and a new iterator from it */}
    {S.on('moved') ? <div style={{opacity: S.ease('moved', 16, 20)}}>
      <Lab x={100} y={836} s={40} mono c={C.text}>v1</Lab>
      {[1, 2, 3].map((n, i) => <div key={n} style={{position: 'absolute', left: 180 + i * 116, top: 800, width: 108, height: 108, boxSizing: 'border-box', borderRadius: 14, background: '#2a2f3a', border: `4px solid ${mix('#59606e', C.gold, Math.max(fresh * 0.6, S.ease('same', 12)))}`, textAlign: 'center', fontFamily: mono, fontSize: 56, fontWeight: 700, lineHeight: '100px', color: C.gold}}>{n}</div>)}
      <Lab x={180} y={922} s={28} c={C.gold} o={S.ease('same', 14)}>unchanged</Lab>
    </div> : null}
    {fresh > 0 ? <>
      <Svg><Arrow x1={550} y1={854} x2={756} y2={854} at="fresh" color={C.teal} w={6} /></Svg>
      <div style={{position: 'absolute', left: 776, top: 800, opacity: fresh, transform: `translateX(${(1 - fresh) * -70}px)`, background: '#1b1e25', border: `3px solid ${C.teal}`, borderRadius: 16, padding: '22px 34px', fontFamily: mono, fontSize: 40, fontWeight: 700, lineHeight: '58px', whiteSpace: 'pre'}}>{paintRust('v1.iter()')}</div>
      <Lab x={1100} y={832} s={32} c={C.teal} o={S.ease('fresh', 14, 18)}>a new iterator, from the start</Lab>
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0401 map
const Note: React.FC<{x: number; y: number; hollow?: boolean; c: string; o?: number; n: number}> = ({x, y, hollow, c, o = 1, n}) => (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <path d="M41,-8 V-150" stroke={c} strokeWidth={7} strokeDasharray={hollow ? '10 8' : undefined} />
    <ellipse rx={46} ry={33} transform="rotate(-16)" fill={hollow ? '#191c23' : c} stroke={c} strokeWidth={hollow ? 6 : 0} strokeDasharray={hollow ? '12 8' : undefined} />
    <Tx x={0} y={14} s={40} c={hollow ? c : '#16181d'} m>{n}</Tx>
  </g>
);
export const S0401: React.FC = () => {
  const S = useS();
  const SX = 220, SW = 1600, GAP = 92, Y4 = 480, yOf = (v: number) => Y4 + (4 - v) * GAP; // line v
  const rule = S.ease('other', 30, 4), plate = S.sp('extra', 0, {damping: 14, stiffness: 90}), on = S.on('extra');
  const NX = [380, 570, 760], PXx = 930, PW = 250, GX = [1330, 1510, 1690], hush = S.ease('if', 14);
  return (<>
    <H at="other" color={C.blue}>Adapters</H>
    <Code code={LINE} x={930} y={150} s={38} o={S.ease('new', 14)} hl={[[0, 9, 23, S.ease('map', 16), C.blue]]} />
    {/* the staff: one line for each value */}
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, clipPath: `inset(0 ${1920 - SX - SW * rule}px 0 0)`}}>
      <Fx x={SX} y={Y4 - 2} w={SW} h={3 * GAP + 4} effects={[linesFx({colors: ['#8f98a9', '#8f98a9'], thickness: 4, gap: GAP - 4, direction: 'horizontal', offset: GAP / 2})]}><div /></Fx>
    </div>
    {[1, 2, 3, 4].map(v => <Lab key={v} x={130} y={yOf(v) - 26} w={60} center s={40} mono c={C.dim} o={S.ease('other', 12, 6 + v * 3)}>{v}</Lab>)}
    <Svg>
      {[1, 2, 3].map((v, i) => S.on('other', 16 + i * 8) ? <Note key={v} x={NX[i]} y={yOf(v) - (1 - S.sp('other', 16 + i * 8)) * 60} c={C.gold} n={v} o={Math.min(1, S.sp('other', 16 + i * 8) * 1.6)} /> : null)}
      {[1, 2, 3].map((v, i) => { const q = S.ease('gives', 18, i * 9); return q > 0 ? <g key={'g' + v}>
        <path d={`M${NX[i] + 60},${yOf(v)} H${PXx} M${PXx + PW},${yOf(v + 1)} H${lerp(PXx + PW, GX[i] - 60, q)}`} stroke={C.gold} strokeWidth={3} strokeDasharray="4 12" opacity={0.6} fill="none" />
        <Note x={GX[i]} y={yOf(v + 1)} hollow c="#cfd3dc" n={v + 1} o={q} /></g> : null; })}
    </Svg>
    {on ? <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${(1 - plate) * -760}px)`}}><Plate x={PXx} y={Y4 - 96} w={PW} h={3 * GAP + 170} s={34} hot={S.ease('take', 14) * (1 - S.lin('gives', 20))} /></div>
      {S.on('map') ? <div style={{opacity: S.ease('map', 12)}}><Counter x={PXx - 14} y={Y4 + 3 * GAP + 92} n={0} s={1.15} hot={hush} /></div> : null}
    </> : null}
    <Lab x={NX[0] - 60} y={Y4 + 3 * GAP + 70} s={30} c={C.gold} o={S.ease('new', 14)}>the old iterator</Lab>
    <Lab x={GX[0] - 60} y={Y4 + 3 * GAP + 70} s={30} c={C.text} o={S.ease('gives', 14)}>the new one: not played yet</Lab>
    {S.on('take') ? <Lab x={1010} y={292} s={34} c={C.text} o={S.ease('take', 12)} style={{display: 'flex', gap: 14}}><span>take <b style={{fontFamily: mono, color: C.gold}}>x</b></span><span style={{fontFamily: mono, color: C.dim}}>⇒</span><span style={{opacity: S.ease('take', 12, 22)}}>give back <b style={{fontFamily: mono, color: C.gold}}>x + 1</b></span></Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 collect
export const S0402: React.FC = () => {
  const S = useS();
  const p = seg(S, 'a1', 'done', -20, -2), turn = steps(p, 3, 0.2), st = Math.min(3, Math.floor(turn + 0.06));
  const KX = 1080, BY = 250, BH = 150, PX = 1500, CY = 620, CH = 250;
  const g = rustGeom(80, 236, 26);
  const a = S.at('a1', -20), b = S.at('done', -2), at = (n: number) => Math.round(a + (b - a) * (n - 0.3) / 3);
  const out = LOUDER_OUT.split('\n'), feed = smooth(S.lin('here', 26));
  const punch = (i: number) => { const q = (turn - i); return q > 0.45 && q < 1.0 ? Math.sin(cl((q - 0.45) / 0.55) * Math.PI) : 0; };
  // the card stands still under the punches and each comes down at its own place
  const HX = [1180, 1420, 1660];
  return (<>
    <H at="real" color={C.gold}>Something has to ask</H>
    <Code code={LOUDER} x={80} y={236} s={26} o={Math.min(1, S.sp('real') * 1.5)} hl={[[6, 25, 34, S.ease('collect', 14)], [1, 4, 33, S.ease('print', 14) * (1 - S.lin('called', 10)), C.blue], [4, 0, 33, S.ease('called', 12) * (1 - S.lin('starts', 10)), C.green]]} />
    <Illus x={560} y={606} t="for example" o={S.ease('real', 12, 12)} />
    {S.on('print') ? <TerminalCard x={80} y={656} w={500} s={28} at="print" cmd="" rows={5} lines={out.map((t, i) => ({t, at: i === 0 ? S.at('called') : i === 4 ? S.at('done', 2) : at(i), c: i === 4 ? C.green : undefined}))} /> : null}
    <Svg>
      {/* the frame the punches hang from */}
      <rect x={830} y={BY + BH + 24} width={1000} height={16} rx={5} fill={WOOD} /><rect x={830} y={BY + BH + 24} width={1000} height={5} rx={2} fill="#a77747" />
      <Book kx={KX} y={BY} h={BH} w={132} adv={0.12 + turn * 1.12} open={[1.4, 4]} squash={0.07} lead={6} tail={5} />
      <KeyFrame x={KX} y={BY} h={BH} w={36} on={reading(0.12 + turn * 1.12)} />
      <rect x={1080} y={CY - 112} width={740} height={34} rx={8} fill="#565e6e" /><rect x={1080} y={CY - 112} width={740} height={10} rx={5} fill="#aeb6c4" />
      {/* rod from the wheel */}
      <path d={`M${930},${720} L${930},${CY - 95} H1086`} stroke="#8891a3" strokeWidth={12} fill="none" strokeLinejoin="round" />
      <Handle x={930} y={740} r={104} turn={turn} />
    </Svg>
    <Plate x={KX + 60} y={BY - 26} w={206} h={BH + 46} s={26} hot={turn > 0 && turn < 3 ? 0.6 * Math.sin((turn % 1) * Math.PI) : 0} />
    {/* the blank card, marked all over with places a hole could go */}
    {feed > 0 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${(1 - feed) * 900}px)`}}>
      <div style={{position: 'absolute', left: 1080, top: CY, width: 740, height: CH, background: `linear-gradient(180deg, ${BOARD}, ${BOARD2})`, borderRadius: 6, boxShadow: '0 20px 40px rgba(0,0,0,.5)', borderBottom: `8px solid ${EDGE}`, boxSizing: 'border-box'}} />
      {feed >= 1 ? <div style={{opacity: 0.6 * S.ease('here', 14, 26)}}><Fx x={1100} y={CY + 15} w={700} h={210} effects={[dotGrid({dotSize: 9, gridSize: 35, invert: false})]}><div style={{position: 'absolute', inset: 0, background: EDGE}} /></Fx></div> : null}
      <Svg>{[2, 3, 4].map((v, i) => turn > i + 0.72 ? <g key={v}>
        <rect x={HX[i] - 12} y={CY + 72} width={104} height={104} rx={10} fill={BOARD} />
        <rect x={HX[i]} y={CY + 84} width={80} height={80} rx={14} fill={HOLE} stroke={EDGE} strokeWidth={4} /><Tx x={HX[i] + 40} y={CY + 142} s={54} c="#ffd78a" m>{v}</Tx></g> : null)}</Svg>
    </div> : null}
    <Svg>{HX.map((x, i) => { const d = punch(i) * 132; return <g key={x} transform={`translate(${x + 40},${CY - 78 + d})`}><rect x={-12} y={-d} width={24} height={d + 8} fill="#aeb6c4" /><rect x={-34} y={0} width={68} height={50} rx={8} fill="#8891a3" stroke="#565e6e" strokeWidth={3} /><rect x={-28} y={5} width={10} height={40} rx={4} fill="#e9edf4" /><rect x={-26} y={50} width={52} height={12} rx={3} fill="#565e6e" /></g>; })}</Svg>
    <Lab x={830} y={862} w={200} center s={34} mono c={C.blue} o={S.ease('collect', 14)}>collect</Lab>
    <Lab x={1080} y={CY + CH + 20} s={30} c={C.gold} o={S.ease('here', 14, 14)}>the new vector{S.on('done') ? <span style={{fontFamily: mono, color: C.text}}>: [2, 3, 4]</span> : null}</Lab>
  </>);
};
