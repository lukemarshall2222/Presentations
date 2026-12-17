// Chapters 6 to 8: cases, hiding, close.
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, FONT, MONO, In, H, Svg, Ring, Chip, rgba, useS} from '../kit';
import {
  W, Fx, Illus, Lbl, CodeLine, Sheet, sheetH, lineTop, colX, LH, BranchG, Knot, Tile, FAM, lerp, clamp01, type P2, type Status,
} from './_shared';
import {Rule} from './d';

const ROSE = FAM.cases;

// ---------------------------------------------------------------- S0601 case (day and night)
const CG = 'goal G : if x = 0 then y = 2 else y = 3';
const Half: React.FC<{cx: number; cy: number; r: number; night: boolean; o: number}> = ({cx, cy, r, night, o}) => (
  <g opacity={o}>
    <path d={night ? `M${cx},${cy - r} A${r},${r} 0 0 1 ${cx},${cy + r} Z` : `M${cx},${cy - r} A${r},${r} 0 0 0 ${cx},${cy + r} Z`} fill={night ? '#1b2650' : '#e9b94f'} stroke={night ? '#5b70b8' : '#ffe09a'} strokeWidth={4} />
    {night ? [[60, -90], [110, 20], [44, 70], [90, 96], [130, -50]].map(([a, b], i) => <circle key={i} cx={cx + a} cy={cy + b} r={4} fill="#e8ecff" />)
      : [[-70, -70, 46], [-130, 30, 34], [-50, 80, 40]].map(([a, b, q], i) => <ellipse key={i} cx={cx + a} cy={cy + b} rx={q} ry={q * 0.55} fill={rgba('#b98327', 0.6)} />)}
  </g>
);
export const S0601: React.FC = () => {
  const S = useS();
  const sw = S.ease('split', 30), ap = S.ease('ex', 26, 6);
  const c: P2 = [360, 620], r = 205;
  const sO = S.lin('ex', 12, 22);
  const sh = (i: number) => ['constant x : int', 'constant y : int', i ? 'axiom h : not x = 0' : 'axiom h : x = 0', CG];
  const dim = (from: string, to?: string) => { const a = CG.indexOf(from), b = to ? CG.indexOf(to) : CG.length; return {position: 'absolute' as const, left: 22 + a * 18 - 4, top: 14 + 3 * LH(30), width: (b - a) * 18 + (to ? -10 : 8), height: LH(30), borderRadius: 6, background: rgba('#151c3b', 0.72 * S.lin('ex', 12, 60))}; };
  return (
    <>
      <H color={ROSE}>case</H>
      <Rule y={252} a="Γ ⊢ G" bs={['Γ, h : f ⊢ G', 'Γ, h : ¬f ⊢ G']} s={32} />
      <Svg>
        {sw < 1 ? <circle cx={c[0]} cy={c[1]} r={r} fill="#6a7ba8" stroke="#aebbe2" strokeWidth={4} opacity={1 - sw} /> : null}
        <Half cx={c[0] - 34 * ap} cy={c[1]} r={r} night={false} o={sw} />
        <Half cx={c[0] + 34 * ap} cy={c[1]} r={r} night o={sw} />
        {sw > 0 && sw < 1 ? <line x1={c[0] + r * (1 - sw)} y1={c[1] - r - 20} x2={c[0] + r * (1 - sw) - 2 * r * 0} y2={c[1] + r + 20} stroke={C.text} strokeWidth={5} /> : null}
      </Svg>
      <Lbl x={c[0]} y={c[1] - 22} s={36} center o={1 - S.lin('split', 8)}>the task</Lbl>
      <Lbl at="split" d={26} x={c[0] - 34 * ap - 14} y={c[1] + r + 22} s={30} c="#ffd778" mono right>{ap > 0.5 ? 'h : x = 0' : 'f'}</Lbl>
      <Lbl at="split" d={26} x={c[0] + 34 * ap + 14} y={c[1] + r + 22} s={30} c="#9db1f5" mono>{ap > 0.5 ? 'h : not x = 0' : 'not f'}</Lbl>
      <Illus x={130} y={376} />
      <Sheet x={760} y={480} w={1040} s={30} name="task" tag="copied from the source" lines={['constant x : int', 'constant y : int', 'goal G: if x = 0 then y = 2 else y = 3']} o={S.lin('split', 12, 60) * (1 - S.lin('ex', 10, 12))} />
      {sO > 0 ? [0, 1].map(i => <Sheet key={i} x={760} y={400 + i * 272} w={1040} s={30} name={i ? 'night' : 'day'} tag="copied from the source" edge={i ? '#5b70b8' : '#c79a3e'} lines={sh(i)} o={sO}>
        <div style={i ? dim('then', 'else') : dim('else')} />
      </Sheet>) : null}
      <In at="as" x={130} y={926}><Chip mono color={ROSE} size={34}>case (x = 0) as x0</Chip></In>
      <Lbl at="as" d={12} x={760} y={934} s={30} c={C.text}>the hypothesis is named <span style={{fontFamily: MONO, color: ROSE}}>x0</span> instead of h</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0602 destruct (piñata)
const DW = ['false', 'true', '/\\', '\\/', '->', 'not', 'exists', 'if', 'match', 'C1 … = C2 …'];
const HUE = ['#ff7aa8', '#ffcf5c', '#3fd6c6', '#b08cff', '#ff9d4d'];
/** A paper-fringed body in the shape of /\ ; half 0 is the left leg, 1 the right, undefined both. */
const Leg: React.FC<{side: -1 | 1; dx?: number; dy?: number; rot?: number}> = ({side, dx = 0, dy = 0, rot = 0}) => (
  <g transform={`translate(${dx},${dy}) rotate(${rot})`}>
    {Array.from({length: 7}, (_, i) => {
      const y0 = i * 40, y1 = y0 + 46, x0 = side * (4 + i * 22), x1 = side * (4 + (i + 1) * 22);
      return <path key={i} d={`M${x0 - 44},${y0} L${x0 + 44},${y0} L${x1 + 44},${y1} l-11,-12 l-11,12 l-11,-12 l-11,12 l-11,-12 l-11,12 l-11,-12 l-11,12 Z`} fill={HUE[i % 5]} stroke="rgba(0,0,0,0.25)" strokeWidth={2} />;
    })}
  </g>
);
export const S0602: React.FC = () => {
  const S = useS();
  const t = S.on('and') ? S.f - S.at('and') : -1;
  const strike = clamp01((t + 1) / 12), burst = clamp01((t - 12) / 30), fall = clamp01((t - 18) / 34), fe = fall * fall * (3 - 2 * fall);
  const swing = t < 0 ? 3 * Math.sin(S.f / 16) : 0;
  const done = S.on('and', 52);
  const px = 1440, py = 320;
  const sY = 300;
  const lines = done ? ['constant p1 : bool', 'predicate p2 int', 'axiom h1 : p1 = True', 'axiom h : forall x:int. p2 x', 'goal G : p2 0']
    : ['constant p1 : bool', 'predicate p2 int', {t: 'axiom h : p1 = True /\\ (forall x:int. p2 x)', o: t < 12 ? 1 : 0.15}, {t: '', o: 0}, 'goal G : p2 0'];
  return (
    <>
      <H color={ROSE}>destruct</H>
      <Illus x={1590} y={150} />
      <Sheet x={100} y={sY} w={940} s={30} name="task" tag="copied from the source" lines={lines} />
      <In at={0} d={8} x={100} y={570}><Chip mono color={ROSE} size={34}>destruct h</Chip></In>
      <Svg>
        <g transform={`rotate(${swing} ${px} 210)`}>
          <line x1={px} y1={210} x2={px} y2={py - 4} stroke="#e9dfc8" strokeWidth={5} />
          <g transform={`translate(${px},${py})`} opacity={1 - clamp01((burst - 0.6) * 2.5)}>
            <Leg side={-1} dx={-130 * burst} dy={170 * burst * burst} rot={-34 * burst} />
            <Leg side={1} dx={130 * burst} dy={170 * burst * burst} rot={34 * burst} />
          </g>
        </g>
        {t >= 0 && burst < 1 ? <line x1={lerp(1830, 1660, strike)} y1={lerp(640, 560, strike)} x2={lerp(1760, px + 30, strike)} y2={lerp(330, 350, strike)} stroke="#c79a5e" strokeWidth={18} strokeLinecap="round" opacity={1 - burst} /> : null}
        {burst > 0 && burst < 1 ? Array.from({length: 18}, (_, i) => <rect key={i} x={px + Math.cos(i * 2.4) * 260 * burst} y={py + 90 + Math.sin(i * 2.4) * 130 * burst + 230 * burst * burst} width={14} height={14} fill={HUE[i % 5]} transform={`rotate(${i * 40 + burst * 200} ${px + Math.cos(i * 2.4) * 260 * burst} ${py + 90})`} opacity={1 - burst} />) : null}
      </Svg>
      {t >= 16 && !done ? ['h1 : p1 = True', 'h : forall x:int. p2 x'].map((l, i) => {
        const x = lerp(px - 160 + i * 60, 210, fe), y = lerp(py + 130, lineTop(sY, 30, 2 + i), fe) + 150 * Math.sin(Math.PI * fe) + i * 64 * (1 - fe);
        return <div key={l} style={{position: 'absolute', left: x, top: y - 6, padding: '4px 18px', borderRadius: 24, background: '#2b1a33', border: `4px solid ${HUE[i * 2]}`, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, whiteSpace: 'nowrap'}}>{l}</div>;
      }) : null}
      <Lbl at="works" x={100} y={724} s={30} c={C.dim}>it works on a hypothesis whose top symbol is</Lbl>
      <Svg>
        {DW.map((w, i) => {
          const x = 180 + i * 162 + (i === 9 ? 46 : 0), p = S.sp('works', 6 + i * 11);
          if (!S.on('works', 6 + i * 11)) return null;
          const hw = i === 9 ? 108 : 70;
          return <g key={w} opacity={Math.min(1, p * 1.5)} transform={`rotate(${4 * Math.sin(S.f / 14 + i) * Math.max(0, 1 - (S.f - S.at('works', 6 + i * 11)) / 60)} ${x} 790)`}>
            <line x1={x} y1={790} x2={x} y2={830} stroke="#e9dfc8" strokeWidth={4} />
            <path d={`M${x - hw},830 L${x + hw},830 L${x + hw},896 ${Array.from({length: 10}, (_, k) => `L${x + hw - (k + 0.5) * hw / 5},${908} L${x + hw - (k + 1) * hw / 5},896`).join(' ')} Z`} fill="#241a36" stroke={HUE[i % 5]} strokeWidth={4} strokeLinejoin="round" />
            <text x={x} y={873} textAnchor="middle" fontFamily={MONO} fontSize={i === 9 ? 27 : 30} fontWeight={700} fill={C.text}>{w}</text>
          </g>;
        })}
      </Svg>
      <Lbl at="works" d={130} x={1680} y={930} s={26} c={C.dim} center>constructors of one type</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0603 destruct_rec (fossil dig)
const Rock: React.FC<{x: number; y: number; w: number; h?: number; t: string; s?: number; kept?: number; o?: number; lab?: string; labO?: number}> = ({x, y, w, h = 130, t, s = 40, kept = 0, o = 1, lab, labO = 0}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: h, opacity: o, color: C.text}}>
    <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
      <path d={`M14,10 L${w * 0.3},0 L${w * 0.62},8 L${w - 12},2 L${w},${h * 0.5} L${w - 18},${h - 6} L${w * 0.55},${h} L${w * 0.2},${h - 8} L4,${h - 2} L0,${h * 0.42} Z`} fill="#6b6154" stroke={kept > 0 ? '#ffe3a6' : '#958874'} strokeWidth={4 + 3 * kept} strokeLinejoin="round" />
      <path d={`M${w * 0.12},${h * 0.2} l26,10 M${w * 0.8},${h * 0.78} l34,-8 M${w * 0.5},${h * 0.88} l20,4`} stroke="#4f473c" strokeWidth={4} strokeLinecap="round" />
    </svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: s, fontWeight: 700, color: '#fff3d9', textShadow: '0 2px 0 #3b342a', whiteSpace: 'nowrap'}}>{t}</div>
    {lab ? <div style={{position: 'absolute', left: 0, right: 0, top: h + 12, textAlign: 'center', opacity: labO, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: ROSE}}>{lab}</div> : null}
  </div>
);
const Brush: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => o <= 0 ? null : (
  <g transform={`translate(${x},${y}) rotate(24)`} opacity={o}>
    <rect x={-9} y={-150} width={18} height={96} rx={8} fill="#c8503f" /><rect x={-21} y={-60} width={42} height={22} fill="#aab2c8" />
    <path d="M-21,-38 L21,-38 L28,10 L14,2 L6,12 L-4,2 L-14,12 L-28,6 Z" fill="#e7d3a4" />
  </g>
);
export const S0603: React.FC = () => {
  const S = useS();
  const b1 = S.on('h') ? clamp01((S.f - S.at('h') - 20) / 40) : 0, p1 = S.ease('h', 24, 62);
  const q = S.on('parts') ? S.f - S.at('parts') : -1;
  const b2 = q >= 0 ? clamp01(q / 24) : 0, p2 = S.ease('parts', 20, 26);
  const done = S.on('parts', 56);
  const st = S.on('stay') ? S.f - S.at('stay') : -1;
  const b3 = st >= 0 ? clamp01(st / 26) : 0;
  const kept = S.lin('stay', 12, 24);
  const before = ['predicate a', 'predicate b', 'predicate c', 'axiom H : (a -> b) /\\ (b /\\ c)', {t: '', o: 0}, {t: '', o: 0}, 'goal G : false'];
  const after = ['predicate a', 'predicate b', 'predicate c', 'axiom H2 : a -> b', 'axiom H1 : b', 'axiom H: c', 'goal G : false'];
  const cx = 1410;
  return (
    <>
      <H color={ROSE}>destruct_rec</H>
      <Illus x={1590} y={150} />
      <Sheet x={100} y={310} w={780} s={30} name="task" tag="copied from the source" lines={done ? after : before} />
      <In at={0} d={8} x={100} y={680}><Chip mono color={ROSE} size={34}>destruct_rec H</Chip></In>
      <Rock x={cx} y={320} w={760} t={'(a -> b) /\\ (b /\\ c)'} o={1 - clamp01(p1 * 3)} />
      <Rock x={lerp(cx - 130, 1180, p1)} y={lerp(320, 560, p1)} w={330} t="a -> b" kept={kept} o={clamp01(p1 * 3)} lab="H2" labO={S.lin('parts', 10, 50)} />
      <Rock x={lerp(cx + 170, 1620, p1)} y={lerp(320, 560, p1)} w={330} t={'b /\\ c'} o={clamp01(p1 * 3) * (1 - clamp01(p2 * 3))} />
      <Rock x={lerp(1560, 1520, p2)} y={lerp(560, 610, p2)} w={170} t="b" o={clamp01(p2 * 3)} lab="H1" labO={S.lin('parts', 10, 50)} />
      <Rock x={lerp(1680, 1730, p2)} y={lerp(560, 610, p2)} w={170} t="c" o={clamp01(p2 * 3)} lab="H" labO={S.lin('parts', 10, 50)} />
      <Svg>
        <Brush x={cx - 40 + 70 * Math.sin(b1 * 20)} y={400} o={b1 > 0 && b1 < 1 ? 1 : 0} />
        <Brush x={1620 + 60 * Math.sin(b2 * 14)} y={636} o={b2 > 0 && b2 < 1 ? 1 : 0} />
        <Brush x={st >= 0 ? (b3 < 1 ? 1180 + 60 * Math.sin(b3 * 12) : 1300) : 0} y={b3 < 1 ? 640 : 580} o={st >= 0 ? 1 - 0.0 * b3 : 0} />
      </Svg>
      <Lbl at="stay" d={30} x={1180} y={800} s={28} c="#ffe3a6" center>kept whole: inside an already</Lbl>
      <Lbl at="stay" d={30} x={1180} y={838} s={28} c="#ffe3a6" center>destructed symbol</Lbl>
      <Lbl at="stay" d={110} x={960} y={930} s={30} c={C.text} center>only <span style={{fontFamily: MONO, color: ROSE}}>{'->'}</span> and <span style={{fontFamily: MONO, color: ROSE}}>match</span> stop this way; the rest goes all the way down</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0604 destruct_term (roulette wheel)
const DT = ['type t = A | B int', 'constant a : t', 'goal G : a = A'];
export const DT1 = ['type t = A | B int', 'constant a : t', 'constant x : int', 'axiom h : a = B x', 'goal G : a = A'];
export const DT2 = ['type t = A | B int', 'constant a : t', 'axiom h : a = A', 'goal G : a = A'];
export const S0604: React.FC = () => {
  const S = useS();
  const wx = 450, wy = 740, R = 205;
  const spin = S.on('each') ? S.ease('bx', 30, -6) : 0;
  const second = S.ease('a', 30, -6);
  const free = S.on('each') ? (S.f - S.at('each')) * 0.13 * (1 - spin) : 0;
  // the ball: angle 0 is the right-hand sector (B _), pi the left-hand one (A)
  const ang = S.on('each') ? (spin < 1 ? free + spin * Math.PI * 4 : Math.PI * 4 + second * Math.PI * 3) : -Math.PI / 2;
  const br = lerp(R + 18, R - 58, Math.max(0, spin - 0.7) / 0.3 * (second > 0 && second < 1 ? 0 : 1));
  const bxv: P2 = [wx + br * Math.cos(ang), wy + br * Math.sin(ang)];
  const o1 = S.lin('bx', 12, 24), o2 = S.lin('a', 12, 24);
  const us = S.on('using'), sub = S.on('subst', 14);
  const stamp = S.ease('bx', 12, 54);
  const g1 = sub ? 'goal G : B x = A' : DT1[4], g2 = sub ? 'goal G : A = A' : DT2[3];
  return (
    <>
      <H color={ROSE}>destruct_term</H>
      <Sheet x={100} y={300} w={700} s={30} name="task" tag="copied from the source" lines={DT} />
      <Svg>
        <circle cx={wx} cy={wy} r={R + 38} fill="#4b2f1d" stroke="#8a6538" strokeWidth={6} />
        <path d={`M${wx},${wy - R} A${R},${R} 0 0 1 ${wx},${wy + R} Z`} fill={rgba(ROSE, 0.55)} stroke="#f0d9b0" strokeWidth={4} />
        <path d={`M${wx},${wy - R} A${R},${R} 0 0 0 ${wx},${wy + R} Z`} fill="#222a4c" stroke="#f0d9b0" strokeWidth={4} />
        <circle cx={wx} cy={wy} r={34} fill="#8a6538" stroke="#f0d9b0" strokeWidth={4} />
        <text x={wx - 92} y={wy - 60} textAnchor="middle" fontFamily={MONO} fontSize={52} fontWeight={700} fill={C.text}>A</text>
        <text x={wx + 92} y={wy - 60} textAnchor="middle" fontFamily={MONO} fontSize={52} fontWeight={700} fill={C.text}>B _</text>
        <circle cx={bxv[0]} cy={bxv[1]} r={17} fill="#ffffff" stroke="#b7c0dd" strokeWidth={3} />
      </Svg>
      <Illus x={590} y={960} />
      <Sheet x={980} y={300} w={820} s={30} name="task 1" tag={sub ? 'goal: illustration' : 'copied from the source'} lines={[DT1[0], DT1[1], {t: DT1[2], o: stamp}, {t: stamp > 0 ? DT1[3] : 'axiom h : a = B _', o: 1}, g1]} o={o1}>
        {stamp > 0 && !us ? <div style={{position: 'absolute', left: 22 + 16 * 18 - 8, top: 14 + 3 * LH(30), width: 34, height: LH(30), boxSizing: 'border-box', borderRadius: 8, border: `4px solid ${C.gold}`, opacity: 1 - S.lin('a', 10), transform: `scale(${1.5 - 0.5 * stamp})`}} /> : null}
        {us ? [[9, 2], [16, 3]].map(([c, l]) => <div key={l} style={{position: 'absolute', left: 22 + c * 18 - 8, top: 14 + l * LH(30) + 1, width: 34, height: LH(30) - 2, boxSizing: 'border-box', borderRadius: 8, border: `3px dashed ${C.gold}`, background: rgba(C.gold, 0.15)}} />) : null}
        {sub ? <div style={{position: 'absolute', left: 22 + 9 * 18 - 8, top: 14 + 4 * LH(30), width: 3 * 18 + 16, height: LH(30), boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${ROSE}`}} /> : null}
      </Sheet>
      <Sheet x={980} y={644} w={820} s={30} name="task 2" tag={sub ? 'goal: illustration' : 'copied from the source'} lines={[DT2[0], DT2[1], DT2[2], g2]} o={o2}>
        {sub ? <div style={{position: 'absolute', left: 22 + 9 * 18 - 8, top: 14 + 3 * LH(30), width: 18 + 16, height: LH(30), boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${ROSE}`}} /> : null}
      </Sheet>
      <Lbl at="using" out="subst" x={1390} y={880} s={30} c={C.gold} center><span style={{fontFamily: MONO}}>destruct_term using</span>: you pick the name</Lbl>
      <Lbl at="subst" x={1390} y={880} s={30} c={ROSE} center><span style={{fontFamily: MONO}}>destruct_term_subst</span>: a is replaced too</Lbl>
      <In at={0} d={8} x={1270} y={930} w={240} from="fade"><div style={{textAlign: 'center'}}><Chip mono color={ROSE} size={30} style={{opacity: 1 - S.lin('using', 8)}}>destruct_term a</Chip></div></In>
    </>
  );
};

// ---------------------------------------------------------------- S0605 Your turn: which one?
export const S0605: React.FC = () => (
  <>
    <H color={C.gold}>Your turn: which one?</H>
    <Sheet x={110} y={320} w={820} s={32} name="task 1" tag="copied from the source" lines={DT1} chip={{name: 'G', st: 'pending'}} />
    <Sheet x={990} y={320} w={820} s={32} name="task 2" tag="copied from the source" lines={DT2} chip={{name: 'G', st: 'pending'}} />
    <In at={0} d={8} x={460} y={610} w={1000} from="fade"><div style={{textAlign: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text}}>Which task can a prover prove?</div></In>
    <Ring x={960} y={800} />
  </>
);

// ---------------------------------------------------------------- S0606 Only one (the branch, called back)
export const S0606: React.FC = () => {
  const S = useS();
  const K: P2 = [960, 530];
  const sap = S.ease('only', 30, 24);
  const nv = S.lin('never', 12);
  return (
    <>
      <H color={ROSE}>Only one</H>
      <Sheet x={620} y={300} w={680} s={30} name="the original task" lines={DT} chip={{name: 'G', st: 'unknown'}} />
      <Svg>
        <BranchG p={[960, 300 + sheetH(3, 30)]} k={K} kids={[[520, 650], [1400, 650]]} sap={[0, sap]} up={0} w={9} />
        {sap >= 1 ? <circle cx={986} cy={556} r={11 + 2 * Math.sin(S.f / 8)} fill={W.proved} opacity={0.9} /> : null}
      </Svg>
      <Knot k={K} label="destruct_term a" c={ROSE} s={28} />
      <Sheet x={110} y={650} w={820} s={30} name="task 1" lines={DT1} chip={{name: 'G', st: 'invalid', from: 'pending', at: S.at('only') + 60}} />
      <Sheet x={990} y={650} w={820} s={30} name="task 2" lines={DT2} chip={{name: 'G', st: 'proved', from: 'pending', at: 'only'}} />
      <Lbl at="only" d={56} x={1140} y={512} s={28} c={W.proved}>the sap stops at the knot</Lbl>
      {nv > 0 ? <div style={{position: 'absolute', left: 1340, top: 300, width: 470, boxSizing: 'border-box', opacity: nv, padding: '14px 20px', borderRadius: 14, background: rgba(W.invalid, 0.12), border: `3px solid ${W.invalid}`, color: C.text}}>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>a world it allows</div>
        <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, marginTop: 4}}>a = B 0</div>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: W.invalid, marginTop: 4}}>so a = A is false</div>
      </div> : null}
      <Lbl at="never" d={130} x={960} y={930} s={32} center>a transformation can't make a false goal true</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0701 hide (poker chips)
