// Scenes for section 1: What it takes to move (S1-1 … S1-5)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {eqx, Joint, tipOf, TorqueArc, Arr, Arm2, arm2, Sans, Mono, GREY, txt, lerp, clamp01, mix, bell, useFade, useEase, Cap} from '../motifs';

const DEG = Math.PI / 180;
type S_ = ReturnType<typeof useS>;
/** A mono term that can crossfade to another text. */
const Term: React.FC<{t: string; t2?: string; k2?: number; c?: string; c2?: string; o?: number; s?: number; under?: React.ReactNode; uc?: string; uo?: number; ul?: number; ulc?: string}> = ({t, t2, k2 = 0, c = C.text, c2, o = 1, s = 54, under, uc = C.dim, uo = 1, ul = 0, ulc = C.text}) => (
  <div style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', opacity: o, marginRight: s * 0.3}}>
    <div style={{position: 'relative', fontFamily: MONO, fontSize: s, fontWeight: 700, lineHeight: 1.2, color: c, whiteSpace: 'pre'}}>
      <span style={{opacity: 1 - k2, color: c}}>{eqx(t)}</span>
      {t2 !== undefined && k2 > 0 ? <span style={{position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', opacity: k2, color: c2 || c}}>{t2}</span> : null}
      {ul > 0 ? <div style={{position: 'absolute', left: 0, bottom: -4, height: 6, borderRadius: 3, width: `${ul * 100}%`, background: ulc}} /> : null}
    </div>
    {under ? <div style={{...txt(28, 600, uc), marginTop: 10, opacity: uo}}>{under}</div> : null}
  </div>
);

// ---------------------------------------------------------------- S1-1 One link: the pendulum
export const F03: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const PX = 420, PY = 470, L = 330;
  const up1 = ez('9.04s', 24), up2 = ez('23.36s', 26), sag = ez('42.72s', 40);
  const th = S.on('42.72s') ? lerp(90, 19.9, sag) : S.on('23.36s') ? lerp(28, 90, up2) : 28 * up1;
  const tip = tipOf(PX, PY, L, th);
  const servo = ez('41.68s', 18);
  const pulse = S.on('45.36s') ? bell(S.lin('45.36s', 18)) : 0;
  const EX = 960;
  return (
    <>
      <H color={C.violet} at="0.20s">One link: the pendulum</H>
      <Svg>
        <g opacity={fd('0.96s', 12)}>
          {/* hanging reference line and the angle θ from it */}
          {S.on('18.72s') ? <line x1={PX} y1={PY} x2={PX} y2={PY + L + 60} stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" opacity={fd('18.72s', 10)} /> : null}
          {S.on('18.72s') && th > 3 ? (
            <g opacity={fd('18.72s', 10)}>
              <path d={`M${PX},${PY + 110} A110,110 0 0 0 ${PX + 110 * Math.sin(th * DEG)},${PY + 110 * Math.cos(th * DEG)}`} fill="none" stroke={C.teal} strokeWidth={4} />
              <Mono x={PX + 140 * Math.sin(th / 2 * DEG) + 6} y={PY + 140 * Math.cos(th / 2 * DEG) + 14} s={34} c={C.teal}>θ</Mono>
            </g>
          ) : null}
          <Joint x={PX} y={PY} L={L} th={th} motor={S.on('3.76s') ? lerp(1.6, 0.0001, servo) * S.ease('3.76s', 12) : 0} />
          {servo > 0 ? <rect x={PX - 34} y={PY - 24} width={68} height={48} rx={8} fill={rgba(C.violet, 0.3)} stroke={C.violet} strokeWidth={4} opacity={servo} /> : null}
          {servo > 0 ? <circle cx={PX} cy={PY} r={12} fill={C.slate} stroke={C.bg} strokeWidth={3} /> : null}
          {S.on('9.04s') && !S.on('23.36s') ? <TorqueArc x={PX} y={PY} r={70} a0={60} a1={-40} p={S.ease('9.04s', 14)} c={C.teal} w={6} o={1 - fd('21.12s', 10)} /> : null}
          {S.on('15.68s') ? <Arr x1={tip.x} y1={tip.y + 36} x2={tip.x} y2={tip.y + 36 + 100 * S.ease('15.68s', 12)} c={GREY} w={6} /> : null}
          {S.on('15.68s') ? <Sans x={tip.x + 22} y={tip.y + 120} s={30} c={GREY} w={700}>m g</Sans> : null}
          {/* the 0.3 m length while it is held out */}
          {S.on('31.28s') && !S.on('42.72s') ? (
            <g opacity={fd('31.28s', 10) * (1 - fd('42.72s', 8))}>
              <line x1={PX} y1={PY - 60} x2={PX + L} y2={PY - 60} stroke={C.teal} strokeWidth={3} />
              <line x1={PX} y1={PY - 72} x2={PX} y2={PY - 48} stroke={C.teal} strokeWidth={3} />
              <line x1={PX + L} y1={PY - 72} x2={PX + L} y2={PY - 48} stroke={C.teal} strokeWidth={3} />
              <Mono x={PX + L / 2} y={PY - 76} s={28} c={C.teal} a="middle">0.3 m</Mono>
            </g>
          ) : null}
        </g>
      </Svg>
      {/* the torque equation */}
      {S.on('5.68s') ? (
        <div style={{position: 'absolute', left: EX, top: 290, display: 'flex', alignItems: 'flex-start', opacity: S.lin('5.68s', 12)}}>
          <Term t="τ =" c={C.violet} />
          <Term t="m l² θ̈" t2="0" k2={fd('24.64s', 14)} c={C.text} o={fd('9.04s', 12)} under="speeds the link up" uc={C.teal} uo={1 - fd('24.64s', 12)} />
          <Term t="+ m g l sin θ" c={C.text} o={fd('15.68s', 12)} under={S.on('27.52s') ? <span style={{color: C.text, fontFamily: MONO}}>sin 90° = 1</span> : 'fights gravity'} uc={GREY} />
        </div>
      ) : null}
      <In at="28.64s" x={EX} y={500}>
        <div style={{...txt(54, 700, C.text, true)}}><span style={{color: C.violet}}>τ</span> = m g l</div>
      </In>
      {S.on('33.84s') ? (
        <div style={{position: 'absolute', left: EX, top: 590, ...txt(48, 700, C.text, true)}}>
          <span style={{color: C.dim}}>= </span>
          <span style={{opacity: fd('33.84s', 8)}}>1</span>
          <span style={{opacity: fd('34.64s', 8)}}> × 9.81</span>
          <span style={{opacity: fd('36.24s', 8)}}> × 0.3</span>
        </div>
      ) : null}
      <In at="38.08s" x={EX} y={675} from="pop" style={{transformOrigin: 'left center'}}>
        <div style={{...txt(66, 800, C.green, true), transform: `scale(${1 + 0.12 * pulse})`, transformOrigin: 'left center', textShadow: pulse > 0 ? `0 0 ${30 * pulse}px ${rgba(C.green, 0.8)}` : undefined}}>≈ 2.94 N·m</div>
      </In>
      <In at="41.68s" x={EX} y={800} from="left">
        <div style={{...txt(34, 700, C.violet)}}>small hobby servo: about 1 N·m at most</div>
        <div style={{...txt(26, 600, C.dim), fontStyle: 'italic', marginTop: 6}}>typical rating</div>
      </In>
      <In at="42.72s" x={EX} y={900} from="fade">
        <div style={{...txt(30, 600, C.text)}}>it sags to about 20° from hanging, where <span style={{fontFamily: MONO, color: C.text}}>m g l sin θ</span> = 1 N·m</div>
      </In>
      <Illus x={100} y={960} t="sketch" at="42.72s" />
    </>
  );
};

// ---------------------------------------------------------------- S1-2 From energy, in one line
export const F04: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const PX = 330, PY = 330, L = 250;
  const A = 50, Tp = 2.2;
  const t0 = S.at('3.68s'), tStop = S.at('s2');
  const tt = (Math.min(S.f, tStop) - t0) / 30;
  const th = S.on('3.68s') ? A * Math.cos((2 * Math.PI * tt) / Tp) : 0;
  const ke = Math.cos(th * DEG) - Math.cos(A * DEG); // energy of motion, in units of m g l
  const pe = -Math.cos(th * DEG); // energy of height from the pivot
  const flip = ez('17.28s', 22);
  const BX = 650, Z = 640, K = 230; // bars: x, zero line, px per m g l
  const work = ez('30.08s', 20), fit = ez('31.60s', 26);
  const two = ez('40.00s', 16);
  const tip = tipOf(PX, PY, L, th);
  const motionShow = fd('5.76s', 10), heightShow = fd('11.44s', 10);
  // height bar: hangs below zero (negative), flips up onto the motion bar as −U
  const peTop = lerp(Z, Z - K * ke - K * Math.abs(pe), flip), peBot = lerp(Z + K * Math.abs(pe), Z - K * ke, flip);
  const HBX = lerp(BX + 150, BX, flip);
  const EX = 1000;
  const ruleY = 610;
  return (
    <>
      <H color={C.teal} at="0.20s">From energy, in one line</H>
      <Svg>
        <g opacity={fd('3.68s', 12) * (1 - 0.3 * fd('s4', 20))}>
          <line x1={PX} y1={PY} x2={PX} y2={PY + L + 50} stroke={C.line} strokeWidth={3} strokeDasharray="10 8" />
          <Joint x={PX} y={PY} L={L} th={th} kg={false} r={30} />
          {two > 0 ? <g opacity={two}><line x1={tip.x} y1={tip.y} x2={tip.x + 130 * Math.sin((th + 30) * DEG)} y2={tip.y + 130 * Math.cos((th + 30) * DEG)} stroke={C.violet} strokeWidth={14} strokeLinecap="round" /><circle cx={tip.x} cy={tip.y} r={12} fill={C.slate} /></g> : null}
        </g>
        {/* the two energy bars */}
        <g opacity={fd('3.68s', 12) * (1 - 0.75 * fd('s3', 20))}>
          <line x1={BX - 40} y1={Z} x2={BX + 300} y2={Z} stroke={C.dim} strokeWidth={3} />
          <Sans x={BX - 52} y={Z + 9} s={24} c={C.dim} a="end">pivot</Sans>
          {motionShow > 0 ? <rect x={BX} y={Z - K * ke} width={110} height={K * ke} fill={rgba(C.violet, 0.75)} stroke={C.violet} strokeWidth={2} opacity={motionShow} /> : null}
          <Sans x={BX + 55} y={Z + 40} s={26} c={C.violet} w={700} a="middle" o={motionShow * (1 - flip)}>motion</Sans>
          {heightShow > 0 ? <rect x={HBX} y={Math.min(peTop, peBot)} width={110} height={Math.abs(peBot - peTop)} fill={rgba(C.teal, 0.6)} stroke={C.teal} strokeWidth={2} opacity={heightShow} /> : null}
          <Sans x={BX + 205} y={Z - 16} s={26} c={C.teal} w={700} a="middle" o={heightShow * (1 - flip)}>height</Sans>
          {heightShow > 0 && flip < 0.05 ? <line x1={BX - 30} y1={Z + K * Math.cos(A * DEG)} x2={BX + 290} y2={Z + K * Math.cos(A * DEG)} stroke={C.text} strokeWidth={3} strokeDasharray="10 8" opacity={heightShow} /> : null}
          {heightShow > 0 && flip < 0.05 ? <Sans x={BX + 120} y={Z + K * Math.cos(A * DEG) + 36} s={24} c={C.text} a="middle" o={heightShow}>their sum never moves</Sans> : null}
          {flip > 0 ? <Mono x={BX + 55} y={Z - K * ke - K * Math.abs(pe) - 20} s={30} c={C.text} a="middle" o={flip}>T − U</Mono> : null}
        </g>
      </Svg>
      {/* T, U, L */}
      <In at="5.76s" x={EX} y={250}><div style={{...txt(46, 700, C.violet, true)}}>{eqx('T = 1/2 m l² θ̇²')}</div></In>
      <In at="13.60s" x={EX} y={330}><div style={{...txt(46, 700, C.teal, true)}}>U = −m g l cos θ</div></In>
      <In at="19.32s" x={EX} y={420} from="pop"><div style={{...txt(52, 800, C.text, true)}}>L = T − U</div><div style={{...txt(28, 600, C.dim), marginTop: 4}}>the Lagrangian</div></In>
      {/* the rule, then its result */}
      {S.on('24.96s') ? (
        <div style={{position: 'absolute', left: EX, top: lerp(ruleY, 830, fit), ...txt(46, 700, C.text, true)}}>
          <div style={{opacity: 1 - clamp01(work * 2), color: C.text}}>
            <span style={{opacity: fd('24.96s', 10), color: C.text}}>{eqx('d/dt (∂L/∂θ̇)')}</span>
            <span style={{opacity: fd('27.28s', 10), color: C.text}}> − ∂L/∂θ</span>
            <span style={{opacity: fd('28.56s', 10), color: C.text}}> = τ</span>
          </div>
          {work > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: clamp01(work * 2 - 1), color: mix(C.text, C.green, fit)}}>{eqx('m l² θ̈ + m g l sin θ = τ')}</div> : null}
        </div>
      ) : null}
      {S.on('20.64s') && !S.on('s4') ? <In at="20.64s" x={EX} y={ruleY - 50} from="fade"><div style={{...txt(28, 600, C.dim)}}>one rule:</div></In> : null}
      {/* a faint copy of S1-1's equation for the result to land on */}
      {S.on('s4') ? <div style={{position: 'absolute', left: EX, top: 830, ...txt(46, 700, rgba(C.text, 0.28), true), opacity: fd('s4', 12) * (1 - fit * 0.9)}}>{eqx('m l² θ̈ + m g l sin θ = τ')}</div> : null}
      {S.on('31.60s') ? <div style={{position: 'absolute', left: EX, top: 900, ...txt(28, 600, C.green), opacity: fd('31.60s', 14, 20)}}>exactly the torque equation</div> : null}
      <Illus x={100} y={960} at="3.68s" />
    </>
  );
};

