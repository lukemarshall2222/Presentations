// Scenes for section 5: Cover properties (S5-1 … S5-5)
import React from 'react';
import {shine} from '@remotion/effects/shine';
import {C, MONO, rgba, useS, In, T, H, Svg, Ring, Arrow, rnd} from '../kit';
import {CodeCard, TimeChip} from '../kani';
import {Fx, Illus} from '../fx';
import {FStrip, Readout, Cloud, Hold, AltTape, Diamond, Cap, Pill, StMark, geo, lerp, clamp01, bell, txt, ROSE, tapeF, St} from '../motifs';

// ---------------------------------------------------------------- F19 · S5-1 Can this happen?
export const F19: React.FC = () => {
  const S = useS();
  const top = 1 - 0.55 * S.ease('s2', 14);
  const CL0 = {x: 800, y: 420};
  const A = {x: 1380, y: 440}, B = {x: 1640, y: 440};
  const route = `M${CL0.x + 80},${CL0.y} C${1000},${CL0.y} ${1050},${A.y} ${A.x - 40},${A.y}`;
  const tracks = [-70, -35, 35, 70];
  const fan = S.ease('9.28s', 24);
  const hit = S.ease('12.92s', 14);
  const row = [360, 760, 1160, 1560];
  const rk = ['18.16s', '22.24s', '25.84s', '29.92s'];
  const rst: St[] = ['sat', 'unsat', 'unr', 'und'];
  const RY = 790;
  const warn = S.ease('35.56s', 12);
  return (
    <>
      <H color={ROSE}>Can this happen?</H>
      <div style={{opacity: top}}>
        <In at={0} x={100} y={260} w={520} from="left">
          <div style={{borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.08), padding: '18px 26px'}}>
            <div style={{...txt(34, 700, C.teal, true)}}>assert!(c)</div>
            <div style={{...txt(28, 600, C.dim), marginTop: 6}}>must always hold</div>
          </div>
        </In>
        {S.on('4.72s') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('4.72s', 10)}}><Cloud cx={CL0.x} cy={CL0.y} rx={70} ry={55} n={30} seed="f19" /></div> : null}
        <Svg><Arrow x1={CL0.x - 80} y1={CL0.y - 50} x2={630} y2={320} at="4.72s" color={C.red} w={5} /></Svg>
        <Cap at="4.72s" d={6} x={CL0.x - 110} y={CL0.y - 140} w={360} c={C.red} s={26}>any input that breaks it?</Cap>
        <In at="s1" x={100} y={470} w={520} from="left">
          <div style={{borderRadius: 18, border: `3px solid ${ROSE}`, background: rgba(ROSE, 0.08), padding: '18px 26px'}}>
            <div style={{...txt(34, 700, ROSE, true)}}>kani::cover!(c)</div>
            <div style={{...txt(28, 600, C.dim), marginTop: 6}}>can this ever happen?</div>
          </div>
        </In>
        {/* the route of code to the waypoint */}
        {S.on('s1') ? (
          <Svg>
            <g opacity={S.lin('s1', 12)}>
              <path d={route} fill="none" stroke={rgba(C.slate, 0.5)} strokeWidth={22} strokeLinecap="round" />
              <path d={route} fill="none" stroke={rgba(C.text, 0.35)} strokeWidth={3} strokeDasharray="18 10 30 10 12 10" />
              {fan > 0 ? tracks.map((o, i) => {
                const end = 0.55 + 0.1 * i;
                return <path key={i} d={`M${CL0.x + 60},${CL0.y + o * 0.4} C${980},${CL0.y + o} ${1060},${A.y + o * 0.6} ${lerp(CL0.x + 60, A.x - 40, end * fan)},${A.y + o * 0.6 * fan}`} fill="none" stroke={rgba(C.violet, 0.55)} strokeWidth={3} />;
              }) : null}
              {hit > 0 ? <path d={route} fill="none" stroke={C.violet} strokeWidth={5} pathLength={1} style={{strokeDasharray: `${hit} 1`}} /> : null}
              <Diamond cx={A.x} cy={A.y} r={38} fill={hit > 0.95 ? C.green : null} glow={hit} />
              {S.on('14.88s') ? <Diamond cx={B.x} cy={B.y} r={38} crossed={S.ease('14.88s', 10)} /> : null}
            </g>
          </Svg>
        ) : null}
        <Cap at="12.92s" d={8} x={A.x - 150} y={A.y - 100} w={300} center c={C.green} s={28} it={false}>an example</Cap>
        <Cap at="14.88s" x={B.x - 180} y={B.y + 56} w={360} center c={C.dim} s={26}>or a proof that there is none</Cap>
        <Illus x={1620} y={240} t="illustration" at="s1" />
      </div>
      {/* four results for a cover */}
      {row.map((x, i) => {
        if (!S.on(rk[i])) return null;
        const p = S.ease(rk[i], 22);
        const outl = i === 1 || i === 2 ? warn : 0;
        return (
          <React.Fragment key={i}>
            <Svg>
              <g opacity={S.lin(rk[i], 10)}>
                {i === 0 ? <line x1={x - 170} y1={RY} x2={lerp(x - 170, x - 40, p)} y2={RY} stroke={C.violet} strokeWidth={4} /> : null}
                {i === 1 ? [-20, 0, 20].map(o => <g key={o}><line x1={x - 170} y1={RY + o} x2={lerp(x - 170, x - 50, p)} y2={RY + o * 0.3} stroke={rgba(C.violet, 0.6)} strokeWidth={3} /></g>) : null}
                {i === 3 ? <line x1={x - 170} y1={RY} x2={x - 90} y2={RY} stroke={C.violet} strokeWidth={4} strokeDasharray="10 8" opacity={1 - 0.6 * p} /> : null}
                <Diamond cx={x} cy={RY} r={34} fill={i === 0 && p > 0.9 ? C.green : null} c={i === 1 ? C.red : i >= 2 ? C.amber : ROSE} />
                {outl > 0 ? <rect x={x - 200} y={RY - 70} width={350} height={190} rx={18} fill="none" stroke={ROSE} strokeWidth={3} opacity={outl} /> : null}
              </g>
            </Svg>
            <div style={{position: 'absolute', left: x - 150, top: RY + 50, width: 300, display: 'flex', justifyContent: 'center', opacity: S.lin(rk[i], 10)}}><StMark st={rst[i]} s={24} /></div>
          </React.Fragment>
        );
      })}
      <Cap at="35.56s" x={100} y={950} w={1720} center c={ROSE} s={30} it={false}>your harness may not check what you think</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F20 · S5-2 SATISFIED: here is one
