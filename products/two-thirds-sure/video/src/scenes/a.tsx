// Chapters 0 to 3: cold open; random means unknown; a loan decision; Bayes' rule.
import React from 'react';
import {interpolate} from 'remotion';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {fisheye} from '@remotion/effects/fisheye';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Chip, Ring, rgba, useS, CL} from '../kit';
import {P, Fx, Illus, Lbl, Txt, Coin, lerp, rnd, clamp01, Plot, sx_, sy_, Axes, pathOf, npdf, PRIOR1, PRIOR2, HILL1, HILL2, X0, LIK1, LIK2, EVID, POST1, POST2, FIELD, FP_DOTS} from './_shared';

// ---------------------------------------------------------------- S0001 Heads or tails
const FACTS = ['shape', 'start', 'force', 'direction', 'catch'];
const FACT_POS: [number, number][] = [[560, 300], [560, 470], [1360, 300], [1520, 470], [960, 620]];
export const S0001: React.FC = () => {
  const S = useS();
  const t = S.f - S.at('arc');
  const up = S.ease('arc', 40);
  const cx = 960, cy = lerp(1150, 390, up);
  const spinning = t < 40;
  const ang = t * 0.42;
  const landP = S.ease('land', 34);
  const per = Math.max(12, (S.at('land') - S.at('facts')) / 5);
  // after {land}: fly along the predicted arc to (1500, 820)
  const lx = lerp(cx, 1490, landP), ly = cy + (820 - cy) * landP - 260 * Math.sin(Math.PI * landP);
  const sx = spinning ? Math.cos(ang) : S.on('land') && landP < 1 ? Math.cos(landP * 9 * Math.PI) : 1;
  const face = spinning ? (Math.cos(ang) >= 0 ? 'H' : 'T') : S.on('land') ? (landP >= 1 ? 'H' : Math.cos(landP * 9 * Math.PI) >= 0 ? 'H' : 'T') : '?';
  return (
    <>
      <Svg>
        {FACTS.map((k, i) => S.on('facts', i * per) ? (
          <g key={k} opacity={S.on('land') ? 1 - 0.6 * landP : 1}>
            <Arrow x1={FACT_POS[i][0]} y1={FACT_POS[i][1]} x2={lerp(FACT_POS[i][0], 960, 0.62)} y2={lerp(FACT_POS[i][1], 390, 0.62)} at="facts" d={i * per} color={C.dim} w={4} />
          </g>
        ) : null)}
        {S.on('land') ? <path d={`M${cx},${cy} Q${(cx + 1490) / 2},${Math.min(cy, 820) - 330} 1490,820`} fill="none" stroke={rgba(C.gold, 0.6)} strokeWidth={4} strokeDasharray="10 12" opacity={S.lin('land', 10)} /> : null}
        {S.on('arc') ? <Coin x={S.on('land') ? lx : cx} y={S.on('land') ? ly : cy} r={78} sx={sx} face={face} /> : null}
        {/* coin, lottery ticket, insurance policy */}
        {S.on('objs') ? <g>
          <g opacity={S.lin('objs', 12)} transform={`translate(0 ${(1 - S.sp('objs')) * 40})`}><Coin x={240} y={880} r={44} face="€" fs={40} /></g>
          <g opacity={S.lin('objs', 12, 6)} transform={`translate(0 ${(1 - S.sp('objs', 6)) * 40})`}>
            <rect x={330} y={838} width={170} height={86} rx={10} fill={rgba(C.violet, 0.15)} stroke={C.violet} strokeWidth={4} strokeDasharray="0" />
            <text x={415} y={892} textAnchor="middle" fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={30}>7 14 23</text>
          </g>
          <g opacity={S.lin('objs', 12, 12)} transform={`translate(0 ${(1 - S.sp('objs', 12)) * 40})`}>
            <rect x={540} y={820} width={110} height={130} rx={8} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={4} />
            <path d="M595,850 L620,860 L620,885 Q620,905 595,915 Q570,905 570,885 L570,860 Z" fill={rgba(C.blue, 0.4)} stroke={C.blue} strokeWidth={3} />
          </g>
        </g> : null}
      </Svg>
      {FACTS.map((k, i) => <Lbl key={k} at="facts" d={i * per} x={FACT_POS[i][0] - (FACT_POS[i][0] > 960 ? 0 : 0)} y={FACT_POS[i][1] - 22} c={C.dim} s={32} center>{k}</Lbl>)}
      <Lbl at="objs" x={180} y={970} c={C.dim} s={24}>coins · lottery tickets · insurance</Lbl>
      <In at="land" d={30} x={1240} y={930} w={600}>
        <T s={26} w={700} c={C.gold}>if you knew all of this: heads, every time</T>
      </In>
      <Illus x={1580} y={130} o={S.lin('facts', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0002 Deciding without knowing (the signpost)
const ARMS = ['which class?', 'what would a mistake cost?', 'when to refuse?', 'what goes together?'];
export const S0002: React.FC = () => {
  const S = useS();
  const post = S.ease('post', 26);
  const postTop = lerp(980, 300, post);
  return (
    <>
      <Svg>
        {FACTS.map((k, i) => {
          const [x, y] = FACT_POS[i];
          const sx = lerp(x, 330, 0.7) - 330 + 330, sy = y;
          void sx; void sy;
          const ax = 330 + (x - 960) * 0.33, ay = 390 + (y - 390) * 0.5;
          return <line key={k} x1={ax} y1={ay} x2={lerp(ax, 330, 0.55)} y2={lerp(ay, 390, 0.55)} stroke={C.dim} strokeWidth={3} strokeDasharray="4 8" opacity={0.7 * S.lin('fade', 12)} />;
        })}
        <Coin x={330} y={390} r={70} face="?" />
        {/* the signpost */}
        {S.on('post') ? <rect x={1130} y={postTop} width={34} height={980 - postTop} rx={6} fill="#7a5a3a" stroke="#4d3723" strokeWidth={3} /> : null}
        {ARMS.map((a, i) => {
          const cue = 'a' + (i + 1);
          if (!S.on(cue)) return null;
          const p = S.sp(cue, 0, {damping: 11, stiffness: 120});
          const left = i % 2 === 1;
          const y = 340 + i * 118, w = 520;
          const rot = (1 - p) * (left ? -90 : 90);
          const px = left ? 1130 : 1164;
          const body = left
            ? `M${px},${y} L${px - w + 30},${y} L${px - w},${y + 38} L${px - w + 30},${y + 76} L${px},${y + 76} Z`
            : `M${px},${y} L${px + w - 30},${y} L${px + w},${y + 38} L${px + w - 30},${y + 76} L${px},${y + 76} Z`;
          return (
            <g key={a} transform={`rotate(${rot} ${px} ${y + 38})`}>
              <path d={body} fill="#d9c29a" stroke="#7a5a3a" strokeWidth={4} />
              <text x={left ? px - w / 2 - 10 : px + w / 2 - 10} y={y + 50} textAnchor="middle" fill="#3a2a18" fontFamily={FONT} fontWeight={800} fontSize={32}>{a}</text>
            </g>
          );
        })}
      </Svg>
      <Lbl at="fade" d={10} x={330} y={500} c={C.dim} s={26} center>unknown</Lbl>
      <In at="title" x={760} y={830} w={800} from="pop">
        <div style={{padding: '18px 30px', borderRadius: 22, background: rgba(C.bg, 0.92), border: `4px solid ${C.gold}`, textAlign: 'center'}}>
          <T s={86} w={800} c={C.text} center lh={1}>Two Thirds Sure</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Hidden causes (radial pixelation)
const PIPE_Y = [330, 410, 490, 570, 650];
export const S0101: React.FC = () => {
  const S = useS();
  const pix = S.on('pix') ? S.ease('pix', 36) : 0;
  const gone = S.lin('cloud', 20);
  const box = {x: 960, y: 370, w: 280, h: 300};
  const hidden = (
    <svg width={900} height={560}>
      {PIPE_Y.map((y, i) => (
        <g key={i}>
          <rect x={150} y={y - 150 + 290 - 290} width={660} height={26} rx={13} fill={rgba([C.teal, C.amber, C.violet, C.blue, C.green][i], 0.55)} />
          <text x={30} y={y - 150 + 20} fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={30}>z{['₁', '₂', '₃', '₄', '₅'][i]}</text>
          <text x={170} y={y - 150 - 10} fill={C.dim} fontFamily={FONT} fontWeight={600} fontSize={22}>{['force', 'spin', 'start', 'air', 'catch'][i]}</text>
        </g>
      ))}
    </svg>
  );
  const coins = Math.max(0, Math.floor((S.f - S.at('box')) / 16));
  return (
    <>
      <H color={P.prob}>Random means unknown</H>
      <div style={{opacity: 1 - gone}}>
        <Fx x={160} y={300} w={900} h={560} effects={pix > 0.01 ? [radialProgressivePixelate({center: [1, 0.5], width: 2.1, height: 2.3, start: 0.12, startBlockSize: 1, endBlockSize: 1 + 47 * pix})] : []}>{hidden}</Fx>
        <div style={{position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, borderRadius: 24, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `4px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 110, color: C.text}}>f</span>
        </div>
        <Txt x={160} y={250} c={C.dim} s={26}>z: the hidden facts</Txt>
        <Txt x={box.x + 20} y={box.y - 76} c={C.text} s={44} mono>x = f(z)</Txt>
      </div>
      <Svg>
        <path d={`M${box.x + box.w},500 L1420,500 L1500,560 L1500,620`} fill="none" stroke={C.slate} strokeWidth={10} strokeLinejoin="round" />
        {Array.from({length: Math.min(coins, 40)}, (_, k) => {
          const age = S.f - S.at('box') - k * 16;
          const y = 640 + Math.min(330, age * age * 0.12);
          const landed = age * age * 0.12 >= 330;
          return landed && k < coins - 3 ? null : <Coin key={k} x={1500 + (rnd('cx' + k) - 0.5) * 40} y={y} r={28} sx={landed ? 1 : Math.cos(age * 0.5)} face={rnd('cf' + k) < 0.5 ? 'H' : 'T'} fs={26} />;
        })}
      </Svg>
      <Txt x={1560} y={470} c={C.dim} s={26}>x: what we see</Txt>
      {gone > 0 ? (
        <div style={{position: 'absolute', left: 820, top: 360, width: 600, height: 340, opacity: gone}}>
          <svg width={600} height={340}>
            {[[150, 200, 110], [270, 150, 130], [400, 190, 115], [330, 240, 100], [200, 250, 90]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={rgba(C.slate, 0.16)} />)}
          </svg>
          <div style={{position: 'absolute', left: 60, top: 140, width: 480, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.text}}>random variable</div>
          <div style={{position: 'absolute', left: 60, top: 196, width: 480, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: P.prob}}>P(X = x)</div>
        </div>
      ) : null}
      <Lbl at="cloud" d={30} x={160} y={900} c={C.dim} s={28}>the randomness stands in for what we don't know</Lbl>
      <Illus x={1580} y={130} o={S.lin('box', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0102 A coin as a random variable (the cylinder)
export const Cylinder: React.FC<{x: number; y: number; w: number; h: number; level: number; rose?: 'empty' | 'fluid' | null; o?: number}> = ({x, y, w, h, level, rose, o = 1}) => {
  const fy = y + h - level * h;
  return (
    <g opacity={o}>
      <rect x={x} y={fy} width={w} height={level * h} fill={rgba(P.prob, 0.75)} />
      <ellipse cx={x + w / 2} cy={fy} rx={w / 2} ry={10} fill={rgba('#c9b2ff', 0.9)} />
      {rose === 'empty' ? <rect x={x} y={y} width={w} height={fy - y} fill={rgba(P.loss, 0.35)} /> : null}
      {rose === 'fluid' ? <rect x={x} y={fy} width={w} height={level * h} fill={rgba(P.loss, 0.45)} /> : null}
      <rect x={x} y={y} width={w} height={h} rx={14} fill="none" stroke={C.slate} strokeWidth={5} />
      {[0, 0.25, 0.5, 0.75, 1].map(v => (
        <g key={v}>
          <line x1={x - 18} y1={y + h - v * h} x2={x} y2={y + h - v * h} stroke={C.dim} strokeWidth={v === 0.5 ? 4 : 2} />
          {v === 0 || v === 0.5 || v === 1 ? <text x={x - 28} y={y + h - v * h + 9} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>{v === 0.5 ? '1/2' : String(v)}</text> : null}
        </g>
      ))}
    </g>
  );
};
export const S0102: React.FC = () => {
  const S = useS();
  const lvl = S.on('fair') ? lerp(0.3, 0.5, S.ease('fair', 24)) : S.on('down') ? lerp(0.78, 0.3, S.ease('down', 24)) : S.on('up') ? lerp(0.6, 0.78, S.ease('up', 24)) : 0.6 * S.ease('cyl', 30);
  const cyl = {x: 640, y: 300, w: 170, h: 580};
  const fy = cyl.y + cyl.h - lvl * cyl.h;
  const mode = S.on('fair') ? null : S.on('down') ? 'fluid' : S.on('up') ? 'empty' : null;
  const arrowO = S.on('fair') ? 1 - S.lin('fair', 12) : 1;
  return (
    <>
      <H color={P.prob}>A coin as a random variable</H>
      <Svg>
        <Cylinder {...cyl} level={lvl} rose={mode as any} />
        {S.on('up') ? <g opacity={arrowO}><Arrow x1={cyl.x + cyl.w + 10} y1={fy} x2={cyl.x + cyl.w + 150} y2={fy} at="up" color={C.teal} w={6} /></g> : null}
        {S.on('fair') ? <Coin x={1340} y={720} r={44} sx={Math.cos((S.f - S.at('fair')) * 0.35)} face={Math.cos((S.f - S.at('fair')) * 0.35) > 0 ? 'H' : 'T'} fs={30} /> : null}
      </Svg>
      <Lbl at="cyl" d={10} x={cyl.x + cyl.w + 40} y={(fy + cyl.y + cyl.h) / 2 - 20} c={P.prob} s={34} mono>P(X = 1) = p</Lbl>
      <Lbl at="cyl" d={20} x={cyl.x + cyl.w + 40} y={(cyl.y + fy) / 2 - 20} c={C.dim} s={34} mono>P(X = 0) = 1 − p</Lbl>
      {S.on('up') && !S.on('fair') ? <Txt x={cyl.x + cyl.w + 170} y={fy - 22} c={C.teal} s={34} o={S.lin(S.on('down') ? 'down' : 'up', 10) * arrowO}>{S.on('down') ? 'predict tails' : 'predict heads'}</Txt> : null}
      {S.on('up') && !S.on('fair') ? <Txt x={1300} y={420} c={P.loss} s={30} o={S.lin(S.on('down') ? 'down' : 'up', 12, 8)}>{S.on('down') ? 'chance of error: p' : 'chance of error: 1 − p'}</Txt> : null}
      <Lbl at="cyl" d={30} x={1300} y={330} c={C.text} s={34}>Bernoulli</Lbl>
      <Lbl at="fair" d={14} x={1410} y={700} c={C.dim} s={30}>fair coin: guess</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0103 Estimating p from tosses
const TOSSES = ['H', 'H', 'H', 'T', 'H', 'T', 'T', 'H', 'H'];
export const S0103: React.FC = () => {
  const S = useS();
  const per = Math.max(8, (S.at('frac') - S.at('nine')) / 9.5);
  const n = S.on('nine') ? Math.min(9, Math.floor((S.f - S.at('nine')) / per) + 1) : 0;
  const stackY = (k: number) => 860 - k * 34;
  const fr = S.ease('frac', 26);
  const placed = TOSSES.map((t, i) => ({t, i, k: TOSSES.slice(0, i).filter(u => u === t).length}));
  return (
    <>
      <H color={P.prob}>Estimating p from tosses</H>
      <Svg>
        <line x1={300} y1={892} x2={1000} y2={892} stroke={C.line} strokeWidth={6} strokeLinecap="round" />
        {placed.map(({t, i, k}) => {
          if (i >= n) return null;
          const tx = t === 'H' ? 470 : 830;
          const a = clamp01((S.f - S.at('nine') - i * per) / 10);
          const y = lerp(260, stackY(k), a * a);
          return (
            <g key={i}>
              <ellipse cx={tx} cy={y} rx={78} ry={16} fill={rgba(C.gold, 0.35)} stroke={C.gold} strokeWidth={4} />
              <text x={tx} y={y + 9} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={24}>{t}</text>
            </g>
          );
        })}
        {/* ghosts flying to the fraction */}
        {S.on('frac') && fr < 1 ? placed.map(({t, i, k}) => {
          const tx = t === 'H' ? 470 : 830;
          const toNum = t === 'H';
          const gx = lerp(tx, 1320, fr), gy = lerp(stackY(k), toNum ? 430 : 560, fr);
          return <ellipse key={'g' + i} cx={gx} cy={gy} rx={40} ry={9} fill={rgba(C.gold, 0.5 * (1 - fr))} />;
        }) : null}
      </Svg>
      <Lbl at="nine" x={470} y={920} c={C.dim} s={30} center>heads</Lbl>
      <Lbl at="nine" x={830} y={920} c={C.dim} s={30} center>tails</Lbl>
      <Lbl at="samp" d={6} x={1150} y={280} c={C.dim} s={30}>a sample: the outcomes of past tosses</Lbl>
      {S.on('frac') ? (
        <div style={{position: 'absolute', left: 1180, top: 380, opacity: S.lin('frac', 10, 14), display: 'flex', alignItems: 'center', gap: 30, fontFamily: MONO, fontWeight: 700, color: C.text}}>
          <div style={{textAlign: 'center', fontSize: 84, lineHeight: 1.05, position: 'relative'}}>
            <div>6</div><div style={{height: 6, background: C.text, borderRadius: 3}} /><div>9</div>
            {S.on('frac', 46) ? <div style={{position: 'absolute', left: -14, right: -14, top: '50%', height: 5, background: P.loss, transform: 'rotate(-28deg)'}} /> : null}
          </div>
          {S.on('frac', 46) ? <div style={{fontSize: 70, color: C.dim}}>=</div> : null}
          {S.on('frac', 46) ? <div style={{textAlign: 'center', fontSize: 84, lineHeight: 1.05, color: C.gold}}><div>2</div><div style={{height: 6, background: C.gold, borderRadius: 3}} /><div>3</div></div> : null}
        </div>
      ) : null}
      <Svg>
        {S.on('est') ? <g>
          <g transform="translate(1250 640) scale(0.5)"><Cylinder x={0} y={0} w={170} h={520} level={2 / 3 * S.ease('est', 24)} rose={S.on('est', 30) ? 'empty' : null} /></g>
          <Arrow x1={1345} y1={640 + 260 - (2 / 3) * 260} x2={1470} y2={640 + 260 - (2 / 3) * 260} at="est" d={20} color={C.teal} w={5} />
        </g> : null}
      </Svg>
      <Lbl at="est" d={6} x={1180} y={940} c={P.prob} s={26}>the estimate of p</Lbl>
      <Lbl at="est" d={24} x={1485} y={(640 + 260 - (2 / 3) * 260) - 20} c={C.teal} s={28}>predict heads</Lbl>
      <Lbl at="est" d={34} x={1395} y={640} c={P.loss} s={26}>wrong a third of the time</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0201 Two numbers per applicant (redaction)
const FIELDS = [['income', '42,000 a year'], ['savings', '8,500'], ['the economy', 'slowing, in this region'], ['plans', 'open a café next spring'], ['character', 'careful, punctual'], ['intentions', 'means to repay']];
export const S0201: React.FC = () => {
  const S = useS();
  const lift = S.ease('lift', 30);
  const pl: Plot = {x: 1060, y: 330, w: 620, h: 470};
  const ptx = sx_(pl, 42), pty = sy_(pl, 0.34);
  const wob = S.on('token') ? Math.cos((S.f - S.at('token')) * 0.16) : 1;
  return (
    <>
      <H color={P.c1}>Two numbers per applicant</H>
      <In at="form" x={140} y={270} w={720} h={680} from="left">
        <div style={{width: 720, height: 680, borderRadius: 22, background: '#eef1f8', boxShadow: '0 20px 50px rgba(0,0,0,0.45)', padding: '26px 34px', boxSizing: 'border-box', fontFamily: FONT, color: '#1a2140'}}>
          <div style={{fontSize: 34, fontWeight: 800, marginBottom: 14}}>Loan application</div>
          {FIELDS.map(([k, v], i) => {
            const red = i >= 2 && S.on('redact', (i - 2) * 10) ? S.ease('redact', 14, (i - 2) * 10) : 0;
            const liftO = i < 2 ? 1 - 0.7 * lift : 1;
            return (
              <div key={k} style={{position: 'relative', height: 88, borderBottom: '2px solid #c5cbe0', display: 'flex', alignItems: 'center', gap: 20, opacity: liftO}}>
                <div style={{width: 190, fontSize: 28, fontWeight: 700, color: '#4a5578'}}>{k}</div>
                <div style={{fontSize: 30, fontWeight: 600}}>{v}</div>
                {red > 0 ? <div style={{position: 'absolute', left: 205, top: 22, height: 44, width: 420 * red, background: '#0b0d14', borderRadius: 4}} /> : null}
              </div>
            );
          })}
        </div>
      </In>
      <Illus x={140} y={968} o={S.lin('form', 10)} t="illustration · values for example" />
      {S.on('lift') ? <Svg><Axes p={pl} o={lift} /></Svg> : null}
      {S.on('lift') ? <>
        <Txt x={lerp(180, pl.x + pl.w - 110, lift)} y={lerp(410, pl.y + pl.h + 22, lift)} c={lift > 0.6 ? C.dim : '#4a5578'} s={28}>income</Txt>
        <Txt x={lerp(180, pl.x + 20, lift)} y={lerp(498, pl.y - 52, lift)} c={lift > 0.6 ? C.dim : '#4a5578'} s={28}>savings</Txt>
      </> : null}
      <Svg>
        {S.on('lift', 22) ? <circle cx={ptx} cy={pty} r={14 * S.sp('lift', 22)} fill={C.raw} stroke={C.text} strokeWidth={3} /> : null}
        {S.on('token') ? (
          <g transform={`translate(${ptx + 170} ${pty - 120}) scale(${Math.max(0.08, Math.abs(wob))} 1)`} opacity={S.lin('token', 10)}>
            <circle r={54} fill={rgba(wob >= 0 ? P.c1 : P.c2, 0.25)} stroke={wob >= 0 ? P.c1 : P.c2} strokeWidth={5} />
            <text y={20} textAnchor="middle" fill={wob >= 0 ? P.c1 : P.c2} fontFamily={MONO} fontWeight={700} fontSize={56}>C</text>
          </g>
        ) : null}
        {S.on('token') ? <path d={`M${ptx + 18},${pty - 10} Q${ptx + 60},${pty - 110} ${ptx + 112},${pty - 120}`} fill="none" stroke={P.prob} strokeWidth={4} strokeDasharray="8 8" opacity={S.lin('token', 10, 10)} /> : null}
      </Svg>
      <Lbl at="token" d={14} x={pl.x + 60} y={pl.y + pl.h + 80} c={P.prob} s={36} mono>P(C = 1 | x₁, x₂)</Lbl>
      <Lbl at="token" d={24} x={pl.x + 60} y={pl.y + pl.h + 132} c={C.dim} s={26}>given this income and these savings</Lbl>
      <Lbl at="token" d={8} x={ptx + 240} y={pty - 160} c={P.c1} s={24}>high-risk?</Lbl>
      <Lbl at="token" d={8} x={ptx + 240} y={pty - 118} c={P.c2} s={24}>low-risk?</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Choose the likelier class (tug of war)
export const S0202: React.FC = () => {
  const S = useS();
  const vals: [string, number][] = [['a1', 0.8], ['a2', 0.3], ['a3', 0.55]];
  let P1 = 0.5, prev = 0.5;
  for (const [k, v] of vals) if (S.on(k)) { prev = P1; P1 = lerp(prev, v, S.sp(k, 0, {damping: 13, stiffness: 90})); }
  const L = 260, R = 1660, y = 600;
  const fx = R - P1 * (R - L);
  const heave = (k: string) => S.on(k) ? Math.sin(Math.min(1, (S.f - S.at(k)) / 12) * Math.PI) : 0;
  const pull = vals.reduce((a, [k]) => a + heave(k), 0);
  const settled = vals.filter(([k]) => S.on(k)).length;
  const cur = settled ? vals[settled - 1][1] : 0.5;
  return (
    <>
      <H color={P.c1}>Choose the likelier class</H>
      <Svg>
        <line x1={960} y1={430} x2={960} y2={760} stroke={C.dim} strokeWidth={3} strokeDasharray="10 10" />
        <rect x={L - 140 - pull * 14} y={y - 70} width={130} height={140} rx={18} fill={rgba(P.c1, 0.25)} stroke={P.c1} strokeWidth={4} />
        <rect x={R + 10 + pull * 14} y={y - 70} width={130} height={140} rx={18} fill={rgba(P.c2, 0.25)} stroke={P.c2} strokeWidth={4} />
        <line x1={L - 10} y1={y} x2={R + 10} y2={y} stroke="#c9a46a" strokeWidth={12} strokeLinecap="round" />
        {S.on('err') ? (() => { const loseL = cur >= 0.5; return <line x1={loseL ? L - 10 : fx} y1={y} x2={loseL ? fx : R + 10} y2={y} stroke={P.loss} strokeWidth={14} strokeLinecap="round" opacity={S.lin('err', 12)} />; })() : null}
        <line x1={fx} y1={y} x2={fx} y2={y - 120} stroke={C.text} strokeWidth={5} />
        <path d={`M${fx},${y - 120} L${fx + 70},${y - 98} L${fx},${y - 76} Z`} fill={P.prob} />
      </Svg>
      <Txt x={L - 140} y={y + 84} c={P.c1} s={28}>high-risk</Txt>
      <Txt x={R + 14} y={y + 84} c={P.c2} s={28}>low-risk</Txt>
      <Txt x={960} y={780} c={C.dim} s={26} center>one half</Txt>
      <Txt x={fx - 70} y={y - 190} c={P.prob} s={40} mono width={160} center>{S.on('q') ? '?' : P1.toFixed(2)}</Txt>
      {vals.map(([k, v], i) => <Lbl key={k} at={k} x={360 + i * 420} y={300} c={C.dim} s={28}>applicant {i + 1}: {v.toFixed(2)}</Lbl>)}
      <Lbl at="a1" x={360} y={340} c={C.dim} s={20}>FOR EXAMPLE</Lbl>
      <Lbl at="err" d={8} x={960} y={850} c={P.loss} s={36} center>error = 1 − the larger = {(1 - Math.max(cur, 1 - cur)).toFixed(2)}</Lbl>
      <Lbl at="rope" d={10} x={960} y={920} c={C.text} s={30} center>choose the class whose probability is above one half</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0301 The prior (100 customers)
const AMBER_SET = (() => { const idx = Array.from({length: 100}, (_, i) => i).sort((a, b) => rnd('pr' + a) - rnd('pr' + b)); return idx.slice(0, 20); })();
const Person: React.FC<{x: number; y: number; c: string; s?: number}> = ({x, y, c, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy={-14} r={10} fill={c} />
    <path d="M-15,18 Q-15,-2 0,-2 Q15,-2 15,18 Z" fill={c} />
  </g>
);
export const S0301: React.FC = () => {
  const S = useS();
  const join = S.ease('sum', 24, 30);
  return (
    <>
      <H color={P.prob}>Before looking: the prior</H>
      <Svg>
        {Array.from({length: 100}, (_, i) => {
          const r = Math.floor(i / 10), c = i % 10;
          const k = AMBER_SET.indexOf(i);
          const lit = k >= 0 && S.on('amber', k * 1.5);
          return <Person key={i} x={260 + c * 62} y={330 + r * 64} c={lit ? interpolateC(S.lin('amber', 8, k * 1.5)) : '#6b7494'} s={S.on('grid') ? Math.min(1, S.sp('grid', (r + c) * 0.8)) : 0} />;
        })}
      </Svg>
      <Lbl at="grid" d={20} x={240} y={980} c={C.dim} s={26}>before looking at income or savings</Lbl>
      <Illus x={900} y={984} o={S.lin('amber', 10)} t="for example" />
      <In at="amber" d={30} x={lerp(1080, 1180, join)} y={lerp(420, 520, join)} from="pop"><Chip color={P.prob} size={40} mono>P(C = 1) = 0.2</Chip></In>
      <In at="sum" x={lerp(1080, 1180, join)} y={lerp(560, 600, join)} from="pop"><Chip color={C.slate} size={40} mono>P(C = 0) = 0.8</Chip></In>
      <Lbl at="sum" d={46} x={1600} y={556} c={C.text} s={52} mono>= 1</Lbl>
      <Lbl at="amber" d={36} x={1080} y={340} c={P.c1} s={30}>20 of 100 are high-risk</Lbl>
    </>
  );
};
const interpolateC = (t: number) => {
  const a = [0x6b, 0x74, 0x94], b = [0xff, 0x9d, 0x4d];
  return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;
};

// ---------------------------------------------------------------- S0302 Likelihood and evidence (the hills)
export const HP: Plot = {x: 200, y: 330, w: 1000, h: 520};
export const YMAX = 0.042;
export const S0302: React.FC = () => {
  const S = useS();
  const sq = S.ease('squash', 26), st = S.ease('stack', 26);
  const k1 = lerp(1, PRIOR1, sq), k2 = lerp(1, PRIOR2, sq);
  const f2 = (v: number) => k2 * npdf(v, HILL2.m, HILL2.s);
  const f1 = (v: number) => k1 * npdf(v, HILL1.m, HILL1.s) + st * f2(v);
  const base1 = (v: number) => st * f2(v);
  const area = (f: (v: number) => number, b: (v: number) => number) => pathOf(HP, f, 0, 100, 0, YMAX) + ' ' + pathOf(HP, b, 100, 0, 0, YMAX).replace('M', 'L') + ' Z';
  const xp = sx_(HP, X0);
  const y2 = sy_(HP, f2(X0), 0, YMAX), y1 = sy_(HP, f1(X0), 0, YMAX);
  return (
    <>
      <H color={P.prob}>What the data says</H>
      <Svg>
        <Axes p={HP} xl="income" />
        {S.on('hills') ? <g opacity={S.lin('hills', 14)}>
          <path d={area(f2, () => 0)} fill={rgba(P.c2, 0.28)} stroke={P.c2} strokeWidth={4} />
          <path d={area(f1, base1)} fill={rgba(P.c1, 0.3)} stroke={P.c1} strokeWidth={4} />
        </g> : null}
        {S.on('probe') ? <g opacity={S.lin('probe', 10)}>
          <line x1={xp} y1={HP.y + HP.h} x2={xp} y2={HP.y + 10} stroke={P.prob} strokeWidth={4} />
          <circle cx={xp} cy={y2} r={10} fill={P.c2} stroke={C.text} strokeWidth={3} />
          <circle cx={xp} cy={y1} r={10} fill={P.c1} stroke={C.text} strokeWidth={3} />
        </g> : null}
        {S.on('stack') ? <line x1={xp - 18} y1={y1} x2={xp + 18} y2={y1} stroke={C.text} strokeWidth={4} opacity={S.lin('stack', 10, 20)} /> : null}
      </Svg>
      <Lbl at="hills" d={10} x={sx_(HP, HILL1.m) - 110} y={HP.y + 40} c={P.c1} s={26} o={1 - sq}>high-risk customers</Lbl>
      <Lbl at="hills" d={16} x={sx_(HP, HILL2.m) + 40} y={HP.y + 150} c={P.c2} s={26} o={1 - sq}>low-risk customers</Lbl>
      <Lbl at="probe" d={6} x={xp - 50} y={HP.y + HP.h + 14} c={P.prob} s={24}>this applicant</Lbl>
      {!S.on('stack') ? <>
        <Lbl at="probe" d={10} x={1260} y={360} c={P.c1} s={32} mono>p(x | high-risk)</Lbl>
        <Lbl at="probe" d={16} x={1260} y={410} c={P.c2} s={32} mono>p(x | low-risk)</Lbl>
        <Lbl at="probe" d={22} x={1260} y={466} c={C.dim} s={28}>the likelihoods</Lbl>
      </> : null}
      <Lbl at="squash" d={8} x={1260} y={560} c={C.text} s={28}>× prior: 0.2 and 0.8</Lbl>
      <Lbl at="stack" d={18} x={1260} y={620} c={P.prob} s={34} mono>evidence p(x)</Lbl>
      <Lbl at="stack" d={26} x={1260} y={670} c={C.dim} s={26}>the total height at this income</Lbl>
      <In at="note" x={1260} y={800} w={520}>
        <div style={{padding: '14px 20px', borderRadius: 14, border: `2px solid ${C.line}`, fontFamily: FONT, fontSize: 26, color: C.dim, fontWeight: 600}}>small p: a measurement · big P: a class</div>
      </In>
      <Illus x={1000} y={272} o={S.lin('hills', 10)} t="for example" />
    </>
  );
};

// ---------------------------------------------------------------- S0303 Prior times likelihood (the column)
export const S0303: React.FC = () => {
  const S = useS();
  const lift = S.ease('lift', 28), norm = S.ease('norm', 28);
  const j1 = PRIOR1 * LIK1, j2 = PRIOR2 * LIK2;
  const scale = lerp(9000, 470 / EVID, norm); // px per density unit
  const colX = lerp(300, 520, lift), colB = 900, w = lerp(30, 150, lift);
  const h2 = j2 * scale, h1 = j1 * scale;
  return (
    <>
      <H color={P.prob}>Prior times likelihood</H>
      <Svg>
        <g opacity={1 - lift}>
          <path d={pathOf({x: 160, y: 620, w: 520, h: 240}, v => PRIOR2 * npdf(v, HILL2.m, HILL2.s), 0, 100, 0, YMAX)} fill="none" stroke={P.c2} strokeWidth={3} />
          <path d={pathOf({x: 160, y: 620, w: 520, h: 240}, v => PRIOR2 * npdf(v, HILL2.m, HILL2.s) + PRIOR1 * npdf(v, HILL1.m, HILL1.s), 0, 100, 0, YMAX)} fill="none" stroke={P.c1} strokeWidth={3} />
        </g>
        <rect x={colX} y={colB - h2} width={w} height={h2} fill={rgba(P.c2, 0.75)} stroke={P.c2} strokeWidth={3} />
        <rect x={colX} y={colB - h2 - h1} width={w} height={h1} fill={rgba(P.c1, 0.8)} stroke={P.c1} strokeWidth={3} />
        {S.on('norm') ? <g opacity={S.lin('norm', 10, 24)}>
          <path d={`M${colX + w + 24},${colB - h2 - h1} L${colX + w + 40},${colB - h2 - h1} L${colX + w + 40},${colB} L${colX + w + 24},${colB}`} fill="none" stroke={C.text} strokeWidth={4} />
        </g> : null}
      </Svg>
      {S.on('norm') ? <>
        <Txt x={colX - 150} y={colB - h2 - h1 / 2 - 22} c={P.c1} s={34} mono o={S.lin('norm', 10, 24)}>{POST1.toFixed(2)}</Txt>
        <Txt x={colX - 150} y={colB - h2 / 2 - 22} c={P.c2} s={34} mono o={S.lin('norm', 10, 24)}>{POST2.toFixed(2)}</Txt>
        <Txt x={colX + w + 56} y={colB - (h1 + h2) / 2 - 20} c={C.text} s={30} o={S.lin('norm', 10, 30)}>add to 1</Txt>
      </> : null}
      <In at="eq" x={1000} y={560} w={860}>
        <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text, lineHeight: 1.3}}>
          <span style={{color: P.prob}}>posterior</span> = <span style={{color: P.c1}}>prior</span> × <span style={{color: P.c1}}>likelihood</span> ÷ <span style={{color: C.slate}}>evidence</span>
        </div>
        <div style={{fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.dim, marginTop: 18}}>P(C|x) = P(C) p(x|C) / p(x)</div>
      </In>
      <Lbl at="lift" d={10} x={1000} y={480} c={C.dim} s={28}>the slice of the stack at this applicant's income</Lbl>
      {S.on('flag') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={colX + w + 230} y1={colB} x2={colX + w + 230} y2={colB - h1 - h2 - 40} stroke={C.text} strokeWidth={4} opacity={S.lin('flag', 10)} />
          <path d={`M${colX + w + 230},${colB - h1 - h2 - 40} L${colX + w + 300},${colB - h1 - h2 - 18} L${colX + w + 230},${colB - h1 - h2 + 4} Z`} fill={P.prob} opacity={S.lin('flag', 10)} />
        </svg>
      ) : null}
      <Lbl at="flag" d={4} x={colX + w + 315} y={colB - h1 - h2 - 66} c={P.prob} s={40} mono>{S.on('flag', 24) ? `P(high-risk | x) = ${POST1.toFixed(2)}` : '?'}</Lbl>
      <Lbl at="flag" d={30} x={1000} y={790} c={C.dim} s={28}>the likelihood favours high-risk; the prior keeps it below one half</Lbl>
      <Lbl at="flag" d={40} x={1000} y={846} c={C.dim} s={28}>priors and likelihoods: assumed known here</Lbl>
      <Illus x={1000} y={928} o={S.lin('lift', 10)} t="values for example" />
    </>
  );
};

// ---------------------------------------------------------------- S0304 Pause: one in a million (fisheye)
const FACT_CARDS = ['1 in 1,000,000 has it', 'the test finds 99 in 100 cases', '1 in 1,000 healthy people test positive'];
export const S0304: React.FC = () => {
  const S = useS();
  const after = S.on('field');
  const W = 730;
  const lens = S.on('eye') ? S.ease('eye', 30, 10) : 0;
  const field = (
    <svg width={W} height={W} viewBox="0 0 1000 1000">
      <rect width={1000} height={1000} fill="#1c2239" stroke={C.line} strokeWidth={3} />
      {S.on('pos') ? FP_DOTS.map(([x, y], i) => <rect key={i} x={x} y={y} width={3.4} height={3.4} fill={C.violet} opacity={S.lin('pos', 10, (i % 24))} />) : null}
      {S.on('eye') ? <rect x={FIELD.ax - 1.7} y={FIELD.ay - 1.7} width={3.4} height={3.4} fill={P.c1} /> : null}
      {S.on('eye') ? <circle cx={FIELD.ax} cy={FIELD.ay} r={9} fill="none" stroke={P.c1} strokeWidth={1.6} opacity={S.lin('eye', 10, 30)} /> : null}
    </svg>
  );
  return (
    <>
      <H color={P.prob}>One in a million</H>
      <Ring x={1740} y={210} />
      {FACT_CARDS.map((t, i) => (
        <In key={t} at="q" d={i * 10} x={after ? 100 : 140} y={after ? 300 + i * 110 : 330 + i * 120} w={after ? 330 : 900}>
          <div style={{padding: after ? '12px 16px' : '20px 28px', borderRadius: 16, background: C.panel, border: `2px solid ${C.line}`, fontFamily: FONT, fontSize: after ? 24 : 38, fontWeight: 700, color: C.text, opacity: after ? 0.75 : 1}}>{t}</div>
        </In>
      ))}
      {!after ? <>
        <In at="q" d={36} x={140} y={720} w={420}><div style={{padding: '18px 26px', borderRadius: 16, background: rgba(P.prob, 0.15), border: `3px solid ${P.prob}`, fontFamily: FONT, fontSize: 38, fontWeight: 800, color: P.prob}}>your test: positive</div></In>
        <Lbl at="q" d={50} x={140} y={850} c={C.gold} s={44}>how likely is the disease?</Lbl>
      </> : null}
      {after ? <Fx x={480} y={250} w={W} h={W} effects={lens > 0.01 ? [fisheye({center: [FIELD.ax / 1000, FIELD.ay / 1000], radius: 0.05 + 0.2 * lens, fieldOfView: 0.4 + 2.5 * lens, zoom: 1})] : []}>{field}</Fx> : null}
      {after ? <Lbl at="field" d={4} x={1250} y={950} c={C.dim} s={22}>the square: a million people · illustration</Lbl> : null}
      <Lbl at="pos" d={10} x={1290} y={300} c={C.violet} s={30}>healthy, but positive</Lbl>
      <Lbl at="pos" d={16} x={1290} y={342} c={C.violet} s={44} mono>≈ 1,000</Lbl>
      <Lbl at="eye" d={20} x={1290} y={440} c={P.c1} s={30}>sick, and positive</Lbl>
      <Lbl at="eye" d={26} x={1290} y={482} c={P.c1} s={44} mono>1</Lbl>
      <Lbl at="tally" x={1290} y={600} c={C.text} s={40} mono>1 / 1,001 ≈ 0.001</Lbl>
      <Lbl at="tally" d={30} x={1290} y={670} c={C.dim} s={26} mono>0.99 × 10⁻⁶ / 0.001001</Lbl>
      <Lbl at="tally" d={36} x={1290} y={712} c={C.dim} s={26} mono>= 0.00099</Lbl>
      <Lbl at="tally" d={60} x={1290} y={790} c={C.gold} s={30}>the tiny prior outweighs</Lbl>
      <Lbl at="tally" d={60} x={1290} y={830} c={C.gold} s={30}>the accurate test</Lbl>
    </>
  );
};
