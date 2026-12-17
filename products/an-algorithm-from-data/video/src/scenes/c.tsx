// Chapter 4: which class (credit scoring, the corner rule, pause 1, probabilities).
import React from 'react';
import {interpolate, Freeze} from 'remotion';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS, CL} from '../kit';
import {Tbl} from '../lib';
import {P, Illus, Lbl, lerp, KindMap, LOANS, TH1, TH2, LOAN_PLOT, PAUSE1, Mark, px, py, Axes, ck} from './_shared';

const fmtInc = (v: number) => `${Math.round(20 + v * 0.8)}k`;
const fmtSav = (v: number) => `${Math.round(v * 0.6)}k`;
const LEDGER = LOANS.slice(0, 3).concat(LOANS.slice(7, 10));   // three repaid, three not
const PROF = ['nurse', 'engineer', 'teacher', 'student', 'driver', 'clerk'];
const AGE = [41, 36, 52, 23, 29, 34];

// ---------------------------------------------------------------- S0401 Credit scoring
export const S0401: React.FC = () => {
  const S = useS();
  const line = (y: number, full: boolean, k: string) => {
    const p = S.ease('loan', 50, full ? 0 : 6);
    const stop = full ? 1 : 0.5;
    return (
      <g key={k}>
        <line x1={160} y1={y} x2={160 + 760 * Math.min(p, stop)} y2={y} stroke={P.ok} strokeWidth={6} strokeLinecap="round" />
        {!full && p > stop ? <line x1={160 + 760 * stop} y1={y} x2={160 + 760 * p} y2={y} stroke={P.bad} strokeWidth={6} strokeDasharray="10 8" opacity={S.lin('risk', 10)} /> : null}
        {Array.from({length: 10}, (_, i) => {
          const t = (i + 1) / 10;
          return p >= t && (full || t <= stop) ? <line key={i} x1={160 + 760 * t} y1={y - 14} x2={160 + 760 * t} y2={y + 14} stroke={P.ok} strokeWidth={4} /> : null;
        })}
      </g>
    );
  };
  return (
    <>
      <H color={P.lrn}>Which class: a bank's loans</H>
      <KindMap lit={S.on('map') ? [0, 1] : [0]} fresh={1} fp={S.lin('map', 14)} />
      {S.on('loan') ? (
        <Svg>
          <text x={100} y={312} fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={700}>loan</text>
          {line(300, true, 'a')}{line(370, false, 'b')}
          <text x={940} y={308} fill={P.ok} fontFamily={FONT} fontSize={26} fontWeight={700} opacity={S.lin('loan', 10, 40)}>repaid ✓</text>
          <text x={940} y={378} fill={P.bad} fontFamily={FONT} fontSize={26} fontWeight={700} opacity={S.lin('risk', 10)}>default</text>
        </Svg>
      ) : null}
      <Lbl at="risk" d={10} x={160} y={400} c={P.bad} s={26}>risk: the probability of this, known in advance</Lbl>
      {S.on('ledger') ? (
        <Tbl x={100} y={460} w={1020} s={24} l={1} cols={[1, 1, 1.3, 0.7, 0.9]} head={['income', 'savings', 'profession', 'age', 'repaid?']} color={C.slate}
          rows={LEDGER.map((l, i) => ({at: 'ledger', d: 6 + i * 6, color: l.ok ? P.ok : P.bad, c: [fmtInc(l.inc), fmtSav(l.sav), PROF[i], String(AGE[i]), l.ok ? '✓' : '✗']}))} lit={false} mono={[0, 1, 3]} />
      ) : null}
      <Illus x={100} y={866} o={S.lin('ledger', 10)} />
      <Svg>
        <Arrow x1={1140} y1={640} x2={1270} y2={640} at="rule" color={P.lrn} />
        <Arrow x1={1550} y1={640} x2={1610} y2={640} at="new" color={P.lrn} />
      </Svg>
      <In at="rule" x={1280} y={560} w={260} h={160} from="pop">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 22, border: `3px solid ${P.lrn}`, background: rgba(P.lrn, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={34} w={800} center>general<br />rule</T></div>
      </In>
      <In at="new" x={1620} y={520} w={220} h={240} from="right">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 16, background: '#eef1f8', padding: 18}}>
          <T s={22} w={800} c="#1a2140">APPLICATION</T>
          {[0, 1, 2, 3].map(i => <div key={i} style={{height: 10, borderRadius: 5, background: '#c5cbe0', marginTop: 16, width: `${90 - i * 12}%`}} />)}
        </div>
        <div style={{position: 'absolute', left: 20, top: 150 - 20 * Math.sin(S.f / 9), transform: 'rotate(-12deg)', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.dim, border: `4px solid ${C.dim}`, borderRadius: 10, padding: '2px 12px', opacity: 0.7}}>accept / refuse</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- shared plane
const PL = LOAN_PLOT;
const Plane: React.FC<{corner?: number; t1?: number; t2?: number; heat?: number; edgeGlow?: number}> = ({corner = 1, t1 = 1, t2 = 1, heat = 0, edgeGlow = 0}) => {
  const xT = lerp(PL.x, px(PL, TH1), t1), yT = lerp(PL.y + PL.h, py(PL, TH2), t2);
  const cells: React.ReactNode[] = [];
  if (heat > 0) {
    for (let i = 0; i < 25; i++) for (let j = 0; j < 20; j++) {
      const inc = (i + 0.5) * 4, sav = (j + 0.5) * 5;
      const m = Math.min(inc - TH1, sav - TH2);                 // distance into the corner
      const p = 1 / (1 + Math.exp(m / 7));                        // P(high-risk): high outside, low inside (illustrative)
      cells.push(<rect key={i + '_' + j} x={px(PL, i * 4)} y={py(PL, (j + 1) * 5)} width={PL.w / 25 + 1} height={PL.h / 20 + 1} fill={rgba(P.prob, 0.62 * p * heat)} />);
    }
  }
  return (
    <>
      <Axes p={PL} xl="income" yl="savings" />
      {cells}
      {corner > 0 ? <rect x={px(PL, TH1)} y={PL.y} width={PL.x + PL.w - px(PL, TH1)} height={py(PL, TH2) - PL.y} fill={rgba(P.lrn, 0.16 * corner * (1 - heat))} stroke={rgba(P.lrn, 0.8 * corner * (1 - heat))} strokeWidth={3} /> : null}
      {t1 > 0 ? <line x1={xT} y1={PL.y - 10} x2={xT} y2={PL.y + PL.h} stroke={P.par} strokeWidth={5} opacity={1 - heat} /> : null}
      {t2 > 0 ? <line x1={PL.x} y1={yT} x2={PL.x + PL.w + 10} y2={yT} stroke={P.par} strokeWidth={5} opacity={1 - heat} /> : null}
      {edgeGlow > 0 ? <line x1={px(PL, TH1)} y1={py(PL, TH2)} x2={PL.x + PL.w + 10} y2={py(PL, TH2)} stroke={P.par} strokeWidth={14} opacity={0.5 * edgeGlow} strokeLinecap="round" /> : null}
      {t1 > 0 ? <text x={xT} y={PL.y + PL.h + 44} textAnchor="middle" fill={P.par} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={1 - heat}>θ₁</text> : null}
      {t2 > 0 ? <text x={PL.x - 18} y={yT + 10} textAnchor="end" fill={P.par} fontFamily={MONO} fontWeight={700} fontSize={30} opacity={1 - heat}>θ₂</text> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 A rule that separates two classes
export const S0402: React.FC = () => {
  const S = useS();
  const clauses: [string, string][] = [['t1', 'IF income > θ₁'], ['t2', 'AND savings > θ₂'], ['corner', 'THEN low-risk ELSE high-risk']];
  const newP = S.sp('pred', 6);
  const stamp = S.sp('pred', 28);
  return (
    <>
      <H color={P.lrn}>A rule that separates two classes</H>
      <Svg>
        {S.on('fly') ? <g opacity={S.lin('fly', 8)}><Plane corner={S.lin('corner', 14)} t1={S.ease('t1', 20)} t2={S.ease('t2', 20)} /></g> : null}
        {LOANS.map((l, i) => {
          const p = S.ease('fly', 26, i * 2);
          if (p <= 0) return null;
          const sx = i < 6 ? 300 + (i % 3) * 200 : -60, sy = i < 6 ? 980 : 300 + (i * 37) % 500;
          return <Mark key={i} x={lerp(sx, px(PL, l.inc), p)} y={lerp(sy, py(PL, l.sav), p)} ok={l.ok} />;
        })}
        {S.on('pred') ? <Mark x={px(PL, 76)} y={lerp(PL.y - 80, py(PL, 60), newP)} ok={true} c={C.text} s={1.25} /> : null}
      </Svg>
      <div style={{position: 'absolute', left: 1180, top: 300, width: 640}}>
        {clauses.map(([cue, t], i) => {
          if (!S.on('t1')) return null;
          const sweep = S.ease(cue, 18);
          return (
            <div key={i} style={{position: 'relative', marginTop: 14, padding: '12px 20px', borderRadius: 14, overflow: 'hidden', border: `2px solid ${C.line}`, background: rgba(C.panel2, 0.9)}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${sweep * 100}%`, background: rgba(i < 2 ? P.par : P.lrn, 0.22)}} />
              <T s={34} w={700} mono style={{position: 'relative'}}>{t}</T>
            </div>
          );
        })}
        <In at="disc" x={0} y={290} w={640}><T s={32} w={800} c={P.lrn}>a discriminant</T><T s={26} w={500} c={C.dim}>a function that separates the classes</T></In>
      </div>
      <Lbl at="corner" d={10} x={px(PL, 86)} y={PL.y + 20} center c={P.lrn} s={30}>low-risk</Lbl>
      <Illus x={PL.x} y={PL.y + PL.h + 70} t="for example" o={S.lin('fly', 10)} />
      {S.on('pred') ? <div style={{position: 'absolute', left: 1300, top: 760, transform: `rotate(-10deg) scale(${2 - stamp})`, opacity: Math.min(1, stamp * 1.5), fontFamily: FONT, fontWeight: 800, fontSize: 56, color: P.ok, border: `6px solid ${P.ok}`, borderRadius: 14, padding: '2px 24px'}}>accept</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 Reading the rule (pause beat 1)
export const S0403: React.FC = () => {
  const S = useS();
  const g = S.gaps[0];
  const gapF = g ? Math.round((g.at + 0.2) * 30) : 0;
  const ans = S.on('ans');
  const slide = S.ease('more', 50);
  const inc = PAUSE1.inc + 9 * slide;
  const blink = !ans && Math.floor(S.f / 10) % 2 === 0;
  const shape = S.lin('shape', 14) * (1 - S.lin('shape', 14, 70));
  const plane = (
    <Svg>
      <Plane edgeGlow={S.lin('ans', 12)} />
      {LOANS.map((l, i) => <Mark key={i} x={px(PL, l.inc)} y={py(PL, l.sav)} ok={l.ok} o={0.55} />)}
    </Svg>
  );
  return (
    <>
      <H color={C.amber}>Your turn</H>
      {/* the plane is held still while the viewer thinks (the video's only Freeze) */}
      <Freeze frame={gapF} active={(f: number) => !ans && f >= gapF}>{plane}</Freeze>
      <Svg>
        <Mark x={px(PL, inc)} y={py(PL, PAUSE1.sav)} ok={!ans} c={ans ? P.bad : blink ? C.gold : C.text} s={1.4} />
        {!ans ? <text x={px(PL, inc) + 34} y={py(PL, PAUSE1.sav) + 12} fill={C.gold} fontFamily={FONT} fontWeight={800} fontSize={44}>?</text> : null}
        {shape > 0 ? <line x1={px(PL, 32)} y1={py(PL, 100)} x2={px(PL, 100)} y2={py(PL, 28)} stroke={C.slate} strokeWidth={5} strokeDasharray="14 10" opacity={shape} /> : null}
      </Svg>
      <In at="q" x={1180} y={300} w={640}>
        <div style={{padding: '20px 26px', borderRadius: 20, border: `2px solid ${rgba(C.gold, 0.7)}`, background: rgba(C.gold, 0.07)}}>
          <T s={30} w={600} mono>IF income &gt; θ₁ AND savings &gt; θ₂<br />THEN low-risk ELSE high-risk</T>
          <T s={32} w={700} style={{marginTop: 18}}>income far above θ₁, savings just below θ₂: what does the rule say?</T>
        </div>
      </In>
      <Ring x={1740} y={190} />
      <In at="ans" x={1180} y={640} w={640}><T s={42} w={800} c={P.bad}>high-risk</T><T s={28} w={500} c={C.dim} style={{marginTop: 6}}>both conditions must hold: the low-risk region is a corner</T></In>
      <Lbl at="more" d={10} x={px(PL, 62)} y={py(PL, PAUSE1.sav) + 70} c={P.bad} s={26}>more income doesn't help</Lbl>
      {shape > 0 ? <div style={{position: 'absolute', left: px(PL, 36), top: py(PL, 100) - 40, opacity: shape, fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.slate}}>a different model shape (illustration)</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0404 Probabilities instead of a yes or no
export const S0404: React.FC = () => {
  const S = useS();
  const heat = S.ease('field', 24);
  const probe = {inc: 47, sav: 52};
  const bar = S.ease('bar', 24);
  const tilt = S.on('scale') ? -9 * S.sp('scale', 20, {damping: 8, stiffness: 60}) : 0;
  return (
    <>
      <H color={P.prob}>Probabilities instead of a yes or no</H>
      <Svg>
        <Plane heat={heat} />
        {LOANS.map((l, i) => <Mark key={i} x={px(PL, l.inc)} y={py(PL, l.sav)} ok={l.ok} o={0.45} />)}
        {S.on('probe') ? <g opacity={S.lin('probe', 10)}><circle cx={px(PL, probe.inc)} cy={py(PL, probe.sav)} r={22} fill="none" stroke={C.text} strokeWidth={5} /><circle cx={px(PL, probe.inc)} cy={py(PL, probe.sav)} r={6} fill={C.text} /></g> : null}
      </Svg>
      <Lbl at="field" d={10} x={PL.x + 330} y={PL.y + PL.h + 66} c={P.prob} s={26}>deeper violet: high-risk more likely</Lbl>
      <Illus x={PL.x} y={PL.y + PL.h + 70} o={S.lin('field', 10)} />
      <In at="probe" x={1180} y={300} w={640}><T s={36} w={700} mono c={P.prob}>P(Y = 1 | x) = 0.8</T><T s={24} w={600} c={C.dim} style={{marginTop: 4}}>Y = 1 means high-risk · for example</T></In>
      {S.on('bar') ? (
        <div style={{position: 'absolute', left: 1180, top: 450, width: 640, transformOrigin: '320px 30px', transform: `rotate(${tilt}deg)`}}>
          <div style={{display: 'flex', height: 60, borderRadius: 12, overflow: 'hidden', border: `2px solid ${C.line}`}}>
            <div style={{width: `${80 * bar}%`, background: rgba(P.bad, 0.85), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.bg}}>{bar > 0.8 ? '0.8 high-risk' : ''}</div>
            <div style={{width: `${20 * bar}%`, background: rgba(P.ok, 0.85), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.bg}}>{bar > 0.8 ? '0.2' : ''}</div>
          </div>
        </div>
      ) : null}
      {S.on('scale') ? (
        <Svg>
          <g opacity={S.lin('scale', 10)}>
            <polygon points="1500,560 1470,620 1530,620" fill={C.slate} />
            {[[-1, 'gain if repaid', P.ok], [1, 'loss if not', P.bad]].map(([sgn, t, col]: any) => {
              const ang = (tilt * Math.PI) / 180, hx = 1500 + sgn * 300 * Math.cos(ang), hy = 490 + sgn * 300 * Math.sin(ang);
              return (
                <g key={t}>
                  <line x1={hx} y1={hy + 30} x2={hx} y2={hy + 120} stroke={C.slate} strokeWidth={3} />
                  <path d={`M${hx - 90},${hy + 120} Q${hx},${hy + 170} ${hx + 90},${hy + 120} Z`} fill={rgba(col, 0.2)} stroke={col} strokeWidth={4} />
                  <rect x={hx - 56} y={hy + 60} width={112} height={56} rx={10} fill={rgba(col, 0.85)} opacity={S.lin('scale', 10, 10)} />
                  <text x={hx} y={hy + 210} textAnchor="middle" fill={col} fontFamily={FONT} fontWeight={700} fontSize={26}>{t}</text>
                </g>
              );
            })}
          </g>
        </Svg>
      ) : null}
      <Lbl at="scale" d={30} x={1500} y={820} center c={C.text} s={30}>the bank's decision</Lbl>
      <Lbl at="scale" d={50} x={1500} y={866} center c={P.prob} s={26}>the probability informs it; it does not decide</Lbl>
    </>
  );
};