const HD = {x: 260, y: 320, w: 1400, s: 36};
const TM = '(1 + 1)';
const HB = ['constant y : int', 'axiom h : forall x:int. x = (1 + 1)', 'goal G : (y - (1 + 1)) = ((1 + 1) - (1 + 1))'];
const occ = (l: string) => { const o: number[] = []; let i = l.indexOf(TM); while (i >= 0) { o.push(i); i = l.indexOf(TM, i + 1); } return o; };
const SPOTS: [number, number][] = [...occ(HB[1]).map(c => [3, c] as [number, number]), ...occ(HB[2]).map(c => [4, c] as [number, number])];
if (SPOTS.length !== 4) throw new Error('hide: four occurrences');
export const HIDDEN = ['constant y : int', 'constant t : int', 'axiom H : t = (1 + 1)', 'axiom h : forall x:int. x = t', 'goal G : (y - t) = (t - t)'];
[[HB[1], HIDDEN[3]], [HB[2], HIDDEN[4]]].forEach(([a, b]) => { if (a.split(TM).join('t') !== b) throw new Error('hide: ' + b); });
export const PChip: React.FC<{x: number; y: number; t?: string; r?: number; flip?: number; back?: string; o?: number}> = ({x, y, t = 't', r = 30, flip = 0, back = TM, o = 1}) => {
  const sc = Math.cos(Math.PI * flip), b = sc < 0;
  return <g transform={`translate(${x},${y}) scale(${Math.max(0.04, Math.abs(sc))},1)`} opacity={o}>
    <circle r={r} fill={b ? '#f5efe0' : '#b5362f'} stroke="#f5efe0" strokeWidth={r * 0.1} />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M0,${-r} L0,${-r * 0.74}`} stroke={b ? '#b5362f' : '#f5efe0'} strokeWidth={r * 0.26} transform={`rotate(${i * 45})`} />)}
    <circle r={r * 0.68} fill={b ? '#ffffff' : '#8f2620'} stroke="#f5efe0" strokeWidth={2} />
    <text y={b ? r * 0.12 : r * 0.28} textAnchor="middle" fontFamily={MONO} fontSize={b ? r * 0.36 : r * 0.9} fontWeight={700} fill={b ? '#7d1f1a' : '#ffffff'}>{b ? back : t}</text>
  </g>;
};
export const S0701: React.FC = () => {
  const S = useS();
  const cr = S.ease('creates', 14), eq = S.ease('creates', 14, 40);
  const fin = S.on('becomes');
  const ex = S.ease('becomes', 12);
  const lines = fin ? HIDDEN : [HB[0], {t: HIDDEN[1], o: cr}, {t: HIDDEN[2], o: eq}, HB[1], HB[2]];
  const cw = HD.s * 0.6;
  const stack: P2 = [1740, 830];
  return (
    <>
      <H color={FAM.hide}>hide</H>
      <Sheet x={HD.x} y={HD.y} w={HD.w} s={HD.s} name="task" tag="copied from the source" lines={lines} />
      <In at={0} d={8} x={260} y={650}><Chip mono color={FAM.hide} size={36}>hide t (1 + 1)</Chip></In>
      <Svg>
        {[0, 1, 2, 3, 4].map(i => <g key={i}><ellipse cx={stack[0]} cy={stack[1] + 90 - i * 18} rx={72} ry={22} fill="#b5362f" stroke="#f5efe0" strokeWidth={4} /></g>)}
        {SPOTS.map(([l, c], i) => {
          const p = S.ease('rep', 18, i * 9);
          if (p <= 0) return null;
          const tx = colX(HD.x, HD.s, c + 3.5), ty = lineTop(HD.y, HD.s, l) + 25;
          const x = lerp(stack[0], tx, p), y = lerp(stack[1], ty, p) - 90 * Math.sin(Math.PI * p);
          // a pill-wide chip covers the whole term once it lands
          return <g key={i} opacity={1 - ex}>
            {p >= 1 ? <rect x={tx - 3.5 * cw - 2} y={ty - 23} width={7 * cw + 4} height={46} rx={10} fill="#161e3f" /> : null}
            <PChip x={x} y={y} r={lerp(52, 28, p)} />
          </g>;
        })}
      </Svg>
      <Svg><PChip x={960} y={770} r={96} flip={S.ease('creates', 22, 44)} o={S.lin('creates', 10, 20)} /></Svg>
      <Lbl at="creates" d={60} x={1090} y={748} s={32} c={C.dim}>the chip's back: what t stands for</Lbl>
      <Lbl at="rep" d={40} out="becomes" x={960} y={920} s={32} c={FAM.hide} center>4 occurrences, 4 chips</Lbl>
      <Lbl at="becomes" d={16} x={960} y={920} s={32} c={C.text} center>same meaning, simpler shape</Lbl>
      <Illus x={1590} y={150} />
    </>
  );
};

// ---------------------------------------------------------------- S0702 hide_and_clear (radialProgressivePixelate)
export const S0702: React.FC = () => {
  const S = useS();
  const t = S.on('rem') ? S.f - S.at('rem') : -1;
  const p = clamp01(t / 34), gone = clamp01((t - 30) / 14);
  const close = S.ease('rem', 14, 48);
  const lh = LH(HD.s), ly = lineTop(HD.y, HD.s, 2);
  const lines = [HIDDEN[0], HIDDEN[1], {t: HIDDEN[2], o: t < 0 ? 1 : 0}, {t: HIDDEN[3], dy: -lh * close}, {t: HIDDEN[4], dy: -lh * close}];
  const shake = S.on('gone') ? Math.sin((S.f - S.at('gone')) / 3) * Math.exp(-(S.f - S.at('gone')) / 14) : 0;
  return (
    <>
      <H color={FAM.hide}>hide_and_clear</H>
      <Illus x={1590} y={150} />
      <Sheet x={HD.x} y={HD.y} w={HD.w} s={HD.s} h={sheetH(5, HD.s) - lh * close} name="task" lines={lines} />
      {t >= 0 && gone < 1 ? (
        <Fx x={HD.x + 10} y={ly - 8} w={760} h={lh + 16} effects={[radialProgressivePixelate({center: [0.32, 0.5], width: lerp(0.1, 2.6, p), height: lerp(0.4, 9, p), start: 0, startBlockSize: lerp(1, 46, p), endBlockSize: 1})]} style={{opacity: 1 - gone}}>
          <div style={{position: 'absolute', inset: 0, background: '#171f41'}} />
          <CodeLine t={HIDDEN[2]} s={HD.s} x={12} y={8} />
        </Fx>
      ) : null}
      <In at={0} d={8} x={260} y={650}><Chip mono color={FAM.hide} size={36}>hide_and_clear t (1 + 1)</Chip></In>
      <Svg>
        <PChip x={960} y={800} r={96} flip={0.22 * shake} />
        {S.on('gone') ? <g opacity={S.lin('gone', 10, 10)}><circle cx={1042} cy={868} r={30} fill={W.invalid} /><path d="M1031,857 L1053,879 M1053,857 L1031,879" stroke={C.bg} strokeWidth={7} strokeLinecap="round" /></g> : null}
      </Svg>
      <Lbl at="gone" d={14} x={1100} y={780} s={34} c={C.text}>no back to turn over: the term is gone</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0801 The moves (a tree that blossoms)
type Kn = {id: string; k: P2; p: P2; kids: P2[]; label: string; c: string; cue: string; lv: number};
const KN: Kn[] = [
  {id: 'K1', p: [960, 292], k: [960, 360], kids: [[560, 438], [1360, 438]], label: 'split_goal', c: FAM.split, cue: 'f1', lv: 2},
  {id: 'K2', p: [560, 482], k: [560, 550], kids: [[560, 628]], label: 'intros', c: FAM.ctx, cue: 'f2', lv: 1},
  {id: 'K3', p: [560, 672], k: [560, 740], kids: [[430, 828], [690, 828]], label: 'apply', c: FAM.back, cue: 'f3', lv: 0},
  {id: 'K4', p: [1360, 482], k: [1360, 550], kids: [[1120, 628], [1600, 628]], label: 'assert', c: FAM.fwd, cue: 'f4', lv: 1},
  {id: 'K5', p: [1600, 672], k: [1600, 740], kids: [[1470, 828], [1730, 828]], label: 'case', c: FAM.cases, cue: 'f5', lv: 0},
  {id: 'K6', p: [1120, 672], k: [1120, 740], kids: [[1120, 828]], label: 'hide', c: FAM.hide, cue: 'f6', lv: 0},
];
const Blossom: React.FC<{x: number; y: number; c: string; p: number; r?: number}> = ({x, y, c, p, r = 26}) => p <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${p}) rotate(${40 * (1 - p)})`}>
    {[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={0} cy={-r * 0.72} rx={r * 0.46} ry={r * 0.7} fill={c} stroke={C.bg} strokeWidth={2} transform={`rotate(${i * 72})`} />)}
    <circle r={r * 0.34} fill="#fff6d8" />
  </g>
);
export const S0801: React.FC = () => {
  const S = useS();
  const t = S.on('sap') ? S.f - S.at('sap') : -1;
  const LV = 30; // frames for the sap to climb one knot
  const kidSap = (lv: number) => clamp01((t - 10 - lv * LV) / 12), upSap = (lv: number) => clamp01((t - 24 - lv * LV) / 10);
  const tile = (lv: number, x: number, y: number, key: string) => { const st: Status = t >= lv * LV + 4 ? 'proved' : 'pending'; return <Tile key={key} x={x} y={y + 22} st={st} />; };
  const grow = (k: Kn) => S.ease('tree', 20, 2 + (2 - k.lv) * 8);
  return (
    <>
      <H color={C.gold}>When a prover is stuck</H>
      <Illus x={1590} y={150} />
      <Svg>{KN.map(k => <BranchG key={k.id} p={k.p} k={k.k} kids={k.kids} grow={grow(k)} sap={k.kids.map(() => kidSap(k.lv))} up={upSap(k.lv)} />)}</Svg>
      {tile(3, 960, 248, 'root')}
      {KN.map(k => {
        const lit = S.ease(k.cue, 14), pop = 1 + 0.18 * Math.sin(Math.PI * lit);
        return <React.Fragment key={k.id}>
          {k.kids.map((c, i) => <React.Fragment key={i}>{tile(k.lv, c[0], c[1], `${k.id}${i}`)}</React.Fragment>)}
          <Knot k={k.k} label={k.label} c={k.c} s={30} o={0.38 + 0.62 * lit} scale={pop} />
        </React.Fragment>;
      })}
      <Svg>{KN.map(k => { const w = k.label.length * 18 / 2 + 38; return <Blossom key={k.id} x={k.k[0] + w} y={k.k[1] - 12} c={k.c} p={S.on('sap', 22 + k.lv * LV) ? S.sp('sap', 22 + k.lv * LV) : 0} />; })}</Svg>
      <Lbl at="sap" d={LV * 3 + 14} x={960} y={920} s={34} c={W.proved} center>every new task proved: so is the one you started with</Lbl>
    </>
  );
};
