// S2 happens before
import React from 'react';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {Ring} from '../kit';
import {C, FONT, MONO, SERIF, rgba, useS, TH, O, P, mix, seg, Sv, Tx, Draw, Room, Sheet, Person, OCard, Chart, ChartKey, chartGeom, Mark, monoStack, paintO} from '../world';
import {Fx, Note} from '../series';
import * as code from '../code';

const Portrait: React.FC<{x: number; y: number; r?: number; c: string; hair: string; bun?: boolean; look?: -1 | 0 | 1; name: string; p: number; id: string; right?: boolean}> = ({x, y, r = 104, c, hair, bun, look = 0, name, p, id, right}) => p <= 0 ? null : (
  <g opacity={Math.min(1, p * 1.4)} transform={`translate(${x},${y}) scale(${0.85 + 0.15 * p})`}>
    <defs><clipPath id={id}><ellipse rx={r * 0.86} ry={r} /></clipPath></defs>
    <ellipse rx={r * 0.86 + 16} ry={r + 16} fill={P.brass} stroke={P.brassD} strokeWidth={5} /><ellipse rx={r * 0.86 + 4} ry={r + 4} fill={P.brassD} /><ellipse rx={r * 0.86} ry={r} fill="#4b4232" />
    <g clipPath={`url(#${id})`}><Person x={0} y={290} s={1.22} c={c} hair={hair} bun={bun} look={look} /></g>
    <Tx x={right ? r + 40 : -r - 40} y={14} s={42} f={SERIF} i w={600} c={P.ink} a={right ? 'start' : 'end'}>{name}</Tx>
  </g>
);

