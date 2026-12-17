// Scenes for section 2: The promise (S2-1 … S2-6)
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {skew} from '@remotion/effects/skew';
import {C, MONO, rgba, useS, H, Svg, Ring} from '../kit';
import {CodeCard, Term, CBMC, Mark} from '../creusot';
import {Fx, Illus} from '../fx';
import {ProverBox, Shelf, Vol, hv, slotX, track, lerp, clamp01, bell, txt, Txt, RailCard, railText, Rail, Tally, Trolley, LoanSlip, QCard, LeArc, Slip, LoopGlyph} from '../motifs';

const ENS1 = ['#[ensures(forall<i, j> 0 <= i && i < j && j < v@.len()', '          ==> (^v)@[i] <= (^v)@[j])]'];
const ENS2 = ['#[ensures((^v)@.permutation_of(v@))]'];
const NEVER = 999999;
const col = (ln: string, part: string, from = 0) => { const a = ln.indexOf(part, from); return {a, b: a + part.length}; };

// ---------------------------------------------------------------- S2-1
export const F05: React.FC = () => {
  const S = useS();
  const rails: Rail[] = [
    {lines: ['#[requires(…)]'], empty: '#[…]', fill: '8.96s', out: '15.32s'},
    {lines: ['#[ensures(…)]'], empty: '#[…]', fill: 's1', out: '21.68s'},
    {at: '21.68s', empty: '#[ensures(   )]', fill: NEVER, tab: '1'},
    {at: '21.68s', empty: '#[ensures(   )]', fill: NEVER, tab: '2'},
  ];
  // the view: machine words clearing into a sequence (radial progressive pixelate)
  const FX = 1160, FY = 300, FW = 680, FH = 500;
  const q = S.lin('27.56s', 66);
  const fxOn = S.on('27.56s') && q < 1;
  const shelfO = S.on('s2') ? S.lin('s2', 10) * (1 - S.lin('25.04s', 10)) : 0;
  const wordsO = S.lin('25.04s', 10);
  const R = q * 560;
  const bits = (v: number) => Array.from({length: 64}, (_, i) => (v >> (63 - i)) & 1);
  const cellX = (i: number) => 150 + i * 150;
  return (
    <>
      <H color={C.violet}>Contracts in one breath</H>
      <RailCard x={100} y={250} w={980} s={32} at="6.56s" rails={rails} />
      <CodeCard x={100} y={560} w={980} s={32} at="5.68s" gut lines={[{t: 'pub fn gnome_sort(v: &mut [usize])', m: 'c'}]} />
      <Txt x={100} y={690} at="8.96s" s={34} w={600} c={C.violet} o={S.on('15.32s') ? 0.55 : 1}><span style={{fontFamily: MONO}}>requires</span>: what every caller must promise</Txt>
      <Txt x={130} y={740} at="13.44s" s={32} w={500} c={C.dim} italic>none needed: any slice will do</Txt>
      <Txt x={100} y={820} at="s1" s={34} w={600} c={C.violet}><span style={{fontFamily: MONO}}>ensures</span>: what the function promises back</Txt>
      <Txt x={130} y={870} at="21.68s" s={32} w={500} c={C.dim} italic>both of our promises go here</Txt>
      {/* the shelf beside the card */}
      {shelfO > 0 ? <div style={{opacity: shelfO}}><Shelf x={1300} y={640} items={[{v: 3}, {v: 1}, {v: 2}]} w={110} gap={34} /></div> : null}
      {S.on('25.04s') ? (
        <Fx x={FX} y={FY} w={FW} h={FH} effects={fxOn ? [radialProgressivePixelate({center: [0.5, 0.5], width: 1.5, height: 1.5, start: clamp01(q), startBlockSize: 1, endBlockSize: Math.max(1, 1 + 30 * bell(q))})] : []}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#1b1e25', border: `2px solid ${C.line}`, opacity: wordsO}} />
          <div style={{position: 'absolute', left: 30, top: 24, ...txt(26, 600, C.dim), opacity: wordsO * (1 - clamp01(q * 3))}}>machine words, 64 bits each</div>
          {[3, 1, 2].map((v, r) => (
            <div key={r} style={{position: 'absolute', left: 30, top: 100 + r * 120, opacity: wordsO}}>
              <div style={{position: 'absolute', left: 0, top: 10, ...txt(34, 700, C.blue, true)}}>{v}</div>
              {bits(v).map((b, i) => <div key={i} style={{position: 'absolute', left: 44 + i * 9, top: 0, width: 8, height: 64, background: b ? C.blue : rgba(C.slate, 0.35)}} />)}
            </div>
          ))}
          {q > 0 ? (
            <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#1b1e25', border: `2px solid ${C.line}`, clipPath: `circle(${R}px at ${FW / 2}px ${FH / 2}px)`}}>
              <div style={{position: 'absolute', left: 30, top: 24, ...txt(26, 600, C.dim)}}>the view</div>
              <div style={{position: 'absolute', left: 20, top: 190, ...txt(44, 700, C.violet, true)}}>v@ =</div>
              {[3, 1, 2].map((v, i) => (
                <div key={i} style={{position: 'absolute', left: cellX(i), top: 160, width: 120, height: 120, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(56, 800, C.violet, true)}}>{v}</div>
              ))}
              {[0, 1, 2].map(i => <div key={'i' + i} style={{position: 'absolute', left: cellX(i), width: 120, top: 120, textAlign: 'center', ...txt(24, 500, C.dim, true)}}>{i}</div>)}
            </div>
          ) : null}
        </Fx>
      ) : null}
      <Txt x={FX + FW / 2} width={FW} center y={FY + FH + 20} at="33.52s" s={34} w={700} c={C.violet}>no machine limits</Txt>
      {S.on('35.40s') ? (
        <>
          <Svg><line x1={FX + cellX(1) + 60} y1={FY + 400} x2={FX + cellX(1) + 60} y2={FY + 296} stroke={C.gold} strokeWidth={5} opacity={S.lin('35.40s', 8)} /><polygon points={`${FX + cellX(1) + 60},${FY + 288} ${FX + cellX(1) + 48},${FY + 308} ${FX + cellX(1) + 72},${FY + 308}`} fill={C.gold} opacity={S.lin('35.40s', 8)} /></Svg>
          <Txt x={FX + cellX(1) - 90} y={FY + 405} at="35.40s" s={34} w={700} c={C.text} mono><span style={{color: C.violet}}>v@[1]</span> is <span style={{color: C.violet}}>1</span></Txt>
          <Illus x={FX + 470} y={FY + 412} t="for example" at="35.40s" />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-2
export const F06: React.FC = () => {
  const S = useS();
  const slide = S.ease('12.64s', 26);
  const shX = lerp(764, 324, slide), shY = lerp(380, 820, slide);
  const fo = S.ease('6.24s', 16);
  const big = S.on('17.44s') ? 1 + 1.6 * bell(S.lin('17.44s', 30)) : 1;
  const tx = lerp(1960, 1205, S.ease('21.60s', 30));
  const bright = S.ease('31.44s', 14);
  const Frame: React.FC<{x: number; head?: React.ReactNode; ho: number; b?: number}> = ({x, head, ho, b = 0}) => (
    <div style={{position: 'absolute', left: x, top: 500, width: 760, height: 490, opacity: fo, transform: `scaleY(${0.6 + 0.4 * fo})`, transformOrigin: 'top', boxSizing: 'border-box', borderRadius: 18, border: `${3 + 2 * b}px solid ${b ? rgba(C.gold, 0.5 + 0.5 * b) : C.line}`, background: rgba('#0b0c10', 0.35), boxShadow: b ? `0 0 ${30 * b}px ${rgba(C.gold, 0.35 * b)}` : undefined}}>
      {head ? <div style={{position: 'absolute', left: 26, top: 14, opacity: ho}}>{head}</div> : null}
    </div>
  );
  return (
    <>
      <H color={C.violet}>Going in, coming out</H>
      {S.on('6.24s') ? (
        <>
          <Frame x={140} ho={S.lin('s1', 10)} head={<span style={{...txt(52, 700, C.violet, true)}}>v@</span>} />
          <Frame x={1020} ho={S.lin('17.44s', 6)} b={bright} head={<span style={{display: 'inline-block', ...txt(52, 700, C.violet, true)}}><span style={{display: 'inline-block', transform: `scale(${big})`, transformOrigin: '50% 30%', color: big > 1.05 ? C.gold : C.violet}}>^</span>v</span>} />
        </>
      ) : null}
      <Txt x={300} y={520} at="12.64s" s={30} w={600} c={C.dim} italic>going in</Txt>
      <Txt x={1180} y={520} at="21.60s" s={30} w={600} c={C.dim} italic>coming out</Txt>
      <Shelf x={shX} y={shY} items={[{v: 3}, {v: 1}, {v: 2}]} w={96} gap={26} />
      {S.on('4.00s') ? <LoanSlip x={shX + 10} y={shY + 22} w={372} o={S.lin('4.00s', 10)} tear={S.ease('22.88s', 20)} /> : null}
      {S.on('21.60s') ? <Trolley x={tx} y={970} vals={[1, 2, 3]} /> : null}
      <Illus x={1580} y={520} t="for example" at="21.60s" />
      {S.on('27.20s') ? <Svg><line x1={600} y1={560} x2={660} y2={560} stroke={C.violet} strokeWidth={3} opacity={S.lin('27.20s', 8)} /></Svg> : null}
      <Txt x={672} y={540} at="27.20s" s={30} w={700} c={C.violet}>current value</Txt>
      {S.on('28.56s') ? <Svg><path d={`M${1210},${670} L${1210},${610} L${1290},${610}`} fill="none" stroke={C.violet} strokeWidth={3} opacity={S.lin('28.56s', 8)} /></Svg> : null}
      <Txt x={1300} y={590} at="28.56s" s={30} w={700} c={C.violet}>final value</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S2-3
export const F07: React.FC = () => {
  const S = useS();
  const X = 100, Y = 240, s = 34;
  const L0 = ENS1[0], L1 = ENS1[1];
  const seg0 = [col(L0, '#[ensures('), col(L0, 'forall<i, j>'), col(L0, '0 <= i'), col(L0, 'i < j'), col(L0, 'j < v@.len()'), col(L1, '==>')];
  const seg1 = [col(L1, '(^v)@[i]'), col(L1, '<='), col(L1, '(^v)@[j]')];
  const keys0 = ['s1', '3.76s', '6.24s', '8.36s', '10.40s', '13.12s'];
  let line = 0, a = seg0[0].a, b = seg0[0].b;
  const onL1 = S.on('13.12s');
  if (!onL1) {
    a = track(S, seg0[0].a, keys0.slice(1, 5).map((k, i) => [k, seg0[i + 1].a] as [string, number]), 10);
    b = track(S, seg0[0].b, keys0.slice(1, 5).map((k, i) => [k, seg0[i + 1].b] as [string, number]), 10);
  } else {
    line = 1;
    const ks = ['s2', '15.04s', '18.16s', '19.76s'];
    const tg = [seg0[5], seg1[0], seg1[0], seg1[1], seg1[2]];
    a = track(S, tg[0].a, [[ks[1], tg[2].a], [ks[2], tg[3].a], [ks[3], tg[4].a]], 10);
    b = track(S, tg[0].b, [[ks[1], tg[2].b], [ks[2], tg[3].b], [ks[3], tg[4].b]], 10);
  }
  const so = S.on('s1') ? S.lin('s1', 10) * (1 - S.lin('20.80s', 10)) : 0;
  const rt = railText(X, Y, s);
  const imp = seg0[5];
  // the final shelf and the i, j pegs
  const SX = 700, SY = 930, W = 130, G = 60;
  const vals = [1, 2, 3];
  const pairs: [number, number, string][] = [[0, 2, '20.80s'], [0, 1, '21.92s'], [1, 2, '22.56s']];
  const pegI = track(S, 0, [['22.56s', 1]], 12), pegJ = track(S, 2, [['21.92s', 1], ['22.56s', 2]], 12);
  const all = S.on('25.32s');
  const cx = (i: number) => slotX(SX, i, W, G) + W / 2;
  const top = (i: number) => SY - hv(vals[i]) - 8;
  return (
    <>
      <H color={C.violet}>In order</H>
      <RailCard x={X} y={Y} w={1720} s={s} rails={[{lines: ENS1, fill: '0.60s', strip: {line, a, b, o: so}, tab: '1 · in order', tabAt: '25.32s'}]} />
      <Txt x={rt.tx + imp.a * rt.cw - 20} y={rt.ty + 2 * rt.lh + 30} at="13.12s" s={32} w={700} c={C.gold} italic out="s2">implies</Txt>
      {S.on('s2') ? (
        <div style={{opacity: S.lin('s2', 12)}}>
          <Shelf x={SX} y={SY} w={W} gap={G} items={vals.map(v => ({v}))} />
          <Txt x={SX - 230} y={SY - 60} s={30} w={600} c={C.dim} italic>final slice</Txt>
        </div>
      ) : null}
      {S.on('20.80s') ? (
        <>
          <Svg>
            {pairs.map(([i, j, k], n) => {
              const cur = n === 2 ? S.on('22.56s') : n === 1 ? S.on('21.92s') && !S.on('22.56s') : !S.on('21.92s');
              const p = S.ease(k, 12);
              return <LeArc key={n} x1={cx(i) + 10} y={top(i)} x2={cx(j) - 10} y2={top(j)} p={p} o={all || cur ? 1 : 0.3} h={40 + (j - i) * 30} />;
            })}
          </Svg>
          {[['i', pegI], ['j', pegJ]].map(([t, p]) => (
            <div key={t as string} style={{position: 'absolute', left: cx(p as number) - 24 + (t === 'i' ? -26 : 26), top: SY + 26 - (1 - S.ease('20.80s', 12)) * 60, width: 48, opacity: S.lin('20.80s', 8)}}>
              <svg width={48} height={30}><polygon points="24,0 44,30 4,30" fill={C.gold} /></svg>
              <div style={{textAlign: 'center', ...txt(32, 800, C.gold, true)}}>{t}</div>
            </div>
          ))}
        </>
      ) : null}
      <Txt x={1380} y={SY - 140} at="23.12s" s={32} w={600} c={C.text} width={460}>the earlier element is no bigger</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S2-4 (pause)
const Straightedge: React.FC<{x: number; y: number; w: number; p: number}> = ({x, y, w, p}) => (
  <div style={{position: 'absolute', left: x, top: y - 22 - (1 - p) * 90, width: w, height: 20, opacity: clamp01(p * 2), borderRadius: 3, background: 'linear-gradient(180deg, #e8e1cf, #b9ae96)', boxShadow: '0 6px 12px rgba(0,0,0,0.5)'}}>
    {Array.from({length: Math.floor(w / 24)}, (_, i) => <div key={i} style={{position: 'absolute', left: 8 + i * 24, top: 0, width: 2, height: i % 4 === 0 ? 12 : 7, background: '#6b5f45'}} />)}
  </div>
);

export const F08: React.FC = () => {
  const S = useS();
  const AX = 120, BX = 1000, Y = 900, W = 110, G = 36;
  const ul = S.lin('5.80s', 10);
  const se1 = S.ease('14.37s', 16), se2 = S.ease('16.93s', 16, 8);
  const red = S.on('19.25s') ? S.sp('19.25s') : 0;
  return (
    <>
      <H color={C.gold}>Pause: is in order enough?</H>
      <QCard x={100} y={240} w={1380} at="0.64s">Is that promise enough on its own? What wrong function <span style={{borderBottom: `4px solid ${rgba(C.gold, ul)}`}}>keeps</span> it?</QCard>
      <RailCard x={100} y={450} w={1180} s={24} at="0.64s" rails={[{lines: ENS1, tab: '1 · in order'}]} />
      <Ring x={1760} y={160} />
      {S.on('12.61s') ? (
        <div style={{opacity: S.lin('12.61s', 10)}}>
          <Shelf x={AX} y={Y} w={W} gap={G} items={[{v: 0}, {v: 0}, {v: 0}]} />
          <Txt x={AX} y={Y - 200} s={32} w={600} c={C.text}>writes zero everywhere</Txt>
        </div>
      ) : null}
      {se1 > 0 ? <Straightedge x={AX + 10} y={Y - hv(0)} w={3 * (W + G) + G - 20} p={se1} /> : null}
      <Txt x={AX + 3 * (W + G) + G + 24} y={Y - 80} at="14.37s" s={34} w={700} c={C.green}>in order ✓</Txt>
      {S.on('16.93s') ? (
        <div style={{opacity: S.lin('16.93s', 10)}}>
          <Shelf x={BX} y={Y} w={W} gap={G} slots={5} items={[{v: 3}, {v: 3}, {v: 3}]} />
          <Txt x={BX} y={Y - 280} s={32} w={600} c={C.text}>copies the first element everywhere</Txt>
        </div>
      ) : null}
      {se2 > 0 ? <Straightedge x={BX + 10} y={Y - hv(3)} w={3 * (W + G) + G - 20} p={se2} /> : null}
      <Txt x={BX + 3 * (W + G) + G + 24} y={Y - hv(3) - 60} at="17.33s" s={34} w={700} c={C.green}>in order ✓</Txt>
      {S.on('23.29s') ? [1, 2].map((v, i) => <Vol key={v} x={slotX(BX, 3 + i, W, G)} y={Y} w={W} v={v} dashed o={S.lin('23.29s', 10, i * 5)} />) : null}
      {red > 0 ? [AX, BX].map((x, i) => (
        <div key={i} style={{position: 'absolute', left: x + 20, top: Y + 26, transform: `scale(${0.7 + 0.3 * red})`, transformOrigin: 'left top', opacity: Math.min(1, red * 1.5), padding: '6px 18px', borderRadius: 8, background: rgba(C.red, 0.16), border: `3px solid ${C.red}`, ...txt(30, 800, C.red)}}>sorts nothing</div>
      )) : null}
      <Txt x={BX + 3 * (W + G) + G + 6} y={Y + 30} at="23.29s" s={28} w={600} c={C.dim} italic>where did 1 and 2 go?</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S2-5
export const F09: React.FC = () => {
  const S = useS();
  const IX = 100, OX = 520, Y = 820, W = 84, G = 22;
  const cheat = S.ease('21.92s', 14);
  const ins = [3, 1, 2], outs = [1, 2, 3];
  const inK: Record<number, string> = {3: '17.52s', 1: '18.24s', 2: '18.56s'};
  const outK: Record<number, string> = {1: '19.28s', 2: '19.68s', 3: '19.84s'};
  const lit = (k: string) => S.on(k) && !S.on(k, 14) ? 1 : 0;
  const CX = (i: number) => 900 + i * 230, CY = 560;
  const cardsOn = S.on('13.92s');
  const gone = S.on('26.56s');
  const zero = S.on('23.84s');
  return (
    <>
      <H color={C.violet}>Nothing lost</H>
      <RailCard x={100} y={230} w={1500} s={26} rails={[
        {lines: ENS1, tab: '1 · in order', dim: '0.88s'},
        {lines: ENS2, at: '0.88s', hlCols: [{line: 0, ...col(ENS2[0], 'permutation_of'), at: '3.60s', until: 's1'}], tab: '2 · nothing lost', tabAt: '31.76s', lit: '31.76s', litC: C.violet},
      ]} />
      {S.on('s1') ? (
        <div style={{opacity: S.lin('s1', 12)}}>
          <Txt x={IX + 20} y={Y - 240} s={30} w={600} c={C.dim} italic>going in</Txt>
          <Shelf x={IX} y={Y} w={W} gap={G} items={ins.map(v => ({v, c: lit(inK[v]) ? C.gold : undefined, glow: lit(inK[v])}))} />
          <div style={{opacity: 1 - cheat}}>
            <Txt x={OX + 20} y={Y - 240} s={30} w={600} c={C.dim} italic>coming out</Txt>
            <Shelf x={OX} y={Y} w={W} gap={G} items={outs.map(v => ({v, c: lit(outK[v]) ? C.gold : undefined, glow: lit(outK[v])}))} />
          </div>
          {cheat > 0 ? (
            <div style={{opacity: cheat}}>
              <Txt x={OX + 20} y={Y - 240} s={30} w={600} c={C.red} italic>the cheating sort</Txt>
              <Shelf x={OX} y={Y} w={W} gap={G} items={[{v: 0}, {v: 0}, {v: 0}]} />
            </div>
          ) : null}
        </div>
      ) : null}
      <Txt x={IX + 60} y={Y + 26} at="13.12s" s={28} w={600} c={C.text}>3 volumes</Txt>
      <Txt x={OX + 60} y={Y + 26} at="13.12s" s={28} w={600} c={C.text}>3 volumes</Txt>
      {cardsOn ? [1, 2, 3].map((v, i) => {
        const nin = S.ease(inK[v], 10);
        const nout = gone ? 0 : S.ease(outK[v], 10);
        return <Tally key={v} x={CX(i)} y={CY} v={v} nin={nin} nout={nout} o={S.lin('13.92s', 10, i * 3)} glow={S.on('21.04s') && !S.on('s2') ? 0.8 : 0} edge={C.violet} />;
      }) : null}
      {zero ? <Tally x={CX(3)} y={CY} v={0} nin={0} nout={S.ease('23.84s', 8) + S.ease('24.84s', 8) + S.ease('25.04s', 8)} edge={gone ? C.red : C.violet} o={S.lin('23.84s', 8)} glow={gone ? 0.8 : 0} /> : null}
      <Txt x={CX(0)} y={CY + 180} at="21.04s" s={32} w={700} c={C.green} out="s2">one of each, in and out</Txt>
      <Txt x={CX(0)} y={CY + 180} at="26.56s" s={32} w={700} c={C.red}>0: three out, none in</Txt>
      <Illus x={CX(0)} y={CY - 56} at="13.92s" />
    </>
  );
};

// ---------------------------------------------------------------- S2-6
export const F10: React.FC = () => {
  const S = useS();
  const PBX = 1500, PBY = 230;
  // the loop box and the outgoing shelf
  const LY = 930;
  const fill = S.on('22.20s');
  const t = S.f - S.at('22.20s');
  const settle = S.ease('25.68s', 14);
  const oscX = 34 * Math.sin(t * 0.16) * Math.min(1, t / 8), oscY = 9 * Math.sin(t * 0.11 + 1);
  const sx = lerp(oscX, 22, settle), sy = lerp(oscY, 6, settle);
  const fz = settle > 0.5 ? S.at('25.68s') : S.f;
  const digit = (i: number) => settle > 0.5 ? '?' : String(Math.floor((Math.sin(i * 7.3 + Math.floor(fz / 3) * 1.7) * 0.5 + 0.5) * 10));
  const heights = (i: number) => hv(1 + ((i * 3 + Math.floor(fz / 4)) % 4), 30);
  return (
    <>
      <H color={C.red}>Compiles, but no proof yet</H>
      <Term x={100} y={240} w={880} s={28} title="terminal · sketch" rows={[
        {t: 'cargo creusot --only=coma', cmd: true, at: '2.08s'},
        {t: 'contract checked, no proof attempted', c: C.green, at: '6.08s'},
        {t: 'cargo creusot', cmd: true, at: '9.32s'},
        {t: 'postconditions not proved', c: C.red, at: '13.52s'},
      ]} />
      <ProverBox x={PBX} y={PBY} at="9.32s" />
      {S.on('9.32s') ? ['1 · in order', '2 · nothing lost'].map((t, i) => {
        const go = S.ease('9.32s', 18, i * 5), back = S.ease('10.96s', 16, i * 4);
        const x = back > 0 ? lerp(PBX + 30, 1110, back) : lerp(1040, PBX + 30, go);
        const y = back > 0 ? lerp(PBY + 60, 300 + i * 80, back) : lerp(300 + i * 80, PBY + 60, go);
        const o = back > 0 ? clamp01(back * 3) : 1 - clamp01((go - 0.75) / 0.25);
        return <Slip key={i} x={x} y={y} t={t} s={26} o={o} corner={{at: '10.96s', c: C.red}} />;
      }) : null}
      {/* the loop as a closed box between the shelves */}
      {S.on('15.52s') ? (
        <div style={{opacity: S.lin('15.52s', 12)}}>
          <Shelf x={100} y={LY} w={90} gap={24} items={[{v: 3}, {v: 1}, {v: 2}]} k={30} />
          <Txt x={110} y={LY - 230} s={28} w={600} c={C.dim} italic>going in</Txt>
          <div style={{position: 'absolute', left: 560, top: LY - 210, width: 420, height: 210, borderRadius: 18, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
            <div style={{position: 'absolute', left: 24, top: 18, ...txt(34, 700, '#e9ecf2', true)}}><span style={{color: '#d6a8e8'}}>while</span> n &lt; v.len()</div>
            <div style={{position: 'absolute', left: 24, top: 80, right: 24, height: 100, borderRadius: 10, background: '#23272f', border: `2px dashed ${rgba(C.slate, 0.7)}`}} />
          </div>
          <div style={{position: 'absolute', left: 1080, top: LY, width: 3 * 114 + 24, height: 14, borderRadius: 4, background: 'linear-gradient(180deg, #8a6f52, #6e573f)'}} />
        </div>
      ) : null}
      {S.on('17.36s') ? (
        <>
          <Svg><line x1={PBX + 130} y1={PBY + 290} x2={980} y2={LY - 130} stroke={C.slate} strokeWidth={3} strokeDasharray="10 10" opacity={S.lin('17.36s', 10)} /></Svg>
          <Txt x={1200} y={LY - 400} at="17.36s" s={28} w={600} c={C.slate} italic>no pass-by-pass simulation</Txt>
        </>
      ) : null}
      {fill ? (
        <Fx x={1060} y={LY - 330} w={420} h={340} effects={[skew({x: sx, y: sy, origin: [0.5, 1]})]}>
          {[0, 1, 2].map(i => <Vol key={i} x={44 + i * 114} y={330} w={90} v={0} h={heights(i)} label={digit(i)} o={S.lin('22.20s', 8)} />)}
        </Fx>
      ) : null}
      <Txt x={1080} y={LY + 30} at="25.68s" s={28} w={600} c={C.text} width={760}>after the loop: anything, as far as the provers know</Txt>
      {S.on('28.00s') ? (
        <div style={{position: 'absolute', left: 580, top: LY - 290, opacity: S.lin('28.00s', 10), display: 'flex', alignItems: 'center', gap: 12, padding: '8px 18px', borderRadius: 10, border: `2.5px dashed ${C.violet}`, background: rgba(C.violet, 0.1)}}>
          <LoopGlyph s={30} /><span style={{...txt(30, 700, C.violet)}}>invariant?</span>
        </div>
      ) : null}
    </>
  );
};
