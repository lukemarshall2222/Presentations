// Scenes for section 1: What a function is made of
import React from 'react';
import {bevelAlpha} from '@remotion/effects/bevel-alpha';
import {C, MONO, rgba, useS} from '../kit';
import {Illus, Fx, Layer, Term, Gear, BetaGear, BG, Ledger, Cap, Tx, lerp, cl, gx, txt, tw, Spark} from '../motifs';

// ---------------------------------------------------------------- F04: from expression to function
export const F04: React.FC = () => {
  const S = useS();
  const s = 120, Y = 470;
  const lam = S.ease('9.12s', 20);
  const cards = S.ease('22.24s', 18);
  const top = 1 - cards;
  // the expression, and the λx. sliding in front
  const e = 'x² + 1', f = 'λx. x² + 1';
  const ex = 960 - tw(f, s) / 2 + lerp(tw(f, s) - tw(e, s), tw(f, s) - tw(e, s), 0);
  const x0 = lerp(960 - tw(e, s) / 2, ex, lam);
  const dial = S.on('5.68s') && !S.on('8.8s', 14);
  const dialO = S.lin('5.68s', 10) * (1 - S.lin('8.8s', 12));
  const roll = S.ease('6.4s', 16);
  const xc = gx(x0, e, 0, s);
  const hole = S.ease('20.08s', 14);
  const rise = S.ease('25.6s', 60);
  return (
    <>
      {top > 0 ? <div style={{position: 'absolute', inset: 0, opacity: top}}>
        <Layer>
          {lam > 0 ? <g opacity={lam} transform={`translate(${-(1 - lam) * 60} 0)`}><Term x={x0 - tw('λx. ', s)} y={Y} src="λx. " s={s} /></g> : null}
          <Term x={x0} y={Y} src={e} s={s} op={{0: dial ? 0 : 1 - hole}} />
          {hole > 0 ? <rect x={xc - s * 0.28} y={Y - s * 0.78} width={s * 0.56} height={s * 0.98} rx={9} fill={rgba(C.blue, 0.1)} stroke={C.blue} strokeWidth={4} opacity={hole} /> : null}
          {/* knurled thumbwheel on x: a drum that rolls from x to 3 */}
          {dialO > 0 ? <g opacity={dialO}>
            <clipPath id="drum"><rect x={xc - 44} y={Y - 110} width={88} height={130} rx={14} /></clipPath>
            <rect x={xc - 44} y={Y - 110} width={88} height={130} rx={14} fill="#232833" stroke={C.paper} strokeWidth={3} />
            <g clipPath="url(#drum)">
              <text x={xc} y={Y - lerp(0, -130, roll)} fontSize={s} fill={C.paper} fontFamily={MONO} textAnchor="middle">x</text>
              <text x={xc} y={Y + 130 - lerp(0, 130, roll)} fontSize={s} fill={C.paper} fontFamily={MONO} textAnchor="middle">3</text>
            </g>
            {Array.from({length: 9}, (_, i) => <line key={i} x1={xc + 50} x2={xc + 66} y1={Y - 100 + i * 14 + (roll * 40) % 14} y2={Y - 100 + i * 14 + (roll * 40) % 14} stroke={C.dim} strokeWidth={3} />)}
            <rect x={xc + 46} y={Y - 110} width={24} height={130} rx={8} fill="none" stroke={C.dim} strokeWidth={2.5} />
          </g> : null}
          {S.on('7.84s') && dialO > 0 ? <Tx x={x0 + tw(e, s) + 50} y={Y} s={96} c={C.paper} mono o={S.lin('7.84s', 8) * dialO}>= 10</Tx> : null}
        </Layer>
        {dial ? <Illus x={xc - 70} y={Y + 60} at="5.68s" /> : null}
        <Cap x={960} y={Y + 90} at="13.44s" center width={1300} s={40} c={C.text}>the function mapping x to x² + 1</Cap>
        <Cap x={960} y={Y + 150} at="20.08s" center width={1300} s={30} c={C.blue}>x: a placeholder for whatever comes in</Cap>
      </div> : null}
      {cards > 0 ? <div style={{position: 'absolute', inset: 0, opacity: cards}}>
        {/* left: the flat number on a paper slip */}
        <div style={{position: 'absolute', left: 230, top: 330, width: 640, height: 360, borderRadius: 20, background: '#d9dce1', boxShadow: '0 6px 0 #9aa0aa'}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(130, 500, '#2a2d35', true)}}>x²</div>
        </div>
        <Cap x={550} y={720} at="24.64s" center width={640} s={32} c={C.paper}>a number: the square of some fixed x</Cap>
        {/* right: the function, rising off the page as a solid part */}
        <div style={{position: 'absolute', left: 1050, top: 330, width: 640, height: 360, borderRadius: 20, border: `2.5px dashed ${C.line}`}} />
        <Fx x={1050} y={330} w={640} h={360} style={{transform: `translate(${-8 * rise}px, ${-14 * rise}px) scale(${1 + 0.06 * rise})`, filter: `drop-shadow(${10 * rise}px ${22 * rise}px ${18 * rise}px rgba(0,0,0,${0.6 * rise}))`}}
          effects={S.on('25.6s') ? [bevelAlpha({edgeThickness: 2 + 22 * rise, lightAngle: -50, lightIntensity: 0.25 + 0.75 * rise})] : []}>
          <svg width={640} height={360} viewBox="0 0 640 360" style={{position: 'absolute', left: 0, top: 0}}>
            <Term x={320} y={225} src="λx. x²" s={130} a="middle" holes w={800} col={{0: C.blue, 1: C.blue, 2: C.blue, 5: '#dfe3ea'}} />
          </svg>
        </Fx>
        <Cap x={1370} y={720} at="28.0s" center width={640} s={32} c={C.blue}>a function: a thing you hand an input</Cap>
      </div> : null}
      <BetaGear />
    </>
  );
};