const SAT = ['#[kani::proof]', '#[kani::unwind(256)]', 'fn cover_satisfied_example() {', '    let mut x: u8 = kani::any();', '    let mut y: u8 = kani::any();', '    y /= 2;', '    let mut i = 0;', '    while x != 0 && y != 0 {', '        kani::cover!(i > 2 && x == 24 && y == 72);', '        if x >= y { x -= y; }', '        else { y -= x; }', '        i += 1;', '    }', '}'];
export const F20: React.FC = () => {
  const S = useS();
  const s = 22, X = 100, Y = 240;
  const g = geo(X, Y, s, true);
  const lines = SAT.map((t, i) => ({t, m: (i === 8 ? '' : 'h') as any, at: i === 1 ? '15.44s' : undefined, c: i === 8 && S.on('10.64s') ? ROSE : undefined}));
  // the plot
  const PL = {x: 1290, y: 280, w: 510, h: 440};
  const px = (v: number) => PL.x + (v / 255) * PL.w, py = (v: number) => PL.y + PL.h - (v / 255) * PL.h;
  let bx = 240, by = 0;
  if (S.on('27.84s')) by = lerp(0, 144, S.ease('27.84s', 14));
  if (S.on('29.04s')) by = lerp(144, 72, S.ease('29.04s', 14));
  const legs = [240, 168, 96, 24];
  if (S.on('32.08s')) { const u = S.lin('32.08s', 45) * 3; const k = Math.min(2, Math.floor(u)); bx = lerp(legs[k], legs[k + 1], S.on('32.08s', 45) ? 1 : u - k); by = 72; }
  const inWp = S.ease('33.68s', 12);
  const flyHold = S.on('15.44s') && !S.on('18.4s') ? ((S.f - S.at('15.44s')) / 50) % 1 : null;
  return (
    <>
      <H color={ROSE}>SATISFIED: here is one</H>
      <CodeCard x={X} y={Y} w={820} s={s} gut lines={lines}
        hl={[{at: '3.2s', a: 4, b: 5, c: C.violet, until: '4.72s'}, {at: '4.72s', a: 6, b: 6, until: '5.68s'}, {at: '5.68s', a: 8, b: 13, c: C.slate, until: '10.64s'}, {at: '10.64s', a: 9, b: 9, c: ROSE, until: 's1'}, {at: 's1', a: 2, b: 2, c: C.gold, until: 's2'}]} />
      {/* the holding pattern, small, by the unwind line */}
      {S.on('15.44s') ? (
        <Svg>
          <g opacity={S.lin('15.44s', 12)}>
            <Hold cx={985} cy={g.mid(1)} w={100} h={46} u={flyHold} count={S.on('18.4s') ? '256' : null} check={S.on('21.52s') ? (S.on('37.36s') ? 'green' : 'grey') : null} />
          </g>
        </Svg>
      ) : null}
      {/* track replay */}
      {S.on('s2') ? (
        <Svg>
          <g opacity={S.lin('s2', 12)}>
            <rect x={PL.x} y={PL.y} width={PL.w} height={PL.h} fill="#0c1016" stroke={rgba(C.slate, 0.6)} strokeWidth={3} />
            {[0, 64, 128, 192].map(v => <g key={v}><line x1={px(v)} y1={PL.y} x2={px(v)} y2={PL.y + PL.h} stroke={rgba(C.slate, 0.12)} /><line x1={PL.x} y1={py(v)} x2={PL.x + PL.w} y2={py(v)} stroke={rgba(C.slate, 0.12)} /></g>)}
            <text x={PL.x} y={PL.y + PL.h + 32} fill={C.dim} fontFamily={MONO} fontSize={22}>0</text>
            <text x={PL.x + PL.w} y={PL.y + PL.h + 32} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="end">255</text>
            <text x={PL.x + PL.w / 2} y={PL.y + PL.h + 32} fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="middle">x</text>
            <text x={PL.x - 14} y={PL.y + 18} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="end">255</text>
            <text x={PL.x - 14} y={PL.y + PL.h / 2} fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={24} textAnchor="end">y</text>
            <Diamond cx={px(24)} cy={py(72)} r={20} glow={inWp} fill={inWp > 0.9 ? C.green : null} />
            {S.on('26.24s') ? (
              <g>
                {S.on('27.84s') ? <line x1={px(240)} y1={py(0)} x2={px(240)} y2={py(by > 72 || !S.on('29.04s') ? by : 144)} stroke={rgba(C.violet, 0.4)} strokeWidth={2} strokeDasharray="5 5" /> : null}
                {S.on('32.08s') ? <line x1={px(240)} y1={py(72)} x2={px(bx)} y2={py(72)} stroke={C.violet} strokeWidth={3} /> : null}
                {S.on('32.08s') ? legs.slice(1).map((v, k) => bx <= v + 0.5 ? <g key={k}><circle cx={px(v)} cy={py(72)} r={5} fill={C.text} /><text x={px(v)} y={py(72) + 50} fill={C.dim} fontFamily={MONO} fontSize={22} textAnchor="middle">i = {k + 1}</text></g> : null) : null}
                <circle cx={px(bx)} cy={py(by)} r={11} fill={C.violet} />
                <circle cx={px(bx)} cy={py(by)} r={20} fill={rgba(C.violet, 0.25)} />
              </g>
            ) : null}
          </g>
        </Svg>
      ) : null}
      <In at="26.24s" x={px(240) - 130} y={PL.y + PL.h - 50} from="fade"><Pill c={C.violet} s={22} mono>x = 240</Pill></In>
      <In at="27.84s" x={px(240) - 136} y={py(144) - 18} from="fade"><span style={{opacity: S.on('29.04s') ? 0.45 : 1}}><Pill c={C.violet} s={22} mono>y = 144</Pill></span></In>
      <In at="29.04s" x={px(240) - 110} y={py(72) - 58} from="fade"><Pill c={C.violet} s={22} mono>y = 72</Pill></In>
      <In at="35.44s" x={px(24) + 30} y={py(72) - 70} from="pop"><Pill c={ROSE} s={24} mono>x = 24, i = 3</Pill></In>
      <Illus x={PL.x + PL.w - 150} y={PL.y - 42} t="illustration" at="s2" />
      {/* results */}
      <FStrip x={X} y={760} w={820} at="s3" s={22} name="Check 3: cover_satisfied_example.cover.1" desc="cover condition: i > 2 && x == 24 && y == 72" st="sat" />
      <FStrip x={X} y={850} w={820} at="37.36s" s={22} name="Check 7: cover_satisfied_example.unwind.0" desc="unwinding assertion loop 0" st="ok" />
      <Readout x={1200} y={830} w={600} s={26} at="40.96s" state="ok" sum={[{t: ' ** 0 of 6 failed', c: C.green}, {t: ' ** 1 of 1 cover properties satisfied', c: ROSE}]} />
    </>
  );
};

