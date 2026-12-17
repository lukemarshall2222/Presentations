// Scenes for section 0: Cold open
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {Txt, Say, txt, tx, lerp, mix, clamp01, RTree, rtPos, Box, UnbendTree, BRANCHES} from '../motifs';

// ---------------------------------------------------------------- F01 Read a path aloud
const TB: Box = {x: 90, y: 300, w: 930, h: 560};
const SX = 1080, SW = 760, SH = 104;
const sy = (i: number) => 300 + i * 120;
const TILT = [-1.6, 1.2, -0.9, 1.4, -1.1];

/** A piece of text flying from a to b on key k. */
const Fly: React.FC<{k: string; a: [number, number]; b: [number, number]; s?: number; s0?: number; c?: string; w?: number; children: React.ReactNode}> = ({k, a, b, s = 28, s0, c = C.text, w = 700, children}) => {
  const S = useS();
  if (!S.on(k)) return null;
  const p = S.ease(k, 20);
  const [x, y] = mix(a, b, p);
  return <div style={{position: 'absolute', left: x, top: y, opacity: clamp01(p * 3), ...txt(lerp(s0 ?? s, s, p), w, c)}}>{children}</div>;
};

export const F01: React.FC = () => {
  const S = useS();
  const lit: Record<string, number> = {
    rp: S.ease('19.8s', 18), pA: S.ease('23.1s', 14),
    rc: S.ease('27.6s', 18), cY: S.ease('30.0s', 14),
    pB: S.ease('34.4s', 14), pC: S.ease('34.4s', 14, 24), cN: S.ease('34.4s', 14, 48),
  };
  const litC = {rp: C.green, pA: C.green, rc: C.red, cY: C.red, pB: C.slate, pC: C.slate, cN: C.slate};
  const list = S.ease('40.7s', 18);
  const strips = [{k: '19.8s'}, {k: '27.6s'}, {k: '34.4s'}, {k: '34.4s', d: 24}, {k: '34.4s', d: 48}];
  const root = rtPos(TB, 'root'), pl = rtPos(TB, 'plan'), ca = rtPos(TB, 'calls'), lA = rtPos(TB, 'A'), lY = rtPos(TB, 'Y');
  return (
    <>
      <H color={C.green}>Read a path aloud</H>
      <Say at="5.0s" x={TB.x} y={920} s={28} w={500} c={C.dim} it>made-up data: 200 customers</Say>
      <RTree b={TB} s={30} at={{root: '7.9s', calls: '10.0s', plan: '12.1s', leaves: '13.8s'}} lit={lit} litC={litC}
        glow={{A: S.lin('24.4s', 10) * (1 - S.lin('27.6s', 12)), Y: S.lin('32.4s', 10) * (1 - S.lin('34.4s', 12))}} />
      {/* sentence strips */}
      {strips.map((st, i) => {
        if (!S.on(st.k, st.d || 0)) return null;
        const p = S.sp(st.k, st.d || 0);
        const blank = i >= 2;
        return (
          <div key={i} style={{position: 'absolute', left: SX, top: sy(i), width: SW, height: SH, opacity: Math.min(1, p * 1.5) * (blank ? 0.75 : 1),
            transform: `translateX(${(1 - p) * 40}px) rotate(${TILT[i] * (1 - list)}deg)`, borderRadius: 10,
            background: blank ? rgba(C.panel2, 0.55) : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px ${blank ? 'dashed' : 'solid'} ${rgba(C.slate, blank ? 0.45 : 0.6)}`}}>
            <div style={{position: 'absolute', left: 18, top: 30, width: 40, textAlign: 'center', opacity: list, ...txt(34, 800, C.violet, true)}}>{i + 1}</div>
          </div>
        );
      })}
      {/* ruled lines under the list */}
      {list > 0 ? <Svg>{[0, 1, 2, 3, 4].map(i => <line key={i} x1={SX - 20} y1={sy(i) + SH + 8} x2={SX - 20 + (SW + 40) * list} y2={sy(i) + SH + 8} stroke={rgba(C.slate, 0.45)} strokeWidth={2} />)}</Svg> : null}
      {/* strip 1: the plan-A path */}
      <Fly k="19.8s" a={[root[0] - 120, root[1] - 20]} b={[SX + 76, sy(0) + 14]} s={28} s0={30}>More than 18.5 months</Fly>
      <Fly k="23.1s" a={[pl[0] - 120, pl[1] + 80]} b={[SX + 76, sy(0) + 54]} s={28}>and on plan A</Fly>
      <Fly k="24.4s" a={[lA[0] - 30, lA[1] - 20]} b={[SX + 560, sy(0) + 30]} s={36} c={C.green} w={800}>77 % renew</Fly>
      {/* strip 2: the low-tenure, many-calls path */}
      <Fly k="27.6s" a={[root[0] - 20, root[1] - 20]} b={[SX + 76, sy(1) + 14]} s={28} s0={30}>18.5 months or less</Fly>
      <Fly k="30.0s" a={[ca[0] - 40, ca[1] + 80]} b={[SX + 76, sy(1) + 54]} s={28}>and three or more support calls</Fly>
      <Fly k="32.4s" a={[lY[0] - 30, lY[1] - 20]} b={[SX + 560, sy(1) + 30]} s={36} c={C.red} w={800}>29 % renew</Fly>
      {S.on('34.4s') ? <Txt x={SX + SW / 2} y={sy(2) + 32} s={26} w={600} c={C.dim} a="c" it o={0.8 * S.lin('34.4s', 12) * (1 - list)}>every path: one sentence</Txt> : null}
      <Say at="40.7s" d={6} x={SX + SW / 2} y={sy(4) + SH + 26} s={30} w={800} c={C.violet} a="c">a list of rules</Say>
    </>
  );
};

// ---------------------------------------------------------------- F02 Title
const PG = {x: 420, y: 360, w: 1080, h: 600};
export const F02: React.FC = () => {
  const S = useS();
  const u = [0, 1, 2, 3].map(i => S.ease(0, 20, 10 + i * 8));
  const trunkU = S.ease(0, 20, 40);
  const page = S.lin(0, 16, 36);
  const g = BRANCHES(PG.x, PG.y, PG.w, PG.h);
  const ly = (i: number) => g.lines[i][0][1];
  const items = [
    {k: '3.4s', t: 'rules from trees'},
    {k: '9.0s', t: 'rules learned directly, one at a time'},
    {k: '16.6s', t: 'questions on several inputs'},
  ];
  const tilt = S.ease('19.2s', 16), bend = S.ease('20.1s', 14);
  const contents = S.lin('s1', 12);
  return (
    <>
      {/* the page */}
      <div style={{position: 'absolute', left: PG.x - 30, top: PG.y - 50, width: PG.w + 60, height: PG.h + 80, borderRadius: 18, opacity: page,
        background: `linear-gradient(180deg, ${rgba(C.panel2, 0.9)}, ${rgba(C.panel, 0.9)})`, border: `2px solid ${rgba(C.slate, 0.35)}`}} />
      <UnbendTree x={PG.x} y={PG.y} w={PG.w} h={PG.h} u={u} trunkU={trunkU} />
      <Say at="1.0s" x={960} y={170} s={96} w={800} a="c">Branches Into Rules</Say>
      {S.on('s1') ? <Txt x={PG.x + 70} y={PG.y - 36} s={26} w={800} c={C.dim} o={contents} style={{letterSpacing: 3, textTransform: 'uppercase'}}>Contents</Txt> : null}
      {items.map((it, i) => {
        if (!S.on(it.k)) return null;
        const p = S.ease(it.k, 16);
        const y = ly(i) - 58;
        return (
          <div key={i} style={{position: 'absolute', left: PG.x + 160, top: y + (1 - p) * 14, opacity: p, display: 'flex', gap: 22, alignItems: 'baseline'}}>
            <span style={txt(40, 800, C.violet, true)}>{i + 1}</span>
            <span style={txt(40, 650, C.text)}>{it.t}</span>
          </div>
        );
      })}
      {/* pictograms at the right end of each line */}
      <Svg>
        {S.on('3.4s') ? (() => {
          const p = S.ease('3.4s', 24, 6), x = PG.x + PG.w - 150, y = ly(0) - 78;
          const dots: [number, number][] = [[x, y], [x + 30, y + 30], [x + 10, y + 62]];
          return (
            <g opacity={S.lin('3.4s', 10)}>
              {dots.map((d, i) => { const q = mix(d, [x + 70, y + 16 + i * 20], p); return <circle key={i} cx={q[0]} cy={q[1]} r={7} fill={i === 2 ? C.green : C.violet} />; })}
              <rect x={x + 50} y={y - 4} width={90} height={80} rx={8} fill="none" stroke={C.violet} strokeWidth={3} opacity={p} />
            </g>
          );
        })() : null}
        {S.on('9.0s') ? (() => {
          const x = PG.x + PG.w - 140, y = ly(1) - 80;
          return <g opacity={S.lin('9.0s', 10)}>{[0, 1, 2].map(i => <rect key={i} x={x + i * 14} y={y + i * 10} width={80} height={60} rx={7} fill={C.panel2} stroke={C.violet} strokeWidth={3} opacity={S.lin('9.0s', 8, i * 8)} />)}</g>;
        })() : null}
        {S.on('16.6s') ? (() => {
          const x = PG.x + PG.w - 140, y = ly(2) - 86, s = 84;
          const cx = x + s / 2;
          // a vertical cut that tilts, then bends
          const top: [number, number] = [cx + 26 * tilt, y + 4], botm: [number, number] = [cx - 26 * tilt, y + s - 4];
          const ctl: [number, number] = [cx + 34 * bend, y + s / 2 + 6 * bend];
          return (
            <g opacity={S.lin('16.6s', 10)}>
              <rect x={x} y={y} width={s} height={s} rx={6} fill={rgba(C.panel2, 0.8)} stroke={C.slate} strokeWidth={2.5} />
              <path d={`M${top[0]},${top[1]} Q${ctl[0]},${ctl[1]} ${botm[0]},${botm[1]}`} stroke={C.cyan} strokeWidth={5} fill="none" strokeLinecap="round" />
            </g>
          );
        })() : null}
      </Svg>
    </>
  );
};
void tx;