export const S0201: React.FC = () => {
  const S = useS();
  const out = 1 - S.lin('between', 12), L = 640, RR = 1280;
  const yA = [240, 520, 800], q = S.ease('cousin', 22, 14), hes = S.on('tree') ? Math.sin((S.f - S.at('tree')) / 3) * 5 * (1 - S.lin('tree', 24)) : 0;
  const tipX = mix(RR - 120, 968, q) + hes, blot = S.sp('tree', 12);
  const A = [['store 10 to X', O.rlx], ['store 20 to Y', O.rlx]];
  void A;
  const gy = 120;
  return <>
    <Room lamp={[50, 35]} o={out} />
    <div style={{position: 'absolute', inset: 0, opacity: out}}><Sv>
      <Portrait id="s0201a" x={L} y={yA[0]} c="#6d5a86" hair="#c9c4bb" bun name="your grandmother" p={S.sp('grand')} />
      <Portrait id="s0201b" x={L} y={yA[1]} c="#8a4f52" hair="#5a3520" bun name="your mother" p={S.sp('grand', 22)} />
      <Portrait id="s0201c" x={L} y={yA[2]} c="#3f7a6c" hair="#3a2416" name="you" p={S.sp('you')} />
      {[0, 1].map(i => { const p = S.ease(i ? 'you' : 'grand', 12, i ? 2 : 24); return p > 0 ? <g key={i}><line x1={L} x2={L} y1={yA[i] + 124} y2={mix(yA[i] + 124, yA[i + 1] - 146, p)} stroke={P.ink} strokeWidth={8} /><polygon points={`${L},${yA[i + 1] - 124} ${L - 15},${yA[i + 1] - 150} ${L + 15},${yA[i + 1] - 150}`} fill={P.ink} opacity={p > 0.9 ? 1 : 0} /></g> : null; })}
      <Portrait id="s0201d" x={RR} y={yA[1]} c="#7c6a2c" hair="#8d8f96" right name="your aunt, abroad" p={S.sp('cousin', -8)} />
      <Portrait id="s0201e" x={RR} y={yA[2]} c="#44618c" hair="#a3693b" right name="your cousin" p={S.sp('cousin')} />
      {(() => { const p = S.ease('cousin', 12, 4); return p > 0 ? <g><line x1={RR} x2={RR} y1={yA[1] + 124} y2={mix(yA[1] + 124, yA[2] - 146, p)} stroke={P.ink} strokeWidth={8} /><polygon points={`${RR},${yA[2] - 124} ${RR - 15},${yA[2] - 150} ${RR + 15},${yA[2] - 150}`} fill={P.ink} opacity={p > 0.9 ? 1 : 0} /></g> : null; })()}
      {q > 0 ? <g opacity={1 - S.lin('tree', 10, 26)}><line x1={RR - 120} y1={yA[2]} x2={tipX} y2={yA[2]} stroke={C.gold} strokeWidth={7} strokeDasharray="4 18" strokeLinecap="round" /><Tx x={1070} y={yA[2] - 36} s={46} f={SERIF} i c={C.gold} w={600}>older?</Tx></g> : null}
      {S.on('tree', 12) ? <g transform={`translate(968,${yA[2]}) scale(${0.4 + 0.6 * blot})`} opacity={Math.min(1, blot * 2)}><path d="M-52,-8 C-60,-46 -20,-58 2,-48 C30,-64 62,-40 54,-10 C74,10 52,48 22,42 C4,62 -36,54 -40,30 C-66,24 -66,4 -52,-8 Z" fill="#11100e" /><circle cx={74} cy={-44} r={9} fill="#11100e" /><circle cx={-76} cy={42} r={7} fill="#11100e" /><circle cx={60} cy={62} r={6} fill="#11100e" /></g> : null}
    </Sv></div>
    <div style={{opacity: out}}><ChartKey x={90} y={960} at="grand" t="comes before" /></div>
    {!S.on('grand', 10) ? <Sv><g opacity={1 - S.lin('grand', 10)}><Tx x={960} y={420} s={56} f={SERIF} i w={500} c={P.ink} o={S.lin(0, 12)}>one relationship</Tx><Tx x={960} y={590} s={150} f={SERIF} w={700} c={P.ink} o={S.lin('hb', 12)}>happens before</Tx>{S.on('hb') ? <><line x1={620} x2={mix(620, 1270, S.ease('hb', 24, 8))} y1={680} y2={680} stroke={P.brass} strokeWidth={10} strokeLinecap="round" /><polygon points="1316,680 1270,656 1270,704" fill={P.brass} opacity={S.ease('hb', 24, 8) > 0.95 ? 1 : 0} /></> : null}</g></Sv> : null}
    {S.on('between') ? <>
      <Chart x={250} y={gy + 90} colW={500} gap={420} rowH={240} boxH={110} s={40} at="between" cols={[{t: 'thread a', c: TH.A}, {t: 'thread b', c: TH.B}]}
        ops={[{id: 'a1', col: 0, row: 0.1, t: 'store 10 to X', o: 'rlx', at: 'between', d: 4}, {id: 'a2', col: 0, row: 1.1, t: 'store 20 to Y', o: 'rlx', at: 'between', d: 16}, {id: 'b1', col: 1, row: 0.1, t: 'load Y', o: 'rlx', at: 'between', d: 10}, {id: 'b2', col: 1, row: 1.1, t: 'load X', o: 'rlx', at: 'between', d: 22}]} />
      <ChartKey x={860} y={960} at="between" />
      {S.on('connects') ? <Sv><g opacity={S.lin('connects', 12)}><line x1={960} x2={960} y1={200} y2={mix(200, 680, S.ease('connects', 22))} stroke={C.red} strokeWidth={5} strokeDasharray="16 14" /></g></Sv> : null}
      <div style={{position: 'absolute', left: 260, top: 770, width: 1400, textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 700, color: C.text, opacity: S.lin('connects', 12)}}>No path of arrows: <span style={{color: C.red}}>no before, and no after</span></div>
    </> : null}
  </>;
};