// ---------------------------------------------------------------- S1-3 The whole arm
export const F05: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const SX = 620, SY = 800;
  // arm pose: rest, stretched (8.64), folded (11.76), whip (17.84), drag (19.12)
  const st = ez('8.64s', 24), fo = ez('11.76s', 24), wh = ez('17.84s', 14), dr = ez('19.12s', 10);
  let a1 = -55, a2 = 70;
  a1 = lerp(a1, -15, st); a2 = lerp(a2, 0, st);
  a1 = lerp(a1, -70, fo); a2 = lerp(a2, 150, fo);
  a1 = lerp(a1, -50, S.on('s2') ? ez('s2', 20) : 0); a2 = lerp(a2, 80, S.on('s2') ? ez('s2', 20) : 0);
  a2 = lerp(a2, -40, wh);
  a1 = a1 + 9 * dr;
  const g = arm2(SX, SY, 230, 190, a1, a2);
  // inertia felt at the shoulder (illustration): grows with the squared reach of the forearm's middle
  const reach = Math.hypot((g.ex + g.tx) / 2 - SX, (g.ey + g.ty) / 2 - SY);
  const rDisc = 40 + 0.0016 * reach * reach;
  const discO = fd('6.32s', 12) * (1 - fd('s2', 14));
  const ul = (k: string) => (S.on(k) ? S.ease(k, 14) : 0);
  const cols = [C.violet, C.amber, GREY];
  const fill = ez('34.24s', 22);
  const TX = 1380, TY = 470;
  return (
    <>
      <H color={C.violet} at="0.20s">The whole arm</H>
      {S.on('1.60s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 250, display: 'flex', justifyContent: 'center', opacity: S.lin('1.60s', 12)}}>
          <Term t="M(q) q̈" s={56} ul={ul('6.32s')} ulc={C.violet} under="inertia" uc={C.violet} uo={fd('6.32s', 10)} />
          <Term t="+ C(q, q̇) q̇" s={56} ul={ul('s2')} ulc={C.amber} under="already moving" uc={C.amber} uo={fd('s2', 10)} />
          <Term t="+ G(q)" s={56} ul={ul('s3')} ulc={GREY} under="gravity" uc={GREY} uo={fd('s3', 10)} />
          <Term t="= τ" s={56} c={C.text} ul={ul('31.28s')} ulc={C.green} under="motor torques" uc={C.green} uo={fd('31.28s', 10)} />
        </div>
      ) : null}
      <Svg>
        {discO > 0 ? <circle cx={SX} cy={SY} r={rDisc} fill={rgba(C.violet, 0.14)} stroke={rgba(C.violet, 0.6)} strokeWidth={3} strokeDasharray="10 8" opacity={discO} /> : null}
        <g opacity={fd('4.44s', 12)}>
          <Arm2 x={SX} y={SY} l1={230} l2={190} a1={a1} a2={a2} />
        </g>
        {S.on('19.12s') ? <Arr x1={SX - 60} y1={SY + 70} x2={SX - 150} y2={SY + 10} c={C.red} w={6} o={fd('19.12s', 8) * (1 - fd('s3', 12))} /> : null}
        {S.on('29.16s') ? [[SX, SY, g.ex, g.ey], [g.ex, g.ey, g.tx, g.ty]].map(([x1, y1, x2, y2], i) => (
          <Arr key={i} x1={(x1 + x2) / 2} y1={(y1 + y2) / 2 + 14} x2={(x1 + x2) / 2} y2={(y1 + y2) / 2 + 14 + 90 * S.ease('29.16s', 12, i * 4)} c={GREY} w={6} />
        )) : null}
        {/* τ column */}
        {S.on('31.28s') ? (
          <g opacity={fd('31.28s', 12)}>
            <path d={`M${TX + 20},${TY} L${TX},${TY} L${TX},${TY + 280} L${TX + 20},${TY + 280}`} fill="none" stroke={C.green} strokeWidth={5} />
            <path d={`M${TX + 400},${TY} L${TX + 420},${TY} L${TX + 420},${TY + 280} L${TX + 400},${TY + 280}`} fill="none" stroke={C.green} strokeWidth={5} />
            {[0, 1].map(r => (
              <g key={r}>
                <Mono x={TX + 40} y={TY + 90 + r * 130} s={44} c={C.green}>{r ? 'τ₂' : 'τ₁'}</Mono>
                {[0.42, 0.18, 0.4].map((w, i) => {
                  const x0 = TX + 120 + [0, 0.42, 0.6][i] * 270 * (r ? 0.85 : 1);
                  const ww = w * 270 * (r ? 0.85 : 1) * clamp01(fill * 3 - i);
                  return ww > 0 ? <rect key={i} x={x0} y={TY + 52 + r * 130} width={ww} height={52} fill={rgba(cols[i], 0.75)} stroke={cols[i]} strokeWidth={2} /> : null;
                })}
              </g>
            ))}
          </g>
        ) : null}
      </Svg>
      {S.on('6.32s') ? <div style={{position: 'absolute', left: 100, top: 860, ...txt(28, 600, C.violet), opacity: discO}}>inertia felt at the shoulder</div> : null}
      <In at="22.08s" x={1060} y={600} from="left" out="s3"><div style={{...txt(38, 700, C.amber)}}>Coriolis and centripetal</div><div style={{...txt(28, 600, C.dim), marginTop: 6}}>even in a simple two-joint arm</div></In>
      {S.on('34.24s') ? <div style={{position: 'absolute', left: TX, top: TY + 300, ...txt(26, 600, C.dim), opacity: fd('34.24s', 12)}}><span style={{color: C.violet}}>M</span> · <span style={{color: C.amber}}>C</span> · <span style={{color: GREY}}>G</span>, paid at once</div> : null}
      <Illus x={100} y={960} at="6.32s" />
    </>
  );
};

