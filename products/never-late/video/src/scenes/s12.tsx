// Scenes for section 12: Sharing for real (S12-1 … S12-3)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Tx, Lane, Up, Dl, Blk, Brk, Span, Ladder, Hull, Strike, Mark, axis, Ticks, paintRust, lerp, clamp01, mix, txt, range} from '../motifs';
import {SBox} from './s8';

const mo = (t: React.ReactNode, c: string = C.text) => <span style={{fontFamily: MONO, color: c}}>{t}</span>;
const A7 = '#6aa9ff', B5 = '#4d8fe6', G3 = '#8fc0ff', MID = '#9aa3b5';

// ---------------------------------------------------------------- S12-1: the closure's braces as the bar's rise and fall
export const F42: React.FC = () => {
  const S = useS();
  const ROWS: {y: number; t: React.ReactNode; sub?: React.ReactNode; k: string; p?: string}[] = [
    {y: 205, t: mo('resource state', C.text), k: '0.72s'},
    {y: 275, t: mo('resource other', C.text), k: '0.72s'},
    {y: 345, t: mo('signal tick', C.text), k: '0.72s'},
    {y: 435, t: mo('task alpha', A7), sub: mo('resources = [state, other], raises = [tick]', C.text), k: '4.08s', p: 'P7'},
    {y: 560, t: mo('task beta', B5), sub: mo('resources = [state]', C.text), k: '7.60s', p: 'P5'},
    {y: 685, t: mo('task gamma', G3), sub: mo('sporadic, signal = tick', C.text), k: '9.68s', p: 'P3'},
  ];
  const lit = (k: string, next?: string) => S.on(k) && (!next || !S.on(next)) ? 1 : 0;
  const cross = S.ease('27.68s', 14), down = S.ease('30.16s', 14);
  const bar = 7 * cross * (1 - down);
  const CXY = 230;
  return (
    <>
      <In at="0.72s" x={100} y={180} w={860} h={640} from="left">
        <div style={{width: 860, height: 640, boxSizing: 'border-box', borderRadius: 18, background: '#0d1117', border: `2.5px solid ${rgba(C.lilac, 0.6)}`}} />
      </In>
      {ROWS.map((r, i) => (
        <In key={i} at={r.k === '0.72s' ? '0.72s' : '0.72s'} d={i * 2} x={130} y={r.y} w={800} from="fade">
          <div style={{borderRadius: 8, padding: '2px 8px', background: i >= 3 && lit(r.k, ROWS[i + 1]?.k ?? '12.08s') ? rgba(C.amber, 0.14) : undefined}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, ...txt(30, 600, C.text)}}>{r.t}{r.p ? <Pill c={C.slate} s={24} mono>{r.p}</Pill> : null}</div>
            {r.sub ? <div style={{...txt(26, 500, C.text), marginTop: 4, marginLeft: 24}}>{r.sub}</div> : null}
          </div>
        </In>
      ))}
      {/* ceilings computed from the users */}
      <Svg>
        <Arrow x1={968} y1={460} x2={968} y2={228} at="12.92s" color={A7} w={3} bend={-50} head={false} />
        <Arrow x1={968} y1={585} x2={968} y2={232} at="12.92s" d={4} color={B5} w={3} bend={-90} head={false} />
        <Arrow x1={968} y1={454} x2={968} y2={298} at="12.92s" d={8} color={A7} w={3} bend={-30} head={false} />
      </Svg>
      <In at="16.88s" x={720} y={198} from="pop"><Pill c={C.copper} s={24}>Ceiling 7</Pill></In>
      <In at="16.88s" d={4} x={720} y={273} from="pop"><Pill c={C.copper} s={24}>Ceiling 7</Pill></In>
      {/* lock takes a closure */}
      {S.on('17.92s') ? (
        <div style={{position: 'absolute', left: 1060, top: CXY - 40, opacity: S.lin('17.92s', 10), ...txt(36, 600, C.text, true), whiteSpace: 'pre'}}>
          <span style={{color: C.text}}>{paintRust('cx.state.lock', 'a')}</span>
          <span style={{color: S.on('19.60s') ? C.amber : C.text, textShadow: S.on('19.60s') ? `0 0 12px ${rgba(C.amber, 0.8)}` : undefined}}>(</span>
          <span style={{color: C.text, background: S.on('28.96s') && !S.on('30.16s') ? rgba(C.amber, 0.25) : undefined, borderRadius: 6}}>{paintRust('|s| *s += 1', 'b')}</span>
          <span style={{color: S.on('19.60s') ? C.amber : C.text, textShadow: S.on('19.60s') ? `0 0 12px ${rgba(C.amber, 0.8)}` : undefined}}>)</span>
        </div>
      ) : null}
      {S.on('21.44s') ? <Svg><Span xa={1375} xb={1640} y={CXY + 22} up={false} c={C.copper} label="Critical Section" o={S.lin('21.44s', 8)} /></Svg> : null}
      {/* the cursor crossing the braces */}
      {S.on('27.68s') ? <div style={{position: 'absolute', left: lerp(1340, 1660, clamp01(cross * 0.5 + down * 0.5)), top: CXY - 48, width: 6, height: 60, borderRadius: 3, background: C.copper, opacity: 1 - S.lin('31.2s', 8)}} /> : null}
      <In at="25.20s" x={1060} y={CXY + 84} from="left"><div style={{...txt(28, 700, C.copper)}}>✓ declared by this task</div></In>
      <Svg>
        <Ladder x={1260} y={470} w={240} gap={40} o={S.lin('17.92s', 10)} rungs={S.ease('17.92s', 16)} kernel={1} bar={bar} barO={S.on('27.68s') && down < 1 ? 1 : 0} names={{7: 'alpha', 5: 'beta'}} nameC={{7: A7, 5: B5}} s={26} />
      </Svg>
      {/* nested lock */}
      {S.on('32.24s') ? (
        <div style={{position: 'absolute', left: 1060, top: 800, opacity: S.lin('32.24s', 10), ...txt(28, 600, C.text, true), whiteSpace: 'pre', lineHeight: 1.5}}>
          <div style={{color: C.text}}>{paintRust('cx.state.lock(|s| {', 'n1')}</div>
          <div style={{color: C.text, position: 'relative', display: 'inline-block'}}>{paintRust('    cx.state.lock(…)', 'n2')}
            <span style={{position: 'absolute', left: 60, right: 0, bottom: 0, height: 4, background: C.red, transform: `scaleX(${S.ease('35.28s', 10)})`, transformOrigin: 'left'}} />
          </div>
          <div style={{color: C.text}}>{'})'}</div>
        </div>
      ) : null}
      <Lb at="35.28s" x={1480} y={806} s={28} c={C.red} mono>E0499</Lb>
      <Lb at="35.28s" x={1480} y={846} s={26} c={C.red}>borrow error at compile time</Lb>
      <Lb at="37.60s" x={1480} y={900} s={26} c={C.dim}>deadlock at run time</Lb>
      {S.on('37.60s') ? <Svg><Strike x1={1476} x2={1740} y={918} p={S.ease('37.90s', 10)} /></Svg> : null}
      <Illus x={1480} y={960} at="32.24s" />
    </>
  );
};

