// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Lab, Tagl, Arm, Unit, Track, fm, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- F01 A weighted vote
// A running total climbing past zero: each product travels down its wire into a tall bar.
const BAR = {x: 1240, w: 84, top: 250, bot: 880};
const by = (v: number) => 760 - v * 450;
export const F01: React.FC = () => {
  const S = useS();
  const IX = 250, CX = 640, CY = 540, OX = 900;
  const ys = [330, 460, 590];
  const vals = ['1', '0', '1'];
  const vAt = ['1.76s', '2.48s', '3.28s'];
  const ws = ['0.6', '−0.4', '0.3'];
  const q = S.ease('31.04s', 14);
  const lift = 8 * q;
  // products travelling into the bar
  const prod = [
    {k: '14.28s', v: 0.6, y: ys[0], t: '0.6', c: C.gold},
    {k: '15.20s', v: 0, y: ys[1], t: '0', c: C.dim},
    {k: '17.04s', v: 0.3, y: ys[2], t: '0.3', c: C.gold},
    {k: '18.88s', v: -0.5, y: 780, t: '−0.5', c: C.gold},
  ];
  const TR = 16;
  const total = prod.reduce((a, p) => a + p.v * S.ease(p.k, 14, TR), 0);
  const barOn = S.on('s1');
  const zb = S.ease('21.76s', 12);
  const up = S.sp('23.60s', 0, {damping: 11, stiffness: 120});
  const travel = (p: typeof prod[0]) => {
    const t = S.lin(p.k, TR);
    if (!S.on(p.k) || t >= 1) return null;
    const a: [number, number] = [IX + 40 + (CX - IX) * 0.45, p.y + (CY - p.y) * 0.45], b: [number, number] = [CX, CY], c: [number, number] = [BAR.x + BAR.w / 2, by(total) - 30];
    const e = t < 0.5 ? t * 2 : (t - 0.5) * 2;
    const [x, y] = t < 0.5 ? [lerp(a[0], b[0], e), lerp(a[1], b[1], e)] : [lerp(b[0], c[0], e), lerp(b[1], c[1], e)];
    return {x, y};
  };
  return (
    <>
      <H color={C.violet}>A weighted vote</H>
      <Unit ix={IX} cx={CX} cy={CY} ox={OX} r={70} at={0} ws={32} ls={38}
        ins={[
          ...ys.map((y, i) => ({y, lab: S.on(vAt[i]) ? vals[i] : '', at: i * 3, w: ws[i], wAt: '4.80s', wd: i * 4, wLift: lift})),
          {y: 780, lab: '+1', c: C.slate, at: '7.12s', w: '−0.5', wAt: '9.20s', wLift: lift},
        ]} />
      <Svg>
        <Arm x={OX + 14} y={CY} v={up} post={160} />
        {barOn ? <g opacity={S.lin('s1', 12)}>
          <rect x={BAR.x} y={BAR.top} width={BAR.w} height={BAR.bot - BAR.top} rx={12} fill={rgba(C.panel2, 0.8)} stroke={C.line} strokeWidth={3} />
          {[0.5, 1].map(v => <g key={v}><line x1={BAR.x - 14} y1={by(v)} x2={BAR.x} y2={by(v)} stroke={C.dim} strokeWidth={2} /><text x={BAR.x - 22} y={by(v) + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>{v}</text></g>)}
          <rect x={BAR.x + 8} y={Math.min(by(total), by(0))} width={BAR.w - 16} height={Math.abs(by(total) - by(0))} rx={6} fill={rgba(C.violet, 0.75)} />
          <line x1={BAR.x - 30} y1={by(0)} x2={BAR.x + BAR.w + 30} y2={by(0)} stroke={zb > 0 ? C.cyan : C.paper} strokeWidth={4 + 3 * zb} />
          {zb > 0 ? <line x1={BAR.x - 30} y1={by(0)} x2={BAR.x + BAR.w + 30} y2={by(0)} stroke={rgba(C.cyan, 0.3)} strokeWidth={18 * zb} /> : null}
          <text x={BAR.x - 40} y={by(0) + 9} textAnchor="end" fill={zb > 0 ? C.cyan : C.paper} fontFamily={MONO} fontSize={28} fontWeight={700}>0</text>
        </g> : null}
        {prod.map((p, i) => {
          const tr = travel(p);
          if (!tr) return null;
          return <g key={i}>
            <circle cx={tr.x} cy={tr.y} r={26} fill={p.v === 0 ? C.bg : rgba(C.gold, 0.25)} stroke={p.c} strokeWidth={3} strokeDasharray={p.v === 0 ? '6 5' : undefined} />
          </g>;
        })}
      </Svg>
      {prod.map((p, i) => {
        const tr = travel(p);
        return tr ? <Lab key={i} x={tr.x} y={tr.y} a="c" s={24} mono c={p.c} bold={700}>{p.t}</Lab> : null;
      })}
      <Lab x={BAR.x + BAR.w + 26} y={by(0.4)} s={44} mono c={C.violet} bold={700} at="20.80s">0.4</Lab>
      <Lab x={OX + 30} y={CY + 230} s={38} mono c={C.green} bold={700} at="23.60s">output 1</Lab>
      <Tagl x={OX - 100} y={CY + 280} at="23.60s" d={6} />
      <Lab x={OX - 100} y={CY + 350} s={24} c={C.dim} w={440} at="23.60s" d={6} bold={500}>the output as a signal arm, raised = 1</Lab>
      <Lab x={430} y={900} a="c" s={32} c={C.gold} at="26.40s" bold={700}>multiply</Lab>
      <Lab x={BAR.x + BAR.w / 2} y={930} a="c" s={32} c={C.violet} at="27.36s" bold={700}>add</Lab>
      <Lab x={BAR.x + BAR.w + 60} y={by(0) + 50} s={32} c={C.cyan} at="27.84s" bold={700}>compare with 0</Lab>
      {ys.concat([780]).map((y, i) => {
        const px = IX + 40 + (CX - IX - 40) * 0.42 + 54, py = y + (CY - y) * 0.42 - 34 - lift;
        return <Lab key={i} x={px + 8} y={py} s={32} mono c={C.gold} bold={800} at="31.04s" d={i * 3}>?</Lab>;
      })}
      <Lab x={1500} y={330} s={32} c={C.gold} at="31.04s" d={10} bold={600} w={360}>where do these come from?</Lab>
    </>
  );
};

// ---------------------------------------------------------------- F02 Title: One Neuron, One Line
// A single line with four signals; the last stays red at a buffer stop, a dashed branch leaves before it.
export const F02: React.FC = () => {
  const S = useS();
  const TY = 640;
  const lower = S.ease('1.52s', 22);
  const a = S.sp(0, 2), b = S.sp('1.12s', 0);
  const xs = [560, 880, 1200, 1520];
  const gAt = ['3.12s', '6.16s', '9.68s'];
  const labels = ['one unit: the perceptron', 'learning, one example at a time', 'logic functions: AND, OR', "the problem it can't solve"];
  const lAt = [...gAt, '14.24s'];
  const sig = xs.map((x, i) => ({x, o: S.lin('s1', 10, i * 4), green: i < 3 && S.on(gAt[i]) ? 1 : 0}));
  const br = S.ease('16.72s', 24);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 250, width: 1920, textAlign: 'center', fontFamily: FONT, fontSize: 132, fontWeight: 800, color: C.text, opacity: Math.min(1, a * 1.5), transform: `translateY(${(1 - a) * 30 - 40 * lower}px)`}}>
        One Neuron,
      </div>
      <div style={{position: 'absolute', left: lerp(960, 300, lower), top: lerp(470, TY - 78, lower), transform: `translate(-50%, -50%) scale(${lerp(1, 0.62, lower)})`, fontFamily: FONT, fontSize: 132, fontWeight: 800, color: lower > 0.5 ? C.green : C.text, opacity: Math.min(1, b * 1.5), whiteSpace: 'nowrap'}}>
        One Line
      </div>
      {S.on('1.52s') ? <Svg>
        <g opacity={lower}>
          <Track y={TY} p={lower} sig={sig} bx={1630} branch={br} />
        </g>
      </Svg> : null}
      {labels.map((t, i) => (
        <Lab key={i} x={xs[i]} y={TY + 70} a="c" s={28} c={i < 3 ? C.green : C.red} w={300} at={lAt[i]} bold={600}>{t}</Lab>
      ))}
      <Lab x={1790} y={TY + 190} a="c" s={28} c={C.paper} at="16.72s" d={10} bold={700}>layers</Lab>
      <Tagl x={100} y={TY + 240} at="s1" />
    </>
  );
};
