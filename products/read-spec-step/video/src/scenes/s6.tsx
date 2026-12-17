// Scenes for section 6: Writing a spec (S6-1 braces read as a sentence, S6-2 a waymark on the trail map, S6-3 the map legend)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {P} from '../palette';
import {KCard, cg, Mark, Lbl, LeanLine, Fingerpost, Foot, txt, lerp, clamp01, mix, useF, MONOF, MAG, TAN, CONT} from '../motifs';

// ================================================================ S6-1 The spec notation
export const F22: React.FC = () => {
  const {S, fi, fo} = useF();
  const T0 = 'f args ⦃ x => P x ⦄';
  const s = 76, cw = s * 0.6, X0 = 960 - (T0.length * cw) / 2, Y0 = 270;
  const cx = (n: number) => X0 + n * cw;
  const glossO = fo('17.12s', 12);
  const sentO = fi('17.12s', 12, 6);
  const ADD = `(h : x.val + y.val ≤ U32.max) :\n  x + y ⦃ z => z.val = x.val + y.val ⦄`;
  const AL = ADD.split('\n');
  const ga = cg(100, 640, 34);
  const zi = AL[1].indexOf('z.val'), ob = AL[1].indexOf('⦃'), cb = AL[1].indexOf('⦄');
  const fall = (k: string) => (S.on(k) ? S.ease(k, 18) : 0);
  return (
    <>
      <H color={C.gold} at="0.00s">The spec notation</H>
      <LeanLine x={X0} y={Y0} t={T0} s={s} o={fi('5.92s', 12)} />
      {[{k: '7.04s', c: 3, t: 'f, run on its arguments,', y: 0}, {k: '9.04s', c: 10.5, t: 'returns some x', y: 52}, {k: '10.80s', c: 16, t: 'with property P', y: 0}, {k: '13.84s', c: 7.5, t: 'succeeds', y: 104, gold: true}].map((q, i) => (
        <React.Fragment key={i}>
          <Svg><line x1={cx(q.c)} y1={Y0 + 108} x2={cx(q.c)} y2={Y0 + 128 + q.y} stroke={rgba(q.gold ? C.gold : C.dim, 0.7)} strokeWidth={2.5} opacity={fi(q.k, 8) * glossO} /></Svg>
          <Lbl x={cx(q.c)} y={Y0 + 132 + q.y} center width={420} s={32} c={q.gold ? C.gold : C.text} w={q.gold ? 800 : 600} italic o={fi(q.k, 10) * glossO}>{q.t}</Lbl>
        </React.Fragment>
      ))}
      <Lbl x={960} y={Y0 + 140} center width={1700} s={38} c={C.text} w={600} italic o={sentO}>
        f, run on its arguments, <span style={{color: C.gold, fontWeight: 800}}>succeeds</span>, and returns some x with property P
      </Lbl>
      <In at="20.00s" x={760} y={Y0 + 212} w={400} from="pop">
        <div style={{display: 'inline-block', padding: '8px 22px', borderRadius: 999, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.12), ...txt(30, 800, C.gold)}}>total correctness</div>
      </In>
      <Lbl x={1180} y={Y0 + 222} s={28} c={C.dim} italic o={fi('22.96s', 10)}>no <span style={{color: C.red, fontFamily: MONOF}}>fail</span>, no <span style={{color: C.dim, fontFamily: MONOF}}>div</span></Lbl>
      <Svg>
        {S.on('20.00s') ? <g opacity={fi('21.92s', 10)}>
          <Fingerpost id="f22" x={1600} y={970} sc={0.7} arms={{ok: {}, fail: {fall: fall('21.92s'), ghost: fi('37.52s', 10), strike: S.on('37.52s') ? S.ease('37.52s', 14, 6) : 0}, div: {fall: fall('22.96s')}}} />
        </g> : null}
      </Svg>
      <Lbl x={1440} y={970 - 0.7 * 390 + 40} s={32} mono c={C.amber} w={800} o={fi('37.52s', 10, 12)}>h</Lbl>
      {/* the shape of the addition spec */}
      <In at="24.96s" x={0} y={0} from="up">
        <KCard x={100} y={640} w={980} s={34} title="Lean · the shape of the addition spec (U32 form) · example" code={ADD} />
      </In>
      <Mark g={ga} l={0} a={5} b={18} c={C.gold} kind="box" o={fi('28.80s', 8)} />
      <Mark g={ga} l={0} a={19} b={28} c={C.amber} kind="box" o={fi('30.00s', 8)} />
      <Mark g={ga} l={1} a={ob} b={ob + 1} c={C.gold} kind="fill" o={fi('32.12s', 8)} />
      <Mark g={ga} l={1} a={cb} b={cb + 1} c={C.gold} kind="fill" o={fi('32.12s', 8)} />
      <Mark g={ga} l={1} a={zi} b={zi + 21} c={C.green} kind="box" o={fi('34.56s', 8)} />
      <Mark g={ga} l={0} a={1} b={2} c={C.amber} kind="under" o={fi('35.56s', 8)} />
    </>
  );
};