// ---------------------------------------------------------------- S1-4 Two directions
const FW = 128; // film frame width
const Strip: React.FC<{x: number; y: number; n: number; shift: number; o?: number; pose: (i: number) => [number, number]; lit?: number}> = ({x, y, n, shift, o = 1, pose, lit = -1}) => (
  <g opacity={o}>
    <defs><clipPath id="stripclip"><rect x={x} y={y} width={n * FW} height={170} /></clipPath></defs>
    <rect x={x} y={y} width={n * FW} height={170} fill="#101216" stroke={C.slate} strokeWidth={3} rx={6} />
    <g clipPath="url(#stripclip)">
      {Array.from({length: n + 3}, (_, j) => {
        const i = Math.floor(shift / FW) - 1 + j;
        const fx = x + i * FW - shift;
        const [a1, a2] = pose(i);
        return (
          <g key={i}>
            {[0, 1, 2, 3].map(h => <rect key={h} x={fx + 12 + h * 30} y={y + 8} width={16} height={12} rx={3} fill={C.panel2} />)}
            {[0, 1, 2, 3].map(h => <rect key={h} x={fx + 12 + h * 30} y={y + 150} width={16} height={12} rx={3} fill={C.panel2} />)}
            <rect x={fx + 8} y={y + 28} width={FW - 16} height={114} rx={4} fill={C.panel} stroke={C.line} strokeWidth={2} />
            <Arm2 x={fx + 34} y={y + 122} l1={44} l2={38} a1={a1} a2={a2} w={7} base={false} />
          </g>
        );
      })}
    </g>
  </g>
);

