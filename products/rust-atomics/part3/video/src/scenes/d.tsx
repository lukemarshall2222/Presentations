// S4 release and acquire
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {Ring} from '../kit';
import {C, FONT, MONO, SERIF, rgba, useS, TH, O, P, mix, cl01, seg, Sv, Tx, Draw, Room, Sheet, Person, OCard, Chart, ChartKey, chartGeom, Roll, rollGeom, Mark, HalfSeal, monoStack} from '../world';
import {Fx, Note} from '../series';
import * as code from '../code';
import {Coin} from './c';

export const S0401: React.FC = () => {
  const S = useS();
  const cg = {x: 90, y: 118, colW: 620, gap: 500, rowH: 108, boxH: 70};
  const G = chartGeom(cg), cord = S.ease('sets', 22, 14), p = S.ease('connected', 34), fly = S.on('connected') && p < 1;
  const fa = code.FLAG_A.split('\n').slice(3, 5).map(t => t.trim()).join('\n'), fb = code.FLAG_B.split('\n')[0];
  const bx = G.left(0) - 22, by = G.top(0) - 16, bw = cg.colW + 44, bh = G.bot(3) - G.top(0) + 32;
  const tx = mix(bx + 70, G.left(1) - 30, p), ty = mix(by + 20, G.cy(3.9) - 180, p) - 64, sc = 0.72;
  return <>
    <Chart {...cg} s={32} cols={[{t: 'thread A', c: TH.A}, {t: 'thread B', c: TH.B, at: 'reads'}]}
      ops={[{id: 'p1', col: 0, row: 0, t: 'some earlier work', at: 0, d: 6, lit: 'everything', litC: O.rel}, {id: 'p2', col: 0, row: 1, t: 'and some more', at: 0, d: 14, lit: 'everything', litC: O.rel}, {id: 'd', col: 0, row: 2, t: 'store 123 to DATA', at: 'writes', lit: 'everything', litC: O.rel}, {id: 'r', col: 0, row: 3, t: 'store true to READY', o: 'rel', at: 'sets', lit: 'sets'},
        {id: 'f1', col: 1, row: 1.9, t: 'load READY: false', o: 'acq', at: 'reads'}, {id: 'f2', col: 1, row: 2.9, t: 'load READY: false', o: 'acq', at: 'reads', d: 22}, {id: 'ac', col: 1, row: 3.9, t: 'load READY: true', o: 'acq', at: 'sees', lit: 'sees'}, {id: 'ld', col: 1, row: 4.9, t: 'load DATA', at: 'everything', d: 20, lit: 'everything', litC: O.acq, val: '123', valAt: 'onetwothree'}]}
      edges={[{a: 'r', b: 'ac', kind: 'sw', at: 'connected', d: 26, dur: 8, w: 10}]} />
    <Sv>
      {cord > 0 ? <g><Draw d={`M${bx + bw / 2 - 30},${by} L${bx + 26},${by} Q${bx},${by} ${bx},${by + 26} L${bx},${by + bh - 26} Q${bx},${by + bh} ${bx + 26},${by + bh} L${bx + bw - 26},${by + bh} Q${bx + bw},${by + bh} ${bx + bw},${by + bh - 26} L${bx + bw},${by + 26} Q${bx + bw},${by} ${bx + bw - 26},${by} L${bx + bw / 2 - 30},${by}`} p={cord} c={O.rel} w={8} />
        <g transform={`translate(${bx + bw},${G.cy(3) - 54}) scale(${S.sp('sets', 34)})`}><path d="M0,0 C-34,-34 -50,10 0,0 C34,34 50,-10 0,0 C-26,30 -10,50 0,0 C22,26 34,40 30,56" fill="none" stroke={O.rel} strokeWidth={9} strokeLinecap="round" /><circle r={13} fill="#c98a22" /></g></g> : null}
    </Sv>
    {fly ? <Fx x={0} y={100} w={1900} h={700} effects={[lightTrail({direction: 180, distance: 760 * Math.sin(Math.PI * Math.min(1, p * 1.02)), intensity: 1.7, decay: 0.97, samples: 64, color: '#ffbf5e'})]}>
      {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: tx, top: ty + i * 62, width: 420 * sc, height: 44, borderRadius: 10, border: `5px solid ${O.rel}`, background: rgba(O.rel, 0.3), boxSizing: 'border-box'}} />)}
    </Fx> : null}
    <OCard code={fa} x={60} y={824} s={26} w={1150} border={TH.A} at="writes" hl={[{line: 0, at: 'writes', out: 'sets'}, {line: 1, at: 'sets', out: 'reads', c: O.rel}]} />
    <OCard code={fb} x={652} y={950} s={26} w={1210} border={TH.B} at="reads" hl={[{line: 0, at: 'reads', c: O.acq, out: 'everything'}]} />
    {S.on('onetwothree') ? <div style={{position: 'absolute', left: 1250, top: 850, width: 612, textAlign: 'center', fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.gold, opacity: S.lin('onetwothree', 12)}}>true always means 123</div> : null}
    <div style={{opacity: 1 - S.lin('sees', 8)}}><ChartKey x={1440} y={860} /></div>
  </>;
};

