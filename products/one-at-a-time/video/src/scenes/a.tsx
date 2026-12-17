// Chapter 0, cold open: 1-1 (two tasks and a counter; three kinds of shared state; the kiosk opens; the title).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Kiosk, Person, Rail, Ground, Lbl, kgeo, mix, clamp01, smooth} from '../kiosk';

const CX = 960, BY = 860, KW = 360, KH = 300;

/** A chip with a little icon: flag, token, or kiosk outline. */
const KindChip: React.FC<{kind: 'flag' | 'token' | 'kiosk'; label: string; o: number; s?: number}> = ({kind, label, o, s = 1}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: o, transform: `scale(${s})`, color: C.text}}>
    <svg width={110} height={90} viewBox="0 0 110 90">
      {kind === 'flag' ? (<g><line x1={40} y1={84} x2={40} y2={10} stroke={C.slate} strokeWidth={4} /><path d="M42,12 L92,24 L42,36 Z" fill={rgba(C.teal, 0.6)} stroke={C.teal} strokeWidth={2} /></g>) : null}
      {kind === 'token' ? (<g><circle cx={55} cy={48} r={28} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={3} /><text x={55} y={56} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={C.text}>1</text></g>) : null}
      {kind === 'kiosk' ? (<g><path d="M18,34 L92,34 L84,14 L26,14 Z" fill={rgba(C.teal, 0.45)} stroke={C.teal} strokeWidth={2.5} /><rect x={24} y={34} width={62} height={50} fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={2.5} /><rect x={38} y={42} width={34} height={20} fill="#0d1114" stroke={C.teal} strokeWidth={2} /></g>) : null}
    </svg>
    <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.teal}}>{label}</div>
  </div>
);

// ---------------------------------------------------------------- 1-1 · the kiosk opens
export const S0001: React.FC = () => {
  const S = useS();
  const walk = S.ease('two', 46);
  const both = S.on('two', 46) && !S.on('kiosk');
  const jit = both ? Math.floor((S.f - S.at('two', 46)) / 7) % 2 : 0;
  const draw = S.ease('kiosk', 46);
  const line = S.ease('kiosk', 30, 40);
  const g = kgeo(CX, BY, KW, KH);
  // the counter: free in the middle, then slides onto the shelf behind the window
  const slide = S.ease('kiosk', 26, 30);
  const cx = mix(CX, g.wx + g.ww - 70, slide), cy = mix(640, g.shelfY - 28, slide);
  const ax = S.on('kiosk') ? mix(mix(300, 860, walk), CX, line) : mix(300, 860, walk);
  const bx = S.on('kiosk') ? mix(mix(1620, 1060, walk), 650, line) : mix(1620, 1060, walk);
  const reachA = both ? 1 : 0;
  const lift = S.ease('title', 24);
  const big = S.ease('bigger', 18);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${mix(0, 40, lift)}px)`}}>
        <Svg>
          <Ground by={BY} x1={200} x2={1720} />
          {S.on('kiosk') ? <Kiosk cx={CX} by={BY} w={KW} h={KH} draw={draw} stock={[]} clerk={S.on('kiosk', 50)} /> : null}
          {S.on('kiosk', 40) ? <Rail x={590} by={BY} w={120} o={S.lin('kiosk', 14, 40)} /> : null}
          {/* the shared counter */}
          <g opacity={S.lin('two', 12)}>
            <rect x={cx - 44} y={cy - 26} width={88} height={52} rx={8} fill={rgba(C.slate, 0.2)} stroke={both ? C.red : C.slate} strokeWidth={3} />
            <text x={cx} y={cy + 11} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={800} fill={C.text}>{jit ? '42' : '41'}</text>
          </g>
          {reachA ? (
            <g stroke={C.red} strokeWidth={4} strokeDasharray="8 6">
              <line x1={ax + 20} y1={BY - 60} x2={cx - 44} y2={cy} />
              <line x1={bx - 20} y1={BY - 60} x2={cx + 44} y2={cy} />
            </g>
          ) : null}
          <Person x={ax} by={BY} o={S.lin('two', 10)} />
          <Person x={bx} by={BY} o={S.lin('two', 10)} />
        </Svg>
        {both ? <Lbl at="two" d={50} x={CX - 260} y={540} w={520} c={C.red} s={24} center out="ravens">two writes at once: one can be lost</Lbl> : null}
      </div>
      {/* what Ravenscar and RavenSPARK are */}
      <In at="ravens" x={100} y={150} w={820} from="fade" out="three">
        <T s={28} w={700} c={C.blue}>Ravenscar</T>
        <T s={24} w={500} c={C.text} style={{marginTop: 4}}>a subset of Ada tasking: fixed tasks that never end, fixed priorities, shared data only through protected state</T>
        <T s={28} w={700} c={C.green} style={{marginTop: 18}}>RavenSPARK</T>
        <T s={24} w={500} c={C.text} style={{marginTop: 4}}>SPARK's concurrent subset of that, checked before the program runs</T>
      </In>
      <In at="ann" d={6} x={1180} y={180} from="fade" out="three"><T s={24} w={600} c={rgba(C.violet, 0.95)}>SPARK 2005 style: annotations<br />written as <span style={{fontFamily: MONO}}>--#</span> comments</T></In>
      {/* the three kinds of shared state */}
      <In at="three" x={460} y={170} w={1000} from="up" out="title">
        <div style={{display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end'}}>
          <KindChip kind="flag" label="suspension object" o={1 - 0.7 * big} />
          <KindChip kind="token" label="Atomic" o={(S.on('three', 40) ? 1 : 0) * (1 - 0.7 * big)} />
          <KindChip kind="kiosk" label="protected object" o={S.on('three', 80) ? 1 : 0} s={1 + 0.3 * big} />
        </div>
      </In>
      {/* title */}
      <In at="title" x={460} y={110} w={1000} from="up">
        <div style={{padding: '26px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={100} w={800} lh={1.02} center>One at a Time</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Protected objects in RavenSPARK</T>
        </div>
      </In>
      {void smooth}{void clamp01}
    </>
  );
};
