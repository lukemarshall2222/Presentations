// Scenes for section 8: Every function has a fixed point
import React from 'react';
import {C, MONO, rgba, useS} from '../kit';
import {Illus, Layer, Term, Gear, BetaGear, Ledger, Cap, Tx, lerp, cl, gx, txt, tw, gearPath} from '../motifs';

const FromEx: React.FC = () => <div style={{position: 'absolute', left: 100, top: 128, ...txt(24, 700, C.amber), letterSpacing: 2, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.amber, 0.6)}`, borderRadius: 8, padding: '3px 12px'}}>from the exercises</div>;

// ---------------------------------------------------------------- F33: fixed points in ordinary maths
export const F33: React.FC = () => {
  const S = useS();
  const sq: [number, number, string][] = [[0, 0, '5.92s'], [1, 1, '6.72s'], [2, 4, '7.0s'], [3, 9, '7.3s']];
  const sc: [number, number, string][] = [[0, 1, '8.64s'], [1, 2, '8.9s'], [2, 3, '9.16s'], [3, 4, '9.42s']];
  let diff = 0, cur = '';
  [...sq, ...sc].forEach(([a, b, k]) => { if (S.on(k)) { diff = b - a; cur = k; } });
  const ang = Math.max(-60, Math.min(120, diff * 22));
  const gx0 = 1480, gy0 = 520;
  const cell = (row: number, i: number, a: number, b: number, k: string, c: string) => {
    if (!S.on(k)) return null;
    const x = 560 + i * 200, y = row;
    const fixed = a === b;
    const now = cur === k;
    return <g key={k} opacity={S.lin(k, 6)}>
      <rect x={x - 80} y={y - 50} width={160} height={74} rx={14} fill={now ? rgba(c, 0.12) : 'transparent'} stroke={now ? c : C.line} strokeWidth={3} />
      <Tx x={x} y={y} s={40} mono a="middle" c={C.paper}>{`${a}→${b}`}</Tx>
      {fixed ? <circle cx={x} cy={y - 14} r={60} fill="none" stroke={C.green} strokeWidth={4} /> : null}
      {row > 600 && S.on('10.64s') ? <path d={`M${x + 70} ${y + 40} q40 30 80 0`} fill="none" stroke={C.red} strokeWidth={3} markerEnd="" opacity={S.lin('10.64s', 10)} /> : null}
    </g>;
  };
  return (
    <>
      <Layer>
        <Tx x={140} y={400} s={44} mono c={C.text} o={S.lin('4.24s', 10)}>n ↦ n²</Tx>
        <Tx x={140} y={700} s={44} mono c={C.text} o={S.lin('7.68s', 10)}>n ↦ n + 1</Tx>
        {sq.map(([a, b, k], i) => cell(400, i, a, b, k, b === a ? C.green : C.red))}
        {sc.map(([a, b, k], i) => cell(700, i, a, b, k, C.red))}
        {/* the dial test indicator */}
        <g transform={`translate(${gx0} ${gy0})`} opacity={S.lin('2.0s', 10)}>
          <circle r={170} fill="#232833" stroke={C.paper} strokeWidth={6} />
          {Array.from({length: 21}, (_, i) => { const a = (-90 + i * 9) * Math.PI / 180; return <line key={i} x1={140 * Math.cos(a)} y1={140 * Math.sin(a)} x2={(i % 5 ? 152 : 132) * Math.cos(a)} y2={(i % 5 ? 152 : 132) * Math.sin(a)} stroke={C.dim} strokeWidth={i % 5 ? 2 : 4} transform="rotate(-90)" />; })}
          <text x={0} y={-80} fontSize={36} fill={C.green} fontFamily={MONO} textAnchor="middle" fontWeight={700}>0</text>
          <g transform={`rotate(${ang})`}><line x1={0} y1={20} x2={0} y2={-130} stroke={diff ? C.red : C.green} strokeWidth={7} strokeLinecap="round" /></g>
          <circle r={14} fill={C.paper} />
          <rect x={-14} y={170} width={28} height={90} fill="#5d636e" />
          <circle cx={0} cy={272} r={14} fill={C.paper} />
          <text x={0} y={80} fontSize={34} fill={diff ? C.red : C.green} fontFamily={MONO} textAnchor="middle" fontWeight={700}>{diff ? `+${diff}` : '0'}</text>
        </g>
      </Layer>
      <Cap x={gx0} y={830} at="2.88s" out="4.24s" center width={400} s={32} c={C.dim}>needle at 0: in = out</Cap>
      <Cap x={140} y={440} at="6.72s" s={30} c={C.green}>two fixed points: 0 and 1</Cap>
      <Cap x={140} y={740} at="10.64s" s={30} c={C.red}>none: every number moves</Cap>
      <Illus x={1580} y={200} at="2.88s" />
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F34: every term has one
export const F34: React.FC = () => {
  const S = useS();
  const Msrc = 'M := (λx. L(xx))(λx. L(xx))', s = 46, X0 = 140, Y1 = 380, Y2 = 470;
  const red = 'L((λx. L(xx))(λx. L(xx)))';
  const xxGlow = S.on('14.4s') ? S.lin('14.4s', 10) : 0;
  const tag = S.ease('16.36s', 20);
  const spin = S.on('23.36s') && !S.on('29.68s') ? (S.f - S.at('23.36s')) * 28 : 0;
  const swap = S.on('24.56s');
  const chO = S.lin('23.36s', 12);
  const t1x = gx(X0, Msrc, 12, s), r0 = X0 + tw('→β ', s);
  return (
    <>
      <Layer>
        <Term x={140} y={240} src="for every L, there is an M with  LM =β M" s={40} plain o={S.lin('2.64s', 10)} col={{33: C.amber, 34: C.amber, 35: C.amber, 36: C.amber, 37: C.amber, 38: C.amber, 39: C.amber}} />
        {S.on('4.88s') ? <g transform="translate(1180 228)" opacity={S.lin('4.88s', 10)}>
          <path d={gearPath(34, 10)} fill={rgba(C.amber, 0.15)} stroke={C.amber} strokeWidth={3} />
          <circle cx={0} cy={-36} r={13} fill="none" stroke={C.amber} strokeWidth={4} />
          <text x={56} y={12} fontSize={30} fill={C.amber} fontFamily="Figtree" fontWeight={700}>one step</text>
        </g> : null}
        {S.on('7.12s') ? <Term x={X0} y={Y1} src={Msrc} s={s} o={S.lin('7.12s', 12)} hl={S.on('9.2s') && !S.on('13.52s') ? [[5, 27, C.amber, 0.2]] : undefined}
          glow={xxGlow ? {12: xxGlow, 13: xxGlow, 23: xxGlow, 24: xxGlow} : undefined} col={xxGlow ? {12: C.red, 13: C.red, 23: C.red, 24: C.red} : undefined} /> : null}
        {S.on('10.8s') ? <g opacity={S.lin('10.8s', 12)}>
          <Term x={X0 + tw('M := ', s) - tw('→β ', s)} y={Y2} src={'→β ' + red} s={s} />
          {S.on('12.4s') ? <g opacity={S.lin('12.4s', 10)}>
            <path d={`M${gx(r0 + tw('M := ', s) - tw('→β ', s), red, 1, s) - 10} ${Y2 + 18} v14 H${gx(r0 + tw('M := ', s) - tw('→β ', s), red, 24, s) + 10} v-14`} fill="none" stroke={C.amber} strokeWidth={3} />
            <Tx x={(gx(r0 + tw('M := ', s) - tw('→β ', s), red, 1, s) + gx(r0 + tw('M := ', s) - tw('→β ', s), red, 24, s)) / 2} y={Y2 + 66} s={36} mono a="middle" c={C.amber}>M</Tx>
            <Tx x={X0 + tw('M := ', s) - tw('→β ', s) + tw('→β ' + red, s) + 30} y={Y2} s={46} mono c={C.text}>≡  LM</Tx>
          </g> : null}
        </g> : null}
        {/* the parked tag returns */}
        {tag > 0 ? <path d={`M${t1x + 12} ${Y1 - 42} Q ${(t1x + 980) / 2} ${Y1 - 110} 975 ${Y1 - 22}`} stroke={C.paper} strokeWidth={3} fill="none" opacity={tag} />  : null}
        {S.on('23.36s') ? <Term x={X0} y={800} src="L(YL) =β YL" s={46} o={S.lin('23.36s', 10)} /> : null}
        {S.on('18.88s') ? <Term x={X0} y={640} src="Y ≡ λy. (λx. y(xx))(λx. y(xx))" s={46} o={S.lin('18.88s', 12)} /> : null}
        {/* the lathe chuck */}
        {chO > 0 ? <g transform="translate(1440 800)" opacity={chO}>
          <circle r={150} fill="#2c323e" stroke={C.paper} strokeWidth={5} />
          <g transform={`rotate(${spin})`}>
            {[0, 120, 240].map(a => <rect key={a} x={-22} y={-145} width={44} height={70} rx={6} fill="#8d939e" transform={`rotate(${a})`} />)}
            <rect x={-70} y={-48} width={140} height={96} rx={10} fill={swap ? rgba(C.green, 0.25) : rgba(C.paper, 0.2)} stroke={swap ? C.green : C.paper} strokeWidth={3} opacity={spin ? 0.5 : 1} />
            {!spin ? <text y={swap ? -16 : -14} fontSize={swap ? 26 : 40} fill={C.text} fontFamily={MONO} textAnchor="middle" fontWeight={700}>{swap ? 'add one' : 'L'}</text> : null}
          </g>
          {spin ? <><circle r={120} fill="none" stroke={rgba(C.paper, 0.25)} strokeWidth={30} /><circle r={70} fill="none" stroke={rgba(C.paper, 0.18)} strokeWidth={40} /></> : null}
          <circle r={18} fill={C.amber} />
        </g> : null}
      </Layer>
      {tag > 0 ? <div style={{position: 'absolute', left: 960, top: Y1 - 40 - (1 - tag) * 120, opacity: tag, transform: `rotate(${6 + (1 - tag) * 30}deg)`, padding: '6px 18px', background: rgba(C.red, 0.9), borderRadius: 6, ...txt(30, 800, '#1a0f10'), clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 14% 100%, 0 50%)', paddingLeft: 30}}>parked</div> : null}
      <Cap x={1150} y={Y1 - 34} at="16.36s" out="18.88s" s={30} c={C.red}>self-application: this is the trick</Cap>
      
      <Cap x={1440} y={970} at="23.36s" out="24.56s" center width={400} s={26} c={C.amber}>the centre stays put</Cap>
      <Cap x={140} y={850} at="24.56s" s={32} c={C.dim}>in the chuck: add one, as a λ-term</Cap>
      <Cap x={140} y={900} at="27.12s" s={34} c={C.amber} w={700}>a fixed point, but not a number</Cap>
      <Illus x={1600} y={600} at="23.36s" />
      <BetaGear ticks={['10.8s']} />
    </>
  );
};

// ---------------------------------------------------------------- F35: recursive equations come free
export const F35: React.FC = () => {
  const S = useS();
  const eq = 'M =β …M…', s = 64, X = 140, Y = 320;
  const mx = gx(X, eq, 6, s);
  const drill = S.on('7.76s') ? S.ease('7.76s', 14) * (1 - S.ease('8.6s', 14)) : 0;
  const bored = S.on('8.4s');
  return (
    <>
      <Layer>
        {S.on('5.44s') ? <Term x={X} y={Y} src={eq} s={s} o={S.lin('5.44s', 10)} op={bored ? {6: 0} : undefined} glow={{6: bored ? 0 : 1}} col={{6: C.amber}} /> : null}
        {bored ? <rect x={mx - 20} y={Y - 50} width={40} height={56} rx={8} fill="#0d0f13" stroke={C.dim} strokeWidth={3} /> : null}
        {S.on('9.36s') ? <Tx x={mx} y={Y - 3} s={42} mono a="middle" c={C.cyan} o={S.lin('9.36s', 8)}>z</Tx> : null}
        {/* drill press */}
        {S.on('7.76s') && !S.on('10.24s') ? <g opacity={1 - S.lin('9.6s', 10)}>
          <rect x={mx + 120} y={130} width={26} height={250} fill="#5d636e" />
          <rect x={mx - 60} y={130} width={210} height={60} rx={10} fill="#3a404d" stroke={C.paper} strokeWidth={3} />
          <rect x={mx - 10} y={190 + drill * 0} width={20} height={20 + drill * 50} fill={C.paper} />
          <path d={`M${mx - 6} ${210 + drill * 50} l6 18 l6 -18 z`} fill={C.paper} />
        </g> : null}
        {S.on('10.24s') ? <Term x={X} y={Y + 110} src="L ≡ λz. …z…" s={s} o={S.lin('10.24s', 10)} /> : null}
        {S.on('12.0s') ? <Term x={X + 700} y={Y + 110} src="M := YL" s={s} o={S.lin('12.0s', 10)} col={{0: C.green}} /> : null}
        {S.on('14.32s') ? <Term x={X} y={620} src="Mx =β xMx" s={56} o={S.lin('14.32s', 10)} glow={{0: S.lin('14.32s', 10), 7: S.lin('14.32s', 10)}} col={{0: C.amber, 7: C.amber}} /> : null}
        {S.on('18.8s') ? <Term x={X} y={710} src="L := λy. λx. xyx" s={50} o={S.lin('18.8s', 10)} /> : null}
        {S.on('19.84s') ? <Term x={X + 700} y={710} src="M := YL" s={50} o={S.lin('19.84s', 10)} col={{0: C.green}} /> : null}
        {S.on('20.8s') ? <g opacity={S.lin('20.8s', 10)} transform={`translate(${(1 - S.ease('20.8s', 14)) * 40} 0)`}>
          <Term x={X} y={830} src="M ≡ YL  =β  L(YL)  →β  λx. x(YL)x  ≡  λx. xMx" s={38} />
          <Term x={X} y={900} src="so  Mx  =β  (λx. xMx)x  →β  xMx" s={38} col={{28: C.green, 29: C.green, 30: C.green}} />
        </g> : null}
      </Layer>
      <Illus x={mx + 180} y={200} at="7.76s" />
      <Cap x={X + 600} y={Y - 50} at="9.36s" out="12.0s" s={28} c={C.dim}>bored out, labelled z</Cap>
      <BetaGear ticks={['20.8s']} />
    </>
  );
};

// ---------------------------------------------------------------- F36: numbers from nothing
export const F36: React.FC = () => {
  const S = useS();
  const turns = S.ease('7.68s', 18) + S.ease('9.44s', 18) * 1 + (S.on('9.44s') ? 0 : 0);
  const shown = S.on('9.44s', 18) ? 'f(fx)' : S.on('7.68s', 18) ? 'fx' : 'x';
  const SX = 420, SY = 380;
  const crank = turns * 360;
  const defs: [string, string][] = [['zero := λfx. x', '5.2s'], ['one  := λfx. fx', '7.68s'], ['two  := λfx. f(fx)', '9.44s']];
  const chain: [string, string, string?][] = [
    ['add one one  →β  (λnfx. one f (nfx)) one', '13.52s'],
    ['             →β  λfx. one f (one f x)', '14.2s'],
    ['             ↠β  λfx. one f (fx)', '14.9s', '(2 steps)'],
    ['             ↠β  λfx. f(fx)  ≡  two', '16.0s', '(2 steps)'],
  ];
  const two = S.on('17.2s');
  const coils = S.on('9.44s', 18) ? 2 : S.on('7.68s', 18) ? 1 : 0;
  return (
    <>
      <FromEx />
      <Layer>
        {S.on('4.0s') ? <g opacity={S.lin('4.0s', 10)}>
          <line x1={SX - 220} y1={SY} x2={SX + 220} y2={SY} stroke="#5d636e" strokeWidth={22} strokeLinecap="round" />
          {Array.from({length: coils * 2}, (_, i) => <ellipse key={i} cx={SX - 60 + i * 26 - coils * 10} cy={SY} rx={10} ry={30} fill="none" stroke={C.amber} strokeWidth={5} />)}
          <rect x={SX - 80} y={SY - 100} width={160} height={60} rx={12} fill="#1b1f27" stroke={C.line} strokeWidth={2} />
          <Tx x={SX} y={SY - 58} s={38} mono a="middle" c={two ? C.green : C.text}>{shown}</Tx>
          {/* crank */}
          <g transform={`translate(${SX - 230} ${SY}) rotate(${crank})`}>
            <circle r={16} fill={C.paper} />
            <line x1={0} y1={0} x2={0} y2={-90} stroke={C.paper} strokeWidth={12} strokeLinecap="round" />
            <circle cx={0} cy={-90} r={14} fill={C.red} />
          </g>
          {S.on('11.2s') ? <g transform={`translate(${SX + 230} ${SY})`} opacity={S.lin('11.2s', 10)}>
            <circle r={16} fill={C.paper} /><line x1={0} y1={0} x2={0} y2={-90} stroke={C.paper} strokeWidth={12} strokeLinecap="round" /><circle cx={0} cy={-90} r={14} fill={C.violet} />
          </g> : null}
          {S.on('11.2s') ? <><Tx x={SX - 230} y={SY + 70} s={28} c={C.dim} a="middle" mono>m</Tx><Tx x={SX + 230} y={SY + 70} s={28} c={C.dim} a="middle" mono>n</Tx></> : null}
        </g> : null}
        {defs.map(([d, k], i) => S.on(k) ? <Term key={i} x={900} y={290 + i * 74} src={d} s={42} o={S.lin(k, 10)} /> : null)}
        {S.on('11.2s') ? <Term x={900} y={290 + 3 * 74 + 10} src="add  := λmnfx. mf(nfx)" s={42} o={S.lin('11.2s', 10)} /> : null}
        {chain.map(([t, k, n], i) => S.on(k) ? <g key={i} opacity={S.lin(k, 10)}>
          <Term x={140} y={680 + i * 70} src={t} s={36} col={i === 3 && two ? {32: C.green, 33: C.green, 34: C.green} : undefined} />
          {n ? <Tx x={1500} y={680 + i * 70} s={28} c={C.dim}>{n}</Tx> : null}
        </g> : null)}
      </Layer>
      <Illus x={100} y={480} at="4.0s" />
      <BetaGear ticks={['13.52s', '14.2s', '14.9s', '15.25s', '16.0s', '16.35s']} />
    </>
  );
};

// ---------------------------------------------------------------- F37: booleans, and recursion
export const F37: React.FC = () => {
  const S = useS();
  const tip = S.on('5.12s') ? lerp(-18, 18, S.ease('5.12s', 14)) : S.on('2.68s') ? -18 * S.ease('2.68s', 14) : 0;
  const ph2 = S.lin('20.64s', 14);
  const pv = {x: 340, y: 330};
  const fac = S.on('16.48s') ? S.lin('16.48s', 10) : 0;
  const eqsrc = 'fac x  =β  if (iszero x) then one else mult x (fac (pred x))';
  return (
    <>
      <FromEx />
      <div style={{position: 'absolute', inset: 0, opacity: 1 - ph2}}>
        <Layer>
          {/* the rocker arm */}
          <g opacity={S.lin('2.68s', 10)}>
            <polygon points={`${pv.x - 26},${pv.y + 70} ${pv.x + 26},${pv.y + 70} ${pv.x},${pv.y + 10}`} fill="#5d636e" />
            <g transform={`rotate(${tip} ${pv.x} ${pv.y})`}>
              <rect x={pv.x - 200} y={pv.y - 8} width={400} height={16} rx={8} fill={C.paper} />
              <path d={`M${pv.x - 210} ${pv.y - 8} v-40 h70 v40`} fill="none" stroke={C.paper} strokeWidth={5} />
              <path d={`M${pv.x + 140} ${pv.y - 8} v-40 h70 v40`} fill="none" stroke={C.paper} strokeWidth={5} />
              <Tx x={pv.x - 175} y={pv.y - 16} s={30} mono a="middle" c={C.text}>u</Tx>
              <Tx x={pv.x + 175} y={pv.y - 16} s={30} mono a="middle" c={C.text}>v</Tx>
            </g>
            <circle cx={pv.x} cy={pv.y} r={10} fill={C.amber} />
          </g>
          {S.on('2.68s') ? <Term x={760} y={260} src="true  := λxy. x" s={40} o={S.lin('2.68s', 10)} /> : null}
          {S.on('5.12s') ? <Term x={760} y={320} src="false := λxy. y" s={40} o={S.lin('5.12s', 10)} /> : null}
          {S.on('7.2s') ? <g opacity={S.lin('7.2s', 10)}>
            <Term x={760} y={400} src="true u v ↠β u     false u v ↠β v" s={36} />
          </g> : null}
          {S.on('10.8s') ? <g opacity={S.lin('10.8s', 10)}>
            <Term x={140} y={530} src="iszero := λz. z(λx. false)true" s={38} />
            <Term x={1000} y={530} src="iszero zero ↠β true" s={38} />
          </g> : null}
          {[['mult', '12.4s', 140], ['pred', '13.52s', 420]].map(([t, k, x]) => S.on(k as string) ? <g key={t as string} opacity={S.lin(k as string, 10)}>
            <rect x={x as number} y={590} width={240} height={70} rx={12} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 7" />
            <Tx x={(x as number) + 120} y={636} s={32} mono a="middle" c={C.dim}>{t}</Tx>
          </g> : null)}
          {S.on('14.48s') ? <Term x={140} y={760} src={eqsrc} s={30} o={S.lin('14.48s', 10)}
            glow={fac ? {0: fac, 1: fac, 2: fac, 47: fac, 48: fac, 49: fac} : undefined} col={fac ? {0: C.amber, 1: C.amber, 2: C.amber, 47: C.amber, 48: C.amber, 49: C.amber} : undefined} /> : null}
          {S.on('19.52s') ? <Term x={140} y={830} src="fac    :=  Y(λf. λx. if (iszero x) then one else mult x (f (pred x)))" s={30} o={S.lin('19.52s', 10)} /> : null}
        </Layer>
        <Cap x={760} y={430} at="7.2s" s={28} c={C.dim}>if-then-else is just application:  λx. xuv</Cap>
        <Cap x={680} y={604} at="13.52s" s={26} c={C.dim}>not shown</Cap>
        <Illus x={140} y={440} at="2.68s" />
      </div>
      {ph2 > 0 ? <>
        <Cap x={960} y={200} at="20.64s" center width={1400} s={44} w={700} c={C.text}>
          <span>numbers</span>{S.on('21.44s') ? <span> · branching</span> : null}{S.on('22.16s') ? <span> · recursion</span> : null}
        </Cap>
        {S.on('24.4s') ? <Cap x={960} y={270} at="24.4s" center width={1000} s={32} c={C.dim}>all of it, just functions</Cap> : null}
        {S.on('26.0s') ? <div style={{opacity: S.lin('26.0s', 12)}}>
          <Ledger x={360} y={380} w={1200} h={420} s={32} gained={[{t: 'recursive equations can be solved', at: '27.76s'}]}
            wrong={[{t: <span><span style={{fontFamily: MONO}}>xx</span> (parked)</span>}, {t: 'every term has a fixed point', at: '28.88s'}, {t: 'self-application is allowed', at: '30.88s'}]} />
        </div> : null}
      </> : null}
      <BetaGear />
    </>
  );
};