// ================================================================ S6-2 Naming the way back, and @[step]
export const F23: React.FC = () => {
  const {S, fi, fo} = useF();
  const T0 = 'f args ⦃ x back => … ⦄';
  const s = 64, cw = s * 0.6, X0 = 960 - (T0.length * cw) / 2, Y0 = 250;
  const cx = (n: number) => X0 + n * cw;
  const bi = T0.indexOf('back'), ei = T0.indexOf('…');
  // the @[step] card shrinking into a pin
  const shrink = S.on('15.76s') ? S.ease('15.76s', 18) : 0;
  const PIN = {x: 1330, y: 720};
  const CX0 = 140, CY0 = 450;
  // routes
  const route = (pts: number[][], p: number) => {
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) d += ` L${pts[i][0]},${pts[i][1]}`;
    return d;
  };
  const len = (pts: number[][]) => pts.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0);
  const draw = (pts: number[][], p: number, c: string, w = 5, lit = 0) => {
    const L = len(pts);
    return <path d={route(pts, p)} fill="none" stroke={mix(c, C.gold, lit)} strokeWidth={w + 2 * lit} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - clamp01(p))} />;
  };
  const over = (from: number[], p: number) => {
    const to = [1790, 690];
    const mx = (from[0] + to[0]) / 2, my = Math.min(from[1], to[1]) - 170;
    const L = 650;
    return <path d={`M${from[0]},${from[1]} Q${mx},${my} ${to[0]},${to[1]}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" opacity={clamp01(p * 3)} style={{clipPath: `inset(0 ${(1 - clamp01(p)) * 100}% 0 0)`}} />;
  };
  const gRoute = [[720, 960], [940, 900], [1100, 800], [PIN.x - 10, PIN.y + 10]];
  const r2 = [[720, 520], [960, 600], [1150, 660], [PIN.x - 14, PIN.y - 4]];
  const r3 = [[800, 1000], [1060, 960], [1220, 860], [PIN.x - 6, PIN.y + 16]];
  const pg = S.on('20.08s') ? S.ease('20.08s', Math.round((22.24 - 20.08) * 30)) : 0;
  const po = S.on('24.76s') ? S.ease('24.76s', 30) : 0;
  const p23 = S.on('28.64s') ? S.ease('28.64s', 30) : 0;
  const p23o = S.on('28.64s', 30) ? S.ease('28.64s', 30, 30) : 0;
  const bu = (i: number) => (S.on('33.84s', i * 6) ? S.lin('33.84s', 8, i * 6) : 0);
  // the scrub: deterministic short strokes inside region f
  const scrub: React.ReactNode[] = [];
  for (let i = 0; i < 90; i++) {
    const a = (i * 137.5) % 360, r = 30 + ((i * 53) % 150);
    const x = 1560 + Math.cos(a * Math.PI / 180) * r * 1.2, y = 760 + Math.sin(a * Math.PI / 180) * r * 0.9;
    scrub.push(<path key={i} d={`M${x},${y} l${6 + (i % 5) * 2},${-10 - (i % 4) * 3} m0,0 l${4 + (i % 3) * 3},${8 + (i % 4) * 2}`} stroke={rgba('#7f9a6a', 0.75)} strokeWidth={2.5} fill="none" />);
  }
  return (
    <>
      <H color={C.gold} at="0.00s">Naming the way back, and @[step]</H>
      <LeanLine x={X0} y={Y0} t={T0} s={s} o={fi('3.60s', 12)} spans={S.on('6.80s') ? [{l: 0, a: bi, b: bi + 4, c: mix(P.code, MAG, fi('6.80s', 8))}] : []} />
      <Lbl x={cx(9.5)} y={Y0 + 100} center width={200} s={30} c={C.gold} w={800} italic o={fi('4.72s', 10)}>get</Lbl>
      <Lbl x={cx(13)} y={Y0 + 100} center width={200} s={30} c={MAG} w={800} italic o={fi('6.80s', 10)}>put</Lbl>
      {S.on('12.00s') ? <div style={{position: 'absolute', left: cx(ei) - 8, top: Y0 + 6, width: cw + 16, height: s * 1.1, borderRadius: 12, background: rgba(C.gold, 0.2), boxShadow: `0 0 24px ${rgba(C.gold, 0.6)}`, opacity: fi('12.00s', 10)}} /> : null}
      <Lbl x={cx(ei + 2)} y={Y0 + 100} s={30} c={C.gold} w={700} italic o={fi('12.00s', 10)}>what each one does</Lbl>
      {/* the trail map */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', inset: 0, opacity: fi('s1', 12)}}>
          <div style={{position: 'absolute', left: 680, top: 450, width: 1160, height: 560, borderRadius: 20, background: 'linear-gradient(180deg,#141b30,#10162a)', border: `2px solid ${rgba(TAN, 0.45)}`}} />
          <Svg>
            {[0, 1, 2, 3].map(i => <path key={i} d={`M700,${560 + i * 120} C900,${520 + i * 120} 1100,${620 + i * 110} 1300,${570 + i * 120} S1700,${540 + i * 120} 1820,${580 + i * 115}`} fill="none" stroke={rgba(CONT, 0.35)} strokeWidth={2} />)}
            <ellipse cx={1560} cy={760} rx={240} ry={190} fill={rgba('#5d7a4a', 0.12)} stroke={rgba('#7f9a6a', 0.6)} strokeWidth={3} strokeDasharray="10 8" />
            {scrub}
          </Svg>
          <Lbl x={1560} y={540} center width={200} s={40} mono c={C.text} w={800}>f</Lbl>
          <Lbl x={1560} y={940} center width={300} s={24} c={C.dim} italic>f's body</Lbl>
          <div style={{position: 'absolute', left: 1700, top: 460}}><Illus x={0} y={0} t="illustration" /></div>
        </div>
      ) : null}
      {/* the card, then the pin */}
      {S.on('s1') && shrink < 1 ? (
        <div style={{position: 'absolute', left: lerp(CX0, PIN.x - 20, shrink), top: lerp(CY0, PIN.y - 60, shrink), transform: `scale(${1 - 0.9 * shrink})`, transformOrigin: '0 0', opacity: fi('s1', 10) * (1 - shrink * 0.6)}}>
          <KCard x={0} y={0} w={500} s={30} title="Lean · a spec you write" code={`@[step]\ntheorem f_spec … :\n  f args ⦃ x => … ⦄`} lit={i => i === 0 ? fi('14.16s', 8) : 0} litC={C.green} />
        </div>
      ) : null}
      {shrink >= 1 ? (
        <Svg>
          <g transform={`translate(${PIN.x},${PIN.y})`}>
            <line x1={0} y1={0} x2={0} y2={-70} stroke={TAN} strokeWidth={5} />
            <circle cx={0} cy={-80} r={20} fill={mix('#3a4a30', C.green, fi('16.48s', 10))} stroke={C.green} strokeWidth={4} />
            <circle cx={0} cy={-80} r={34} fill="none" stroke={rgba(C.green, 0.5 * fi('16.48s', 10))} strokeWidth={3} />
          </g>
        </Svg>
      ) : null}
      <Lbl x={PIN.x} y={PIN.y - 160} center width={300} s={28} mono c={C.green} w={800} o={fi('16.48s', 10)}>@[step]</Lbl>
      <Lbl x={PIN.x - 300} y={PIN.y - 150} s={26} c={C.green} italic o={fi('16.48s', 10, 8) * fo('20.08s', 8)}>on the map</Lbl>
      {/* routes */}
      <Svg>
        {pg > 0 ? draw(gRoute, pg, C.blue, 5, bu(1)) : null}
        {p23 > 0 ? draw(r2, p23, C.blue, 5, bu(2)) : null}
        {p23 > 0 ? draw(r3, p23, C.blue, 5, bu(0)) : null}
        {po > 0 ? over([PIN.x + 6, PIN.y - 10], po) : null}
        {p23o > 0 ? over([PIN.x + 6, PIN.y - 20], p23o) : null}
      </Svg>
      {po > 0 ? (() => {
        // the gold tag riding over the scrub
        const t = clamp01(po), from = [PIN.x + 6, PIN.y - 10], to = [1790, 690];
        const mx = (from[0] + to[0]) / 2, my = Math.min(from[1], to[1]) - 170;
        const x = (1 - t) * (1 - t) * from[0] + 2 * (1 - t) * t * mx + t * t * to[0], y = (1 - t) * (1 - t) * from[1] + 2 * (1 - t) * t * my + t * t * to[1];
        return <div style={{position: 'absolute', left: x - 34, top: y - 46, padding: '2px 10px', borderRadius: 8, background: rgba(C.gold, 0.2), border: `2px solid ${C.gold}`, ...txt(22, 800, C.gold, true)}}>spec</div>;
      })() : null}
      <Lbl x={gRoute[0][0] + 10} y={gRoute[0][1] - 52} s={30} mono c={C.blue} w={800} o={fi('20.08s', 10)}>g</Lbl>
      <Lbl x={r2[0][0] + 10} y={r2[0][1] - 52} s={30} mono c={C.blue} w={800} o={fi('28.64s', 10)}>h</Lbl>
      <Lbl x={r3[0][0] + 80} y={r3[0][1] - 52} s={30} mono c={C.blue} w={800} o={fi('28.64s', 10)}>k</Lbl>
      <Lbl x={1100} y={460 + 12} s={26} c={C.gold} italic o={fi('24.76s', 10)}>uses the spec, never enters f's body</Lbl>
      <Lbl x={140} y={900} s={32} c={C.text} w={700} o={fi('28.64s', 12)}>prove a spec once:<br /><span style={{color: C.gold}}>every caller gets it for free</span></Lbl>
      <Lbl x={140} y={820} s={30} c={C.gold} w={800} italic o={fi('33.84s', 10)}>built bottom-up</Lbl>
    </>
  );
};

// ================================================================ S6-3 The tactic kit
export const F24: React.FC = () => {
  const {S, fi} = useF();
  const LX = 180, RX = 1000, Y = [370, 500, 630];
  const entry = (k: string, x: number, y: number, icon: React.ReactNode, name: React.ReactNode, gloss: string, dim = false) => (
    <In at={k} x={x} y={y} w={780} h={100} from="left">
      <div style={{position: 'absolute', left: 0, top: 0, width: 100, height: 90}}>{icon}</div>
      <div style={{position: 'absolute', left: 120, top: 2, ...txt(40, 800, dim ? C.dim : C.teal, true)}}>{name}</div>
      <div style={{position: 'absolute', left: 120, top: 54, ...txt(26, 500, C.dim)}}>{gloss}</div>
    </In>
  );
  const unf = S.on('1.52s') ? S.ease('1.52s', 24, 6) : 0;
  const wig = S.on('20.88s') ? 1 - S.ease('20.88s', 30, 8) : 1;
  const wpath = Array.from({length: 21}, (_, i) => `${10 + i * 4},${45 + Math.sin(i * 0.9) * 22 * wig}`).join(' ');
  return (
    <>
      <H color={C.gold} at="0.00s">The tactic kit</H>
      <In at="0.48s" x={120} y={250} w={1680} h={760} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `3px solid ${rgba(TAN, 0.6)}`, background: 'linear-gradient(180deg,#161d36,#11172c)'}} />
        <div style={{position: 'absolute', left: 60, top: 30, ...txt(30, 800, TAN), letterSpacing: 2, textTransform: 'uppercase'}}>moving through code</div>
        <div style={{position: 'absolute', left: 880, top: 30, ...txt(30, 800, TAN), letterSpacing: 2, textTransform: 'uppercase'}}>closing goals</div>
        <div style={{position: 'absolute', left: 840, top: 30, bottom: 30, width: 2, background: rgba(TAN, 0.3)}} />
      </In>
      <Illus x={1600} y={965} t="illustration" at="0.48s" />
      {entry('1.52s', LX, Y[0], (
        <svg width={100} height={90}>
          <rect x={10} y={20} width={40} height={52} fill={rgba(TAN, 0.25)} stroke={TAN} strokeWidth={3} />
          <g transform={`translate(50,20) scale(${unf},1)`}><rect x={0} y={0} width={40} height={52} fill={rgba(TAN, 0.15)} stroke={TAN} strokeWidth={3} /><path d="M6 40 L18 22 L30 32" fill="none" stroke={C.teal} strokeWidth={3} /></g>
        </svg>
      ), 'unfold', 'opens a definition: see its body')}
      {entry('5.28s', LX, Y[1], <svg width={100} height={90}><Foot x={50} y={50} sc={1.1} c={C.teal} /></svg>, 'step', 'the next call, by its registered spec')}
      {entry('10.80s', LX, Y[2], <svg width={100} height={90}><Foot x={18} y={58} sc={0.6} c={C.teal} /><Foot x={42} y={38} sc={0.6} c={C.teal} flip /><Foot x={66} y={58} sc={0.6} c={C.teal} /><Foot x={88} y={38} sc={0.6} c={C.teal} flip /></svg>, 'step*', 'that, repeatedly')}
      {entry('14.48s', RX, Y[0], (
        <svg width={100} height={90}><line x1={10} y1={60} x2={90} y2={60} stroke={C.slate} strokeWidth={4} />{[10, 30, 50, 70].map(x => <line key={x} x1={x} y1={52} x2={x} y2={68} stroke={C.slate} strokeWidth={3} />)}<line x1={86} y1={24} x2={86} y2={70} stroke={C.red} strokeWidth={4} /><line x1={78} y1={24} x2={94} y2={24} stroke={C.red} strokeWidth={4} /></svg>
      ), 'scalar_tac', 'bounded integers: bounds, overflow, indices')}
      {entry('20.88s', RX, Y[1], <svg width={100} height={90}><polyline points={wpath} fill="none" stroke={C.teal} strokeWidth={4} strokeLinecap="round" /></svg>, <span>simp<span style={{color: C.dim}}>, </span>simp_all</span>, 'simplify')}
      {entry('23.76s', RX, Y[2], (
        <svg width={100} height={90}><text x={14} y={60} fill={C.teal} fontFamily={MONOF} fontSize={44} fontWeight={800}>+</text><line x1={44} y1={46} x2={58} y2={46} stroke={C.teal} strokeWidth={3} /><text x={58} y={60} fill={C.teal} fontFamily={MONOF} fontSize={44} fontWeight={800}>=</text></svg>
      ), 'agrind', 'arithmetic with reasoning about equalities')}
      {/* old names */}
      {entry('29.84s', LX + 100, 780, <svg width={100} height={90}><Foot x={50} y={50} sc={0.9} c={C.dim} /></svg>, 'progress', '', true)}
      {entry('29.84s', LX + 100, 880, <svg width={100} height={90}><Foot x={30} y={56} sc={0.55} c={C.dim} /><Foot x={60} y={40} sc={0.55} c={C.dim} flip /></svg>, 'progress*', '', true)}
      <Svg>
        <Arrow x1={LX + 210} y1={805} x2={LX + 60} y2={Y[1] + 100} at="32.56s" color={C.dim} w={3} bend={60} />
        <Arrow x1={LX + 210} y1={905} x2={LX + 40} y2={Y[2] + 100} at="32.56s" d={4} color={C.dim} w={3} bend={90} />
      </Svg>
      <Lbl x={LX + 540} y={850} s={28} c={C.dim} italic o={fi('32.56s', 10)}>old names</Lbl>
    </>
  );
};
