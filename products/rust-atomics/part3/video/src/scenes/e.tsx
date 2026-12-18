// S5 two patterns, S6 consume
import React from 'react';
import {C, FONT, MONO, SERIF, rgba, useS, TH, O, P, mix, cl01, seg, Sv, Tx, Draw, Room, Person, OCard, Chart, ChartKey, chartGeom, Mark, monoStack, paintO} from '../world';
import {Note} from '../series';
import * as code from '../code';

const dedent = (t: string) => { const L = t.split('\n'), n = Math.min(...L.filter(l => l.trim()).map(l => /^ */.exec(l)![0].length)); return L.map(l => l.slice(n)).join('\n'); };

// ------------------------------------------------------------------ S5.1
export const S0501: React.FC = () => {
  const S = useS();
  const cg = {x: 120, y: 112, colW: 430, gap: 130, rowH: 88, boxH: 60, headH: 66};
  const G = chartGeom(cg);
  // the ribbon's path: who wears it, and when
  const keys: [number, number, number][] = [[S.at('lock', 6), G.left(0) - 34, G.cy(0)], [S.at('lock', 46), G.left(0) - 34, G.cy(1)], [S.at('unlock', 4), G.left(0) - 34, G.cy(2)], [S.at('before', 4), G.left(0) - 34, G.cy(2)], [S.at('before', 30), G.right(1) + 34, G.cy(3)], [S.at('visible', 6), G.right(1) + 34, G.cy(3)], [S.at('visible', 22), G.right(1) + 34, G.cy(4)], [S.at('locked', -6), G.right(1) + 34, G.cy(4)]];
  let rx = keys[0][1], ry = keys[0][2]; for (let i = 1; i < keys.length; i++) { const a = keys[i - 1], b = keys[i]; if (S.f >= a[0]) { const p = cl01((S.f - a[0]) / Math.max(1, Math.min(26, b[0] - a[0]))), e = p * p * (3 - 2 * p); const tgt = b; rx = mix(a[1], tgt[1], e); ry = mix(a[2], tgt[2], e); } }
  const third = S.sp('locked'), leave = S.ease('fail', 40, 30);
  const L1 = S.ease('lock', 24, 48), L2 = S.ease('visible', 24, 24);
  const bx = 1230, by = 150;
  return <>
    <Chart {...cg} s={30} cols={[{t: 'one thread', c: TH.A}, {t: 'the next', c: TH.B, at: 'before'}]}
      ops={[{id: 'l1', col: 0, row: 0, t: 'lock: false → true', o: 'acq', at: 'lock'}, {id: 'w1', col: 0, row: 1, t: 'write DATA', at: 'lock', d: 44}, {id: 'u1', col: 0, row: 2, t: 'unlock: store false', o: 'rel', at: 'unlock', lit: 'before'},
        {id: 'l2', col: 1, row: 3, t: 'lock: false → true', o: 'acq', at: 'before', d: 16, lit: S.at('before', 26)}, {id: 'w2', col: 1, row: 4, t: 'write DATA', at: 'visible', d: 20}, {id: 'u2', col: 1, row: 5, t: 'unlock: store false', o: 'rel', at: 'locked', d: 60}]}
      edges={[{a: 'u1', b: 'l2', kind: 'sw', at: 'before', d: 8, w: 9}]} />
    <Sv>
      {/* the one ribbon bookmark */}
      {S.on('lock', 6) ? <g transform={`translate(${rx},${ry})`} opacity={S.lin('lock', 8, 6)}><path d="M-17,-38 L17,-38 L17,40 L0,22 L-17,40 Z" fill="#c8372f" stroke="#7d1c17" strokeWidth={3} /><path d="M-8,-38 L-8,30" stroke="#e8786f" strokeWidth={5} /></g> : null}
      {/* the great ledger */}
      <g transform={`translate(${bx},${by})`}><rect x={-14} y={-10} width={648} height={430} rx={12} fill="#4d241d" /><rect x={0} y={0} width={310} height={404} fill={P.paperHi} /><rect x={310} y={0} width={310} height={404} fill={P.paper} /><rect x={296} y={0} width={28} height={404} fill="rgba(110,78,30,0.35)" />
        {Array.from({length: 6}, (_, i) => <React.Fragment key={i}><line x1={26} x2={284} y1={96 + i * 54} y2={96 + i * 54} stroke={P.faint} strokeWidth={2} opacity={0.6} /><line x1={336} x2={594} y1={96 + i * 54} y2={96 + i * 54} stroke={P.faint} strokeWidth={2} opacity={0.6} /></React.Fragment>)}
        <Tx x={155} y={50} s={28} f={SERIF} i w={700} c={P.inkD}>DATA, the great ledger</Tx>
        {['M30,84 q18,-26 34,0 t34,0 t34,0 t34,0 t34,0 t30,0', 'M30,138 q18,-24 34,0 t34,0 t34,0 t34,0 t20,0'].map((d, i) => <Draw key={i} d={d} p={seg(L1, i * 0.5, i * 0.5 + 0.5)} c="#a0501f" w={6} />)}
        {['M340,84 q18,-26 34,0 t34,0 t34,0 t34,0 t34,0 t30,0', 'M340,138 q18,-24 34,0 t34,0 t34,0 t34,0 t20,0'].map((d, i) => <Draw key={i} d={d} p={seg(L2, i * 0.5, i * 0.5 + 0.5)} c="#2c5da0" w={6} />)}
        {S.on('visible') ? <g opacity={S.lin('visible', 12)}><Tx x={155} y={350} s={29} f={SERIF} i w={600} c="#7d3f1a">already there, dry</Tx></g> : null}</g>
      {/* a third thread finds it locked, and walks off */}
      {S.on('locked') ? <g opacity={third * (1 - seg(leave, 0.8, 1))}><Person x={mix(mix(1960, 1640, third), 2010, leave)} y={1030} s={0.98} c={TH.C} hair="#54331b" look={leave > 0.05 ? 1 : -1} arm={leave > 0.05 ? undefined : [1530, 800]} /></g> : null}
      {S.on('locked') ? <Tx x={1640} y={690} s={30} w={700} c={C.slate} o={S.lin('locked', 10, 14) * (1 - S.lin('fail', 10, 40))}>locked: no ribbon for you</Tx> : null}
    </Sv>
    <OCard code={code.LOCK} x={40} y={708} s={26} w={1330} at={0} title={undefined} border={C.violet} hl={[{line: 1, at: 'lock', out: 'unlock', c: O.acq}, {line: 4, at: 'unlock', out: 'visible', c: O.rel}, {line: 3, at: 'visible', out: 'locked'}, {line: 1, at: 'locked', out: 'fail', c: C.red}, {line: 1, at: 'fail', from: code.LOCK.split('\n')[1].indexOf('Relaxed'), to: code.LOCK.split('\n')[1].indexOf('Relaxed') + 7, c: '#dfe5f2'}]} >
      <div style={{position: 'absolute', right: 20, bottom: 10, fontFamily: FONT, fontSize: 25, fontStyle: 'italic', color: C.dim}}>edition 2021</div>
    </OCard>
    {S.on('fail') ? <div style={{position: 'absolute', left: 1390, top: 716, width: 510, opacity: S.lin('fail', 12, 60), fontFamily: monoStack(MONO), fontSize: 24, whiteSpace: 'pre', color: C.text}}>{paintO('LOCKED.swap(true, Acquire) == false')}<div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 8}}>works for the first step, too</div></div> : null}
  </>;
};