// ---------------------------------------------------------------- F05: two ways to build, one way to compute
const SLOT = [380, 960, 1540];
const ToolOutline: React.FC<{i: number; c: string; o: number; fillP: number}> = ({i, c, o, fillP}) => {
  const x = SLOT[i], y = 330;
  const fill = rgba(c, 0.85 * fillP);
  const stroke = fillP > 0 ? c : rgba('#ffffff', 0.25 + 0.5 * o);
  if (i === 0) return <g>{/* a hook-ended wrench */}
    <path d={`M${x - 180} ${y + 22} h250 a52 52 0 1 0 0 -44 h-250 a22 22 0 0 0 0 44 z`} fill={fill} stroke={stroke} strokeWidth={4} strokeDasharray={fillP > 0 ? undefined : '12 9'} />
    <circle cx={x + 122} cy={y} r={22} fill="#2b2420" stroke={stroke} strokeWidth={3} /></g>;
  if (i === 1) return <g>{/* a C-clamp */}
    <path d={`M${x - 120} ${y - 70} h200 v40 h-160 v60 h160 v40 h-200 z`} fill={fill} stroke={stroke} strokeWidth={4} strokeDasharray={fillP > 0 ? undefined : '12 9'} />
    <rect x={x + 80} y={y - 14} width={90} height={28} rx={8} fill={fill} stroke={stroke} strokeWidth={4} strokeDasharray={fillP > 0 ? undefined : '12 9'} /></g>;
  return <Gear x={x} y={y} r={72} teeth={BG.teeth} c={fillP > 0 ? C.amber : rgba('#ffffff', 0.25 + 0.5 * o)} fill={fill} hub={false} />;
};
export const F05: React.FC = () => {
  const S = useS();
  const two = S.lin('0.84s', 12);
  const t1 = S.ease('2.72s', 16), t2 = S.ease('7.2s', 16), t3 = S.ease('11.76s', 22);
  const next = S.ease('9.2s', 16);
  const body = S.on('16.64s') ? S.lin('16.64s', 10) : 0;
  const arg = S.ease('17.68s', 18);
  const ticks = ['20.68s', '22.52s', '24.6s'];
  const ex = [
    {k: '20.68s', src: '(λy. 5)(3) →β 5', note: 'a constant function'},
    {k: '22.52s', src: '(λx. x)(λy. y) →β λy. y', note: 'a function as an input'},
    {k: '24.6s', src: '(λx. sin x − cos x)(3 + 5) →β sin(3 + 5) − cos(3 + 5)', note: 'ordinary maths inside'},
  ];
  const rule = '(λx. M)N →β M[x := N]';
  return (
    <>
      {/* pegboard */}
      <div style={{position: 'absolute', left: 100, top: 180, width: 1720, height: 470, borderRadius: 22, background: '#3a2f25', border: '4px solid #5a4636',
        backgroundImage: 'radial-gradient(#211a14 4px, transparent 5px)', backgroundSize: '44px 44px', boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}} />
      <Layer>
        {[0, 1, 2].map(i => <ToolOutline key={i} i={i} c={[C.blue, C.amber, C.amber][i]} o={i < 2 ? two : S.lin('11.76s', 10)} fillP={[t1, t2, 0][i]} />)}
        {t3 > 0 ? <Gear x={lerp(BG.x, SLOT[2], t3)} y={lerp(BG.y, 330, t3)} r={lerp(BG.r, 72, t3)} teeth={BG.teeth} hub={false} beta
          rot={ticks.reduce((a, k) => a + S.ease(k, 10), 0) * 36} /> : null}
      </Layer>
      {t3 <= 0 ? <BetaGear /> : null}
      <Illus x={130} y={196} at="0.84s" />
      {/* the three cards */}
      <Cap x={SLOT[0]} y={450} at="2.72s" center width={560} s={26} c={C.text}>from a term M and a variable x, build <span style={{fontFamily: MONO, color: C.blue}}>λx. M</span></Cap>
      <Cap x={SLOT[1]} y={450} at="7.2s" center width={560} s={26} c={C.text}>from terms M and N, build <span style={{fontFamily: MONO, color: C.amber}}>MN</span></Cap>
      {S.on('7.2s') ? <Layer>
        <Term x={SLOT[1] - 44 + 30 * next} y={580} src="M" s={46} a="middle" o={S.lin('7.2s', 10)} />
        <Term x={SLOT[1] + 44 - 30 * next} y={580} src="N" s={46} a="middle" o={S.lin('7.2s', 10)} />
      </Layer> : null}
      {S.on('11.76s') ? <Layer>
        <Term x={SLOT[2]} y={510} src={rule} s={36} a="middle" o={S.lin('11.76s', 12)} glow={{5: body, 12: body, 7: arg, 19: arg, 14: arg}}
          col={{5: body > 0.5 ? C.green : C.text, 12: body > 0.5 ? C.green : C.text, 7: arg > 0.5 ? C.amber : C.text, 19: arg > 0.5 ? C.amber : C.text}} />
      </Layer> : null}
      <Cap x={SLOT[2]} y={545} at="17.68s" center width={540} s={27} c={C.amber}>M with N in place of x</Cap>
      {/* three examples, one tick each */}
      <Layer>
        {ex.map((e, i) => S.on(e.k) ? <g key={i} opacity={S.lin(e.k, 12)} transform={`translate(${(1 - S.ease(e.k, 14)) * -30} 0)`}>
          <Term x={160} y={735 + i * 82} src={e.src} s={36} />
          <Tx x={1780} y={735 + i * 82} s={28} c={C.dim} a="end">{e.note}</Tx>
        </g> : null)}
      </Layer>
    </>
  );
};