// ------------------------------------------------------------------ the two-part seal
export const Plate: React.FC<{x: number; y: number; w: number; t: string; o?: number; children?: React.ReactNode}> = ({x, y, w, t, o = 1, children}) => (
  <g opacity={o}><rect x={x - w / 2 + 8} y={y + 12} width={w} height={280} rx={20} fill="rgba(0,0,0,0.4)" /><rect x={x - w / 2} y={y} width={w} height={280} rx={20} fill="#7b2d27" /><rect x={x - w / 2 + 12} y={y + 12} width={w - 24} height={256} rx={14} fill="none" stroke="#a1493f" strokeWidth={4} /><rect x={x - w / 2} y={y + 292} width={w} height={62} rx={12} fill="#1b1e25" stroke={C.line} strokeWidth={3} /><Tx x={x} y={y + 334} s={34} f={monoStack(MONO)} w={700}>{t}</Tx>{children}</g>
);
export const S0402: React.FC = () => {
  const S = useS();
  const X = [390, 960, 1530], Y = 470, cy = Y + 140;
  // each half is first offered to the wrong kind of operation, and slides off
  const trip = (k: string, side: 'rel' | 'acq', wrong: number, right: number) => {
    if (!S.on(k)) return null; const a = S.ease(k, 12), b = S.ease(k, 14, 14), c = S.ease(k, 16, 28);
    const x = mix(mix(960, wrong, a), right, c), y = mix(mix(120, cy - 40, a), cy, c) + (b - c) * 66 - Math.sin(Math.PI * c) * 150, r = (b * 24 - c * 24) * (side === 'rel' ? -1 : 1);
    return <HalfSeal x={x} y={y} side={side} s={1.12} rot={r} />;
  };
  const both = S.sp('both'), open = S.ease('both', 18, 8), shut = S.ease('ar', 20), dim = S.lin('nobody', 14), gapL = mix(0, 95, open) * (1 - shut);
  const chips: [number, string, string, string][] = [[0, 'Release', O.rel, 'rel'], [1, 'Acquire', O.acq, 'acq'], [2, 'AcqRel', O.rel, 'ar']];
  return <>
    <Room lamp={[50, 45]} />
    {chips.map(([i, t, c, at]) => S.on(at) ? <div key={t} style={{position: 'absolute', left: X[i] - 200, top: 360, width: 400, textAlign: 'center', opacity: S.lin(at, 10, i < 2 ? 34 : 14) * (i ? 1 - 0.75 * dim : 1), fontFamily: monoStack(MONO), fontSize: 54, fontWeight: 700, color: i === 2 ? undefined : c}}>{i === 2 ? <><span style={{color: O.acq}}>Acq</span><span style={{color: O.rel}}>Rel</span></> : t}</div> : null)}
    <Sv>
      <Plate x={X[0]} y={Y} w={430} t="store" />
      <Plate x={X[1]} y={Y} w={430} t="load" o={S.lin(0, 1) * (1 - 0.7 * dim)} />
      {/* fetch_add opens like a locket: the store on one side, the load on the other */}
      {S.on('both') ? <g opacity={Math.min(1, both * 1.4) * (1 - 0.7 * dim)}>
        {[-1, 1].map(s => <g key={s} transform={`translate(${s * gapL},0)`}><path d={s < 0 ? `M${X[2]},${Y} L${X[2] - 130},${Y} Q${X[2] - 170},${Y} ${X[2] - 170},${Y + 40} L${X[2] - 170},${Y + 240} Q${X[2] - 170},${Y + 280} ${X[2] - 130},${Y + 280} L${X[2]},${Y + 280} Z` : `M${X[2]},${Y} L${X[2] + 130},${Y} Q${X[2] + 170},${Y} ${X[2] + 170},${Y + 40} L${X[2] + 170},${Y + 240} Q${X[2] + 170},${Y + 280} ${X[2] + 130},${Y + 280} L${X[2]},${Y + 280} Z`} fill="#7b2d27" stroke={P.brass} strokeWidth={7} />
          <g opacity={open * (1 - shut)}><Tx x={X[2] + s * 84} y={Y + 44} s={30} f={monoStack(MONO)} w={700} c="#ffe9cf">{s < 0 ? 'store' : 'load'}</Tx></g></g>)}
        <rect x={X[2] - 265} y={Y + 292} width={530} height={62} rx={12} fill="#1b1e25" stroke={C.line} strokeWidth={3} /><Tx x={X[2]} y={Y + 334} s={30} f={monoStack(MONO)} w={700}>fetch_add</Tx>
        <Tx x={X[2]} y={Y + 400} s={28} f={monoStack(MONO)} w={500} c={C.slate}>compare_exchange</Tx></g> : null}
      {trip('rel', 'rel', X[1], X[0])}
      <g opacity={1 - 0.7 * dim}>{trip('acq', 'acq', X[0] + 30, X[1])}
        {S.on('lhalf') ? <HalfSeal x={X[2] + gapL} y={mix(150, cy, S.ease('lhalf', 18))} side="acq" s={1.06} /> : null}
        {S.on('shalf') ? <HalfSeal x={X[2] - gapL} y={mix(150, cy, S.ease('shalf', 18))} side="rel" s={1.06} /> : null}</g>
      {/* a lone gold half: its other half never comes */}
      {dim > 0 ? <g opacity={dim}><g transform={`translate(${X[0]},${cy}) scale(1.12)`}><path d="M0,100 L0,70 L18,58 L18,34 L-18,22 L-18,-10 L18,-22 L18,-52 L0,-64 L0,-100 A100,100 0 0 1 0,100 Z" fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="9 10" /></g></g> : null}
      {S.on('lock') ? <g opacity={S.lin('lock', 12) * (1 - dim)}>{[[700, O.rel, 'release the lock'], [1220, O.acq, 'acquire the lock']].map(([x, c, t], i) => <g key={i} transform={`translate(${x},960)`}><rect x={-190} y={-27} width={52} height={44} rx={8} fill={c as string} /><path d={i ? 'M-180,-27 v-16 a16,16 0 0 1 32,0 v16' : 'M-180,-27 v-22 a16,16 0 0 1 32,0 v4'} fill="none" stroke={c as string} strokeWidth={8} /><Tx x={-118} y={8} s={34} a="start" w={700} c={c as string}>{t}</Tx></g>)}<Draw d="M895,956 L1000,956" p={S.ease('lock', 14, 24)} c={C.slate} w={6} /></g> : null}
      {dim > 0 ? <Tx x={960} y={968} s={42} w={700} c={C.text} o={dim}>a release that nobody acquires connects nothing</Tx> : null}
    </Sv>
    <div style={{position: 'absolute', left: 0, top: 130, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 600, color: P.ink, opacity: S.lin('ar', 12) }}>one half each way: the operation takes both</div>
  </>;
};