// ---------------------------------------------------------------- F21 · S5-3 Pause: one character from five bytes?
const UNS = ['#[kani::proof]', '#[kani::unwind(6)]', 'fn cover_unsatisfiable_example() {', '    let bytes: [u8; 5] = kani::any();', '    let s = std::str::from_utf8(&bytes);', '    if let Ok(s) = s {', '        kani::cover!(s.chars().count() <= 1);', '    }', '}'];
export const F21: React.FC = () => {
  const S = useS();
  const s = 26, X = 100, Y = 240;
  const g = geo(X, Y, s, true);
  const lines = UNS.map((t, i) => ({t, m: (i === 6 ? '' : 'h') as any, c: i === 6 && S.on('8.24s') ? ROSE : undefined}));
  const U = 72, G = 8;
  const B0 = {x: 140, y: 650};
  const ST = {x: 200, y: 920};
  const stW = (n: number) => n * U + (n - 1) * G;
  const stX = [0, 1, 2, 3].map(k => ST.x + [0, 1, 3, 6].map(v => v * (U + G) + 0)[k] + k * 40);
  const tax = S.on('22.11s');
  const tu = S.lin('22.11s', S.at('26.4s') - S.at('22.11s')) * 4;
  const k0 = Math.min(3, Math.floor(tu));
  const mv = k0 < 3 ? clamp01((tu - k0 - 0.6) / 0.4) : 0;
  const sm = mv * mv * (3 - 2 * mv);
  const which = sm > 0.5 ? Math.min(3, k0 + 1) : k0;
  const taxiX = lerp(stX[k0], stX[Math.min(3, k0 + 1)], sm);
  const park = S.ease('26.91s', 18);
  const extraX = stX[3] + stW(4) + G;
  let rowX = B0.x, rowY = B0.y;
  if (tax) {
    const enter = S.ease('22.11s', 16);
    rowX = lerp(B0.x, taxiX, enter);
    rowY = lerp(B0.y, ST.y - U - 30, enter);
    if (park > 0) { rowX = lerp(stX[3], stX[3], park); rowY = lerp(ST.y - U - 30, ST.y - U - 8, park); }
  }
  const fits = (k: number) => k + 1;
  return (
    <>
      <H color={ROSE}>Pause: one character from five bytes?</H>
      <CodeCard x={X} y={Y} w={1000} s={s} gut lines={lines} hl={[{at: '3.8s', a: 5, b: 5, c: C.violet, until: '8.24s'}, {at: '8.24s', a: 7, b: 7, c: ROSE, until: '9.6s'}]} />
      {/* five bytes */}
      {Array.from({length: 5}, (_, i) => {
        if (!S.on('1.2s', i * 2)) return null;
        const over = tax && park < 0.5 && i >= fits(which);
        return <div key={i} style={{position: 'absolute', left: rowX + i * (U + G), top: rowY, width: U, height: U, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${over ? C.red : C.violet}`, background: rgba(over ? C.red : C.violet, 0.18), opacity: S.lin('1.2s', 8, i * 2), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, C.dim, true)}}>u8</div>;
      })}
      <In at="1.2s" d={10} x={B0.x} y={B0.y + U + 10} from="fade" out="22.11s"><T s={24} w={600} c={C.violet}>[u8; 5]: five arbitrary bytes</T></In>
      <In at="9.6s" out="s2" x={1140} y={400} w={640} from="left">
        <div style={{borderRadius: 18, border: `3px solid ${C.amber}`, background: rgba(C.amber, 0.08), padding: '18px 26px'}}>
          <T s={22} w={800} c={C.amber} style={{letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8}}>your turn</T>
          <T s={30} w={700}>Five bytes of valid UTF-8, read as one character or none. <span style={{fontFamily: MONO, fontSize: 26}}>SATISFIED</span> or <span style={{fontFamily: MONO, fontSize: 26}}>UNSATISFIABLE</span>?</T>
        </div>
      </In>
      <Ring x={1760} y={160} />
      {S.on('s2', 8) ? <div style={{position: 'absolute', left: g.col(45) + 14, top: g.mid(6) - 17}}><StMark st="unsat" s={24} p={S.sp('s2', 8)} /></div> : null}
      {/* parking stands */}
      {S.on('20.11s') ? (
        <Svg>
          {[0, 1, 2, 3].map(k => (
            <g key={k} opacity={S.lin('20.11s', 10, k * 3)}>
              <rect x={stX[k] - 4} y={ST.y} width={stW(k + 1) + 8} height={18} rx={4} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={2} />
              <text x={stX[k] + stW(k + 1) / 2} y={ST.y + 50} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{k + 1} byte{k ? 's' : ''}</text>
            </g>
          ))}
          {park > 0 ? <g opacity={park}><rect x={extraX - 4} y={ST.y} width={U + 8} height={18} rx={4} fill={rgba(ROSE, 0.2)} stroke={ROSE} strokeWidth={2} strokeDasharray="6 5" /><text x={extraX + U / 2} y={ST.y + 50} textAnchor="middle" fill={ROSE} fontFamily={MONO} fontSize={22}>+1</text></g> : null}
        </Svg>
      ) : null}
      <Cap at="20.11s" x={1300} y={ST.y - 30} w={520} c={C.dim} s={26} out="26.91s">one UTF-8 character: 1 to 4 bytes</Cap>
      <Cap at="26.91s" d={10} x={1300} y={ST.y - 30} w={520} c={ROSE} s={26}>at least two characters (4 + 1, for example)</Cap>
      {/* the proof */}
      <FStrip x={100} y={630} w={1000} at="30.94s" s={22} name="Check 67: cover_unsatisfiable_example.cover.1" desc="cover condition: s.chars().count() <= 1" st="unsat" />
      <In at="32.91s" x={100} y={728} from="fade"><span style={{...txt(26, 700, ROSE, true), whiteSpace: 'pre'}}> ** 0 of 1 cover properties satisfied</span></In>
      <Cap at="30.94s" d={8} x={1160} y={640} w={660} c={C.text} s={28} it={false}>a proof that none exists, over every five-byte array</Cap>
      <TimeChip x={1160} y={728} t="a few minutes" at="35.87s" s={28} />
    </>
  );
};

// ---------------------------------------------------------------- F22 · S5-4 UNREACHABLE: a range that can't be drawn
const RNG = ['#[kani::proof]', '#[kani::unwind(6)]', 'fn cover_unreachable_example() {', '    let r1: std::ops::Range<i32> = kani::any()..kani::any();', '    let r2: std::ops::Range<i32> = kani::any()..kani::any();', '    kani::assume(!r1.is_empty());', '    kani::assume(!r2.is_empty());', '    if r2.start > r1.end {', '        if r2.end < r1.end {', '            kani::cover!(r2.contains(&0));', '        }', '    }', '}'];
export const F22: React.FC = () => {
  const S = useS();
  const s = 21, X = 100, Y = 240;
  const g = geo(X, Y, s, true);
  const lines = RNG.map((t, i) => ({t, m: (i === 9 ? '' : 'h') as any, c: i === 9 ? ROSE : undefined}));
  const NL = {x: 160, w: 1600, y: 850};
  const vx = (v: number) => NL.x + (v / 2000) * NL.w;
  const r1 = [400, 900];
  const st2 = lerp(600, 1100, S.ease('5.12s', 22));
  let en2 = 1400;
  if (S.on('11.04s')) en2 = S.on('13.76s') ? lerp(1100, 800, S.ease('13.76s', 24)) : lerp(1400, 1100, S.lin('11.04s', S.at('13.76s') - S.at('11.04s')));
  const inv = en2 < st2;
  const RO = {x: 1020, y: 380};
  const link = S.ease('28.64s', 14);
  return (
    <>
      <H color={ROSE}>UNREACHABLE: a range that can't be drawn</H>
      <CodeCard x={X} y={Y} w={880} s={s} gut lines={lines} hl={[{at: '5.12s', a: 8, b: 8, c: C.gold, until: '11.04s'}, {at: '11.04s', a: 9, b: 9, c: C.gold, until: 's3'}]} />
      {S.on('20.04s') ? <div style={{position: 'absolute', left: g.col(46) + 10, top: g.mid(9) - 15}}><StMark st="unr" s={20} p={S.sp('20.04s')} /></div> : null}
      {/* the number line */}
      <Svg>
        <g opacity={S.lin(0, 12)}>
          <line x1={NL.x} y1={NL.y} x2={NL.x + NL.w} y2={NL.y} stroke={C.dim} strokeWidth={3} />
          <text x={NL.x + NL.w} y={NL.y + 40} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>i32</text>
          <line x1={vx(r1[1])} y1={NL.y - 110} x2={vx(r1[1])} y2={NL.y + 60} stroke={rgba(C.slate, 0.6)} strokeWidth={2} strokeDasharray="6 6" />
          <text x={vx(r1[1])} y={NL.y - 122} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>r1.end</text>
        </g>
        {S.on('1.44s') ? (
          <g opacity={S.lin('1.44s', 10)}>
            <rect x={vx(r1[0])} y={NL.y - 70} width={vx(r1[1]) - vx(r1[0])} height={30} rx={8} fill={rgba(C.violet, 0.75)} />
            <circle cx={vx(r1[0])} cy={NL.y - 55} r={11} fill={C.text} /><circle cx={vx(r1[1])} cy={NL.y - 55} r={11} fill={C.text} />
            <text x={vx(r1[0]) - 20} y={NL.y - 47} textAnchor="end" fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={26}>r1</text>
            {!inv ? <rect x={vx(st2)} y={NL.y + 20} width={vx(en2) - vx(st2)} height={30} rx={8} fill={rgba(C.violet, 0.75)} /> : (
              <g>
                <defs><pattern id="hat" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="12" stroke={C.amber} strokeWidth="4" /></pattern></defs>
                <rect x={vx(en2)} y={NL.y + 20} width={vx(st2) - vx(en2)} height={30} rx={8} fill="url(#hat)" stroke={C.amber} strokeWidth={2} strokeDasharray="6 4" opacity={0.85} />
              </g>
            )}
            <circle cx={vx(st2)} cy={NL.y + 35} r={11} fill={C.text} /><circle cx={vx(en2)} cy={NL.y + 35} r={11} fill={inv ? C.amber : C.text} />
            <text x={vx(Math.min(st2, en2)) - 20} y={NL.y + 44} textAnchor="end" fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={26}>r2</text>
          </g>
        ) : null}
      </Svg>
      <Cap at="8.24s" x={vx(1100) - 20} y={NL.y + 64} w={300} c={C.gold} s={24} out="11.04s">↑ out here</Cap>
      <In at="13.76s" x={vx(1100) + 20} y={NL.y + 18} from="fade"><Pill c={C.amber} s={24}>can't be drawn</Pill></In>
      <In at="15.68s" x={vx(800) - 30} y={NL.y + 76} from="fade"><Pill c={C.amber} s={24} mono>non-empty: start &lt; end</Pill></In>
      <Illus x={NL.x} y={NL.y - 160} t="illustration" at="1.44s" />
      {/* the verdict */}
      <FStrip x={RO.x} y={250} w={800} at="20.04s" s={22} name="Check 1: cover_unreachable_example.cover.1" desc="cover condition: r2.contains(&0)" st="unr" />
      <Readout x={RO.x} y={RO.y} w={800} s={26} at="22.72s" state="ok" sum={[{t: ' ** 0 of 49 failed', c: C.green, o: S.lin('24.52s', 8)}, {t: ' ** 0 of 1 cover properties satisfied (1 unreachable)', c: ROSE, o: S.lin('24.52s', 8)}]} />
      {link > 0 ? <Svg><path d={`M${RO.x - 4},${RO.y + 437 - 380} C${RO.x - 32},${RO.y + 57} ${RO.x - 32},${RO.y + 89} ${RO.x - 4},${RO.y + 89}`} fill="none" stroke={ROSE} strokeWidth={3} pathLength={1} style={{strokeDasharray: `${link} 1`}} /><circle cx={RO.x - 4} cy={RO.y + 57} r={4} fill={ROSE} opacity={link} /><circle cx={RO.x - 4} cy={RO.y + 89} r={4} fill={ROSE} opacity={link} /></Svg> : null}
      <Cap at="28.64s" d={6} x={RO.x} y={RO.y + 140} w={800} c={ROSE} s={28} it={false}>a cover that isn't satisfied does not fail the harness</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F23 · S5-5 A cover as a guard
export const F23: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 240;
  const g = geo(X, Y, s, true);
  const fixed = S.on('20.64s');
  const coverT = S.on('25.12s') ? '    kani::cover!(x > 1000);' : '    kani::cover!();';
  const lines = [
    {t: '#[kani::proof]', m: 'h'},
    {t: fixed ? 'fn check_round_up_small_fixed() {' : 'fn check_round_up_small() {', m: 'h'},
    {t: '    let x: u32 = kani::any();', m: 'h'},
    {t: '    let align: u32 = kani::any();', m: 'h'},
    {t: '    kani::assume(align > 0 && align < 8);', m: 'h'},
    {t: fixed ? '    kani::assume(x < 100 || x > 1000);' : '    kani::assume(x < 100 && x > 1000);', m: 'h'},
    {t: '    kani::assume(x < 1_000_000);', m: 'h', at: '23.84s'},
    {t: '    let r = round_up(x, align);', m: 'h'},
    {t: coverT, at: '5.56s', c: ROSE},
    {t: '    assert!(r >= x);', m: 'h'},
    {t: '}', m: 'h'},
  ];
  const capped = S.on('23.84s');
  const coverRow = 7 + S.ease('23.84s', 12);
  const lit = S.ease('27.52s', 10);
  const beX = g.col(coverT.length) + 34, beY = g.mid(coverRow);
  const ring = S.on('19.68s') && !S.on('20.64s', 20);
  // tape
  const TP = {x: 1000, y: 640, h: 300};
  const refill = S.ease('20.64s', 16);
  const RO = {x: 1080, y: 430, s: 26};
  const sumL1 = S.on('27.52s') ? {t: ' ** 0 of 7 failed', c: C.green} : {t: ' ** 0 of 7 failed (5 unreachable)', c: C.amber};
  const coverLine = S.on('27.52s') ? ' ** 1 of 1 cover properties satisfied' : ' ** 0 of 1 cover properties satisfied (1 unreachable)';
  const two = S.on('11.36s');
  const sh = S.lin('32.4s', 45);
  const shOn = S.on('32.4s') && sh < 1;
  const lineTop = RO.y + 3 + RO.s * 0.35 + RO.s * 0.82 * 1.4, lineLeft = RO.x + 3 + RO.s * 0.7;
  return (
    <>
      <H color={ROSE}>A cover as a guard</H>
      <CodeCard x={X} y={Y} w={860} s={s} gut lines={lines as any} hl={[{at: '20.64s', a: 6, b: 6, c: C.gold, until: '23.84s'}, {at: '23.84s', a: 7, b: 7, c: C.gold, until: '25.12s'}, {at: '25.12s', a: 9, b: 9, c: ROSE, until: '27.52s'}]} />
      {ring ? <Svg><ellipse cx={g.col(26)} cy={g.mid(5)} rx={28} ry={20} fill="none" stroke={C.gold} strokeWidth={3} /></Svg> : null}
      {/* the beacon */}
      {S.on('5.56s') ? (
        <Svg>
          <g opacity={S.lin('5.56s', 10)}>
            <line x1={beX} y1={beY + 17} x2={beX} y2={beY} stroke={C.slate} strokeWidth={4} />
            {lit > 0 ? <circle cx={beX} cy={beY - 2} r={24 * lit} fill={rgba(ROSE, 0.3 * lit)} /> : null}
            <circle cx={beX} cy={beY - 2} r={10} fill={lit > 0.5 ? ROSE : '#2a2f38'} stroke={lit > 0.5 ? ROSE : C.slate} strokeWidth={3} />
          </g>
        </Svg>
      ) : null}
      {/* the altitude tape, a callback, small */}
      <Svg>
        <AltTape x={TP.x} y={TP.y} h={TP.h} w={44} s={22} marks={false}
          lilac={[[0, 99, refill], [1001, capped ? 999999 : 4294967295, refill]]}
          bands={[[0, 99, 1, 0], [1001, 4294967295, 1, 0]]} />
        {capped ? <line x1={TP.x - 10} y1={TP.y + TP.h - tapeF(1000000) * TP.h} x2={TP.x + 54} y2={TP.y + TP.h - tapeF(1000000) * TP.h} stroke={C.gold} strokeWidth={4} opacity={S.lin('23.84s', 10)} /> : null}
        {[[100, '100'], [1000, '1000'], ...(capped ? [[1000000, '1000000']] : [])].map(([v, t]) => <text key={t as string} x={TP.x + 100} y={TP.y + TP.h - tapeF(v as number) * TP.h + 7} fill={C.dim} fontFamily={MONO} fontSize={22}>{t}</text>)}
      </Svg>
      {/* strip and summary */}
      <FStrip x={RO.x} y={250} w={720} at="9.4s" s={22} name={S.on('27.52s') ? 'check_round_up_small_fixed.cover.1' : 'check_round_up_small.cover.1'} desc={S.on('27.52s') ? 'cover condition: x > 1000' : 'cover location'} st={S.on('27.52s') ? 'sat' : 'unr'} />
      <Readout x={RO.x} y={RO.y} w={720} s={RO.s} at="9.4s" state="ok" glow={bell(S.lin('18.08s', 20)) + bell(S.lin('30.64s', 20))} sum={[sumL1, {t: two ? coverLine : ' ', c: ROSE, o: shOn ? 0 : S.lin('11.36s', 8)}]} />
      {shOn ? (
        <Fx x={lineLeft - 12} y={lineTop - 1} w={700} h={31} effects={[shine({progress: clamp01(sh), angle: 20, coreSigma: 40, haloSigma: 120, coreIntensity: 0.7, haloIntensity: 0.4})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 700, height: 31, background: '#07080b'}} />
          <div style={{position: 'absolute', left: 12, top: 1, ...txt(RO.s * 0.82, 700, ROSE, true), whiteSpace: 'pre', lineHeight: 1.4}}>{coverLine}</div>
        </Fx>
      ) : null}
      <Cap at="32.4s" x={RO.x} y={RO.y + 150} w={700} c={ROSE} s={28} it={false}>this is the line to read</Cap>
    </>
  );
};