// ------------------------------------------------------------------ S2.2
type Op = 'a1' | 'a2' | 'b1' | 'b2';
const NAME: Record<Op, string> = {a1: 'store 10 to X', a2: 'store 20 to Y', b1: 'load Y', b2: 'load X'};
const result = (o: Op[]) => { let X = 0, Y = 0, y = 0, x = 0; for (const k of o) { if (k === 'a1') X = 10; if (k === 'a2') Y = 20; if (k === 'b1') y = Y; if (k === 'b2') x = X; } return `${x} ${y}`; };
const SIX: Op[][] = [['a1', 'a2', 'b1', 'b2'], ['a1', 'b1', 'a2', 'b2'], ['a1', 'b1', 'b2', 'a2'], ['b1', 'a1', 'a2', 'b2'], ['b1', 'a1', 'b2', 'a2'], ['b1', 'b2', 'a1', 'a2']];
const CARDS = [['0 0', '1,704,302', 'zz'], ['10 20', '283,056', 'tt'], ['10 0', '10,183', 'tz'], ['0 20', '2,459', 'allowed']];
export const S0202: React.FC = () => {
  const S = useS();
  // the timeline of arrangements of the one-column picture
  const step = Math.max(10, Math.min(20, Math.floor((S.at('allowed') - S.at('zt') - 8) / 6)));
  const seq: [number, Op[]][] = [[S.at('zz'), SIX[5]], [S.at('tt'), SIX[0]], [S.at('tz'), SIX[2]], ...SIX.map((o, i) => [S.at('zt', 4 + i * step), o] as [number, Op[]])];
  let i0 = -1; seq.forEach(([t], i) => { if (S.f >= t) i0 = i; });
  const ap = S.ease('allowed', 18);
  const CX = 1138, Y0 = 196, RH = 108, W = 320;
  const pos = (o: Op[], k: Op) => [CX, Y0 + o.indexOf(k) * RH];
  const cur = i0 < 0 ? null : seq[i0], prev = i0 > 0 ? seq[i0 - 1] : null, q = cur ? S.ease(cur[0], i0 >= 3 ? Math.min(10, step - 3) : 16) : 0;
  const res = cur ? result(cur[1]) : '';
  return <>
    <Chart x={80} y={120} colW={320} gap={60} rowH={150} boxH={80} s={30} cols={[{t: 'thread a', c: TH.A}, {t: 'thread b', c: TH.B}]}
      ops={[{id: 'a1', col: 0, row: 0.2, t: NAME.a1, o: 'rlx'}, {id: 'a2', col: 0, row: 1.2, t: NAME.a2, o: 'rlx'}, {id: 'b1', col: 1, row: 0.2, t: NAME.b1, o: 'rlx'}, {id: 'b2', col: 1, row: 1.2, t: NAME.b2, o: 'rlx'}]} />
    <div style={{position: 'absolute', left: 80, top: 490, width: 700, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.slate, opacity: S.lin('relaxed', 12)}}>all <span style={{color: O.rlx, fontFamily: MONO, fontWeight: 700}}>Relaxed</span>; X and Y start at 0;<br />thread b prints X, then Y</div>
    {cur ? <div style={{position: 'absolute', left: CX - 200, top: 124, width: 400, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.slate, opacity: 1 - ap}}>one step at a time, in order</div> : null}
    {cur ? (['a1', 'a2', 'b1', 'b2'] as Op[]).map(k => {
      const t = pos(cur[1], k), f = prev ? pos(prev[1], k) : [k[0] === 'a' ? CX - 500 : CX - 300, t[1]];
      let x = mix(f[0], t[0], q) + (prev ? Math.sin(Math.PI * q) * (k[0] === 'a' ? -60 : 60) : 0), y = mix(f[1], t[1], q);
      if (ap > 0) { x = mix(x, CX + (k[0] === 'a' ? -172 : 172), ap); y = mix(y, Y0 + 60 + (k[1] === '1' ? 0 : 150), ap); }
      const c = k[0] === 'a' ? TH.A : TH.B;
      return <div key={k} style={{position: 'absolute', left: x - W / 2, top: y, width: W, height: 80, opacity: prev ? 1 : q, borderRadius: 12, background: '#23272f', border: `3px solid ${c}`, boxSizing: 'border-box', textAlign: 'center', lineHeight: '74px', fontFamily: monoStack(MONO), fontSize: 30, color: C.text, boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>{NAME[k]}</div>;
    }) : null}
    {ap > 0 ? <Sv><g opacity={ap}>{[-172, 172].map(d => <g key={d}><line x1={CX + d} x2={CX + d} y1={Y0 + 143} y2={Y0 + 192} stroke="#cfc9bb" strokeWidth={5} /><polygon points={`${CX + d},${Y0 + 207} ${CX + d - 9},${Y0 + 189} ${CX + d + 9},${Y0 + 189}`} fill="#cfc9bb" /></g>)}
      <Tx x={CX} y={Y0 + 350} s={32} c={C.gold} w={700}>not one order: two</Tx></g></Sv> : null}
    {cur && i0 < 3 ? <div style={{position: 'absolute', left: 1380, top: 300, width: 480, fontFamily: FONT, color: C.slate, fontSize: 34, fontWeight: 600}}>prints<div style={{fontFamily: MONO, fontSize: 110, fontWeight: 700, color: C.gold, lineHeight: 1.15, opacity: q}}>{res}</div></div> : null}
    {i0 >= 3 ? <div style={{position: 'absolute', left: 1530, top: 136, width: 360, fontFamily: FONT, color: C.slate, fontSize: 32, fontWeight: 700}}>all six orders
      {SIX.map((o, i) => S.on('zt', 4 + i * step + 5) ? <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 14, fontFamily: MONO, fontSize: 42, fontWeight: 700, color: C.text, opacity: S.lin('zt', 6, 4 + i * step + 5)}}><span style={{color: C.dim, fontSize: 28, width: 30}}>{i + 1}</span><span style={{width: 150}}>{result(o)}</span><span style={{color: C.red, fontFamily: FONT, fontSize: 36}}>✗</span></div> : null)}</div> : null}
    <Ring x={1138} y={360} r={84} />
    {CARDS.map(([t, n, at], i) => { const p = S.sp('which', i * 6); if (!S.on('which', i * 6)) return null; const hit = S.lin(at, 10, at === 'allowed' ? 14 : 12);
      return <React.Fragment key={t}><Sheet x={80 + i * 445} y={700 + (1 - p) * 60} w={415} h={236} rot={[-1.2, 0.8, -0.6, 1.1][i]} o={Math.min(1, p * 1.5)}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: MONO, fontSize: 84, fontWeight: 700, lineHeight: 1.25}}>{t}</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 154, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 42, fontWeight: 600, color: '#5d5148', opacity: hit}}>{n} times</div></Sheet>
        <Sv><Mark x={80 + i * 445 + 374} y={742} ok at={at} d={at === 'allowed' ? 10 : 8} s={0.95} c="#2f8a56" /></Sv></React.Fragment>; })}
    <Note x={80} y={968} w={1750} center at="zz" d={16}>the counts from one run of 2,000,000, measured on one ARM64 laptop</Note>
  </>;
};

