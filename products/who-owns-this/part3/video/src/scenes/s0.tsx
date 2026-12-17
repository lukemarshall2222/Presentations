// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, MONO, H, Svg, useS, rgba} from '../kit';
import {Illus} from '../fx';
import {monoStack} from '../palette';
import {Lab, Strip, sg, Pencil, Panel, interpolate, CL, lerp} from '../motifs';

const HW = 'hello world'.split('').map(c => (c === ' ' ? '␣' : c));

// ---------------------------------------------------------------- S0-1 The first word
export const F01: React.FC = () => {
  const S = useS();
  const task = 'take a string of words separated by spaces, and return the first word';
  const words = task.split(' ');
  const shown = Math.ceil(words.length * S.lin('2.72s', S.at('8.40s') - S.at('2.72s')));
  const g1 = sg(270, 440, 11, 92, 100);
  const lead = sg(170, 440, 1, 92, 100);
  const g2 = sg(270, 740, 7, 92, 100);
  const in1 = S.sp('10.08s', 0, {damping: 18});
  const in2 = S.sp('14.08s', 0, {damping: 18});
  const b1 = S.ease('12.40s', 18);
  const b2 = S.ease('18.24s', 22);
  const pulse = S.on('27.68s') ? Math.sin(Math.PI * S.lin('27.68s', 20)) : 0;
  const clip = S.sp('22.64s', 0, {damping: 12});
  return (
    <>
      <H at="1.60s" color={C.gold}>A small task</H>
      {S.on('2.72s') ? (
        <Panel x={100} y={250} w={1420} c={C.slate} soft={0.08} o={S.ease('2.72s', 12)} style={{fontSize: 38, fontWeight: 600, lineHeight: 1.3}}>
          {words.map((w, i) => <span key={i} style={{color: C.text, opacity: i < shown ? 1 : 0}}>{w}{' '}</span>)}
        </Panel>
      ) : null}
      {S.on('10.08s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, in1 * 1.5), transform: `translateX(${(1 - in1) * -80}px)`}}>
          <Svg>
            <Strip g={lead} cells={[]} />
            <Strip g={g1} cells={HW} s={42} />
            <Pencil x0={g1.fx(0) + 6} x1={g1.fx(5) - 6} y={g1.y1 + 10} p={b1} w={5 + 5 * pulse} c={pulse > 0.05 ? C.gold : C.text} />
          </Svg>
          {b1 > 0 ? <Lab x={g1.fx(0)} w={5 * 92} center y={g1.y1 + 40} c={C.text} s={36} mono wt={700} o={b1}>"hello"</Lab> : null}
          <Illus x={g1.fx(11) + 30} y={g1.y + 4} />
        </div>
      ) : null}
      {S.on('14.08s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, in2 * 1.5), transform: `translateX(${(1 - in2) * -80}px)`}}>
          <Svg>
            <Strip g={g2} cells={'goodbye'.split('')} s={42} />
            <Pencil x0={g2.fx(0) + 6} x1={g2.fx(7) - 6} y={g2.y1 + 10} p={b2} />
          </Svg>
          {b2 > 0 ? <Lab x={g2.fx(0)} w={7 * 92} center y={g2.y1 + 40} c={C.text} s={32} o={b2}>no space: all of it</Lab> : null}
          <Illus x={g2.fx(7) + 30} y={g2.y + 4} t="for example" />
        </div>
      ) : null}
      {S.on('22.64s') ? (
        <>
          <div style={{position: 'absolute', left: lead.x + 14, top: lerp(lead.bot - 80, lead.bot + 4, clip), width: 64, height: 64, borderRadius: 12, background: rgba(C.violet, 0.2), border: `3px solid ${C.violet}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoStack(MONO), fontSize: 42, fontWeight: 800, color: C.violet, opacity: Math.min(1, clip * 2)}}>&amp;</div>
          <Lab x={100} y={lead.y1 + 66} at="22.64s" d={6} c={C.violet} s={30}>borrowed, not owned</Lab>
        </>
      ) : null}
      <Lab x={1340} y={520} w={480} at="25.28s" c={C.red} s={46} wt={800}>but what should it return?</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title and road map
const Slate: React.FC<{x: number; y: number; w: number; h: number; c: string; n: string; label: React.ReactNode; chalk: number; open: number; o: number}> = ({x, y, w, h, c, n, label, chalk, open, o}) => {
  const bar = 54;
  const stripes = Array.from({length: 8}, (_, k) => k);
  const clap = (ox: number, oy: number) => (
    <g>
      <rect x={ox} y={oy} width={w} height={bar - 8} rx={6} fill="#2a2f3a" stroke={C.slate} strokeWidth={2.5} />
      {stripes.map(k => <path key={k} d={`M${ox + 10 + k * (w / 7.5)},${oy + bar - 8} l22,${-(bar - 8)} l22,0 l-22,${bar - 8} z`} fill={rgba(C.text, 0.82)} />)}
    </g>
  );
  return (
    <g opacity={o}>
      {/* the board */}
      <rect x={x} y={y + bar} width={w} height={h - bar} rx={10} fill="#22262e" stroke={C.slate} strokeWidth={2.5} />
      {/* the clapper, hinged at the left */}
      <g transform={`rotate(${-open * 18} ${x + 4} ${y + bar - 4})`}>{clap(x, y + 6)}</g>
      {/* chalk */}
      <clipPath id={`ch${n}`}><rect x={x} y={y + bar} width={w * chalk} height={h - bar} /></clipPath>
      <g clipPath={`url(#ch${n})`}>
        <text x={x + 26} y={y + bar + 82} fill={c} fontFamily={FONT} fontWeight={800} fontSize={84}>{n}</text>
        <foreignObject x={x + 22} y={y + bar + 112} width={w - 40} height={h - bar - 104}>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: c, lineHeight: 1.2}}>{label}</div>
        </foreignObject>
      </g>
    </g>
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const tIn = S.sp('1.04s', 0, {damping: 16});
  const slates: {c: string; n: string; label: React.ReactNode; at: string}[] = [
    {c: C.gold, n: '1', label: 'an index', at: '6.08s'},
    {c: C.red, n: '2', label: 'it goes stale', at: '9.76s'},
    {c: C.violet, n: '3', label: 'slices', at: '11.28s'},
    {c: C.green, n: '4', label: 'caught', at: '16.08s'},
    {c: C.teal, n: '5', label: <><span style={{fontFamily: monoStack(MONO), color: C.teal}}>&amp;str</span> everywhere</>, at: '21.60s'},
  ];
  const W = 310, G = 36, X0 = (1920 - (5 * W + 4 * G)) / 2, Y = 470, HH = 300;
  const row = S.ease('s1', 18);
  const snap = S.on('24.16s') ? interpolate(S.f - S.at('24.16s'), [0, 4, 7, 10], [1, 0, 0.12, 0], CL) : 1;
  return (
    <>
      {S.on('1.04s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 170 + (1 - tIn) * 30, textAlign: 'center', fontFamily: FONT, fontSize: 104, fontWeight: 800, color: C.text, opacity: Math.min(1, tIn * 1.5), letterSpacing: -1}}>A Window, Not a Copy</div>
      ) : null}
      <Lab x={0} w={1920} center y={318} at="2.96s" c={C.dim} s={40} wt={500}>slices: references to part of a value</Lab>
      {S.on('s1') ? (
        <>
          <Svg>
            {slates.map((s, i) => (
              <Slate key={i} x={X0 + i * (W + G)} y={Y + (1 - row) * 30} w={W} h={HH} c={s.c} n={s.n} label={s.label}
                chalk={S.ease(s.at, 22)} open={i === 4 ? snap : 0} o={row} />
            ))}
          </Svg>
          <Illus x={X0} y={Y + HH + 30} at="s1" d={10} />
        </>
      ) : null}
    </>
  );
};