// ------------------------------------------------------------------ S4.3
export const S0403: React.FC = () => {
  const S = useS();
  const cg = {x: 260, y: 112, colW: 480, gap: 440, rowH: 130, boxH: 80};
  const t0 = S.at('never'), t = S.f - t0, v = t < 0 ? 0 : t < 18 ? Math.sin(Math.PI / 2 * t / 18) : t < 32 ? 1 - 0.5 * Math.sin(Math.PI / 2 * (t - 18) / 14) : t < 46 ? 0.5 + 0.5 * Math.sin(Math.PI / 2 * (t - 32) / 14) : t < 70 ? 1 - Math.sin(Math.PI / 2 * (t - 46) / 24) : 0;
  const dA = v * 68, dB = -v * 68, stop = t >= 14 && t < 50 ? 1 : 0;
  const G = chartGeom(cg), M = 960;
  const ops = (pair: boolean, plain: boolean): any[] => [
    {id: 'd', col: 0, row: 0.2, t: 'store 123 to DATA', o: plain ? undefined : 'rlx', dy: pair ? dA : 0, lit: pair ? (plain ? 'atomic' : 'place') : undefined, litC: C.gold}, {id: 'r', col: 0, row: 1.2, t: 'store true to READY', o: pair ? 'rel' : 'rlx', dy: pair ? dA : 0},
    {id: 'a', col: 1, row: 2.2, t: 'load READY: true', o: pair ? 'acq' : 'rlx', dy: pair ? dB : 0}, {id: 'l', col: 1, row: 3.2, t: 'load DATA', o: plain ? undefined : 'rlx', dy: pair ? dB : 0, lit: pair ? (plain ? 'atomic' : 'place') : undefined, litC: C.gold, val: pair ? '123' : '0', valAt: pair ? 'place' : 'relaxed', valC: pair ? C.gold : C.red}];
  const cols = [{t: 'thread A', c: TH.A}, {t: 'thread B', c: TH.B}];
  const look = S.ease('cant', 14), m1 = S.ease('cant', 16, 10), m2 = S.ease('cant', 20, 44), pout = S.lin('unsafe', 10);
  const lx = mix(mix(960, 470, m1), 1440, m2), ly = mix(mix(760, 330, m1), 560, m2) - Math.sin(Math.PI * m2) * 170;
  const ua = [code.DATA_MUT, '', ...code.FLAG_A.split('\n').slice(1, 4).map(x => x.trim())].join('\n');
  return <>
    {S.on('place') ? null : <Chart {...cg} s={32} cols={cols} ops={ops(false, false)} />}
    {S.on('place') && !S.on('atomic') ? <Chart {...cg} at={1} s={32} cols={cols} ops={ops(true, false)} edges={[{a: 'r', b: 'a', kind: 'sw', at: 'place', w: 10}]} /> : null}
    {S.on('atomic') ? <Chart {...cg} at={1} s={32} cols={cols} ops={ops(true, true)} edges={[{a: 'r', b: 'a', kind: 'sw', at: 1, w: 10}]} /> : null}
    <Sv>
      {/* sash-window rails while the two columns are tried against each other */}
      {v > 0 ? [G.left(0) - 24, G.right(0) + 24, G.left(1) - 24, G.right(1) + 24].map(x => <line key={x} x1={x} x2={x} y1={170} y2={760} stroke={C.line} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" />) : null}
      {stop ? <Tx x={M} y={300} s={34} w={800} c={C.gold}>the arrow stops them</Tx> : null}
      {S.on('atomic') ? <g opacity={S.lin('atomic', 12) * (1 - S.lin('cant', 10))}><Tx x={G.mid(0)} y={G.top(0.2) - 16} s={28} c={C.gold} w={700}>an ordinary variable</Tx><Tx x={G.mid(1)} y={G.bot(3.2) + 44} s={28} c={C.gold} w={700}>an ordinary variable</Tx></g> : null}
      {S.on('cant') && pout < 1 ? <g opacity={look * (1 - pout)}>
        <Person x={M} y={1010} s={1.15} c="#59456f" hair="#8d8f96" look={lx < M - 40 ? -1 : lx > M + 40 ? 1 : 0} arm={[lx + (lx < M ? 64 : -64), ly + 74]} />
        <g transform={`translate(${lx},${ly})`}><line x1={lx < M ? 42 : -42} y1={46} x2={lx < M ? 92 : -92} y2={104} stroke={P.wood} strokeWidth={20} strokeLinecap="round" /><circle r={62} fill="rgba(190,220,255,0.16)" stroke={P.brass} strokeWidth={12} /><path d="M-34,-22 A42,42 0 0 1 -6,-40" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" /></g></g> : null}
      {S.on('cant', 60) ? <Tx x={M} y={G.cy(1.2) - 30} s={30} w={700} c={C.slate} o={S.lin('cant', 10, 60) * (1 - pout)}>never looks here</Tx> : null}
    </Sv>
    {!S.on('atomic') ? <div style={{position: 'absolute', left: 0, top: 850, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 46, fontWeight: 800, color: S.on('place') ? C.gold : C.red, opacity: S.on('place') ? S.lin('place', 10) : S.lin('relaxed', 10, 30)}}>{S.on('never') ? 'two uses of DATA, never at the same time' : S.on('place') ? 'with the pair: always 123' : 'all Relaxed: it could be 0'}</div> : null}
    {S.on('refuses') ? <div style={{position: 'absolute', left: 170, top: 880, opacity: S.lin('refuses', 10) * (1 - pout), background: '#101216', border: `2px solid ${rgba(C.red, 0.5)}`, borderLeft: `7px solid ${C.red}`, borderRadius: 14, padding: '22px 30px', fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre', color: C.text, boxShadow: '0 18px 44px rgba(0,0,0,0.6)'}}><span style={{color: C.red, fontWeight: 700}}>error[E0502]</span><b>{code.E0502.slice(12)}</b></div> : null}
    {S.on('unsafe') ? <>
      <Sheet x={M - 150} y={G.cy(1.7) - 116 + (1 - S.sp('unsafe')) * -60} w={300} h={176} rot={-3} o={S.lin('unsafe', 8)}><div style={{position: 'absolute', left: 0, right: 0, top: 46, textAlign: 'center', fontSize: 40, fontWeight: 600, fontStyle: 'italic', lineHeight: 1.2}}>// Safety:<br />because of this</div><div style={{position: 'absolute', left: 136, top: -12, width: 30, height: 30, borderRadius: 15, background: C.red, boxShadow: '0 5px 8px rgba(0,0,0,0.4)'}} /></Sheet>
      <OCard code={ua} x={40} y={748} s={26} w={836} border={TH.A} tc={TH.A} title="thread A writes" at="unsafe" d={8} hl={[{line: 2, at: S.at('unsafe', 30), c: C.green}, {line: 3, at: S.at('unsafe', 30), c: C.green}]} />
      <OCard code={code.FLAG_C} x={894} y={826} s={26} w={988} border={TH.B} tc={TH.B} title="thread B reads, after READY is true" at="unsafe" d={16} hl={[{line: 0, at: S.at('unsafe', 60), c: C.green}]} />
    </> : null}
  </>;
};

// ------------------------------------------------------------------ S4.4
export const S0404: React.FC = () => {
  const S = useS();
  const two = S.on('six'), R0 = {x: 130, y: 222, h: 330}, cw1 = 520, cw2 = 400;
  const G1 = rollGeom(R0.x, R0.y, cw1, R0.h), G2 = rollGeom(R0.x, R0.y, cw2, R0.h), past = S.lin('already', 12);
  const mv = S.ease('six', 22), p1 = mix(G1.cx(1), G2.cx(1), mv), p2 = mix(G1.cx(2), G2.cx(3), mv), bot = R0.y + R0.h + 34;
  const cxr = 960, cyr = 742, fk = S.ease('history', 20, 12), cut = S.ease('later', 16);
  const arm = (x: number, o: number, lit: boolean) => <Draw d={`M${cxr},${cyr - 66} C${cxr},${cyr - 150} ${x},${bot + 120} ${x},${bot + 6}`} p={fk} c={lit ? O.acq : C.slate} w={lit ? 10 : 6} o={o} />;
  return <>
    <Room lamp={[50, 24]} />
    {!two ? <Roll {...R0} cw={cw1} name="X" n={3} at="seven" reigns={[{v: '0'}, {v: '7', o: 'rel', sub: 'release', by: 'thread two', regnal: undefined, at: 'seven', d: 10}, {v: '7', o: 'rel', sub: 'release', by: 'thread one', at: 'seven', d: 24}]} /> : null}
    {two ? <Roll {...R0} cw={cw2} name="X" at={1} reigns={[{v: '0', past: 'already'}, {v: '7', o: 'rel', sub: 'release', by: 'thread two', past: 'already'}, {v: '6', o: 'rlx', sub: 'relaxed', by: 'thread three', at: 'six', lit: 'already', litC: '#7a86a5'}, {v: '7', o: 'rel', sub: 'release', by: 'thread one', lit: 'later', litC: '#3f9c68'}]} /> : null}
    <Sv>
      {/* regnal numbers, written in after both sevens */}
      {S.on('name') ? [[p1, 'Seven the First'], [p2, 'Seven the Second']].map(([x, t], i) => <g key={i} opacity={S.lin('name', 10, i * 10) * (i === 0 ? 1 - 0.55 * past : 1)}><rect x={(x as number) - 160} y={R0.y - 88} width={320} height={50} rx={8} fill={P.paperHi} /><Tx x={x as number} y={R0.y - 51} s={36} f={SERIF} i w={700} c={P.red}>{t}</Tx></g>) : null}
      {S.on('history') ? <>{arm(p1, 1 - cut, false)}{arm(p2, 1, S.on('later'))}
        <Tx x={cxr - 220} y={cyr + 14} s={40} c={C.text} w={700} o={S.lin('history', 10, 20) * (1 - S.lin('later', 8))}>which one?</Tx></> : null}
      {past > 0 ? <g opacity={past}><polygon points={`${G2.cx(2)},${bot - 4} ${G2.cx(2) - 20},${bot + 30} ${G2.cx(2) + 20},${bot + 30}`} fill="#b9c3dc" /><Tx x={G2.cx(2)} y={R0.y - 51} s={32} c="#b9c3dc" w={700}>already seen</Tx><Tx x={(G2.cx(0) + G2.cx(1)) / 2} y={R0.y + R0.h * 0.5} s={48} f={SERIF} i w={600} c={P.ink}>past</Tx></g> : null}
      {S.on('loads') ? <g opacity={S.lin('loads', 12)}><Person x={cxr + 40} y={1150} s={1.35} c={TH.C} hair="#4a2f1b" look={0} arm={[cxr - 6, cyr + 46]} /><Coin x={cxr} y={cyr} v="7" r={62} />
        <Tx x={cxr + 150} y={830} s={34} a="start" c={P.ink} w={700}>a third thread</Tx><Tx x={cxr + 150} y={874} s={32} a="start" c={C.slate} w={500}>loads a 7, with <tspan fill={O.acq} fontWeight={700} fontFamily={MONO}>Acquire</tspan></Tx></g> : null}
      {S.on('later') ? <g opacity={S.lin('later', 12, 10)}><Tx x={90} y={830} s={38} c={O.acq} w={800} a="start">connected to thread one:</Tx><Tx x={90} y={878} s={34} c={P.ink} w={500} a="start">the store it read, and no other</Tx></g> : null}
    </Sv>
  </>;
};

// ------------------------------------------------------------------ S4.5
const SH = 'M-74,-84 L74,-84 L74,10 C74,60 34,92 0,108 C-34,92 -74,60 -74,10 Z';
type Arms = 'plain' | 'one' | 'q1' | 'q2' | 'two' | 'q3';
const Charge: React.FC<{k: 1 | 2; x: number; y: number; s: number}> = ({k, x, y, s}) => k === 1
  ? <path transform={`translate(${x},${y}) scale(${s})`} d="M0,-30 L8,-10 L30,-9 L13,5 L19,27 L0,14 L-19,27 L-13,5 L-30,-9 L-8,-10 Z" fill="#7c2a1e" />
  : <path transform={`translate(${x},${y}) scale(${s})`} d="M10,-30 A30,30 0 1 0 28,14 A24,24 0 1 1 10,-30 Z" fill="#27457a" />;
const Shield: React.FC<{x: number; y: number; kind: Arms; v: string; id: string; s?: number; o?: number; glow?: number}> = ({x, y, kind, v, id, s = 1, o = 1, glow = 0}) => {
  const base = kind === 'plain' ? '#8f8a80' : kind === 'one' || kind === 'two' ? '#e9b64f' : '#8791a6';
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <defs><clipPath id={id}><path d={SH} /></clipPath></defs>
    {glow > 0 ? <path d={SH} fill="none" stroke={O.acq} strokeWidth={26} opacity={0.75 * glow} strokeLinejoin="round" /> : null}
    <path d={SH} fill="rgba(0,0,0,0.45)" transform="translate(7,10)" />
    <g clipPath={`url(#${id})`}><rect x={-80} y={-90} width={160} height={210} fill={base} />
      {kind === 'q1' || kind === 'q2' || kind === 'q3' ? <><rect x={-80} y={-90} width={80} height={92} fill="#e9b64f" /><Charge k={kind === 'q3' ? 2 : 1} x={-38} y={-42} s={0.8} /></> : null}
      {kind === 'q2' ? <><rect x={0} y={-90} width={80} height={92} fill="#e9b64f" /><path d="M16,-66 h42 M16,-44 h42 M16,-22 h42" stroke="#7a4d10" strokeWidth={8} /></> : null}
      {kind === 'one' ? <Charge k={1} x={0} y={-42} s={1.1} /> : null}{kind === 'two' ? <Charge k={2} x={0} y={-42} s={1.1} /> : null}
    </g>
    <path d={SH} fill="none" stroke="#3a2a14" strokeWidth={6} strokeLinejoin="round" />
    {kind !== 'plain' ? <rect x={-38} y={10} width={76} height={62} rx={10} fill="#f4ead0" stroke="#3a2a14" strokeWidth={4} /> : null}
    <Tx x={0} y={kind === 'plain' ? 24 : 60} s={54} f={SERIF} w={700} c="#2d1f10">{v}</Tx>
  </g>;
};
const Chain: React.FC<{x1: number; x2: number; y: number; o?: number; lit?: number; broken?: boolean; c?: string}> = ({x1, x2, y, o = 1, lit = 0, broken}) => {
  const n = Math.max(3, Math.round((x2 - x1) / 30)), w = (x2 - x1) / n;
  return <g opacity={o}>{Array.from({length: n}, (_, i) => { const t = (i + 0.5) / n, mid = broken && Math.abs(t - 0.5) < 0.17; if (mid) return null; const on = lit > 0 && 1 - t <= lit;
    const sag = broken ? (t < 0.5 ? t * 60 : (1 - t) * 60) : Math.sin(Math.PI * t) * 12;
    return <ellipse key={i} cx={x1 + (i + 0.5) * w} cy={y + sag} rx={w * 0.62} ry={i % 2 ? 5 : 11} fill="none" stroke={on ? '#c27608' : broken ? C.red : '#8f95a8'} strokeWidth={on ? 9 : 6} transform={broken ? `rotate(${t < 0.5 ? 22 : -22} ${x1 + (i + 0.5) * w} ${y + sag})` : undefined} />; })}</g>;
};
export const S0405: React.FC = () => {
  const S = useS();
  const cw = 298, X = (i: number) => 66 + (i + 0.5) * cw, Y = 300, cy = Y + 138;
  const R: [string, Arms, string, string, string, string][] = [['0', 'plain', '', '', 'first7', P.inkD], ['7', 'one', 'release', 'store', 'first7', P.goldInk], ['8', 'q1', 'relaxed', 'add', 'eight', '#59607a'], ['9', 'q2', 'release', 'add', 'nine', P.goldInk], ['7', 'two', 'release', 'store', 'second7', P.goldInk], ['10', 'q3', 'relaxed', 'swap', 'swap', '#59607a']];
  const demo = S.lin('step', 10) * (1 - S.lin('first7', 8));
  const only = S.ease('only', 22), br = S.lin('broken', 12), nc = S.on('ninecase'), n1 = S.ease('ninecase', 16, 8), n2 = S.ease('ninecase', 16, 26);
  const ptr = (i: number, t: string, o: number) => o > 0 ? <g opacity={o}><polygon points={`${X(i)},706 ${X(i) - 22},744 ${X(i) + 22},744`} fill={O.acq} /><Tx x={X(i)} y={786} s={32} w={700} c={O.acq}>{t}</Tx></g> : null;
  const ringP = S.lin('which', 10);
  return <>
    <Room lamp={[50, 30]} />
    {demo > 0 ? <div style={{opacity: demo}}><Sv>
      <g><Tx x={520} y={250} s={44} w={800} c={P.ink}>an heir</Tx><Tx x={520} y={300} s={32} w={500} c={C.slate}>reads and writes in one step</Tx>
        <Shield id="s0405d1" x={340} y={500} kind="one" v="a" s={1.35} />{S.on('heir') ? <><Shield id="s0405d2" x={700} y={500} kind="q1" v="b" s={1.35} o={S.lin('heir', 10)} /><Chain x1={450} x2={590} y={450} o={S.lin('heir', 10, 8)} /></> : null}
        <Tx x={520} y={740} s={36} f={monoStack(MONO)} w={600} o={S.lin('heir', 10)}>fetch_add, swap, …</Tx></g>
      {S.on('plain') ? <g opacity={S.lin('plain', 10)}><Tx x={1400} y={250} s={44} w={800} c={P.ink}>a usurper</Tx><Tx x={1400} y={300} s={32} w={500} c={C.slate}>replaces whatever was there</Tx>
        <Shield id="s0405d3" x={1220} y={500} kind="one" v="a" s={1.35} /><Shield id="s0405d4" x={1580} y={500} kind="two" v="b" s={1.35} o={S.lin('plain', 10, 14)} /><Chain x1={1330} x2={1470} y={450} broken o={S.lin('plain', 10, 26)} /><Tx x={1400} y={740} s={36} f={monoStack(MONO)} w={600}>store</Tx></g> : null}
    </Sv></div> : null}
    {S.on('first7') ? <><Roll x={62} y={Y - 80} cw={cw} h={460} n={6} name="X" at="first7" reigns={[{v: ''}, {v: ''}, {v: ''}, {v: ''}, {v: ''}, {v: ''}].slice(0, 0)} link={false} o={0} />
      <Sv>
        {(() => { const n = 1 + S.ease('first7', 16) + S.ease('eight', 14) + S.ease('nine', 14) + S.ease('second7', 14) + S.ease('swap', 14), W = n * cw + 8; return <g opacity={S.lin('first7', 10)}>
          <rect x={70} y={Y - 70} width={W} height={430} fill="rgba(0,0,0,0.35)" /><rect x={62} y={Y - 80} width={W} height={430} fill={P.paper} /><rect x={62} y={Y - 80} width={W} height={16} fill={P.paperLo} /><rect x={62} y={Y + 334} width={W} height={16} fill={P.paperLo} />
          {[62, 62 + W].map(x => <g key={x}><rect x={x - 17} y={Y - 106} width={34} height={482} rx={15} fill={P.wood} /><rect x={x - 11} y={Y - 106} width={8} height={482} rx={4} fill={P.woodL} /><circle cx={x} cy={Y - 112} r={14} fill={P.brass} /><circle cx={x} cy={Y + 382} r={14} fill={P.brass} /></g>)}</g>; })()}
        {/* the links: hidden while the question is open */}
        {S.on('only') ? <Chain x1={X(4) + 82} x2={X(5) - 82} y={Y + 40} o={S.lin('only', 6)} lit={nc ? 0 : only} /> : null}
        {br > 0 ? <Chain x1={X(3) + 82} x2={X(4) - 82} y={Y + 40} broken o={br} /> : null}
        {nc ? <><Chain x1={X(2) + 82} x2={X(3) - 82} y={Y + 40} o={S.lin('ninecase', 6)} lit={n1} /><Chain x1={X(1) + 82} x2={X(2) - 82} y={Y + 40} o={S.lin('ninecase', 6)} lit={n2} /></> : null}
        {R.map(([v, k, a, b, at, c], i) => S.on(at, i === 1 ? 10 : 0) ? <g key={i}><Shield id={`s0405r${i}`} x={X(i)} y={Y + 40} kind={k} v={v} s={0.98} o={S.lin(at, 10, i === 1 ? 10 : 4)} glow={i === 4 ? (nc ? 0 : S.lin('only', 10, 18)) : i === 3 ? S.lin('ninecase', 10) : i === 1 ? S.lin('ninecase', 10, 38) : 0} />
          <g opacity={S.lin(at, 10, 10)}><Tx x={X(i)} y={Y + 208} s={30} f={monoStack(MONO)} w={700} c={c}>{a}</Tx><Tx x={X(i)} y={Y + 248} s={30} f={monoStack(MONO)} w={700} c={c}>{b}</Tx><Tx x={X(i)} y={Y + 298} s={28} f={SERIF} i w={600} c={P.inkD}>{i === 4 ? 'another thread' : i === 1 ? 'one thread' : ''}</Tx></g></g> : null)}
        <rect x={44} y={Y - 176} width={76} height={52} rx={10} fill={P.brass} opacity={S.lin('first7', 10)} /><Tx x={82} y={Y - 139} s={34} f={MONO} w={700} c={P.dark} o={S.lin('first7', 10)}>X</Tx>
        {ptr(5, 'you acquire the 10', S.lin('swap', 10, 30) * (1 - (nc ? S.lin('ninecase', 8) : 0)))}
        {nc ? ptr(3, 'you acquire the 9', S.lin('ninecase', 10)) : null}
        {S.on('only') && !nc ? <Tx x={960} y={908} s={44} w={800} c={C.text} o={S.lin('only', 10, 14)}>connected to the second 7, and to nothing before it</Tx> : null}
        {nc ? <Tx x={960} y={908} s={44} w={800} c={C.text} o={S.lin('ninecase', 10, 14)}>connected to the 9, and to the first 7</Tx> : null}
        {ringP > 0 && !S.on('only') ? <Tx x={560} y={890} s={44} w={700} c={P.ink} o={ringP}>which stores is it connected to?</Tx> : null}
      </Sv></> : null}
    <Ring x={1100} y={876} r={62} />
  </>;
};
void Mark; void Note; void cl01; void seg;
