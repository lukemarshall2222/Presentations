// Scenes for section 5: What the tick means (S5-1 if it returns, S5-2 pause: why not n?)
import React from 'react';
import {C, MONO, rgba, useS, H, Svg, Ring} from '../kit';
import {CodeCard, Mark} from '../creusot';
import {Illus} from '../fx';
import {lerp, clamp01, txt, Txt, Trolley, QCard, Trail, TrailAxes, LoopGlyph} from '../motifs';

// ---------------------------------------------------------------- S5-1
export const F21: React.FC = () => {
  const S = useS();
  const card = S.on('4.24s') ? S.sp('4.24s') : 0;
  const lift = S.ease('8.80s', 22);
  // the trolley: sets off on "forever", its path bends into a closed loop, circles until s2
  const LX = 640, LY = 640, LR = 75, TS = 0.45;
  const go = S.on('19.28s');
  const t0 = S.at('19.28s'), ts2 = S.at('s2');
  const fz = Math.min(S.f, ts2);
  const run = clamp01((fz - t0) / 14);
  const ang = fz > t0 + 14 ? (fz - t0 - 14) * 0.09 : 0;
  const startX = 200;
  const tx = go ? (run < 1 ? lerp(startX, LX, run) : LX + LR * Math.sin(ang)) : startX;
  const ty = go ? (run < 1 ? LY + LR : LY + LR * Math.cos(ang)) : LY + LR;
  const pathO = S.on('19.28s') ? S.lin('19.28s', 10) : 0;
  const bar = S.on('32.32s') ? Math.min(5, Math.floor((S.f - S.at('32.32s')) / 26) + 1) : 0;
  const ringA = S.on('32.32s') ? (S.f - S.at('32.32s')) * (360 / 26) : 0;
  return (
    <>
      <H color={C.green}>If it returns</H>
      <Mark x={100} y={232} kind="ok" at="1.60s" s={58} />
      {card > 0 ? (
        <div style={{position: 'absolute', left: 190, top: 232, opacity: Math.min(1, card * 1.5), padding: '8px 22px', borderRadius: 12, border: `2px solid ${C.line}`, background: C.panel, ...txt(36, 600, C.text)}}>
          <span style={{opacity: 1 - 0.75 * lift}}>If</span> <span style={{fontFamily: MONO}}>gnome_sort</span> returns, the slice is in order and nothing was lost.
        </div>
      ) : null}
      {lift > 0 ? <div style={{position: 'absolute', left: lerp(212, 110, lift), top: lerp(240, 318, lift), opacity: lift, ...txt(lerp(36, 100, lift), 800, C.gold)}}>If</div> : null}
      <Txt x={260} y={350} at="14.00s" s={52} w={700} c={C.violet}>partial correctness</Txt>
      {/* the loop the trolley never leaves */}
      {pathO > 0 ? (
        <Svg>
          <path d={`M${startX},${LY + LR + 4} L${LX},${LY + LR + 4}`} stroke={rgba(C.dim, 0.5)} strokeWidth={4} strokeDasharray="12 10" opacity={pathO} />
          <circle cx={LX} cy={LY} r={LR + 4} fill="none" stroke={rgba(C.dim, 0.5)} strokeWidth={4} strokeDasharray="12 10" opacity={pathO} />
          <path d={`M${LX + 200},${LY} L${1000},${LY}`} stroke={rgba(C.red, 0.5)} strokeWidth={4} strokeDasharray="6 12" opacity={pathO} />
        </Svg>
      ) : null}
      {S.on('19.28s') ? <Trolley x={tx - 170 * TS} y={ty - 348 * TS + 350 * TS} vals={[1, 2, 3]} num={false} s={TS} /> : null}
      {S.on('19.28s') ? <Txt x={160} y={LY + LR + 24} at="19.28s" s={28} w={600} c={C.dim} italic>a loop that runs forever</Txt> : null}
      <div style={{position: 'absolute', left: 1000, top: 450, width: 420, height: 290, opacity: S.lin('4.24s', 10), boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.line}`, background: rgba('#0b0c10', 0.35)}}>
        <div style={{position: 'absolute', left: 22, top: 12, ...txt(48, 700, C.violet, true)}}>^v</div>
        {S.on('20.04s') ? <div style={{position: 'absolute', left: 22, right: 22, top: 140, opacity: S.lin('20.04s', 10), ...txt(28, 600, C.dim), fontStyle: 'italic', whiteSpace: 'normal'}}>nothing comes back</div> : null}
      </div>
      {S.on('20.04s') ? (
        <div style={{position: 'absolute', left: 1460, top: 450, width: 360, opacity: S.lin('20.04s', 10), boxSizing: 'border-box', borderRadius: 12, background: '#ece5d6', border: `3px solid ${C.violet}`, padding: '14px 16px'}}>
          {['1 · in order', '2 · nothing lost'].map(t => <div key={t} style={{marginTop: 6, padding: '6px 12px', borderRadius: 8, background: '#16181d', ...txt(26, 700, C.violet)}}>{t}</div>)}
          <div style={{marginTop: 10, ...txt(26, 700, '#2f7a52')}}>no promise broken</div>
        </div>
      ) : null}
      <CodeCard x={100} y={810} w={860} s={28} at="s2" gut lines={[
        {t: '#[check(terminates)]', m: 'k', at: '24.16s'},
        {t: 'pub fn gnome_sort(v: &mut [usize]) {', m: 'c'},
        {t: '    #[variant(…)]', m: 'k', at: '30.56s'},
        {t: '    while n < v.len() {', m: 'c'},
      ]} />
      {S.on('32.32s') ? (
        <>
          <Svg>
            <circle cx={1090} cy={880} r={36} fill="none" stroke={C.slate} strokeWidth={6} />
            <circle cx={1090 + 36 * Math.cos((ringA - 90) * Math.PI / 180)} cy={880 + 36 * Math.sin((ringA - 90) * Math.PI / 180)} r={9} fill={C.violet} />
            <rect x={1180} y={990 - (180 - 30 * bar) - 30} width={70} height={180 - 30 * bar + 30} rx={8} fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={3} />
            {S.on('35.68s') ? <line x1={1150} y1={991} x2={1290} y2={991} stroke={C.red} strokeWidth={5} opacity={S.lin('35.68s', 8)} /> : null}
          </Svg>
          <Txt x={1040} y={940} s={24} w={600} c={C.dim} italic>a pass</Txt>
          <Txt x={1300} y={800} at="32.32s" s={28} w={600} c={C.violet} width={300}>strictly down, every pass</Txt>
          <Txt x={1300} y={930} at="35.68s" s={28} w={700} c={C.red} width={300}>can't decrease forever</Txt>
          <Illus x={1600} y={1000 - 34} t="illustration" at="32.32s" />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-2 (pause)
export const F22: React.FC = () => {
  const S = useS();
  const PX = 420, PY = 560, PW = 980, PH = 300;
  const N = [0, 1, 0, 1, 2, 1, 2, 3], LN = N.map(v => 3 - v);
  const px = (i: number) => PX + (i / 7) * PW, py = (v: number) => PY + PH - (v / 3) * PH;
  const shown1 = S.on('2.88s') ? 1 + 7 * S.ease('2.88s', 40) : 0;
  const shown2 = S.on('4.56s') ? 1 + 7 * S.ease('4.56s', 20) : 0;
  const split = S.on('11.24s');
  const up = S.on('13.00s'), dn = S.on('15.32s'), opp = S.on('18.36s');
  const nC = (i: number) => (N[i + 1] > N[i] ? (up ? C.green : undefined) : (dn ? C.red : undefined));
  const lC = (i: number) => (opp ? (LN[i + 1] < LN[i] ? C.green : C.red) : undefined);
  const guide = S.ease('20.44s', 24);
  return (
    <>
      <H color={C.gold}>Pause: why not n?</H>
      <QCard x={100} y={230} w={1380} at="0.56s">Why can't <span style={{fontFamily: MONO}}>n</span> be the variant? Or the length minus <span style={{fontFamily: MONO}}>n</span>?</QCard>
      <Ring x={1760} y={160} />
      {S.on('2.88s') ? (
        <Svg>
          <TrailAxes x={PX} y={PY} w={PW} h={PH} o={S.lin('2.88s', 10)} ylab="" xlab="" />
          <Trail x={PX} y={PY} w={PW} h={PH} vals={N} shown={shown1} c={C.gold} segC={split ? nC : undefined} />
          {shown2 > 0 ? <Trail x={PX} y={PY} w={PW} h={PH} vals={LN} shown={shown2} c={C.text} dash segC={split ? lC : undefined} /> : null}
          {up ? N.slice(0, -1).map((v, i) => N[i + 1] > v ? <polygon key={i} points={`${(px(i) + px(i + 1)) / 2 - 12},${(py(v) + py(N[i + 1])) / 2 - 14} ${(px(i) + px(i + 1)) / 2},${(py(v) + py(N[i + 1])) / 2 - 34} ${(px(i) + px(i + 1)) / 2 + 12},${(py(v) + py(N[i + 1])) / 2 - 14}`} fill={C.green} opacity={S.lin('13.00s', 8)} /> : null) : null}
          {guide > 0 ? <line x1={px(0)} y1={py(4.25)} x2={lerp(px(0), px(7), guide)} y2={lerp(py(4.25), py(3.4), guide)} stroke={C.violet} strokeWidth={5} strokeLinecap="round" /> : null}
        </Svg>
      ) : null}
      <Txt x={PX + PW + 24} y={py(3) - 20} at="2.88s" s={32} w={700} c={C.gold} mono>n</Txt>
      <Txt x={PX + PW + 40} y={py(0) - 20} at="4.56s" s={32} w={700} c={C.text} mono>len - n</Txt>
      <Txt x={PX + PW + 24} y={py(3.6) - 40} at="20.44s" s={28} w={700} c={C.violet} width={400}>a variant: down on every pass</Txt>
      <Txt x={PX} y={PY + PH + 50} at="13.00s" s={28} w={600} c={C.dim} italic>green: n goes up · red: n goes down</Txt>
      {S.on('24.80s') ? (
        <div style={{position: 'absolute', left: 1080, top: PY + PH + 40, display: 'flex', alignItems: 'center', gap: 12, opacity: S.lin('24.80s', 10), padding: '6px 18px', borderRadius: 10, background: '#111318', border: `2px solid ${C.violet}`}}>
          <LoopGlyph s={28} />
          <span style={{...txt(32, 500, C.text, true)}}><span style={{color: C.dim}}>#[</span><span style={{color: C.violet, fontWeight: 700}}>variant</span>(<span style={{color: C.gold, fontWeight: 800}}>?</span>)]</span>
        </div>
      ) : null}
    </>
  );
};
