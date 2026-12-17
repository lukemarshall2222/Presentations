// Scenes for section 1: What to carry in (S1-1, the four-tile refresher).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow} from '../kit';
import {CodeCard, Stamp} from '../kani';
import {Illus} from '../fx';
import {Cloud, Mono, HARNESS, mix} from '../motifs';

const TILES = [
  {x: 70, y: 150, w: 1010, h: 420, t: 'a test with every input', k: 's1', n: 's2'},
  {x: 1100, y: 150, w: 750, h: 420, t: 'assumptions narrow the cloud', k: 's2', n: 's3'},
  {x: 70, y: 590, w: 1010, h: 410, t: 'reading a result', k: 's3', n: 's4'},
  {x: 1100, y: 590, w: 750, h: 410, t: 'proofs are bounded', k: 's4', n: 99999},
];

export const F03: React.FC = () => {
  const S = useS();
  const bright = (i: number) => {
    const t = TILES[i];
    if (!S.on(t.k)) return 0.4;
    const n = typeof t.n === 'number' ? t.n : S.at(t.n);
    return S.f < n ? 0.4 + 0.6 * S.lin(t.k, 10) : 1 - 0.6 * S.lin(n, 10);
  };
  const frame = S.ease('0.72s', 24);
  const count = S.on('12.56s') ? Math.round(4294967296 * S.ease('12.56s', 28)) : 0;
  // tile 2: number line
  const NL = {x: 1140, y: 500, w: 660};
  const fenceX = NL.x + 0.24 * NL.w;
  const grey = S.on('21.84s') ? S.lin('21.84s', 10) : 0;
  const fall = S.on('22.84s') ? S.ease('22.84s', 20) : 0;
  // tile 4: copied loop bodies
  const BX = 1130, BW = 96, BG = 14, BY = 700;
  const nCopies = S.on('34.76s') ? Math.min(4, Math.floor((S.f - S.at('34.76s')) / 7) + 1) : 0;
  const markX = BX + 5 * (BW + BG) - BG / 2;
  return (
    <>
      {/* tile frames */}
      <Svg>
        {TILES.map((t, i) => {
          const per = 2 * (t.w + t.h);
          return <rect key={i} x={t.x} y={t.y} width={t.w} height={t.h} rx={22} fill={rgba(C.panel, 0.55 * frame * bright(i))} stroke={rgba(C.slate, 0.25 + 0.55 * bright(i))} strokeWidth={3} strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - frame)} />;
        })}
      </Svg>
      {TILES.map((t, i) => (
        <div key={i} style={{position: 'absolute', left: t.x + 26, top: t.y + 16, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, opacity: frame * bright(i)}}>{t.t}</div>
      ))}

      {/* tile 1: a test with every input */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: bright(0)}}>
        <CodeCard x={100} y={220} w={560} s={26} at="s1" gut lines={[
          {t: HARNESS[0], m: 'h'}, {t: HARNESS[1], m: 'h'}, {t: HARNESS[2], m: 'h'}, {t: HARNESS[3], m: 'h'}, {t: HARNESS[4], m: 'h'},
        ]} marks={[{at: '6.40s', line: 3, a: 17, b: 28, c: C.violet}]} />
        <Svg>
          <Cloud x={720} y={230} w={320} h={110} n={70} seed="t1" p={S.on('6.40s') ? S.ease('6.40s', 24) : 0} />
          <Arrow x1={880} y1={350} x2={880} y2={405} at="6.40s" d={16} color={C.violet} w={5} />
        </Svg>
        <In at="6.40s" d={10} x={740} y={415} w={280} h={64} from="pop">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.blue}}>estimate_size</div>
        </In>
        {S.on('12.56s') ? <div style={{position: 'absolute', left: 690, top: 498, width: 380, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.violet}}>{count.toLocaleString('en-US')}<span style={{fontFamily: FONT, fontSize: 26, color: C.dim}}> values</span></div> : null}
      </div>

      {/* tile 2: assumptions narrow the cloud */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: bright(1)}}>
        <CodeCard x={1130} y={220} w={620} s={24} at="s2" lines={[
          'let x: u32 = kani::any();',
          {t: 'kani::assume(x < 4096);', at: '17.48s'},
          'estimate_size(x);',
        ]} />
        <Svg>
          {S.on('s2') ? <>
            <Cloud x={NL.x + 6} y={NL.y - 70} w={NL.w - 12} h={52} n={80} seed="t2" p={S.ease('s2', 20)} cut={0.24} cutP={grey} drop={fall} r={5} />
            <line x1={NL.x} y1={NL.y} x2={NL.x + NL.w} y2={NL.y} stroke={C.line} strokeWidth={4} opacity={S.lin('s2', 10)} />
            <text x={NL.x} y={NL.y + 38} fill={C.dim} fontFamily={MONO} fontSize={24} opacity={S.lin('s2', 10)}>0</text>
            <text x={NL.x + NL.w} y={NL.y + 38} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end" opacity={S.lin('s2', 10) * (1 - fall)}>u32::MAX</text>
          </> : null}
          {S.on('21.84s') ? <>
            <line x1={fenceX} y1={NL.y - 90 * S.ease('21.84s', 10)} x2={fenceX} y2={NL.y + 14} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
            <text x={fenceX} y={NL.y + 38} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">4096</text>
          </> : null}
        </Svg>
        <In at="22.84s" d={14} x={fenceX + 40} y={NL.y + 14} from="fade"><T s={26} w={700} c={C.dim}>never checked</T></In>
      </div>

      {/* tile 3: reading a result */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: bright(2)}}>
        {S.on('25.32s') ? ['Check 1: estimate_size.assertion.1', '         - Status: FAILURE', '         - Description: "Oh no, a failing corner case!"'].map((l, i) => (
          <Mono key={i} x={110} y={660 + i * 38} s={26} c={i === 1 ? C.red : '#c9ced8'} w={i === 1 ? 700 : 500} style={{opacity: S.lin('25.32s', 8, i * 4)}}>{l}</Mono>
        )) : null}
        <Stamp x={110} y={830} ok={false} at="31.36s" s={34} />
        {S.on('31.36s') ? <Mono x={110} y={930} s={24} c={C.text} w={700} style={{opacity: S.lin('31.36s', 10, 6)}}>Complete - 0 successfully verified harnesses, 1 failures, 1 total.</Mono> : null}
      </div>

      {/* tile 4: proofs are bounded */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: bright(3)}}>
        {S.on('s4') ? <Illus x={1620} y={950} /> : null}
        {[0, 1, 2, 3, 4].map(i => {
          const show = i === 0 ? (S.on('s4') ? S.lin('s4', 10) : 0) : nCopies >= i ? S.lin('34.76s', 6, (i - 1) * 7) : 0;
          if (show <= 0) return null;
          return (
            <div key={i} style={{position: 'absolute', left: BX + i * (BW + BG), top: BY, width: BW, height: 90, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), opacity: show, transform: `translateX(${(1 - show) * -30}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.blue, textAlign: 'center', lineHeight: 1.1}}>{i === 0 ? 'loop body' : `copy ${i}`}</div>
          );
        })}
        {S.on('36.08s') ? (
          <>
            <div style={{position: 'absolute', left: markX - 4, top: BY - 30 + (1 - S.ease('36.08s', 10)) * -30, width: 8, height: 150, borderRadius: 4, background: C.gold, opacity: S.lin('36.08s', 8)}} />
            <div style={{position: 'absolute', left: markX - 80, top: BY - 72, width: 160, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.gold, opacity: S.lin('36.08s', 8)}}>bound</div>
          </>
        ) : null}
        {S.on('38.32s') ? <div style={{position: 'absolute', left: markX + 12, top: BY, width: BW, height: 90, boxSizing: 'border-box', borderRadius: 12, border: `3px dashed ${rgba(C.dim, 0.7)}`, opacity: S.lin('38.32s', 10), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, color: C.dim}}>?</div> : null}
        <In at="40.40s" x={markX - 300} y={BY + 140} w={420} from="down">
          <div style={{display: 'inline-block', padding: '8px 18px', borderRadius: 10, border: `3px solid ${C.red}`, background: rgba(C.red, 0.12), fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.red}}>unwinding assertion ✗</div>
        </In>
      </div>
    </>
  );
};
void mix;
