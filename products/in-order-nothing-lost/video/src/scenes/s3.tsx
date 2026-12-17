// Scenes for section 3: The loop invariant (S3-1 … S3-7)
import React from 'react';
import {mirror} from '@remotion/effects/mirror';
import {halftone} from '@remotion/effects/halftone';
import {C, MONO, rgba, useS, H, Svg, Ring, Arrow} from '../kit';
import {CodeCard, Term, CBMC, Mark} from '../creusot';
import {Fx, Illus} from '../fx';
import {ProverBox, Shelf, Vol, hv, slotX, track, runSwaps, lerp, clamp01, bell, txt, Txt, RailCard, Rail, Tally, LoanSlip, QCard, Slip, LoopGlyph, PrintImg, Ribbon, Fan} from '../motifs';

const ENS1 = ['#[ensures(forall<i, j> 0 <= i && i < j && j < v@.len()', '          ==> (^v)@[i] <= (^v)@[j])]'];
const ENS2 = ['#[ensures((^v)@.permutation_of(v@))]'];
const INV1 = ['#[invariant(forall<i, j> 0 <= i && i < j && j < n@', '            ==> v@[i] <= v@[j])]'];
const INV2 = ['#[invariant(v@.permutation_of((**old_v)@))]'];
const NEVER = 999999;
const col = (ln: string, part: string, from = 0) => { const a = ln.indexOf(part, from); return {a, b: a + part.length}; };

