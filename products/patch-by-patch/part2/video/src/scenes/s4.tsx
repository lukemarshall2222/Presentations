// Scenes for section 4: Rules
import React from 'react';
import {contourLines} from '@remotion/effects/contour-lines';
import {C, FONT, MONO, H, Svg, Card, In, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Ax, X, Y, fpath, apath, Shore, Lamp, Pool, Lbl, mx, lerp, clamp01, bell, RULE, BIASONLY, RuleCard, Beacon, LAMP} from '../motifs';

// ---------------------------------------------------------------- F13 A rule and its exceptions
const A13: Ax = {x0: 120, x1: 1300, lo: -3.2, hi: 3.8, base: 620, k: 160};
const VL = RULE.w[1], V0 = RULE.w[2], WB = RULE.w[0];
const line = (x: number) => VL * x + V0;
export const F13: React.FC = () => {
  const S = useS();
  const biasO = S.lin('4.32s', 12) * (1 - S.lin('11.24s', 30));
  const lights = S.ease('11.24s', 16);
  const sight = S.lin('11.24s', S.at('12.96s') - S.at('11.24s'));
  const lampOn = S.ease('18.32s', 16);
  const fitP = S.lin('22.24s', 50);
  const xs = sight > 0 ? lerp(3.62, -3.2, sight) : 3.62;
  const tower = (x: number, c: string) => {
    const top = Y(A13, line(x)), px = X(A13, x);
    return (
      <g opacity={lights}>
        <rect x={px - 6} y={lerp(A13.base, top, lights)} width={12} height={A13.base - lerp(A13.base, top, lights)} fill="#5b6170" />
        <circle cx={px} cy={lerp(A13.base, top, lights)} r={11} fill={c} />
        <circle cx={px} cy={lerp(A13.base, top, lights)} r={24} fill={rgba(c, 0.25)} />
      </g>
    );
  };
  return (
    <>
      <H color={C.blue}>A rule and its exceptions</H>
      <Svg>
        <Shore a={A13} water={240} ticks={[-3, -2, -1, 0, 1, 2, 3]} tickY={A13.base + 270} />
        {(RULE.x as number[]).map((x, i) => <circle key={i} cx={X(A13, x)} cy={Y(A13, RULE.y[i])} r={6} fill="#c9ccd4" opacity={0.55} />)}
        {/* bells and a bias alone */}
        {biasO > 0 ? <g opacity={biasO}>
          <line x1={A13.x0} y1={Y(A13, BIASONLY[1])} x2={X(A13, 3.2)} y2={Y(A13, BIASONLY[1])} stroke={C.slate} strokeWidth={3} strokeDasharray="10 8" />
          {S.on('7.84s') ? [-2.8, 2.9].map(x => <g key={x} opacity={S.lin('7.84s', 10)}><line x1={X(A13, x)} y1={Y(A13, BIASONLY[1]) - 110} x2={X(A13, x)} y2={Y(A13, BIASONLY[1]) - 22} stroke={C.slate} strokeWidth={4} /><polygon points={`${X(A13, x) - 10},${Y(A13, BIASONLY[1]) - 24} ${X(A13, x) + 10},${Y(A13, BIASONLY[1]) - 24} ${X(A13, x)},${Y(A13, BIASONLY[1]) - 6}`} fill={C.slate} /></g>) : null}
        </g> : null}
        {/* the bell riding on the line */}
        {lampOn > 0 ? <path d={`${fpath(A13, x => line(x) + WB * lampOn * bell(x, 1.2, 0.3), 0.0, 2.4, 120)}L${X(A13, 2.4)},${Y(A13, line(2.4))}L${X(A13, 0)},${Y(A13, line(0))}Z`} fill={rgba(C.violet, 0.22)} stroke={C.violet} strokeWidth={3} /> : null}
        {/* leading lights: their line of sight is the rule */}
        {tower(3.38, C.blue)}
        {tower(3.62, C.blue)}
        {sight > 0 ? <line x1={X(A13, 3.62)} y1={Y(A13, line(3.62))} x2={X(A13, xs)} y2={Y(A13, line(xs))} stroke={C.blue} strokeWidth={5} /> : null}
        <Lamp a={A13} m={1.2} lit={lampOn} h={40} />
        {fitP > 0 ? <path d={fpath(A13, x => line(x) + WB * bell(x, 1.2, 0.3), -3.2, lerp(-3.2, 3.2, fitP), 300)} fill="none" stroke={C.gold} strokeWidth={5} /> : null}
      </Svg>
      {S.on('4.32s') && biasO > 0 ? <div style={{opacity: biasO}}><Illus x={140} y={Y(A13, BIASONLY[1]) - 70} t="illustration: bells and a bias alone" at="4.32s" /></div> : null}
      <Lbl at="7.84s" out="11.24s" x={X(A13, -2.8) + 18} y={Y(A13, BIASONLY[1]) + 16} c={C.slate} s={26} w={600}>far from the lamp: only the bias</Lbl>
      <In at="s1" x={1360} y={250} from="fade"><div style={{fontFamily: MONO, fontSize: 34, color: C.text, whiteSpace: 'nowrap'}}>{mx('y = Σ_h w_h p_h + v^Tx + v_0')}</div></In>
      <Lbl at="16.00s" x={1360} y={330} c={C.blue} s={30} w={700}>the line: the rule</Lbl>
      <Lbl at="18.32s" x={1360} y={374} c={C.violet} s={30} w={700}>the bell: the exception</Lbl>
      <Lbl at="25.68s" x={1360} y={470} c={C.gold} s={30} mono w={700}>bell      1.19</Lbl>
      <Lbl at="28.00s" x={1360} y={512} c={C.gold} s={30} mono w={700}>slope     0.50</Lbl>
      <Lbl at="28.56s" x={1360} y={554} c={C.gold} s={30} mono w={700}>intercept 0.40</Lbl>
      <Lbl at="31.32s" x={1360} y={620} c={C.dim} s={26} w={600}>the data came from</Lbl>
      <Lbl at="31.32s" x={1360} y={656} c={C.text} s={30} mono w={700}>1.2 · 0.5 · 0.4</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F14 Rules in, rules out
const ROW = [{cx: 330, l: 'a'}, {cx: 690, l: 'b'}, {cx: 1050, l: 'c'}];
const RB = 520;   // bell row baseline
const PL = {x: 230, y: 600, w: 330};
const PA = {x: PL.x + 0.45 * PL.w, y: PL.y + 0.5 * PL.w}; // (a, b) in the plane
const RINGS = [0.85, 0.6, 0.35, 0.15];
const BumpIcon: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 44, o = 1}) => (
  <g opacity={o}>
    {RINGS.map((L, i) => <circle key={i} cx={x} cy={y} r={r * Math.sqrt(-2 * Math.log(L)) / 2} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={2.5} />)}
  </g>
);
const MiniBellP = (cx: number, base: number, s: number, h = 1, w = 150) => {
  let d = '';
  for (let i = 0; i <= 60; i++) { const u = -1.5 + (3 * i) / 60; d += `${i ? 'L' : 'M'}${(cx + u * (w / 1.5)).toFixed(1)},${(base - h * 110 * Math.exp(-(u * u) / (2 * s * s))).toFixed(1)}`; }
  return d;
};
export const F14: React.FC = () => {
  const S = useS();
  const drop = S.ease('19.52s', 22);
  const loose = S.on('22.40s') ? Math.sin(Math.PI * S.lin('22.40s', 36)) : 0;
  const slide = S.ease('24.96s', 22);
  const ct0 = S.at('24.96s') + 10, ct1 = S.at('28.0s');
  const ctOn = S.f >= ct0 && S.f < ct1;
  const ctP = S.lin(ct0, ct1 - ct0);
  const bumpO = S.lin(ct0, 20);
  const orP = S.ease('30.64s', 24);
  const edges = S.ease('33.60s', 16);
  const tune = S.ease('42.44s', 20);
  const prime = S.lin('47.16s', 14);
  const shifts = [0.12, -0.1, 0.14];
  // the AND unit and the c unit take their places under y
  const UA = {x: lerp(PA.x, 1270, orP), y: lerp(PA.y, 860, orP)};
  const UC = {x: lerp(ROW[2].cx, 1630, orP), y: lerp(RB - 40, 860, orP)};
  const YN = {x: 1450, y: 640};
  return (
    <>
      <H color={C.gold}>Rules in, rules out</H>
      <In at="8.80s" x={160} y={214} from="fade">
        <RuleCard x={0} y={0} s={36} hideApprox={drop} prime={prime}
          hl={{1: S.ease('10.56s', 10), 3: S.ease('12.48s', 10), 5: S.ease('14.64s', 10), 7: S.ease('16.88s', 10)}} />
      </In>
      <Lbl at="47.16s" x={1300} y={234} c={C.gold} s={30} w={700}>read back out</Lbl>
      <Svg>
        {/* the three bells: ≈ unfolding */}
        {drop > 0 ? ROW.map((b, i) => {
          const s = 0.42 * (i === 0 ? 1 + 0.55 * loose : 1);
          const cx = b.cx + (shifts[i] * 150) * tune;
          const gone = i < 2 ? slide : orP;
          return (
            <g key={i} opacity={(1 - 0.75 * gone)}>
              <line x1={b.cx - 160} y1={RB} x2={b.cx + 160} y2={RB} stroke="#d9cfb8" strokeWidth={3} />
              <path d={MiniBellP(cx, RB, s, drop)} fill={rgba(C.gold, 0.14)} stroke={C.gold} strokeWidth={3.5} />
              <text x={b.cx} y={RB + 38} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>{b.l}{prime > 0.5 ? '′' : ''}</text>
            </g>
          );
        }) : null}
        {/* the (x1, x2) plane */}
        {slide > 0 ? (
          <g opacity={slide * (1 - 0.6 * orP)}>
            <rect x={PL.x} y={PL.y} width={PL.w} height={PL.w} rx={8} fill={rgba(C.panel2, 0.8)} stroke={C.line} strokeWidth={2} />
            {/* marginal bells on two edges */}
            <path d={MiniBellP(PA.x, PL.y, 0.42, 0.55, 110)} fill={rgba(C.gold, 0.14)} stroke={C.gold} strokeWidth={3} />
            <g transform={`rotate(-90 ${PL.x} ${PA.y})`}><path d={MiniBellP(PL.x, PA.y, 0.42, 0.55, 110)} fill={rgba(C.gold, 0.14)} stroke={C.gold} strokeWidth={3} /></g>
            <line x1={PA.x} y1={PL.y} x2={PA.x} y2={PL.y + PL.w} stroke={rgba(C.text, 0.25)} strokeWidth={2} strokeDasharray="6 6" />
            <line x1={PL.x} y1={PA.y} x2={PL.x + PL.w} y2={PA.y} stroke={rgba(C.text, 0.25)} strokeWidth={2} strokeDasharray="6 6" />
          </g>
        ) : null}
        {bumpO > 0 && orP < 1 ? <BumpIcon x={PA.x} y={PA.y} r={lerp(150, 90, clamp01(ctP * 1.4))} o={bumpO * (1 - orP)} /> : null}
        {/* the two units under y */}
        {orP > 0 ? <>
          {edges > 0 ? [UA, UC].map((u, i) => <line key={i} x1={u.x} y1={u.y - 58} x2={YN.x} y2={YN.y + 40} stroke={C.blue} strokeWidth={lerp(2, 5, edges)} opacity={0.5 + 0.5 * edges} />) : null}
          <g opacity={orP}>
            <circle cx={YN.x} cy={YN.y} r={40} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} />
            <text x={YN.x} y={YN.y + 12} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={34} fontWeight={700}>y</text>
          </g>
          <circle cx={UA.x} cy={UA.y} r={58} fill={C.panel2} stroke={C.gold} strokeWidth={3} opacity={orP} />
          <BumpIcon x={UA.x} y={UA.y} r={64} />
          <circle cx={UC.x} cy={UC.y} r={58} fill={C.panel2} stroke={C.gold} strokeWidth={3} opacity={orP} />
          <path d={MiniBellP(UC.x, UC.y + 26, 0.42, 0.45, 44)} fill="none" stroke={C.gold} strokeWidth={3} opacity={orP} />
        </> : null}
      </Svg>
      {/* contour-lines: the AND bump forming on the plane */}
      {ctOn ? (
        <Fx x={PL.x} y={PL.y} w={PL.w} h={PL.w} style={{opacity: Math.min(1, ctP * 4) * (1 - clamp01((ctP - 0.75) * 4))}} effects={[contourLines({lineColor: C.gold, lineWidth: 2, spacing: Math.max(4, Math.round(lerp(26, 8, ctP))), scale: 220, complexity: 0.15, smoothness: 0.9, seed: 3, maskToSourceAlpha: true, opacity: 0.95})]}>
          <div style={{position: 'absolute', left: PA.x - PL.x - 130, top: PA.y - PL.y - 130, width: 260, height: 260, borderRadius: '50%', background: `radial-gradient(circle, ${rgba('#3a2c10', 1)} 0%, ${rgba('#3a2c10', 0.9)} ${lerp(70, 40, ctP)}%, transparent 72%)`}} />
        </Fx>
      ) : null}
      <Lbl at="19.52s" d={12} out="24.96s" x={160} y={RB + 64} c={C.text} s={26} w={600}>{'≈ a: a bell centered at a'}</Lbl>
      <Lbl at="22.40s" out="24.96s" x={620} y={RB + 64} c={C.gold} s={26} w={700}>spread = how loose the match is</Lbl>
      <Lbl at="24.96s" x={PL.x + PL.w / 2} y={PL.y + PL.w + 8} center width={300} c={C.dim} s={26} mono>{mx('(x_1, x_2)')}</Lbl>
      <Lbl at="28.24s" x={PL.x + PL.w + 30} y={PL.y + 120} c={C.gold} s={28} w={700}>AND:</Lbl>
      <Lbl at="28.24s" x={PL.x + PL.w + 30} y={PL.y + 156} c={C.text} s={28} w={500}>one bell over both inputs</Lbl>
      <Lbl at="30.64s" d={14} x={1450} y={548} center width={400} c={C.blue} s={28} w={700}>OR: the outputs add</Lbl>
      <Lbl at="33.60s" x={(1270 + YN.x) / 2 - 80} y={736} c={C.blue} s={28} mono w={700}>0.1</Lbl>
      <Lbl at="33.60s" x={(1630 + YN.x) / 2 + 26} y={736} c={C.blue} s={28} mono w={700}>0.1</Lbl>
      <Lbl at="40.32s" x={760} y={680} c={C.text} s={30} w={700}>train with a small η</Lbl>
      <Lbl at="42.44s" x={760} y={722} c={C.dim} s={26} w={600}>the rules get tuned, not wiped out</Lbl>
      {S.on('42.44s') ? <Illus x={1240} y={470} at="42.44s" /> : null}
      <Lbl at="51.68s" x={160} y={330} c={C.gold} s={28} w={700}>membership functions (fuzzy logic)</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F15 Pause: both at once
const BX = 620, BBY = 610;
const U1 = {x: 420, y: 850}, U2 = {x: 820, y: 850};
export const F15: React.FC = () => {
  const S = useS();
  const both = S.ease('2.00s', 12);
  const p1 = S.ease('6.16s', 14), p2 = S.ease('9.12s', 14);
  const f1 = S.at('21.24s'), f2 = f1 + 16;
  const flash = (k: number) => Math.max(0, 1 - Math.abs(S.f - k - 4) / 8) * (S.f >= k ? 1 : 0);
  const level = (S.f >= f1 ? 0.1 * S.ease(f1, 8) : 0) + (S.f >= f2 ? 0.1 * S.ease(f2, 8) : 0);
  const mark = lerp(0.5, 1, S.ease('25.08s', 12));
  const over = S.ease('31.00s', 14);
  return (
    <>
      <H color={C.gold}>Pause: both at once</H>
      <RuleCard x={100} y={226} s={34} glow={{1: both, 3: both, 5: both}} />
      <Svg>
        {[U1, U2].map((u, i) => <line key={i} x1={u.x} y1={u.y - 58} x2={BX} y2={BBY + 8} stroke={C.blue} strokeWidth={4} />)}
        <Beacon x={BX} y={BBY} level={level} flash={Math.max(flash(f1), flash(f2))} mark={mark} over={over} H={240} />
        <circle cx={U1.x} cy={U1.y} r={58} fill={C.panel2} stroke={C.gold} strokeWidth={3} />
        <BumpIcon x={U1.x} y={U1.y} r={64} />
        <circle cx={U2.x} cy={U2.y} r={58} fill={C.panel2} stroke={C.gold} strokeWidth={3} />
        <path d={MiniBellP(U2.x, U2.y + 26, 0.42, 0.45, 44)} fill="none" stroke={C.gold} strokeWidth={3} />
        {/* the probe lands on (a, b) and on c */}
        {p1 > 0 ? <circle cx={U1.x} cy={lerp(U1.y - 80, U1.y, p1)} r={11} fill={C.bg} stroke={C.text} strokeWidth={4} opacity={p1} /> : null}
        {p2 > 0 ? <circle cx={U2.x} cy={lerp(U2.y - 80, U2.y - 4, p2)} r={11} fill={C.bg} stroke={C.text} strokeWidth={4} opacity={p2} /> : null}
      </Svg>
      <Lbl at={0} x={(U1.x + BX) / 2 - 70} y={720} c={C.blue} s={26} mono w={700}>0.1</Lbl>
      <Lbl at={0} x={(U2.x + BX) / 2 + 24} y={720} c={C.blue} s={26} mono w={700}>0.1</Lbl>
      <Lbl at={0} x={U1.x} y={U1.y + 66} center width={300} c={C.dim} s={24} mono>{mx('x_1 ≈ a AND x_2 ≈ b')}</Lbl>
      <Lbl at={0} x={U2.x} y={U2.y + 66} center width={200} c={C.dim} s={24} mono>{mx('x_3 ≈ c')}</Lbl>
      <Lbl at={0} x={BX + 210} y={BBY - 80 - 20} c={C.dim} s={24} w={600}>what the rule says</Lbl>
      <Lbl at="6.16s" x={U1.x - 140} y={U1.y - 130} c={C.text} s={24} mono>{'(a, b)'}</Lbl>
      {S.on('11.20s') ? (
        <In at="11.20s" x={1130} y={420} w={640} from="fade">
          <Card color={C.gold} fill={false} pad={26}>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.gold}}>both conditions hold:</div>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, marginTop: 6}}>the output?</div>
          </Card>
        </In>
      ) : null}
      {S.on('s1') ? (
        <In at="s1" x={1130} y={600} w={640} from="fade">
          <Card color={C.green} fill={false} pad={26}>
            <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.green}}>{mx('0.1 + 0.1 + w_0 = 0.2 + w_0')}</div>
          </Card>
        </In>
      ) : null}
      <Lbl at="31.00s" x={1130} y={760} c={C.rose} s={30} w={700}>an OR built from a sum</Lbl>
      <Lbl at="31.00s" x={1130} y={798} c={C.rose} s={30} w={700}>double-counts</Lbl>
      <Ring x={1760} y={160} />
    </>
  );
};