// ---------------------------------------------------------------- F06: "application" doesn't run anything
export const F06: React.FC = () => {
  const S = useS();
  const s = 96, Y = 640, X = 960;
  const seven = S.ease('4.08s', 16);
  const lever = S.on('13.36s') ? 1 - S.ease('13.36s', 8) : S.ease('5.24s', 12); // 1 = pulled out (disengaged)
  const tick = S.ease('13.6s', 10);
  const res = S.ease('14.24s', 18);
  const spin = S.on('5.24s') && !S.on('13.36s') ? (S.f - S.at('5.24s')) * 14 : 0;
  const gx0 = X, gy0 = 360;
  const src = '(λx. √x)(7)';
  return (
    <>
      <Layer>
        {/* shaft from above, a collar, and the gear below it */}
        <rect x={gx0 - 12} y={120} width={24} height={170} fill="#4a505c" stroke={C.dim} strokeWidth={2} />
        {Array.from({length: 7}, (_, i) => <line key={i} x1={gx0 - 12} x2={gx0 + 12} y1={130 + ((i * 24 + spin) % 160)} y2={124 + ((i * 24 + spin) % 160)} stroke={C.paper} strokeWidth={2.5} opacity={0.6} />)}
        <rect x={gx0 - 34} y={268 - lever * 30} width={68} height={26} rx={6} fill="#5d636e" stroke={C.paper} strokeWidth={2.5} />
        <Gear x={gx0} y={gy0} r={70} teeth={BG.teeth} rot={tick * 36} hub={false} beta />
        {/* the clutch lever */}
        <g transform={`rotate(${-35 * lever} ${gx0 + 60} 282)`}>
          <line x1={gx0 + 30} y1={282} x2={gx0 + 230} y2={282} stroke={C.paper} strokeWidth={10} strokeLinecap="round" />
          <circle cx={gx0 + 236} cy={282} r={16} fill={C.red} />
        </g>
        <circle cx={gx0 + 60} cy={282} r={8} fill={C.dim} />
        {/* the call */}
        <g opacity={1 - res * 0.65}>
          <Term x={X - tw(src, s) / 2} y={Y} src="(λx. √x)" s={s} />
          {seven > 0 ? <Term x={X - tw(src, s) / 2 + tw('(λx. √x)', s)} y={Y + (1 - seven) * 80} src="(7)" s={s} o={seven} /> : null}
        </g>
        {res > 0 ? <Term x={X} y={Y + 150} src="√7" s={s} a="middle" o={res} col={{0: C.green, 1: C.green}} /> : null}
      </Layer>
      <Illus x={gx0 + 260} y={200} at="5.24s" />
      <Cap x={1240} y={250} at="5.24s" out="13.36s" s={28} c={C.dim}>disengaged</Cap>
      <Cap x={960} y={Y + 40} at="5.24s" out="14.24s" center width={1300} s={34} c={C.text}>application: writing a function next to its argument</Cap>
      <Cap x={960} y={Y + 100} at="11.84s" out="14.24s" center width={900} s={34} c={C.amber}>built, not run</Cap>
      <Cap x={960} y={Y + 200} at="16.4s" center width={1200} s={34} c={C.text}>the answer comes from β-reduction</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F07: one argument at a time
const Machine: React.FC<{x: number; y: number; w: number; h: number; hop: string[]; label?: React.ReactNode; o?: number; blink?: number; c?: string}> = ({x, y, w, h, hop, label, o = 1, blink = 0, c = C.blue}) => {
  const n = hop.length, hw = w / n;
  return (
    <g opacity={o}>
      {hop.map((t, i) => {
        const hx = x + i * hw;
        return <g key={i}>
          <path d={`M${hx + 10} ${y - 90} L${hx + hw - 10} ${y - 90} L${hx + hw * 0.66} ${y} L${hx + hw * 0.34} ${y} Z`} fill={rgba(c, 0.14)} stroke={blink && i === n - 1 ? rgba(C.amber, 0.4 + 0.6 * blink) : c} strokeWidth={blink && i === n - 1 ? 6 : 4} />
          <text x={hx + hw / 2} y={y - 40} fontSize={32} fill={c} fontFamily={MONO} textAnchor="middle" fontWeight={700}>{t}</text>
        </g>;
      })}
      <rect x={x} y={y} width={w} height={h} rx={18} fill={rgba(c, 0.12)} stroke={c} strokeWidth={4} />
      {label ? <g>{label}</g> : null}
    </g>
  );
};
export const F07: React.FC = () => {
  const S = useS();
  const split = S.ease('4.48s', 16);
  const keep = S.ease('7.92s', 14);
  const out1 = S.on('17.28s') ? 0 : S.ease('8.64s', 22);
  const out2 = S.ease('17.84s', 22, 8);
  const m2 = Math.max(out1, out2);
  const three1 = S.on('11.44s') && !S.on('17.28s') ? S.ease('11.44s', 14) : 0;
  const five = S.on('12.48s') && !S.on('17.28s') ? S.ease('12.48s', 14) : 0;
  const res = S.on('14.36s') && !S.on('17.28s') ? S.ease('14.36s', 18) : 0;
  const three2 = S.on('17.84s') ? S.ease('17.84s', 14) : 0;
  const blink = S.on('19.84s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('19.84s')) / 4) : 0;
  const reset = S.on('17.28s') ? 1 - S.lin('17.28s', 8) : 1;
  const termA = S.on('8.64s') ? 0 : 1, termB = S.on('8.64s') && !S.on('17.84s') ? 1 : 0;
  const m1x = 260, my = 520, m2x = lerp(m1x + 200, 900, m2);
  const hop1 = split < 0.5 ? ['(x, y)'] : keep > 0.5 ? ['x'] : ['x', 'y'];
  const m2label = S.on('11.44s', 10) && !S.on('17.28s') || S.on('17.84s', 14) ? 'λy. 3² + y' : 'λy. x² + y';
  return (
    <>
      <Layer>
        <Term x={960} y={260} src="λ(x, y). x² + y" s={58} a="middle" plain o={termA * S.lin('3.0s', 10)} />
        <Term x={960} y={260} src="λx. (λy. x² + y)" s={58} a="middle" o={termB * S.lin('8.64s', 12)} />
        <Term x={960} y={260} src="λy. 3² + y" s={58} a="middle" o={S.lin('17.84s', 12, 8)} />
        <g opacity={S.lin('3.0s', 10)}>
          <Machine x={m1x} y={my} w={lerp(380, 300, keep)} h={200} hop={hop1}
            label={<text x={m1x + lerp(380, 300, keep) / 2} y={my + 112} fontSize={30} fill={C.text} fontFamily={MONO} textAnchor="middle">{keep > 0.5 ? 'λx. …' : 'λ(x, y). …'}</text>} />
        </g>
        {/* chute */}
        {keep > 0 ? <path d={`M${m1x + 300} ${my + 140} L${m1x + 420} ${my + 140}`} stroke={C.dim} strokeWidth={8} opacity={keep} strokeLinecap="round" /> : null}
        {m2 > 0 ? <g transform={`translate(0 0)`}>
          <Machine x={m2x} y={my + 40} w={260} h={160} hop={['y']} o={m2 * reset + out2} blink={blink} c={C.violet}
            label={<text x={m2x + 130} y={my + 135} fontSize={28} fill={C.text} fontFamily={MONO} textAnchor="middle">{m2label}</text>} />
        </g> : null}
        {/* tokens */}
        {three1 > 0 && three1 < 1 ? <Tx x={m1x + 150} y={lerp(330, my - 20, three1)} s={56} c={C.paper} mono a="middle" o={1 - three1 * 0.6}>3</Tx> : null}
        {five > 0 && five < 1 ? <Tx x={900 + 130} y={lerp(330, my + 20, five)} s={56} c={C.paper} mono a="middle" o={1 - five * 0.6}>5</Tx> : null}
        {res > 0 ? <Term x={lerp(1160, 1360, res)} y={my + 150} src="3² + 5" s={64} o={res} /> : null}
        {three2 > 0 && three2 < 1 ? <Tx x={m1x + 150} y={lerp(330, my - 20, three2)} s={56} c={C.paper} mono a="middle" o={1 - three2 * 0.6}>3</Tx> : null}
      </Layer>
      <Illus x={260} y={340} at="3.12s" />
      <Cap x={1240} y={500} at="19.84s" s={30} c={C.violet}>still waiting for y</Cap>
      <Cap x={960} y={800} at="22.48s" center width={1200} s={44} w={800} c={C.text}>currying</Cap>
      <Cap x={960} y={862} at="24.16s" center width={1400} s={30} c={C.dim}>after Haskell Curry; Schönfinkel had the idea first, 1924</Cap>
      <BetaGear ticks={['11.44s', '12.48s', '17.84s']} />
    </>
  );
};

// ---------------------------------------------------------------- F08: a loose end
export const F08: React.FC = () => {
  const S = useS();
  const w = S.ease('1.96s', 14);
  const loop = S.ease('3.56s', 16);
  const row = S.ease('5.64s', 22);
  const tag = S.ease('8.16s', 18);
  const xx = {x: lerp(700, 640, row), y: lerp(470, 560, row), s: lerp(140, 72, row)};
  const others = [['x', 300], ['y(λu. u)', 920], ['λx. x', 1380]] as const;
  const xc0 = gx(xx.x, 'xx', 0, xx.s, 'middle'), xc1 = gx(xx.x, 'xx', 1, xx.s, 'middle');
  return (
    <>
      <Layer>
        <Term x={xx.x} y={xx.y} src="xx" s={xx.s} a="middle" o={w} />
        {loop > 0 ? <path d={`M${xc1} ${xx.y - xx.s * 0.85} C${xc1} ${xx.y - xx.s * 1.6} ${xc0} ${xx.y - xx.s * 1.6} ${xc0 + 6} ${xx.y - xx.s * 0.9}`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="400" strokeDashoffset={400 * (1 - loop)} opacity={1 - row * 0.5} /> : null}
        {loop > 0.95 ? <polygon points={`${xc0 + 6},${xx.y - xx.s * 0.86} ${xc0 - 8},${xx.y - xx.s * 1.04} ${xc0 + 20},${xx.y - xx.s * 1.05}`} fill={C.red} opacity={1 - row * 0.5} /> : null}
        <Term x={lerp(1250, 920, row)} y={lerp(470, 560, row)} src="y(λu. u)" s={lerp(84, 72, row)} a="middle" o={S.lin('3.56s', 12)} />
        {row > 0 ? <>
          <Term x={300} y={560} src="x" s={72} a="middle" o={row} />
          <Term x={1380} y={560} src="λx. x" s={72} a="middle" o={row} />
        </> : null}
        {/* the red hang tag */}
        {tag > 0 ? <g opacity={tag} transform={`rotate(${(1 - tag) * 25 + 8 * Math.sin(tag * 6) * (1 - tag)} ${xc1 + 30} 600)`}>
          <path d={`M${xc1 + 20} 575 Q ${xc1 + 60} 640 ${xc1 + 90} 660`} stroke={C.paper} strokeWidth={3} fill="none" />
          <path d={`M${xc1 + 80} 650 h170 v80 h-170 l-26 -40 z`} fill={rgba(C.red, 0.9)} stroke="#a33" strokeWidth={3} />
          <circle cx={xc1 + 76} cy={690} r={7} fill={C.bg} />
          <text x={xc1 + 170} y={703} fontSize={36} fill="#1a0f10" fontWeight={800} textAnchor="middle" fontFamily="Figtree">parked</text>
        </g> : null}
      </Layer>
      <Cap x={1250} y={560} at="2.0s" out="5.64s" s={28} c={C.dim}>also legal</Cap>
      {tag > 0 ? <div style={{opacity: S.lin('8.16s', 14, 8)}}>
        <Ledger x={100} y={800} w={640} h={200} s={24} wrong={[{t: <span><span style={{fontFamily: MONO}}>xx</span> (parked)</span>}]} />
      </div> : null}
      <Illus x={1080} y={760} at="8.16s" />
      <BetaGear />
    </>
  );
};