// ---------------------------------------------------------------- S3-1
export const F11: React.FC = () => {
  const S = useS();
  const CX = 980, CY = 660, R = 210;
  const TX = CX, TY = CY - R;
  const ringP = S.ease('5.64s', 24);
  const bmIn = S.on('1.28s') ? S.sp('1.28s') : 0;
  const clip = S.ease('5.64s', 20, 8);
  const bmX = lerp(CX, TX, clip), bmY = lerp(CY - 80, TY - 8, clip);
  const pt = (a: number, r = R) => [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  const a0 = -Math.PI / 2;
  const main = S.on('13.84s') ? S.lin('13.84s', S.at('20.64s') - S.at('13.84s')) : 0;
  const copies = S.on('15.72s') ? S.lin('15.72s', S.at('20.64s') - S.at('15.72s')) : 0;
  const passing = S.on('13.84s');
  const exitP = S.ease('22.88s', 18);
  const slide = S.ease('24.56s', 22);
  const AX = 1430, AY = 380;
  const bright = S.ease('32.56s', 14);
  return (
    <>
      <H color={C.violet}>What an invariant is</H>
      <Svg>
        {ringP > 0 ? <circle cx={CX} cy={CY} r={R} fill="none" stroke={C.slate} strokeWidth={8} strokeDasharray={`${2 * Math.PI * R} ${2 * Math.PI * R}`} strokeDashoffset={2 * Math.PI * R * (1 - ringP)} transform={`rotate(-90 ${CX} ${CY})`} opacity={0.8} /> : null}
        {ringP > 0 ? <circle cx={TX} cy={TY} r={18} fill={C.bg} stroke={C.gold} strokeWidth={6} opacity={ringP} /> : null}
        {/* arrow in from before the loop */}
        <Arrow x1={480} y1={455} x2={TX - 28} y2={TY} at="10.40s" color={C.text} w={4} bend={-40} />
        {/* the exit arrow */}
        {exitP > 0 ? <Arrow x1={TX + 28} y1={TY} x2={AX - 10} y2={AY + 70} at="22.88s" color={C.text} w={4} bend={-40} /> : null}
        {/* faint copies: several states, each with its bookmark */}
        {copies > 0 ? [-60, -30, 30, 60].map((dr, i) => {
          const [x, y] = pt(a0 + 0.25 + copies * (2 * Math.PI - 0.25), R + dr);
          return <circle key={i} cx={x} cy={y} r={12} fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={2} opacity={0.6} />;
        }) : null}
        {passing ? (() => { const [x, y] = pt(a0 + main * 2 * Math.PI); return <circle cx={x} cy={y} r={16} fill={C.violet} stroke="#e0d6ff" strokeWidth={3} />; })() : null}
      </Svg>
      <Txt x={TX} width={500} center y={TY - 76} at="5.64s" s={30} w={700} c={C.gold}>test the condition</Txt>
      <Txt x={CX} width={300} center y={CY - 30} at="13.84s" s={30} w={600} c={C.dim} italic>one pass of the body</Txt>
      <Txt x={CX + 150} y={TY + 40} at="15.72s" s={28} w={600} c={C.violet} italic>condition true</Txt>
      {/* bookmark: big at first, then clipped to the test point; rides the dot on a pass */}
      {bmIn > 0 && !passing ? <Ribbon x={bmX} y={bmY} s={1.3 - 0.5 * clip} o={Math.min(1, bmIn * 1.5)} label={clip < 0.5} /> : null}
      {passing && main < 1 ? (() => { const [x, y] = pt(a0 + main * 2 * Math.PI); return <Ribbon x={x + 22} y={y - 30} s={0.6} />; })() : null}
      {copies > 0 && copies < 1 ? [-60, -30, 30, 60].map((dr, i) => { const [x, y] = pt(a0 + 0.25 + copies * (2 * Math.PI - 0.25), R + dr); return <Ribbon key={i} x={x + 16} y={y - 22} s={0.4} o={0.55} />; }) : null}
      {main >= 1 && slide <= 0 ? <Ribbon x={TX} y={TY - 8} s={0.8} /> : null}
      {/* before the loop */}
      <div style={{position: 'absolute', left: 140, top: 400, width: 340, height: 110, opacity: S.lin('10.40s', 10), borderRadius: 14, border: `3px solid ${C.line}`, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text)}}>before the loop</div>
      <Mark x={650} y={360} kind="ok" at="11.52s" s={56} />
      <Txt x={500} y={540} at="11.52s" s={32} w={700} c={C.green}>1 · holds on entry</Txt>
      <Txt x={CX} width={600} center y={CY + R + 40} at="20.64s" s={32} w={700} c={C.green}>2 · each pass keeps it</Txt>
      {/* after the loop */}
      {exitP > 0 ? (
        <div style={{position: 'absolute', left: AX, top: AY, width: 400, height: 260, opacity: exitP, boxSizing: 'border-box', borderRadius: 16, border: `${3 + 2 * bright}px solid ${bright ? C.gold : C.line}`, background: C.panel, boxShadow: bright ? `0 0 ${30 * bright}px ${rgba(C.gold, 0.4 * bright)}` : undefined}}>
          <div style={{position: 'absolute', left: 22, top: 14, ...txt(32, 700, C.text)}}>after the loop</div>
          {S.on('24.56s') ? <div style={{position: 'absolute', left: 22, top: 80, display: 'flex', alignItems: 'center', gap: 10, opacity: slide}}><LoopGlyph s={30} /><span style={{...txt(30, 700, C.violet)}}>the invariant</span></div> : null}
          {S.on('27.60s') ? <div style={{position: 'absolute', left: 22, top: 140, opacity: S.lin('27.60s', 10), ...txt(30, 700, C.text)}}>+ the condition is false</div> : null}
        </div>
      ) : null}
      {slide > 0 && slide < 1 ? <Ribbon x={lerp(TX + 20, AX + 40, slide)} y={lerp(TY - 8, AY + 74, slide)} s={0.8} /> : null}
      <Txt x={AX} y={AY + 280} at="32.56s" s={28} w={600} c={C.dim} italic width={400}>all the provers know about the loop</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S3-2
export const F12: React.FC = () => {
  const S = useS();
  const MX = 80, MY = 220, MW = 1160, MH = 500;
  const ens = (lit: boolean): Rail[] => [
    {lines: ENS1, tab: '1 · in order', hlCols: lit ? [{line: 1, ...col(ENS1[1], '(^v)@'), at: '10.72s', until: '14.84s', c: C.violet}, {line: 0, ...col(ENS1[0], 'v@.len()'), at: '14.84s', c: C.gold}] : []},
    {lines: ENS2, tab: '2 · nothing lost'},
  ];
  const w0 = S.at('2.72s'), w1 = w0 + 60;
  const inWin = S.f >= w0 && S.f < w1;
  const env = clamp01((S.f - w0) / 8) * clamp01((w1 - S.f) / 14);
  const invAt = w0 + 46;
  const book = S.on('21.88s') ? S.ease('21.88s', 16) : 0;
  const SX = 1270, SY = 900, W = 110, G = 40;
  const b4 = S.lin('23.52s', 10), dimN = S.lin('26.00s', 10);
  return (
    <>
      <H color={C.violet}>In order, so far</H>
      <RailCard x={MX + 20} y={MY + 10} w={1100} s={26} rails={ens(true)} />
      {inWin ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: env}}>
          <Svg><line x1={MX} y1={MY + MH / 2} x2={MX + MW} y2={MY + MH / 2} stroke={rgba(C.text, 0.35)} strokeWidth={2} strokeDasharray="8 8" /></Svg>
          <Fx x={MX} y={MY} w={MW} h={MH} style={{opacity: 0.75}} effects={[mirror({direction: 'vertical', position: 0.5, invert: true})]}>
            <RailCard x={20} y={10} w={1100} s={26} rails={ens(false)} pin={false} />
          </Fx>
        </div>
      ) : null}
      <RailCard x={MX + 20} y={490} w={1100} s={26} at={invAt} pin={false} rails={[
        {lines: INV1, loop: true, fill: '4.88s', empty: '#[invariant(…)]', hlCols: [{line: 1, ...col(INV1[1], 'v@'), at: '10.72s', until: '14.84s', c: C.violet}, {line: 0, ...col(INV1[0], 'n@'), at: '14.84s', c: C.gold}]},
        {loop: true, fill: NEVER, empty: '#[invariant(…)]', dim: '7.28s'},
      ]} />
      <CodeCard x={MX + 20} y={720} w={560} s={28} at={invAt} d={6} gut lines={[{t: 'while n < v.len() {', m: 'c'}]} />
      <Txt x={MX + 620} y={735} at="s1" s={30} w={600} c={C.dim} italic out="s2">same formula, j stops at n</Txt>
      {S.on('s2') ? (
        <div style={{opacity: S.lin('s2', 12)}}>
          <Shelf x={SX} y={SY} w={W} gap={G} items={[1, 3, 2].map((v, i) => ({v, c: i < 2 && b4 > 0 ? C.green : undefined, glow: i < 2 ? b4 * 0.7 : 0, o: i >= 2 ? 1 - 0.6 * dimN : 1}))} hat={2} bookend={2} bookO={book} />
        </div>
      ) : null}
      <Txt x={SX + 20} y={SY + 30} at="23.52s" s={30} w={700} c={C.green}>sorted so far</Txt>
      <Txt x={slotX(SX, 2, W, G) - 10} y={SY + 30} at="26.00s" s={30} w={700} c={C.dim}>not yet</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S3-3
export const F13: React.FC = () => {
  const S = useS();
  const SX = 1180, SY = 780, W = 110, G = 40;
  // the photograph: develops over the dashed shelf, then moves up beside the rail
  const PW = 460, PH = 330;
  const dev = S.lin('14.40s', 75);
  const devOn = S.on('14.40s') && dev < 1;
  const up = S.ease('18.84s', 22);
  const px = lerp(1200, 1180, up), py = lerp(430, 220, up), ps = lerp(1, 0.78, up);
  const shelfO = (S.on('8.16s') ? S.lin('8.16s', 10) : 0) * (1 - 0.7 * S.lin('14.40s', 20)) * (1 - S.lin('18.84s', 12));
  const dashO = S.on('11.12s') ? S.lin('11.12s', 10) * (1 - S.lin('14.40s', 40)) : 0;
  const sleeveIn = S.on('s2') ? S.ease('s2', 14) : 0;
  const sleeveOpen = S.ease('30.56s', 20);
  const part = (t: string, k: string, c: string) => {
    const on = S.on(k);
    return <span style={{color: on ? c : C.text, background: on ? rgba(c, 0.22 * S.lin(k, 8)) : undefined, borderRadius: 6}}>{t}</span>;
  };
  const passT = S.ease('21.04s', 30);
  return (
    <>
      <H color={C.teal}>A snapshot of the input</H>
      <RailCard x={100} y={230} w={1000} s={24} rails={[
        {lines: INV1, loop: true, dim: 0},
        {loop: true, lit: '2.08s', litC: C.gold, litOut: 's1', node: <div style={{fontFamily: MONO, fontSize: 24, lineHeight: '34px', whiteSpace: 'pre', color: C.text}}><span style={{color: C.dim}}>#[</span><span style={{color: C.violet, fontWeight: 700}}>invariant</span><span>(v@.permutation_of( </span><span style={{color: C.gold, fontWeight: 800}}>?</span><span> ))]</span></div>},
      ]} />
      <CodeCard x={100} y={460} w={820} s={28} at="2.08s" gut lines={[
        {t: 'let old_v = snapshot! { v };', m: 'h', at: '14.40s'},
        {t: 'let mut n = 0;', m: 'c'},
        {t: '#[invariant(…)]', m: 'k'},
        {t: 'while n < v.len() {', m: 'c'},
      ]} />
      {/* the shelf has already moved; the slice as it was hovers over it */}
      {shelfO > 0 ? <div style={{opacity: shelfO}}><Shelf x={SX} y={SY} w={W} gap={G} items={[{v: 1}, {v: 3}, {v: 2}]} hat={1} /></div> : null}
      {dashO > 0 ? [3, 1, 2].map((v, i) => <Vol key={i} x={slotX(SX, i, W, G) + 18} y={SY - 36} w={W} v={v} dashed o={dashO} c={rgba(C.teal, 0.9)} />) : null}
      <Txt x={SX} y={SY + 30} at="11.12s" s={28} w={600} c={C.teal} italic out="14.40s">the slice as it was</Txt>
      {S.on('14.40s') ? (
        <div style={{position: 'absolute', left: px, top: py, width: PW, height: PH, transform: `scale(${ps})`, transformOrigin: 'left top'}}>
          {devOn ? <div style={{position: 'absolute', inset: 0, background: '#0d1514', borderRadius: 6}} /> : null}
          {devOn ? (
            <Fx x={0} y={0} w={PW} h={PH} effects={[halftone({dotSize: 9, dotSpacing: 9, colorMode: 'solid', dotColor: '#7fd6c8', shape: 'circle', invert: true})]}>
              <div style={{position: 'absolute', inset: 0, background: '#0d1514'}} />
              <div style={{position: 'absolute', inset: 0, opacity: clamp01(dev * 1.6)}}><PrintImg w={PW} h={PH} /></div>
            </Fx>
          ) : null}
          <div style={{position: 'absolute', inset: 0, opacity: clamp01((dev - 0.7) / 0.3)}}><PrintImg w={PW} h={PH} /></div>
          {sleeveIn > 0 ? <div style={{position: 'absolute', left: -14, top: 60 + sleeveOpen * 320, width: PW + 28, height: PH - 40, opacity: sleeveIn * (1 - sleeveOpen), borderRadius: 10, background: rgba('#cfe9e4', 0.35), border: `3px solid ${rgba(C.teal, 0.8)}`}} /> : null}
        </div>
      ) : null}
      <Txt x={1200} y={780} at="14.40s" s={30} w={700} c={C.teal} out="18.84s">a snapshot: the slice before the loop</Txt>
      {/* the program reaches for it and passes through */}
      {S.on('21.04s') ? (
        <Svg>
          <line x1={920} y1={500} x2={lerp(920, 1760, passT)} y2={lerp(500, 300, passT)} stroke={C.blue} strokeWidth={5} strokeLinecap="round" strokeDasharray="14 10" opacity={1 - 0.5 * S.lin('23.20s', 10) - 0.5 * S.lin('s2', 10)} />
        </Svg>
      ) : null}
      <Txt x={1180} y={500} at="21.04s" s={30} w={700} c={C.blue} out="s2">the program reads nothing</Txt>
      {/* program memory */}
      {S.on('23.20s') ? (
        <div style={{position: 'absolute', left: 100, top: 720, width: 820, opacity: S.lin('23.20s', 10)}}>
          <div style={{...txt(28, 600, C.dim)}}>program memory</div>
          <div style={{position: 'relative', marginTop: 10, height: 54, borderRadius: 10, border: `2px solid ${C.line}`, overflow: 'hidden', display: 'flex'}}>
            <div style={{width: '72%', background: rgba(C.blue, 0.3), borderRight: `2px solid ${C.blue}`, ...txt(26, 700, C.blue, true), display: 'flex', alignItems: 'center', paddingLeft: 14}}>v</div>
            <div style={{width: '14%', background: rgba(C.blue, 0.2), ...txt(26, 700, C.blue, true), display: 'flex', alignItems: 'center', paddingLeft: 14}}>n</div>
            <div style={{width: 0, borderLeft: `4px solid ${C.teal}`}} />
          </div>
          <div style={{marginTop: 10, ...txt(28, 700, C.teal)}}><span style={{fontFamily: MONO}}>old_v</span>: zero width: no space, no work</div>
        </div>
      ) : null}
      {/* (**old_v)@, part by part */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: 1180, top: 500, opacity: S.lin('s2', 10), ...txt(56, 700, C.text, true)}}>
          {part('(', NEVER as any, C.teal)}{part('*', '30.56s', C.gold)}{part('*', '33.28s', C.gold)}{part('old_v', NEVER as any, C.teal)}{part(')', NEVER as any, C.teal)}{part('@', '36.48s', C.violet)}
        </div>
      ) : null}
      <Txt x={1180} y={600} at="30.56s" s={30} w={600} c={C.text}><span style={{color: C.gold, fontFamily: MONO}}>*</span> opens the snapshot</Txt>
      <Txt x={1180} y={650} at="33.28s" s={30} w={600} c={C.text}><span style={{color: C.gold, fontFamily: MONO}}>*</span> follows the borrow</Txt>
      <Txt x={1180} y={700} at="36.48s" s={30} w={600} c={C.text}><span style={{color: C.violet, fontFamily: MONO}}>@</span> gives the sequence: <span style={{color: C.violet, fontFamily: MONO}}>[3, 1, 2]</span></Txt>
      {S.on('33.28s') ? (
        <>
          <Svg><path d={`M1540,360 C1780,380 1790,700 1720,840`} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray="700" strokeDashoffset={700 * (1 - S.ease('33.28s', 16))} /></Svg>
          <LoanSlip x={1540} y={840} w={340} s={0.9} o={S.lin('33.28s', 10)} />
        </>
      ) : null}
      <Txt x={1180} y={800} at="37.72s" s={36} w={700} c={C.text}><span style={{fontFamily: MONO, color: C.teal}}>old_v@</span><span style={{color: C.dim, fontStyle: 'italic', fontSize: 30}}>  accepted too</span></Txt>
    </>
  );
};