// ------------------------------------------------------------------ S2.3
export const S0203: React.FC = () => {
  const S = useS();
  const cg = {x: 80, y: 124, colW: 350, gap: 170, rowH: 170, boxH: 84};
  const G = chartGeom(cg), p = S.ease('saw', 26), ar = S.ease('came', 18), no = S.lin('nope', 10);
  const x1 = G.right(0) + 4, x2 = G.left(1) - 4, y1 = G.cy(1), y2 = G.cy(0);
  const bl = S.lin('nothing', 34), tilt = S.on('nothing') ? Math.sin((S.f - S.at('nothing')) / 20) * 2.6 * (1 - S.lin('nothing', 40, 60)) : 0, arr = S.ease('saw', 24);
  const tx = mix(x1, x2, p), ty = mix(y1, y2, p);
  const L = ['from:  thread a', 'posted:  after the last one', 'what I did before this:', 'wrote ten in X, and then', 'went on to write this note.', 'So X is ready. You can look.'];
  return <>
    <Chart {...cg} s={30} cols={[{t: 'thread a', c: TH.A}, {t: 'thread b', c: TH.B}]}
      ops={[{id: 'a1', col: 0, row: 0, t: 'store 10 to X', o: 'rlx'}, {id: 'a2', col: 0, row: 1, t: 'store 20 to Y', o: 'rlx', lit: 'saw'}, {id: 'b1', col: 1, row: 0, t: 'load Y', o: 'rlx', lit: 'saw', val: '20', valAt: S.at('saw', 24)}, {id: 'b2', col: 1, row: 1, t: 'load X', o: 'rlx'}]} />
    <Sv>
      {p > 0 ? <line x1={x1} y1={y1} x2={tx} y2={ty} stroke={C.gold} strokeWidth={5} strokeDasharray="3 13" strokeLinecap="round" /> : null}
      {p > 0 && p < 1 ? <g><rect x={tx - 32} y={ty - 24} width={64} height={46} rx={10} fill={C.gold} /><Tx x={tx} y={ty + 11} s={30} f={MONO} w={700} c={C.bg}>20</Tx></g> : null}
      {p >= 1 ? <Tx x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 92} s={27} c={C.gold} w={700}>a value</Tx> : null}
      {ar > 0 ? <g opacity={1 - no}><Draw d={`M${x1},${y1 - 26} C${x1 + 80},${y1 - 26} ${x2 - 80},${y2 - 26} ${x2 - 18},${y2 - 26}`} p={ar} c="rgba(207,201,187,0.55)" w={8} /><Tx x={(x1 + x2) / 2} y={y2 - 60} s={30} c={C.slate} w={700}>an arrow?</Tx></g> : null}
      {no > 0 ? <><Mark x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 24} ok={false} at="nope" s={1.5} /><Tx x={(x1 + x2) / 2} y={y2 - 60} s={30} c={C.red} w={800} o={no}>no arrow</Tx></> : null}
    </Sv>
    <div style={{position: 'absolute', left: 80, top: 500, width: 870, textAlign: 'center', fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.text, opacity: S.lin('nothing', 12)}}>seeing a relaxed value <span style={{color: C.red}}>≠</span> happens before</div>
    {S.on('stands') ? <div style={{opacity: S.lin('stands', 12)}}>
      <Sv><Person x={165} y={990} s={1.2} c={TH.B} hair="#2b1d12" look={1} />
        <path d="M290,690 h640 a26,26 0 0 1 26,26 v200 a26,26 0 0 1 -26,26 h-640 a26,26 0 0 1 -26,-26 v-92 l-46,-18 l46,-28 v-62 a26,26 0 0 1 26,-26 Z" fill="#23272f" stroke={TH.B} strokeWidth={4} />
        <Tx x={612} y={742} s={30} c={C.slate} w={600}>how it seemed from here</Tx>
        {[['first', 'store 20 to Y', 0], ['then', 'store 10 to X', 22]].map(([w, t, d], i) => <g key={i} opacity={S.lin('stands', 10, 10 + (d as number))}><Tx x={300} y={812 + i * 78} s={34} a="start" c={C.gold} w={700}>{w}</Tx><Tx x={420} y={812 + i * 78} s={38} a="start" f={MONO} w={500}>{t}</Tx></g>)}</Sv></div> : null}
    {S.on('saw') ? <Fx x={1010} y={150 + (1 - arr) * 60} w={850} h={780} effects={bl > 0 ? [linearProgressiveBlur({start: [0.3, 0.5], end: [0.62, 0.5], startBlur: 0, endBlur: 46 * bl})] : []} style={{transform: `rotate(${tilt}deg)`, opacity: 1}}>
      <div style={{position: 'absolute', left: 16, top: 16, width: 818, height: 748, borderRadius: 6, background: `radial-gradient(120% 120% at 30% 20%, ${P.paperHi}, ${P.paper} 60%, ${P.paperLo})`, color: P.inkD, fontFamily: SERIF}}>
        <div style={{position: 'absolute', left: 34, top: 250, fontFamily: SERIF, fontSize: 190, fontWeight: 700, lineHeight: 1}}>20</div>
        {L.map((t, i) => <div key={i} style={{position: 'absolute', left: 290, top: 110 + i * 92, fontSize: 43, fontStyle: 'italic', fontWeight: 600, whiteSpace: 'nowrap'}}>{t}</div>)}
      </div>
    </Fx> : null}
    <Note x={1010} y={950} w={850} center at="nothing" d={30}>what came before it can’t be read</Note>
  </>;
};

