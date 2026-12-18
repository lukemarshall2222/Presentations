// Cold open (S0001, S0002).
import React from 'react';
import {C, FONT, H, MONO, Svg, rgba, useS, In, T} from '../kit';
import {Illus} from '../fx';
import {V} from '../values';
import {V3} from '../lib3d';
import {Station, allHuts} from '../station3d';
import {Gauge} from '../station';
import {Pane, clamp01, ez, lerp, li, since, smooth, B} from '../motifs';

// ================================================================ S0001 The last light of the season
export const S0001: React.FC = () => {
  const S = useS();
  const t = S.f / Math.max(1, S.dur);
  const night = ez(S, 'sun', 160, 20);
  const sun = lerp(0.4, -1.4, smooth(li(S, 'sun', 170)));
  const smoke = li(S, 'every', 40);
  const cx = lerp(-5.5, 5.5, smooth(t));
  const cam: V3 = [cx, 5.2, 16], look: V3 = [cx * 0.55, 1.8, 0];
  const huts = allHuts(1, smoke);
  // R1 rises in at the right edge, full; as the chimneys smoke its level starts to fall
  const rise = ez(S, 'every', 26, 6), level = lerp(V.gauge.full, V.gauge.winter, ez(S, 'every', 170, 40));
  const title = ez(S, 'device', 26);
  return <>
    <Station st={{night, sun, smoke, huts, gov: S.f * 0.12, govSpread: 0.55, bellGleam: 0, f: S.f}} cam={cam} look={look} />
    <div style={{position: 'absolute', left: 0, top: (1 - rise) * 900, width: 1920, height: 1080, opacity: rise}}><Gauge level={level} /></div>
    {S.on('device') ? <div style={{position: 'absolute', left: 110, top: 770, opacity: title, transform: `translateY(${(1 - title) * 24}px)`}}>
      <div style={{background: 'rgba(8,15,27,0.78)', borderRadius: 18, padding: '20px 36px 22px', border: `1.5px solid ${rgba(C.snow, 0.18)}`}}>
        <div style={{fontFamily: FONT, fontSize: 84, fontWeight: 800, color: C.snow, lineHeight: 1.0, letterSpacing: -1, whiteSpace: 'nowrap'}}>Asleep Until the Bell</div>
        <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.amber, marginTop: 12, whiteSpace: 'nowrap'}}>a fixed store · everything spends it</div>
      </div>
    </div> : null}
    <Illus x={1460} y={120} t="illustration" />
  </>;
};