// ---------------------------------------------------------------- S3-4
const SWAP = ['#[requires(i@ < self@.len())]', '#[requires(j@ < self@.len())]', '#[ensures((^self)@.exchange(self@, i@, j@))]', 'fn swap(&mut self, i: usize, j: usize);'];
export const F14: React.FC = () => {
  const S = useS();
  const out = S.on('26.00s') ? S.lin('26.00s', 12) : 0;
  const sw = runSwaps(S, 2, [{k: '19.40s', a: 0, b: 1}], 20, 130);
  const chain = (i: number) => S.ease('26.00s', 16, i * 8);
  const arcP = S.ease('26.00s', 24, 24);
  const CXs = [170, 770, 1370];
  const chainVals = [[3, 1, 2], [1, 3, 2], [1, 2, 3]];
  return (
    <>
      <H color={C.violet}>Nothing lost, so far</H>
      <RailCard x={100} y={230} w={1300} s={28} rails={[
        {lines: INV1, loop: true, dim: '1.60s'},
        {lines: INV2, loop: true, fill: '1.60s', empty: '#[invariant(…)]', hlCols: [{line: 0, ...col(INV2[0], '(**old_v)@'), at: '4.80s', c: C.teal, until: 's1'}]},
      ]} />
      {S.on('4.80s') ? <div style={{position: 'absolute', left: lerp(1700, 1450, S.ease('4.80s', 16)), top: 240, opacity: S.lin('4.80s', 10)}}><PrintImg w={260} h={190} /></div> : null}
      <div style={{opacity: 1 - out}}>
        {S.on('9.92s') ? (
          <div style={{position: 'absolute', left: 100, top: 480, opacity: S.lin('9.92s', 10), padding: '8px 20px', borderRadius: 10, background: '#111318', border: `2.5px solid ${C.blue}`, boxShadow: `0 0 18px ${rgba(C.blue, 0.4)}`, ...txt(30, 500, C.text, true)}}>v.swap(n - 1, n);</div>
        ) : null}
        <Txt x={480} y={488} at="9.92s" s={28} w={600} c={C.dim} italic>the only line that changes the slice</Txt>
        <CodeCard x={100} y={570} w={900} s={27} at="13.04s" gut title="creusot-std · slice::swap" lines={SWAP.map((t, i) => ({t, m: i < 3 ? 'k' as const : 'c' as const}))}
          hl={[{at: '15.60s', a: 1, b: 2, c: C.violet}, {at: '19.40s', a: 3, b: 3, c: C.violet}]} />
        {S.on('19.40s') ? <Shelf x={1120} y={760} w={100} gap={30} items={[3, 1].map((v, i) => ({v, s: sw.pos[i], lift: sw.lift[i]}))} /> : null}
        {S.on('23.76s') ? [1, 3].map((v, i) => <Tally key={v} x={1440 + i * 190} y={560} s={0.85} v={v} nin={1} nout={1} o={S.lin('23.76s', 10, i * 3)} />) : null}
        <Txt x={1440} y={720} at="23.76s" s={30} w={700} c={C.green} width={380}>an exchange is a permutation</Txt>
      </div>
      {S.on('26.00s') ? (
        <>
          {chainVals.map((vals, i) => (
            <div key={i} style={{opacity: chain(i)}}>
              <Shelf x={CXs[i]} y={920} w={86} gap={20} k={32} items={vals.map(v => ({v}))} />
            </div>
          ))}
          <Svg>
            {[0, 1].map(i => <Arrow key={i} x1={CXs[i] + 360} y1={860} x2={CXs[i + 1] - 40} y2={860} at="26.00s" d={(i + 1) * 8} color={C.violet} w={4} />)}
            {arcP > 0 ? <path d={`M${CXs[0] + 160},${700} Q${960},${430} ${CXs[2] + 160},${700}`} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray="1500" strokeDashoffset={1500 * (1 - arcP)} /> : null}
          </Svg>
          {[0, 1].map(i => <Txt key={i} x={CXs[i] + 360} y={800} at="26.00s" s={26} w={600} c={C.violet} italic>permutation</Txt>)}
          <Txt x={960} width={700} center y={500} at="31.04s" s={34} w={700} c={C.violet}>a permutation of the input</Txt>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-5
const FULL: {t: string; m: 'c' | 'h' | 'k'; at: string}[] = [
  {t: '#[ensures(forall<i, j> 0 <= i && i < j && j < v@.len()', m: 'k', at: '2.16s'},
  {t: '          ==> (^v)@[i] <= (^v)@[j])]', m: 'k', at: '2.16s'},
  {t: '#[ensures((^v)@.permutation_of(v@))]', m: 'k', at: '2.16s'},
  {t: 'pub fn gnome_sort(v: &mut [usize]) {', m: 'c', at: '0.88s'},
  {t: '    let old_v = snapshot! { v };', m: 'h', at: '4.00s'},
  {t: '    let mut n = 0;', m: 'c', at: '4.00s'},
  {t: '    #[invariant(forall<i, j> 0 <= i && i < j && j < n@', m: 'k', at: '5.52s'},
  {t: '                ==> v@[i] <= v@[j])]', m: 'k', at: '5.52s'},
  {t: '    #[invariant(v@.permutation_of((**old_v)@))]', m: 'k', at: '5.52s'},
  {t: '    while n < v.len() {', m: 'c', at: '7.84s'},
  {t: '        if n == 0 || v[n - 1] <= v[n] {', m: 'c', at: '7.84s'},
  {t: '            n += 1;', m: 'c', at: '7.84s'},
  {t: '        } else {', m: 'c', at: '7.84s'},
  {t: '            v.swap(n - 1, n);', m: 'c', at: '7.84s'},
  {t: '            n -= 1;', m: 'c', at: '7.84s'},
  {t: '        }', m: 'c', at: '7.84s'},
  {t: '    }', m: 'c', at: '7.84s'},
  {t: '}', m: 'c', at: '0.88s'},
];
export const F15: React.FC = () => {
  const S = useS();
  const X = 80, Y = 230, s = 22;
  const lh = s * 1.45, cw = s * 0.6, padL = s * 1.1;
  const lineTop = (i: number) => Y + 2 + s * 0.5 + i * lh;
  const IF = FULL[10].t;
  const left = col(IF, 'n == 0 ||'), right = col(IF, 'v[n - 1] <= v[n]');
  const dark = S.on('37.36s') && !S.on('41.68s') ? S.lin('37.36s', 8) : S.on('41.68s') ? 1 - S.lin('41.68s', 8) : 0;
  const shelfO = S.on('s1') ? S.lin('s1', 12) * (1 - S.lin('s2', 12)) : 0;
  const book = track(S, 3, [['11.28s', 4]], 16);
  const PBX = 1580, PBY = 700;
  const slips = ['v[n - 1]', 'v[n]', 'n -= 1'];
  return (
    <>
      <H color={C.violet}>The annotated loop</H>
      <CodeCard x={X} y={Y} w={840} s={s} at="0.88s" gut lines={FULL.map(l => ({t: l.t, m: l.m, c: l.m === 'k' ? C.violet : undefined, at: l.at === '0.88s' ? undefined : l.at}))}
        hl={[{at: 's1', a: 12, b: 12, c: C.blue, until: 's2'}]} />
      {/* n == 0 || lights; the right side goes dark while n = 0 */}
      {S.on('34.64s') ? <div style={{position: 'absolute', left: X + padL + left.a * cw - 4, top: lineTop(10) + 1, width: (left.b - left.a) * cw + 8, height: lh - 2, borderRadius: 6, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.18), opacity: S.lin('34.64s', 8)}} /> : null}
      {dark > 0 ? <div style={{position: 'absolute', left: X + padL + right.a * cw - 4, top: lineTop(10) + 1, width: (right.b - right.a) * cw + 8, height: lh - 2, borderRadius: 6, background: rgba('#05060a', 0.85 * dark)}} /> : null}
      {S.on('37.36s') ? (
        <div style={{position: 'absolute', left: 950, top: lineTop(10) - 8, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('37.36s', 8)}}>
          <div style={{padding: '4px 14px', borderRadius: 8, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.15), ...txt(30, 700, C.gold, true)}}>n = {S.on('41.68s') ? 1 : 0}</div>
          <div style={{...txt(30, 600, S.on('41.68s') ? C.green : C.dim), fontStyle: 'italic'}}>{S.on('41.68s') ? 'right side runs: n - 1 is safe' : 'right side not evaluated'}</div>
        </div>
      ) : null}
      {/* the fan of ≤ arcs */}
      {shelfO > 0 ? (
        <div style={{opacity: shelfO}}>
          <Fan x={1000} y={660} book={book} a45={S.ease('15.60s', 14)} chain={S.lin('21.36s', 20)} fan={S.ease('21.36s', 30, 14)} />
          <Txt x={1040} y={700} at="21.36s" s={34} w={700} c={C.violet} mono>1 ≤ 2 ≤ 4 ≤ 5</Txt>
          <Txt x={1460} y={700} at="21.36s" s={32} w={700} c={C.green} italic>transitivity</Txt>
          <Txt x={1040} y={760} at="11.28s" s={28} w={600} c={C.dim} italic>the prefix grows by one</Txt>
          <Illus x={1600} y={250} t="for example" at="s1" />
        </div>
      ) : null}
      {/* the bounds: three slips to the provers */}
      <ProverBox x={PBX} y={PBY} at="26.24s" w={260} h={180} />
      {S.on('26.24s') ? slips.map((t, i) => {
        const go = S.ease('26.24s', 22, 6 + i * 6);
        const back = i === 0 ? S.ease('41.68s', 14) : 0;
        const x = back > 0 ? lerp(PBX + 20, 1200, back) : lerp(940, PBX + 20, go);
        const y = back > 0 ? lerp(PBY + 60, 820, back) : lerp(470 + i * 70, PBY + 60, go);
        const o = back > 0 ? 1 : 1 - clamp01((go - 0.8) / 0.2);
        return o > 0 ? <Slip key={i} x={x} y={y} t={t} mono s={28} o={o} corner={i === 0 ? {at: '41.68s', c: C.green} : undefined} /> : null;
      }) : null}
      <Txt x={1100} y={PBY - 70} at="26.24s" s={30} w={600} c={C.text}>every index in range, n never below 0</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S3-6 (pause)
export const F16: React.FC = () => {
  const S = useS();
  const SX = 520, SY = 900, W = 110, G = 34;
  const vals = [1, 4, 6, 5, 2];
  const sw = runSwaps(S, 5, [{k: '1.88s', a: 2, b: 3}], 18, 120);
  const n = track(S, 3, [['3.04s', 2]], 14);
  const outl = S.on('6.88s');
  const br = S.ease('12.59s', 14);
  const trace = S.ease('24.75s', 18);
  const cx = (i: number) => slotX(SX, i, W, G);
  const glowBook = S.on('18.43s') ? bell(S.lin('18.43s', 30)) : 0;
  return (
    <>
      <H color={C.gold}>Pause: why is the prefix still sorted?</H>
      <QCard x={100} y={240} w={1380} at="0.32s">After a swap, n goes down by one. Why are the first n elements still in order?</QCard>
      <Ring x={1760} y={160} />
      {S.on('0.32s') ? (
        <div style={{opacity: S.lin('0.32s', 10)}}>
          <Shelf x={SX} y={SY} w={W} gap={G} k={30} items={vals.map((v, i) => ({v, s: sw.pos[i], lift: sw.lift[i], c: outl && i < 2 ? C.gold : undefined, glow: outl && i < 2 ? 0.6 + glowBook * 0 : 0}))} hat={n} hatO={1 - S.lin('12.59s', 10)} bookend={n} hatY={SY - 236 - 120} />
          <Illus x={SX + 760} y={SY - 60} t="for example" />
        </div>
      ) : null}
      {br > 0 ? (
        <Svg>
          <path d={`M${cx(2) + 6},${SY - 250} L${cx(2) + 6},${SY - 270} L${cx(3) + W - 6},${SY - 270} L${cx(3) + W - 6},${SY - 250}`} fill="none" stroke={C.gold} strokeWidth={5} opacity={br} />
          <text x={(cx(2) + cx(3) + W) / 2} y={SY - 286} textAnchor="middle" fill={C.gold} fontFamily="Figtree" fontWeight={700} fontSize={30} opacity={br}>the swap's reach</text>
        </Svg>
      ) : null}
      <Txt x={cx(2) + 12} y={SY + 28} at="14.03s" s={30} w={700} c={C.gold} mono>n - 1</Txt>
      <Txt x={cx(3) + 40} y={SY + 28} at="14.03s" s={30} w={700} c={C.gold} mono>n</Txt>
      <Txt x={SX} y={SY + 80} at="14.03s" s={26} w={500} c={C.dim} italic>(before the step back)</Txt>
      {glowBook > 0 ? <div style={{position: 'absolute', left: cx(2) - G / 2 - 30, top: SY - 150, width: 60, height: 150, borderRadius: 30, boxShadow: `0 0 ${40 * glowBook}px ${rgba(C.gold, 0.8 * glowBook)}`}} /> : null}
      {trace > 0 ? [1, 4].map((v, i) => <Vol key={i} x={cx(i)} y={SY} w={W} v={v} k={30} dashed c={rgba(C.gold, 0.9)} lift={(1 - trace) * 140} o={clamp01(trace * 2)} num={false} />) : null}
      <Txt x={SX - 400} y={SY - 140} at="24.75s" s={32} w={700} c={C.green} width={380}>unchanged: still in order</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S3-7
export const F17: React.FC = () => {
  const S = useS();
  const whole = S.on('10.92s');
  const inv1 = whole ? ['#[invariant(forall<i, j> 0 <= i && i < j && j < v@.len()', INV1[1]] : INV1;
  const SX = 1180, SY = 500, W = 110, G = 34;
  const glow = S.lin('10.92s', 14);
  const goals: {t: React.ReactNode; k: string}[] = [
    {t: <>in order <span style={{color: '#6b5f45'}}>(ensures 1)</span></>, k: '23.12s'},
    {t: <>nothing lost <span style={{color: '#6b5f45'}}>(ensures 2)</span></>, k: '23.12s'},
    {t: 'invariant on entry', k: '24.80s'},
    {t: 'invariant kept by each pass', k: '25.76s'},
    {t: <>index <span style={{fontFamily: MONO}}>v[n - 1]</span></>, k: '26.88s'},
    {t: <>index <span style={{fontFamily: MONO}}>v[n]</span></>, k: '26.88s'},
    {t: <><span style={{fontFamily: MONO}}>n -= 1</span> never below 0</>, k: '28.20s'},
  ];
  return (
    <>
      <H color={C.green}>After the loop</H>
      <RailCard x={100} y={225} w={1000} s={22} rails={[
        {lines: ENS1, tab: '1 · in order', lit: '17.52s', litC: C.green},
        {lines: ENS2, tab: '2 · nothing lost', lit: '12.88s', litC: C.violet},
      ]} />
      <RailCard x={100} y={420} w={1000} s={22} at="2.08s" title="after the loop" rails={[
        {lines: inv1, loop: true, hlCols: whole ? [{line: 0, ...col(inv1[0], 'v@.len()'), at: '10.92s', c: C.green}] : [], lit: '17.52s', litC: C.green},
        {lines: INV2, loop: true, lit: '12.88s', litC: C.violet},
        {lines: ['n >= v.len()'], at: '4.00s', c: C.gold},
      ]} />
      {S.on('6.32s') ? (
        <div style={{opacity: S.lin('6.32s', 10)}}>
          <Shelf x={SX} y={SY} w={W} gap={G} items={[1, 2, 3].map(v => ({v, c: glow > 0 ? C.green : undefined, glow: glow * 0.7}))} empty={3} slots={4} hat={3} bookend={3} bookO={S.lin('7.36s', 10)} />
        </div>
      ) : null}
      <Txt x={SX + 20} y={SY + 28} at="10.92s" s={30} w={700} c={C.green}>sorted: the whole slice</Txt>
      {S.on('s2') ? (
        <>
          <Term x={100} y={760} w={620} s={28} title="terminal · sketch" rows={[{t: 'cargo creusot', cmd: true, at: '19.28s'}]} />
          <ProverBox x={780} y={760} at="19.28s" w={280} h={180} />
          <div style={{position: 'absolute', left: 1100, top: 572, width: 720, height: 430, opacity: S.lin('19.28s', 10), borderRadius: 16, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.08)}}>
            <div style={{position: 'absolute', left: 20, top: 10, ...txt(26, 700, C.slate)}}>goals</div>
            <div style={{position: 'absolute', right: 16, top: 12}}><span style={{...txt(20, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px'}}>sketch</span></div>
            {goals.map((g, i) => S.on(g.k) ? <Slip key={i} x={20} y={52 + i * 53} w={560} s={24} t={g.t} o={S.lin(g.k, 8)} corner={{at: g.k as any, c: C.green}} /> : null)}
            {goals.map((g, i) => S.on(g.k) ? <div key={'m' + i} style={{position: 'absolute', left: 600, top: 50 + i * 53}}><Mark x={0} y={0} kind="ok" s={44} at={g.k} d={6} /></div> : null)}
          </div>
        </>
      ) : null}
    </>
  );
};