export const F06: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const LX = 100, RX = 1380, CY = 280, CW = 440, CH = 400;
  const SX = 620, SN = 5, SY = 380;
  // forward: the strip advances frame by frame from "step"; inverse: runs backwards from "Plug"
  const stepF = (k: string, n: number, per: number) => (S.on(k) ? Math.min(n, (S.f - S.at(k)) / per) : 0);
  const fwd = stepF('10.88s', 6, 9), back = stepF('22.32s', 6, 9);
  const frac = (v: number) => Math.floor(v) + clamp01((v - Math.floor(v)) * 3);
  const shift = (frac(fwd) - frac(back)) * FW;
  const pose = (i: number): [number, number] => [-20 - 9 * Math.max(0, Math.min(8, i)), 30 + 11 * Math.max(0, Math.min(8, i))];
  const curveP = clamp01(fwd / 6);
  const printP = clamp01(back / 6);
  const fwdDim = fd('s2', 14);
  const trace = (x: number, y: number, w: number, h: number, p: number, f: (u: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60 * p; i++) { const u = i / 60; pts.push(`${x + u * w},${y + h - f(u) * h}`); }
    return pts.join(' ');
  };
  const tq = (u: number) => 0.35 + 0.45 * Math.sin(u * 5.5) * Math.exp(-u * 1.2) + 0.1 * u;
  const tq2 = (u: number) => 0.3 + 0.55 * Math.exp(-((u - 0.35) ** 2) / 0.02) + 0.05 * Math.sin(u * 12);
  const ang = (u: number) => 0.15 + 0.7 * (1 - Math.exp(-u * 3));
  const motors = [{w: 120, ok: false}, {w: 185, ok: true}, {w: 250, ok: null}];
  const lineY = 820;
  const mOn = fd('32.08s', 14), judge = fd('33.92s', 12);
  return (
    <>
      <H color={C.teal} at="0.20s">Two directions</H>
      <Svg>
        <g opacity={fd('1.40s', 12)}>
          <rect x={LX} y={CY} width={CW} height={CH} rx={20} fill={C.panel} stroke={C.violet} strokeWidth={3} />
          <Sans x={LX + 24} y={CY + 46} s={32} c={C.violet} w={800}>torques</Sans>
          <rect x={RX} y={CY} width={CW} height={CH} rx={20} fill={C.panel} stroke={C.teal} strokeWidth={3} />
          <Sans x={RX + 24} y={CY + 46} s={32} c={C.teal} w={800}>motion</Sans>
          <Strip x={SX} y={SY} n={SN} shift={shift} pose={pose} />
        </g>
        {/* forward: a torque trace in, the angle curve grows */}
        {S.on('6.08s') ? <polyline points={trace(LX + 24 + 300 * (1 - ez('6.08s', 16)), CY + 80, 390, 280, 1, tq)} fill="none" stroke={C.violet} strokeWidth={5} opacity={fd('6.08s', 10) * (1 - 0.7 * fwdDim)} /> : null}
        {S.on('10.88s') ? <polyline points={trace(RX + 24, CY + 80, 390, 280, curveP, ang)} fill="none" stroke={C.teal} strokeWidth={5} opacity={1 - 0.7 * fwdDim} /> : null}
        {S.on('10.88s') && !S.on('s2') ? <Arr x1={SX + 40} y1={SY + 200} x2={SX + SN * FW - 40} y2={SY + 200} c={C.teal} w={5} o={fd('10.88s', 8)} /> : null}
        {/* inverse: a wanted path, the strip backwards, a torque trace printed out */}
        {S.on('19.76s') ? <polyline points={trace(RX + 24, CY + 80, 390, 280, ez('19.76s', 20), (u) => 0.2 + 0.6 * u * u * (3 - 2 * u))} fill="none" stroke={C.green} strokeWidth={5} strokeDasharray="4 10" strokeLinecap="round" /> : null}
        {S.on('22.32s') ? <Arr x1={SX + SN * FW - 40} y1={SY + 200} x2={SX + 40} y2={SY + 200} c={C.violet} w={5} o={fd('22.32s', 8)} /> : null}
        {S.on('22.32s') ? <polyline points={trace(LX + 24, CY + 80, 390, 280, printP, tq2)} fill="none" stroke={C.violet} strokeWidth={6} /> : null}
        {S.on('32.08s') ? <line x1={LX + 24 + 0.35 * 390} y1={CY + 80 + 280 - 0.85 * 280} x2={LX + 24 + 0.35 * 390} y2={lineY} stroke={C.text} strokeWidth={2} strokeDasharray="6 8" opacity={mOn} /> : null}
        {/* motor cards against the peak */}
        {S.on('32.08s') ? (
          <g opacity={mOn}>
            <line x1={LX} y1={lineY} x2={LX + 1000} y2={lineY} stroke={C.text} strokeWidth={3} strokeDasharray="12 8" />
            <Sans x={LX + 1010} y={lineY + 9} s={26} c={C.text}>peak torque</Sans>
            {motors.map((m, i) => {
              const x = LX + 60 + i * 300, base = 990;
              const c = judge > 0 ? (m.ok === false ? C.red : m.ok ? C.green : C.slate) : C.slate;
              return (
                <g key={i} transform={`translate(0, ${(1 - S.sp('32.08s', i * 4)) * 40})`}>
                  <rect x={x} y={base - m.w} width={m.w} height={m.w} rx={14} fill={rgba(c, 0.18)} stroke={c} strokeWidth={4} />
                  <circle cx={x + m.w / 2} cy={base - m.w / 2} r={m.w * 0.28} fill="none" stroke={c} strokeWidth={4} />
                  {judge > 0 && m.ok !== null ? <Mono x={x + m.w + 16} y={base - m.w + 34} s={38} c={c} o={judge}>{m.ok ? '✓' : '✗'}</Mono> : null}
                </g>
              );
            })}
          </g>
        ) : null}
      </Svg>
      <In at="8.64s" x={SX} y={SY - 60} w={SN * FW} out="s2"><div style={{...txt(34, 700, C.text, true), textAlign: 'center'}}>{eqx('q̈ = M⁻¹ (τ − C q̇ − G)')}</div></In>
      <In at="13.40s" x={SX} y={SY + 222} w={SN * FW} out="s2"><div style={{...txt(32, 700, C.teal), textAlign: 'center'}}>forward: simulate</div></In>
      <In at="28.16s" x={SX - 60} y={SY + 222} w={SN * FW + 120}><div style={{...txt(32, 700, C.violet), textAlign: 'center'}}>inverse: control, many times a second</div></In>
      {S.on('19.76s') ? <div style={{position: 'absolute', left: RX + 24, top: CY + CH + 14, ...txt(26, 600, C.green), opacity: fd('19.76s', 10)}}>the motion you want</div> : null}
      <Illus x={1600} y={960} at="1.40s" />
    </>
  );
};