// ------------------------------------------------------------------ S2.4
export const S0204: React.FC = () => {
  const S = useS();
  const cg = {x: 690, y: 122, colW: 430, gap: 270, rowH: 138, boxH: 82};
  const G = chartGeom(cg), fl = S.on('either') ? (S.f < S.at('either', 100) ? Math.floor((S.f - S.at('either')) / 9) % 2 : -1) : 0;
  const N = '#cfc9bb';
  const tok = (v: string, at: string, y0: number, y1: number, why: string, up: boolean) => { if (!S.on(at)) return null; const p = S.ease(at, 18), X = 1530;
    return <g opacity={S.lin(at, 8)}><circle cx={X} cy={mix(y0, y1, p)} r={42} fill={C.gold} /><Tx x={X} y={mix(y0, y1, p) + 17} s={50} f={MONO} w={700} c={C.bg}>{v}</Tx><Mark x={X + 78} y={mix(y0, y1, p)} ok={false} at={at} d={20} /><Tx x={X} y={mix(y0, y1, p) + (up ? -62 : 82)} s={28} c={C.text} w={600} o={S.lin(at, 10, 22)}>{why}</Tx></g>; };
  const gapP = S.lin('orders', 14);
  return <>
    <OCard code={code.SPAWN_MAIN} x={50} y={130} s={30} w={612} title="the main thread" border={TH.main} hl={[{line: 2, at: 'spawn', out: 'join'}, {line: 4, at: 'join', out: 'x'}, {line: 1, at: 'zero', out: 'three'}, {line: 5, at: 'three', out: 'either'}, {line: 1, at: 'either'}, {line: 3, at: 'either'}]} />
    <OCard code={code.SPAWN_F} x={50} y={560} s={30} w={612} title="the new thread" border={TH.A} hl={[{line: 1, at: 'x'}]} />
    <Note x={54} y={824} w={540} at="either" d={20} s={28}>in 20,000 runs on one ARM64 laptop, only 1 and 2 were ever seen</Note>
    <Chart {...cg} s={30} cols={[{t: 'main', c: TH.main}, {t: 'f', c: TH.A, at: 'spawn'}]}
      ops={[{id: 's1', col: 0, row: 0, t: 'store 1 to X', o: 'rlx', lit: 'zero'}, {id: 'sp', col: 0, row: 1, t: 'spawn f', fill: '#33302a'}, {id: 's2', col: 0, row: 2.5, t: 'store 2 to X', o: 'rlx', lit: 'orders', litC: C.gold}, {id: 'jn', col: 0, row: 4, t: 'join f', fill: '#33302a'}, {id: 's3', col: 0, row: 5, t: 'store 3 to X', o: 'rlx', lit: 'three'},
        {id: 'ld', col: 1, row: 2.5, t: 'load X', o: 'rlx', at: 'spawn', d: 4, lit: 'x'}]}
      edges={[{a: 'sp', b: 'ld', at: 'spawn', kind: 'sw', c: N, lit: 'zero', litC: C.gold}, {a: 'ld', b: 'jn', at: 'join', kind: 'sw', c: N, lit: 'three', litC: C.gold}, {a: 's1', b: 'sp', kind: 'sb', lit: 'zero', litC: C.gold}, {a: 'jn', b: 's3', kind: 'sb', lit: 'three', litC: C.gold}]} />
    <Sv>
      {tok('0', 'zero', 180, 300, 'over before the thread began', true)}
      {tok('3', 'three', 950, 800, 'stored after the thread ended', false)}
      {S.on('either') ? [0, 1].map(i => <g key={i} opacity={S.lin('either', 10, i * 6) * (fl < 0 ? 1 : fl === i ? 1 : 0.3)}><circle cx={1480 + i * 104} cy={G.bot(2.5) + 62} r={42} fill={C.gold} /><Tx x={1480 + i * 104} y={G.bot(2.5) + 79} s={50} f={MONO} w={700} c={C.bg}>{i + 1}</Tx></g>) : null}
      {gapP > 0 ? <g opacity={gapP}><line x1={1172} x2={1172} y1={G.cy(2.5) - 70} y2={G.cy(2.5) + 70} stroke={C.red} strokeWidth={5} strokeDasharray="14 11" /><Tx x={1192} y={G.cy(2.5) + 104} s={28} c={C.red} w={800}>no path</Tx></g> : null}
    </Sv>
    <ChartKey x={54} y={950} at={0} />
  </>;
};
void rgba; void seg; void paintO;