// ------------------------------------------------------------------ S5.2
const Book: React.FC<{x: number; y: number; p: number; o?: number; ghost?: boolean}> = ({x, y, p, o = 1, ghost}) => {
  const n = Math.round(10 * p);
  return <g transform={`translate(${x},${y})`} opacity={o}>
    <rect x={-150} y={0} width={300} height={22} rx={5} fill={ghost ? '#4c4436' : '#6b2c24'} />
    {Array.from({length: n}, (_, i) => <rect key={i} x={-138 + (i % 3) * 3} y={-15 - i * 15} width={272} height={13} rx={3} fill={i % 2 ? '#efe3c4' : '#dfcea4'} stroke="rgba(80,55,20,0.4)" strokeWidth={1.5} />)}
    {p >= 1 ? <><rect x={-150} y={-176} width={300} height={22} rx={5} fill="#6b2c24" /><rect x={-158} y={-176} width={22} height={198} rx={8} fill="#83382e" /><rect x={-158} y={-140} width={22} height={10} fill={P.brass} /><rect x={-158} y={-40} width={22} height={10} fill={P.brass} /></> : null}
    {ghost ? Array.from({length: 10 - n}, (_, i) => <rect key={'g' + i} x={-138} y={-15 - (n + i) * 15} width={272} height={13} rx={3} fill="none" stroke={C.red} strokeWidth={2} strokeDasharray="7 7" />) : null}
  </g>;
};
export const S0502: React.FC = () => {
  const S = useS();
  const open = S.ease('pointer', 18, 6), p = cl01((S.f - S.at('build')) / Math.max(30, S.at('swap') - S.at('build') - 10)), fly = S.ease('swap', 22, 2), gh = S.lin('wont', 12), g2 = S.ease('wont', 24, 30);
  const D = [375, 418], B = [930, 560];
  const mx = mix(B[0], D[0], fly), my = mix(300, D[1] - 4, fly) - Math.sin(Math.PI * fly) * 90;
  const g = code.GET.split('\n');
  const c1 = dedent(g.slice(2, 5).join('\n')), c2 = dedent(g.slice(5, 8).join('\n'));
  const Card: React.FC<{x: number; y: number; t: string; gold?: boolean; o?: number; s?: number}> = ({x, y, t, gold, o = 1, s = 1}) => <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><rect x={-96} y={-46} width={192} height={92} rx={6} fill={P.paperHi} stroke={gold ? O.rel : P.faint} strokeWidth={gold ? 9 : 3} /><Tx x={0} y={14} s={40} f={MONO} w={700} c={P.inkD}>{t}</Tx></g>;
  return <>
    <Room lamp={[46, 24]} floor={728} />
    <Sv>
      {/* the card catalogue */}
      <rect x={90} y={150} width={570} height={570} rx={10} fill={P.wood} stroke={P.woodD} strokeWidth={8} />
      {Array.from({length: 4}, (_, r) => Array.from({length: 3}, (_, k) => r === 1 || r === 2 ? null : <g key={r + '-' + k}><rect x={112 + k * 178} y={172 + r * 134} width={168} height={120} rx={6} fill={P.woodL} stroke={P.woodD} strokeWidth={4} /><rect x={160 + k * 178} y={200 + r * 134} width={72} height={26} fill={P.paperLo} /><circle cx={196 + k * 178} cy={256 + r * 134} r={9} fill={P.brass} /></g>))}
      <rect x={112} y={306} width={526} height={254} rx={8} fill="#1b120a" />
      {open > 0 && fly < 0.9 ? <Card x={D[0]} y={D[1] - 4} t="null" o={S.lin('null', 10)} /> : null}
      {S.on('swap') ? <Card x={mx} y={my} t="box A" gold s={mix(0.9, 1, fly)} /> : null}
      <g transform={`translate(0,${open * 76})`}><rect x={106} y={306 + 54} width={538} height={146} rx={8} fill="#a0764f" stroke={P.woodD} strokeWidth={5} /><rect x={250} y={392} width={250} height={58} rx={5} fill={P.paper} /><Tx x={375} y={434} s={42} f={MONO} w={700} c={P.inkD}>PTR</Tx><circle cx={375} cy={478} r={13} fill={P.brass} /></g>
      {/* the back room: the manuscript is bound and shelved, page by page */}
      <rect x={750} y={150} width={370} height={570} rx={8} fill="#17110b" stroke={P.woodD} strokeWidth={8} /><rect x={750} y={582} width={370} height={22} fill={P.woodL} />
      {S.on('large') ? <><Book x={B[0]} y={B[1]} p={S.on('build') ? p : 0} o={S.lin('large', 12)} />{!S.on('build') ? <g opacity={S.lin('large', 12)}><rect x={B[0] - 150} y={B[1] - 176} width={300} height={176} rx={6} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="12 10" /><Tx x={B[0]} y={B[1] - 76} s={34} c={C.slate} w={700}>something large</Tx></g> : null}</> : null}
      <Tx x={B[0]} y={670} s={31} f={SERIF} i w={600} c={P.ink}>{p >= 1 && S.on('build') ? 'finished, then announced' : 'the back room'}</Tx>
      {/* the relaxed version: the shelf mark arrives first */}
      {gh > 0 ? <g opacity={gh}><rect x={1230} y={150} width={630} height={570} rx={14} fill="rgba(20,16,12,0.75)" stroke={O.rlx} strokeWidth={4} strokeDasharray="16 12" /><Tx x={1545} y={206} s={34} w={800} c={O.rlx}>if it were Relaxed</Tx>
        <rect x={1262} y={420} width={220} height={120} rx={6} fill="#a0764f" opacity={0.7} /><Card x={1372} y={mix(250, 398, S.ease('wont', 18, 6))} t="box A" s={0.92} /><rect x={1262} y={444} width={220} height={100} rx={6} fill="#8a6443" /><Tx x={1372} y={506} s={34} f={MONO} w={700} c={P.ink}>PTR</Tx>
        <Book x={1680} y={560} p={0.5} ghost o={g2} /><g opacity={g2}><line x1={1480} x2={1540} y1={400} y2={460} stroke={C.red} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" /><Tx x={1680} y={640} s={32} c={C.red} w={700}>half a manuscript</Tx></g></g> : null}
    </Sv>
    <OCard code={c1} x={60} y={806} s={28} w={910} at="build" title="find it, or build it" border={C.violet} hl={[{line: 2, at: 'build', out: 'wont'}, {line: 0, at: 'acquire', from: 21, to: 28, c: O.acq}]} />
    <OCard code={c2} x={1010} y={806} s={28} w={850} at="swap" title="then publish it" border={C.violet} hl={[{line: 1, at: 'release', from: 29, to: 36, c: O.rel}, {line: 1, at: 'acquire', from: 38, to: 45, c: O.acq}]} />
    <Note x={64} y={766} at="null" s={28} out="build">null: not made yet</Note>
  </>;
};

// ------------------------------------------------------------------ S5.3
const Parcel: React.FC<{x: number; y: number; t: string; c: string; s?: number; flat?: number; o?: number}> = ({x, y, t, c, s = 1, flat = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s * (1 + 0.15 * flat)},${s * (1 - 0.94 * flat)})`} opacity={o}><path d="M-62,-92 L62,-92 L84,-112 L-40,-112 Z" fill="#f3e6c6" opacity={0.9} /><path d="M62,-92 L84,-112 L84,-20 L62,0 Z" fill="rgba(90,62,25,0.75)" /><rect x={-62} y={-92} width={124} height={92} fill={c} stroke="#5a3f1c" strokeWidth={4} /><rect x={-62} y={-54} width={124} height={14} fill="rgba(90,60,20,0.35)" /><Tx x={0} y={-16} s={56} f={SERIF} w={700} c="#3a2813">{t}</Tx></g>
);
export const S0503: React.FC = () => {
  const S = useS();
  const cg = {x: 60, y: 108, colW: 500, gap: 150, rowH: 102, boxH: 64, headH: 68};
  const G = chartGeom(cg), CA = '#e7cf95', CB = '#cdb9d6', flat = S.ease('throws', 16, 4), lift = S.ease('throws', 20, 18), end = S.ease('onebox', 20);
  const ay = 968;
  return <>
    <Chart {...cg} s={29} cols={[{t: 'thread B', c: TH.B}, {t: 'thread A', c: TH.A}, {t: 'thread C', c: TH.C, at: 'later'}]}
      ops={[{id: 'b0', col: 0, row: 0, t: 'load PTR: null', o: 'acq', at: 'null', d: 8}, {id: 'b1', col: 0, row: 1, t: 'build box B', at: 'build', d: 8}, {id: 'b2', col: 0, row: 3, t: 'exchange: failed', o: 'acq', at: 'fails', lit: 'needs'}, {id: 'b3', col: 0, row: 4, t: 'drop box B', at: 'throws'}, {id: 'b4', col: 0, row: 5, t: 'read box A', at: 'uses'},
        {id: 'a0', col: 1, row: 0, t: 'load PTR: null', o: 'acq', at: 'null'}, {id: 'a1', col: 1, row: 1, t: 'build box A', at: 'build'}, {id: 'a2', col: 1, row: 2, t: 'exchange: null → A', o: 'rel', at: 'first', lit: 'first'}, {id: 'a3', col: 1, row: 5, t: 'read box A', at: 'uses', d: 10},
        {id: 'c0', col: 2, row: 4, t: 'load PTR: A', o: 'acq', at: 'later', lit: 'later'}, {id: 'c1', col: 2, row: 5, t: 'read box A', at: 'later', d: 40}]}
      edges={[{a: 'a2', b: 'b2', kind: 'sw', at: 'fails', d: 14, w: 9}, {a: 'a2', b: 'c0', kind: 'sw', at: 'later', d: 14, w: 9}]} />
    <Sv>
      {S.on('build') ? <Parcel x={G.right(1) + 70} y={G.bot(1) + 12} t="A" c={CA} s={0.82} o={S.lin('build', 10, 10) * (1 - end)} /> : null}
      {S.on('build') && lift < 1 ? <Parcel x={G.right(0) + 66 } y={G.bot(1) + 12 - lift * 60} t="B" c={CB} s={0.82} flat={flat} o={S.lin('build', 10, 18) * (1 - lift)} /> : null}
      {S.on('fails') ? <Mark x={G.right(0) - 36} y={G.cy(3)} ok={false} at="fails" d={8} s={0.8} /> : null}
      {S.on('needs') ? <Tx x={G.mid(0) - 22} y={G.top(3) - 14} s={29} a="end" w={800} c={O.acq} o={S.lin('needs', 10)}>failure: Acquire</Tx> : null}
      {end > 0 ? <g opacity={end}>{[0, 1, 2].map(i => <path key={i} d={`M${G.mid(i)},${G.bot(5) + 8} C${G.mid(i)},${G.bot(5) + 90} ${960 + (i - 1) * 130},${ay - 130} ${960 + (i - 1) * 70},${ay - 106}`} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="3 13" strokeLinecap="round" />)}<Parcel x={950} y={ay} t="A" c={CA} s={1.15} /></g> : null}
    </Sv>
    {S.on('onebox') ? <div style={{position: 'absolute', left: 1120, top: 884, width: 760, fontFamily: monoStack(MONO), fontSize: 26, color: '#e6e2d8', lineHeight: 1.4, opacity: S.lin('onebox', 12, 14)}}><span style={{fontFamily: FONT, color: C.dim, fontSize: 25, fontStyle: 'italic'}}>a real run</span><br />{code.GET_OUT.slice(0, 17)}<br />{code.GET_OUT.slice(17).replace(/^, /, '').replace(/^\s+/, '')}</div> : null}
    <ChartKey x={64} y={930} at={0} />
  </>;
};

// ------------------------------------------------------------------ S6.1
export const S0601: React.FC = () => {
  const S = useS();
  const INK = '#d23b34';
  const box = (id: string, cx: number, y: number, w: number, t: string, inked: number, at: any = 0, d = 0, rest: string = C.slate) => S.on(at, d) ? <div key={id} style={{position: 'absolute', left: cx - w / 2, top: y, width: w, height: 92, borderRadius: 14, background: inked > 0 ? '#3a2324' : '#23272f', border: `4px solid ${inked > 0.5 ? INK : rest}`, boxSizing: 'border-box', textAlign: 'center', lineHeight: '84px', fontFamily: monoStack(MONO), fontSize: 40, color: C.text, opacity: S.lin(at, 10, d), boxShadow: inked > 0 ? `0 0 ${36 * inked}px ${rgba(INK, 0.6 * inked)}` : '0 12px 26px rgba(0,0,0,0.4)'}}>{paintO(t)}</div> : null;
  const p0 = S.ease('depends', 14), p1 = S.ease('follow', 16), p2 = S.ease('index', 16), p3 = S.ease('index', 18, 18), p4 = S.ease('index', 16, 40);
  const lines: [string, number][] = [['M860,322 C860,430 330,420 330,540', p1], ['M930,322 C930,430 790,420 790,540', p2], ['M1000,322 C1000,430 1270,420 1270,540', p3], ['M1270,632 L1270,740', p4]];
  return <>
    <Sv>
      {lines.map(([d], i) => <path key={i} d={d} fill="none" stroke={C.line} strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" opacity={S.lin('got', 12)} />)}
      {lines.map(([d, p], i) => <Draw key={'i' + i} d={d} p={p} c={INK} w={14} />)}
      {/* the ink bottle tips */}
      {S.on('lighter') ? <g transform={`translate(${560},${150}) rotate(${S.ease('depends', 14, -10) * 104} 40 40)`} opacity={S.lin('lighter', 10) * (1 - S.lin('follow', 10, 16))}><rect x={6} y={26} width={84} height={76} rx={12} fill="#2c3340" stroke="#59657e" strokeWidth={4} /><rect x={12} y={54} width={72} height={42} rx={8} fill={INK} /><rect x={26} y={0} width={44} height={28} rx={5} fill="#59657e" /></g> : null}
      {S.on('depends', -4) && p0 < 1 ? <circle cx={mix(700, 880, p0)} cy={mix(190, 232, p0)} r={14} fill={INK} /> : null}
      {S.on('index', 30) ? <Tx x={1630} y={376} s={29} c={C.slate} w={600} o={S.lin('index', 12, 44)}>nearer, but not descended from x</Tx> : null}
    </Sv>
    {box('x', 930, 230, 560, 'let x = p.load(…);', p0)}
    {box('d', 330, 540, 300, '*x', p1 > 0.9 ? 1 : 0, 'got')}
    {box('a', 790, 540, 360, 'array[x]', p2 > 0.9 ? 1 : 0, 'got', 6)}
    {box('p', 1270, 540, 300, 'x + 1', p3 > 0.9 ? 1 : 0, 'got', 12)}
    {box('t', 1270, 740, 600, 'table.lookup(x + 1)', p4 > 0.9 ? 1 : 0, 'got', 18)}
    {box('o', 1630, 400, 380, 'other.load()', 0, 'got', 24)}
    {S.on('lighter') ? <div style={{position: 'absolute', left: 100, top: 160, width: 420, fontFamily: FONT, opacity: S.lin('lighter', 12)}}><div style={{fontSize: 64, fontWeight: 800, color: INK}}>consume</div><div style={{fontSize: 32, fontWeight: 600, color: C.slate, lineHeight: 1.25}}>orders only what<br />depends on x</div></div> : null}
    {S.on('costs') ? <div style={{position: 'absolute', left: 100, top: 760, width: 800, fontFamily: FONT, fontSize: 40, fontWeight: 700, lineHeight: 1.3, color: C.text, opacity: S.lin('costs', 12)}}>On modern processors,<br /><span style={{color: C.green}}>no extra cost</span></div> : null}
    <Note x={100} y={964} at="got" d={20} s={27}>x is a pointer or an index, loaded from an atomic</Note>
  </>;
};

// ------------------------------------------------------------------ S6.2
export const S0602: React.FC = () => {
  const S = useS();
  const s1 = S.ease('simplify', 14), s2 = S.ease('simplify', 14, 26), two = S.ease('two', 16), loose = S.ease('gone', 22), swing = S.on('gone') ? Math.sin((S.f - S.at('gone')) / 9) * Math.exp(-(S.f - S.at('gone')) / 60) : 0;
  const close = S.ease('offer', 22, 12), off = S.lin('treats', 10);
  const F = 150, cw = F * 0.6, X0 = 960 - 4.5 * cw, ey = 560;
  const px = s2 > 0 ? mix(X0 + 6 * cw, X0 + 9.2 * cw, s2) : mix(X0 - 20, X0 + cw + 24, s1), py = ey - 46 + (s2 > 0 ? -20 * s2 + 10 : -20 * s1 + 10);
  const tabs: [string, string][] = [['Relaxed', O.rlx], ['', ''], ['Release', O.rel], ['Acquire', O.acq], ['AcqRel', O.rel], ['SeqCst', O.sc]];
  let tx = 290;
  return <>
    <Room lamp={[50, 36]} />
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - 0.0 * off}}><Sv>
      <g transform={`translate(0,${-90 * off})`}>
        <rect x={860} y={150 + 0} width={200} height={104} rx={14} fill="#3a2324" stroke="#d23b34" strokeWidth={5} /><Tx x={960} y={222} s={66} f={MONO} w={700}>x</Tx>
        {/* the link from x down to the expression comes loose at its lower end */}
        <g transform={`rotate(${loose * 24 * 0 + swing * 26} 960 254)`}><path d={loose > 0 ? `M960,254 C${960 - 30 * loose},${330} ${960 + 40 * loose},${390} ${960 + 10 * loose},${mix(436, 400, loose)}` : 'M960,254 L960,436'} fill="none" stroke="#d23b34" strokeWidth={10} strokeLinecap="round" strokeDasharray={undefined} opacity={mix(1, 0.75, loose)} /></g>
        <g opacity={S.lin('expr', 12)}>{[...'x + 2 - x'].map((ch, i) => { const gone = (i === 0 || i === 2) ? 1 : 0; void gone; const kill = i === 4 ? 0 : two; return <Tx key={i} x={mix(X0 + (i + 0.5) * cw, i === 4 ? 960 : X0 + (i + 0.5) * cw, two)} y={ey} s={F} f={MONO} w={700} c={i === 4 ? C.gold : '#f1e6cc'} o={1 - kill}>{ch}</Tx>; })}
          <Draw d={`M${X0 - 14},${ey - 24} L${X0 + cw + 20},${ey - 74}`} p={s1 * (1)} c="#26262c" w={14} o={1 - two} /><Draw d={`M${X0 + 6 * cw - 4},${ey - 24} L${X0 + 9 * cw + 14},${ey - 78}`} p={s2} c="#26262c" w={14} o={1 - two} />
          <Draw d={`M${X0 - 14},${ey - 26} L${X0 + cw + 20},${ey - 76}`} p={s1 * (1)} c="#b8bcc8" w={6} o={1 - two} /><Draw d={`M${X0 + 6 * cw - 4},${ey - 26} L${X0 + 9 * cw + 14},${ey - 80}`} p={s2} c="#b8bcc8" w={6} o={1 - two} /></g>
        {S.on('simplify', -8) && two < 1 ? <g transform={`translate(${px},${py}) rotate(32)`} opacity={1 - two}><polygon points="0,0 -13,-34 13,-34" fill="#e8c79a" /><polygon points="0,0 -5,-13 5,-13" fill="#26262c" /><rect x={-13} y={-220} width={26} height={186} fill="#d9a12e" /><rect x={-4} y={-220} width={8} height={186} fill="#f1c35c" /><rect x={-13} y={-246} width={26} height={26} rx={5} fill="#c96f63" /></g> : null}
        <Tx x={960} y={668} s={36} w={600} c={P.ink} o={S.lin('gone', 12)}>correct, and no longer about x</Tx>
      </g>
      {/* the maths line is right; the link was lost */}
    </Sv></div>
    {S.on('treats') ? <div style={{position: 'absolute', left: 0, top: 660, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 44, fontWeight: 700, color: C.text, opacity: S.lin('treats', 12)}}>every compiler: <span style={{color: '#e86a63'}}>consume</span> is treated as <span style={{fontFamily: MONO, color: O.acq}}>Acquire</span></div> : null}
    {S.on('offer', -6) ? <>
      <div style={{position: 'absolute', left: 270, top: 778, width: mix(1380, 1150, close), marginLeft: 115 * close, height: 26, borderRadius: 8, background: P.brass, opacity: S.lin('offer', 8, -6)}} />
      {tabs.map(([t, c], i) => { const w = t ? 210 : 210 * (1 - close), x = tx; tx += w + (t ? 18 : 18 * (1 - close)); return <div key={i} style={{position: 'absolute', left: x + 115 * close, top: 804, width: w, height: 130, boxSizing: 'border-box', opacity: S.lin('offer', 8, -6) * (t ? 1 : 1 - seg(close, 0.6, 1)), borderRadius: '0 0 18px 18px', background: t ? c : 'transparent', border: t ? undefined : `4px dashed ${rgba('#d23b34', 0.9)}`, color: t ? '#16181d' : '#e86a63', fontFamily: monoStack(MONO), fontSize: 38, fontWeight: 700, textAlign: 'center', lineHeight: t ? '130px' : '120px', overflow: 'hidden'}}>{t || '?'}</div>; })}
      <div style={{position: 'absolute', left: 0, top: 952, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 34, fontWeight: 600, color: P.ink, opacity: S.lin('offer', 12, 20)}}>Rust’s list never had it</div></> : null}
  </>;
};