// ---------------------------------------------------------------- S1-5 Two kinds of bookkeeping
export const F07: React.FC = () => {
  const S = useS();
  const fd = useFade(), ez = useEase();
  const SX = 760, SY = 720;
  const part = ez('18.00s', 12);
  const env = fd('5.60s', 12) * (1 - ez('18.00s', 16));
  const envLift = ez('18.00s', 16);
  const g = arm2(SX, SY, 240, 200, -50, 75);
  // the wave: out from the base and back. Passes: 21.20 out, 22.64 back, 26.16 out-back twice quickly
  const wave = (() => {
    const segs: [string, number, number, number][] = [['21.20s', 24, 0, 1], ['22.64s', 24, 1, 0], ['26.16s', 10, 0, 1], ['26.16s', 10, 1, 0], ['26.16s', 10, 0, 1], ['26.16s', 10, 1, 0]];
    let pos = -1, dir = 0;
    let off = 0;
    segs.forEach(([k, d, a, b], i) => {
      const o = i >= 2 ? (i - 2) * 10 : 0;
      if (S.on(k, o) && S.f < S.at(k, o) + d) { pos = lerp(a, b, (S.f - S.at(k, o)) / d); dir = b > a ? 1 : -1; }
      void off;
    });
    return {pos, dir};
  })();
  const wp = (u: number) => (u <= 0.5 ? {x: lerp(SX, g.ex, u * 2), y: lerp(SY, g.ey, u * 2)} : {x: lerp(g.ex, g.tx, u * 2 - 1), y: lerp(g.ey, g.ty, u * 2 - 1)});
  const armO = 1 - fd('28.80s', 14) * 0.85;
  const hill = fd('3.28s', 16);
  const cards = ez('28.80s', 22);
  const pL = ez('30.40s', 30), pN = ez('30.40s', 30, 4);
  const flag = fd('31.44s', 10);
  // the two routes up the hill (summit at 960, 330)
  const sw = [[420, 970], [830, 890], [560, 790], [900, 690], [700, 590], [930, 480], [960, 390]];
  const swD = (() => {
    // Catmull-Rom through the switchback points, as cubic Béziers
    let d = `M${sw[0][0]},${sw[0][1]}`;
    for (let i = 0; i < sw.length - 1; i++) {
      const p0 = sw[Math.max(0, i - 1)], p1 = sw[i], p2 = sw[i + 1], p3 = sw[Math.min(sw.length - 1, i + 2)];
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`;
    }
    return d;
  })();
  const steps = Array.from({length: 22}, (_, i) => {
    const u = i / 21;
    return [lerp(1560, 960, u) + 24 * Math.sin(u * 14), lerp(970, 390, u)];
  });
  return (
    <>
      <H color={C.violet} at="0.20s">Two kinds of bookkeeping</H>
      <Svg>
        {/* faint hillside contours (illustration) */}
        <g opacity={0.5 * hill}>
          {[0, 1, 2, 3, 4, 5].map(i => (
            <ellipse key={i} cx={960} cy={360 + i * 70} rx={120 + i * 150} ry={40 + i * 95} fill="none" stroke={rgba(C.teal, 0.35 - i * 0.04)} strokeWidth={3} />
          ))}
        </g>
        <g opacity={armO * hill}>
          <Arm2 x={SX} y={SY} l1={240} l2={200} a1={-50} a2={75} parts={part} />
          {env > 0 ? <rect x={SX - 90} y={g.ey - 70} width={g.tx - SX + 180} height={SY - g.ey + 130} rx={40} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="14 10" opacity={env} transform={`translate(0, ${-60 * envLift})`} /> : null}
          {S.on('9.28s') && !S.on('18.00s') ? <circle cx={g.ex} cy={g.ey} r={42} fill="none" stroke={C.text} strokeWidth={3} strokeDasharray="6 6" opacity={fd('9.28s', 10)} /> : null}
          {wave.pos >= 0 ? (() => { const p = wp(wave.pos); return <circle cx={p.x} cy={p.y} r={30} fill={rgba(C.blue, 0.5)} stroke={C.blue} strokeWidth={4} />; })() : null}
          {S.on('22.64s') ? (
            <g opacity={fd('22.64s', 10, 20)}>
              <Arr x1={g.ex - 8} y1={g.ey - 30} x2={g.ex - 70} y2={g.ey - 90} c={C.blue} w={5} />
              <Arr x1={g.ex + 8} y1={g.ey + 30} x2={g.ex + 70} y2={g.ey + 90} c={C.blue} w={5} />
            </g>
          ) : null}
        </g>
        {/* the two routes and the flag */}
        {S.on('30.40s') ? <path d={swD} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pL} fill="none" stroke={C.violet} strokeWidth={6} strokeLinecap="round" /> : null}
        {S.on('30.40s') ? steps.slice(0, Math.floor(pN * steps.length)).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={C.blue} />) : null}
        {flag > 0 ? (
          <g opacity={flag}>
            <line x1={960} y1={380} x2={960} y2={270} stroke={C.text} strokeWidth={4} />
            <path d="M960,270 L1010,286 L960,302 Z" fill={C.green} />
          </g>
        ) : null}
      </Svg>
      {flag > 0 ? <div style={{position: 'absolute', left: 1030, top: 250, ...txt(40, 700, C.green, true), opacity: flag}}>{eqx('M q̈ + C q̇ + G = τ')}</div> : null}
      {/* the Lagrange ledger, then the Newton–Euler card; both slide to the hill's two sides */}
      {S.on('5.60s') ? (
        <div style={{position: 'absolute', left: lerp(1180, 60, cards), top: lerp(470, 480, cards), width: 520, opacity: S.lin('5.60s', 12)}}>
          <div style={{boxSizing: 'border-box', borderRadius: 18, background: C.panel2, border: `3px solid ${C.violet}`, padding: '18px 24px'}}>
            <div style={{...txt(32, 800, C.violet)}}>Lagrange: energy books</div>
            <div style={{...txt(30, 700, C.text, true), marginTop: 8}}>T total · U total</div>
            {S.on('11.48s') ? <div style={{...txt(30, 700, C.teal, true), marginTop: 8, opacity: fd('11.48s', 12)}}>{eqx('d/dt (∂L/∂q̇) − ∂L/∂q = τ')}</div> : null}
            {S.on('9.28s') ? <div style={{...txt(26, 600, C.dim), marginTop: 8, opacity: fd('9.28s', 12)}}>no forces inside the joints</div> : null}
          </div>
        </div>
      ) : null}
      {S.on('18.00s') ? (
        <div style={{position: 'absolute', left: lerp(1180, 1360, cards), top: lerp(760, 480, cards), width: 520, opacity: S.lin('18.00s', 12)}}>
          <div style={{boxSizing: 'border-box', borderRadius: 18, background: C.panel2, border: `3px solid ${C.blue}`, padding: '18px 24px'}}>
            <div style={{...txt(32, 800, C.blue)}}>Newton–Euler: link by link</div>
            {S.on('22.64s') ? <div style={{...txt(26, 600, C.dim), marginTop: 8, opacity: fd('22.64s', 12)}}>motion out, forces back</div> : null}
            {S.on('26.16s') ? <div style={{...txt(26, 600, C.dim), marginTop: 4, opacity: fd('26.16s', 12)}}>keeps the internal forces; fast to run</div> : null}
          </div>
        </div>
      ) : null}
      <Illus x={100} y={960} at="3.28s" />
    </>
  );
};