// ---------------------------------------------------------------- S12-2: the SRP run replayed over the mutex run's ghost
export const F43: React.FC = () => {
  const S = useS();
  const px = axis(380, 1560, 8, 20);
  const Y = {a: 400, m: 560, b: 720};
  const ghost = S.ease('19.44s', 12);
  const g = (b: boolean) => b ? 1 - 0.7 * ghost : 1;
  const midStretch = lerp(18, 20, S.ease('32.96s', 20));
  const barH = 1 - S.ease('25.44s', 12);
  const fin = lerp(18, 13, S.ease('29.52s', 20, 6));
  const blocked = S.on('36.08s') ? 1 : 0;
  return (
    <>
      <Svg>
        {S.on('0.36s') ? (
          <g opacity={S.lin('0.36s', 10)}>
            <Lane x0={380} x1={1560} y={Y.a} label="alpha" sub="7" c={A7} mono />
            <Lane x0={380} x1={1560} y={Y.m} label="mid" sub="6" c={MID} mono />
            <Lane x0={380} x1={1560} y={Y.b} label="beta" sub="5" c={B5} mono />
            <Ticks px={px} y={Y.b + 14} ts={[8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]} />
          </g>
        ) : null}
        <Up x={px(9)} y={Y.b} o={S.lin('5.84s', 8)} />
        <Up x={px(10)} y={Y.a} o={S.lin('7.84s', 8)} c={S.on('20.48s') && !S.on('25.44s') ? mix(C.amber, C.copper, 0.5 + 0.5 * Math.sin(S.f / 5)) : C.amber} />
        <Up x={px(11)} y={Y.m} o={S.lin('10.40s', 8)} c={S.on('20.48s') && !S.on('25.44s') ? mix(C.amber, C.copper, 0.5 + 0.5 * Math.sin(S.f / 5)) : C.amber} />
        {/* the mutex run (later a ghost) */}
        <g opacity={g(true)}>
          <Blk x1={px(9)} x2={px(11)} y={Y.b} c={B5} p={S.ease('5.84s', 30)} ghost={ghost > 0.5} />
          {S.on('12.80s') ? <rect x={px(10)} y={Y.a - 44} width={(px(17) - px(10)) * S.ease('12.80s', 20)} height={44} rx={7} fill={rgba(C.dim, 0.18)} stroke={rgba(C.dim, 0.5)} strokeWidth={2} strokeDasharray="6 6" /> : null}
          <Blk x1={px(11)} x2={px(16)} y={Y.m} c={MID} p={S.ease('14.40s', 50)} ghost={ghost > 0.5} />
          <Blk x1={px(16)} x2={px(17)} y={Y.b} c={B5} p={S.ease('17.20s', 12)} ghost={ghost > 0.5} />
          <Blk x1={px(17)} x2={px(18)} y={Y.a} c={A7} p={S.ease('18.36s', 10)} ghost={ghost > 0.5} />
          {S.on('18.36s') ? <Span xa={px(10)} xb={px(18)} y={Y.a - 110} c={C.red} label="response 8 ms" o={S.lin('18.36s', 8) * (1 - ghost)} /> : null}
        </g>
        {/* the ceiling replay */}
        {S.on('19.68s') ? (
          <g>
            <rect x={px(9)} y={lerp(Y.b, Y.a - 70, 1) + (Y.b - Y.a + 70) * (1 - barH)} width={px(12) - px(9)} height={(Y.b - Y.a + 70) * barH} rx={8} fill={rgba(C.copper, 0.16)} stroke={rgba(C.copper, 0.8)} strokeWidth={3} opacity={S.lin('19.68s', 10)} />
            <Blk x1={px(9)} x2={px(12)} y={Y.b} c={B5} p={S.ease('19.68s', 20)} />
            <Blk x1={px(12)} x2={px(13)} y={Y.a} c={A7} p={S.ease('28.24s', 10)} />
            <Blk x1={px(13)} x2={px(18)} y={Y.m} c={MID} p={S.ease('29.52s', 26)} />
            {S.on('32.96s') ? <Blk x1={px(13)} x2={px(midStretch)} y={Y.m} c={MID} ghost o={S.lin('32.96s', 8)} /> : null}
          </g>
        ) : null}
        {S.on('28.24s') ? (
          <g opacity={S.lin('28.24s', 8)}>
            <line x1={px(fin)} y1={Y.a - 60} x2={px(fin)} y2={Y.a + 8} stroke={C.green} strokeWidth={5} />
          </g>
        ) : null}
        {S.on('31.76s') ? <Span xa={px(10)} xb={px(12)} y={Y.a - 70} c={C.amber} label="blocking 2 ms" o={S.lin('31.76s', 8)} /> : null}
        {S.on('36.08s') ? <rect x={px(9) + 6} y={Y.b - 58} width={60} height={12} rx={6} fill={C.amber} opacity={S.lin('36.08s', 8)} /> : null}
      </Svg>
      <Lb at="19.68s" x={px(9)} y={Y.a - 168} s={26} c={C.copper} out="25.44s">System Ceiling 7</Lb>
      <Lb at="29.52s" x={px(13) + 12} y={Y.a - 150} s={28} c={C.green}>response 3 ms</Lb>
      <Lb at="5.84s" x={px(9)} y={Y.b + 60} s={24} c={B5} mono>takes state</Lb>
      <Lb at="0.36s" x={1580} y={Y.a - 60} s={24} c={C.dim}>our numbers</Lb>
      <Lb at="11.36s" x={100} y={860} s={30} c={S.on('19.44s') ? C.dim : C.text} wt={800}>with a mutex</Lb>
      <Lb at="19.44s" x={100} y={910} s={30} c={C.copper} wt={800}>with the ceiling</Lb>
      <In at="36.08s" x={560} y={870} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <Pill c={C.amber} s={28} mono>blocked_releases + {blocked}</Pill>
          <span style={{...txt(26, 700, C.amber, true)}}>in_cs</span>
        </div>
      </In>
      <In at="39.12s" x={1120} y={870} from="left">
        <div style={{...txt(26, 600, C.text, true)}}>{paintRust('invariant |v: u32| v@ <= 1', 'i')}</div>
        <div style={{...txt(26, 600, C.dim), marginTop: 6}}>on <span style={{fontFamily: MONO, color: C.text}}>state</span>: for the prover, later</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S12-3: a comb of raises laid over a comb of MIT windows
export const F44: React.FC = () => {
  const S = useS();
  const px = axis(380, 1260, 0, 10);
  const swap = S.ease('11.48s', 18);
  const yG = lerp(360, 540, swap), yA = lerp(540, 360, swap);
  const urgent = S.on('8.52s') && !S.on('11.48s');
  const late = S.on('13.92s');
  const defer = S.ease('18.20s', 16);
  const fb = S.ease('20.08s', 20);
  const red = S.ease('26.72s', 12);
  // the comb
  const cx = axis(300, 1700, 0, 150);
  const st = S.on('41.68s') ? 2 : S.on('38.48s') ? 1 : 0;
  const per = st === 0 ? 30 : 10, win = st === 0 ? 20 : st === 1 ? 5 : 15;
  const teeth = range(0, Math.floor(150 / per)).map(k => k * per);
  const acc = (t: number) => st < 2 || (t / 10) % 2 === 0;
  const winO = S.lin('32.24s', 10);
  return (
    <>
      <H color={C.amber} at="0.16s">Signals</H>
      <Svg>
        <Hull x={240} y={250} w={1080} h={370} c={C.sky} fill={0.04 + 0.2 * red} rim={mix(C.hull, C.red, red)} o={S.lin('0.16s', 10)} />
        {S.on('0.16s') ? (
          <g opacity={S.lin('0.16s', 10)}>
            <Lane x0={380} x1={1260} y={yA} label="alpha" c={A7} mono />
            <Lane x0={380} x1={1260} y={yG} label="gamma" c={G3} mono />
          </g>
        ) : null}
        {/* alpha's Job */}
        {urgent ? <>
          <Blk x1={px(0)} x2={px(1.5)} y={yA} c={A7} />
          <Blk x1={px(3)} x2={px(5.5)} y={yA} c={A7} p={S.ease('8.52s', 20)} />
          <Brk xa={px(0.75)} xb={px(4)} y={yA - 70} />
        </> : <Blk x1={px(0)} x2={px(4)} y={yA} c={A7} p={S.ease('0.16s', 30)} />}
        {/* the raise */}
        {S.on('4.80s') ? <Arrow x1={px(1.5)} y1={yA - 46} x2={px(1.5)} y2={yG - 6} at="4.80s" color={C.amber} w={4} bend={-40} /> : null}
        <Up x={px(1.5)} y={yG} o={S.lin('6.32s', 8)} />
        {urgent ? <Blk x1={px(1.5)} x2={px(3)} y={yG} c={G3} p={S.ease('8.52s', 14)} /> : null}
        {late ? <Blk x1={px(4)} x2={px(5.5)} y={yG} c={G3} p={S.ease('13.92s', 14)} /> : null}
        {/* the MIT window and a raise that lands inside it */}
        {S.on('15.52s') ? (
          <g>
            <rect x={px(1.5)} y={yG + 10} width={px(6.5) - px(1.5)} height={16} rx={6} fill={rgba(C.amber, 0.3)} stroke={C.amber} strokeWidth={2.5} opacity={S.lin('15.52s', 8)} />
            <Up x={px(lerp(5, 6.5, defer))} y={yG} c={C.amber} o={S.lin('15.52s', 8)} />
          </g>
        ) : null}
        {S.on('20.08s') && fb < 1 ? <circle cx={px(5)} cy={lerp(yG - 40, yA - 40, fb)} r={10} fill={C.red} /> : null}
      </Svg>
      <Lb at="15.52s" x={px(1.5) + 10} y={yG + 32} s={24} c={C.amber}>MIT</Lb>
      <Lb at="20.08s" x={px(5) + 24} y={lerp(360, 540, 0) - 100} s={28} c={C.red} mono>false</Lb>
      <Lb at="8.52s" x={1340} y={300} s={28} c={C.text} out="11.48s">more urgent: runs at once</Lb>
      <Lb at="11.48s" x={1340} y={300} s={28} c={C.text}>less urgent: after alpha's Job</Lb>
      <In at="22.24s" x={1340} y={400} from="left"><SBox c={C.slate} s={28} mono><span style={{color: C.amber}}>9</span> MIT violation</SBox></In>
      <Lb at="26.72s" x={1340} y={500} s={28} c={C.red}>fault response</Lb>
      {/* the comb */}
      {S.on('29.96s') ? (
        <Svg>
          <g opacity={S.lin('29.96s', 10)}>
            <line x1={cx(0)} y1={930} x2={cx(150)} y2={930} stroke={C.dim} strokeWidth={3} />
            <Tx x={cx(0)} y={968} s={24} c={C.dim} mono>0</Tx>
            <Tx x={cx(150)} y={968} s={24} c={C.dim} mono>150 ms</Tx>
            {teeth.map(t => (winO > 0 && acc(t) ? <rect key={'w' + t} x={cx(t)} y={850} width={cx(t + win) - cx(t)} height={80} fill={rgba(C.amber, 0.18 * winO)} stroke={rgba(C.amber, 0.5 * winO)} strokeWidth={2} /> : null))}
            {teeth.map(t => {
              const col = S.on('35.20s') ? (acc(t) ? C.green : mix(C.green, C.amber, S.lin('43.68s', 8))) : C.text;
              return <g key={t}><line x1={cx(t)} y1={930} x2={cx(t)} y2={840} stroke={col} strokeWidth={5} /><circle cx={cx(t)} cy={836} r={9} fill={col} /></g>;
            })}
          </g>
        </Svg>
      ) : null}
      <Lb at="29.96s" x={300} y={760} s={28} c={C.text}>control's raises, every {per} ms; MIT windows {S.on('32.24s') ? `${win} ms` : ''}</Lb>
      <Lb at="35.20s" x={1300} y={760} s={28} c={C.green} out="43.68s">all accepted</Lb>
      <Lb at="43.68s" x={1300} y={760} s={28} c={C.amber}>some deferred</Lb>
      <Illus x={1620} y={980} at="41.68s" />
    </>
  );
};