// ================================================================ S0002 Chasing zero
// The needle halves toward zero, each step twice as long as the last, while the days spent tuning climb.
// A red chalk line marks a goal; the needle reaches it and the counter stops.
const DX = 610, DY = 790, DR = 440;
const needleAt = (S: ReturnType<typeof useS>) => {
  const k0 = since(S, 'low');
  const step = (k: number) => {   // value after k frames of halving, steps 12, 24, 48 ... frames long
    if (k <= 0) return 1;
    let start = 0, len = 12, v = 1;
    for (let i = 0; i < 40; i++) { if (k < start + len) return v - (v * V.chase.factor) * smooth((k - start) / len); start += len; len *= V.chase.slower; v *= V.chase.factor; }
    return v;
  };
  const g = S.at('goal'), vg = step(g - S.at('low'));
  const target = vg * 0.62;                       // the goal line sits a little below wherever the needle is when it's drawn
  if (S.f < g + 24) return {v: step(k0), target, reached: 0, stopAt: Infinity};
  const p = smooth(clamp01((S.f - g - 24) / 26));
  const from = step(g + 24 - S.at('low'));
  return {v: lerp(from, target, p), target, reached: p, stopAt: g + 50};
};
const ang = (v: number) => Math.PI - v * Math.PI;   // 0 at the left, full at the right
const pt = (v: number, r: number): [number, number] => [DX + Math.cos(ang(v)) * r, DY - Math.sin(ang(v)) * r];
export const S0002: React.FC = () => {
  const S = useS();
  const {v, target, reached, stopAt} = needleAt(S);
  const days = S.on('low') ? Math.floor((Math.min(S.f, stopAt) - S.at('low')) / 3) + 1 : 0;
  const chalk = ez(S, 'goal', 22);
  const [nx, ny] = pt(v, DR - 40);
  const [ta, tb] = [pt(target, DR + 34), pt(target, 70)];
  return <>
    <H>A number, not “as low as possible”</H>
    <Svg>
      {/* the dial */}
      <path d={`M ${DX - DR - 30} ${DY} A ${DR + 30} ${DR + 30} 0 0 1 ${DX + DR + 30} ${DY} Z`} fill="#16233a" stroke="#4a5f80" strokeWidth={4} />
      <path d={`M ${DX - DR} ${DY} A ${DR} ${DR} 0 0 1 ${DX + DR} ${DY}`} fill="none" stroke={rgba(C.ice, 0.35)} strokeWidth={3} />
      {Array.from({length: 41}, (_, i) => { const [a, b] = [pt(i / 40, DR), pt(i / 40, DR - (i % 5 ? 22 : 44))]; return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.dim} strokeWidth={i % 5 ? 2 : 4} />; })}
      <text x={DX - DR + 20} y={DY - 18} fontFamily={MONO} fontSize={34} fontWeight={700} fill={C.snow}>0</text>
      <text x={DX} y={DY - 120} textAnchor="middle" fontFamily={FONT} fontSize={30} fontWeight={700} fill={C.dim}>power drawn</text>
      {/* the goal, in red chalk */}
      {S.on('goal') ? <g opacity={0.95}>
        <path d={`M ${tb[0]} ${tb[1]} L ${ta[0] + 3} ${ta[1] - 2}`} stroke={C.red} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - chalk} opacity={0.9} />
        <path d={`M ${tb[0] + 4} ${tb[1] + 3} L ${ta[0] - 2} ${ta[1] + 4}`} stroke="#f08a98" strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - chalk} opacity={0.6} />
      </g> : null}
      {/* the needle */}
      <line x1={DX} y1={DY} x2={nx} y2={ny} stroke={C.ember} strokeWidth={9} strokeLinecap="round" />
      <circle cx={DX} cy={DY} r={26} fill="#2a3a55" stroke={C.ember} strokeWidth={5} />
      {reached >= 1 ? <g transform={`translate(${ta[0] - 30},${ta[1] - 70})`} opacity={li(S, 'goal', 10, 52)}><circle r={30} fill={C.ice} /><path d="M -14 0 L -4 11 L 15 -11" stroke={C.bg} strokeWidth={7} fill="none" strokeLinecap="round" /></g> : null}
    </Svg>
    {S.on('goal') ? <div style={{position: 'absolute', left: Math.max(130, ta[0] - 430), top: ta[1] - 150, opacity: chalk, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.red, background: 'rgba(8,15,27,0.85)', padding: '6px 14px', borderRadius: 10, whiteSpace: 'nowrap'}}>for example: 1 year on 2 batteries</div> : null}
    {/* days spent tuning */}
    <In at="low" x={360} y={850} from="up">
      <div style={{display: 'flex', alignItems: 'baseline', gap: 18, background: 'rgba(8,15,27,0.82)', borderRadius: 14, padding: '10px 24px', border: `1.5px solid ${rgba(C.dim, 0.3)}`, whiteSpace: 'nowrap'}}>
        <T s={30} w={600} c={C.dim}>days spent tuning</T><span style={{fontFamily: MONO, fontSize: 52, fontWeight: 700, color: reached >= 1 ? C.ice : C.amber, minWidth: 110, display: 'inline-block', textAlign: 'right'}}>{days}</span>
      </div>
    </In>
    <Pane at="low" x={1160} y={300} w={580}>“as low as possible” <B c={C.dim}>→</B> never done</Pane>
    <Pane at="goal" x={1160} y={410} w={580}>a goal: <B c={C.red}>e.g. one year on two batteries</B></Pane>
    <Pane at="hw" x={1160} y={560} w={580}><B>1</B> hardware first: parts that sip, not gulp</Pane>
    <Pane at="sw" x={1160} y={660} w={580}><B>2</B> then software squeezes out the rest</Pane>
    <Pane at="cost" x={1160} y={790} w={580} c={C.dim}>and count the cost of your own time</Pane>
    <Illus x={100} y={960} t="illustration" />
  </>;
};
