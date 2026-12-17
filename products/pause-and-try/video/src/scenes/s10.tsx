// Scenes for section 10: Problem 10, Turing's fixed point
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Illus} from '../fx';
import {Tm, QCard, Strip, RuleMini, Ans, Plain, Note, Glow, txt, cw, gx, useP, useFade, mo, paint, Pop, lerp} from '../motifs';

type K = string | number;

// ---------------------------------------------------------------- F24 Q: Turing's fixed point
const Pushpin: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => {
  if (p <= 0) return null;
  const dy = (1 - p) * -80;
  return (
    <svg width={60} height={90} style={{position: 'absolute', left: x - 30, top: y - 78 + dy, overflow: 'visible', opacity: Math.min(1, p * 2)}}>
      <line x1={30} y1={50} x2={30} y2={84} stroke="#c9ced6" strokeWidth={3} />
      <path d="M14 50 H46 L40 38 V18 L46 8 H14 L20 18 V38 Z" fill={C.red} stroke="#a33" strokeWidth={2} />
    </svg>
  );
};
export const F24: React.FC = () => {
  const S = useS();
  const P = useP();
  const s = 64, GX = 40, GY = 330;
  const pin = P('9.84s', 12);
  const wrap = P('10.24s', 14);
  return (
    <>
      <QCard k={10} h={640}>
        <div style={{position: 'absolute', left: 40, top: 84, ...txt(34, 600, C.text)}}>Show that {mo('ZM ↠β M(ZM)', C.text)} for every term M.</div>
        <div style={{position: 'absolute', left: 40, top: 160, ...txt(44, 600, C.text, true), whiteSpace: 'pre'}}>{paint('U := λzx. x(zzx)')}<span style={{color: C.dim}}>      </span>Z := UU</div>
        {S.on('3.84s') ? (
          <div style={{opacity: S.lin('3.84s', 10)}}>
            <Glow x={GX} y={GY} s={s} a={6} b={11} c={C.orange} o={wrap} fill={0.08} />
            <Glow x={GX} y={GY} s={s} a={0} b={2} c={C.blue} o={pin} fill={0.12} />
            <Glow x={GX} y={GY} s={s} a={8} b={10} c={C.blue} o={pin} fill={0.12} />
            <Tm x={GX} y={GY} s={s} t="ZM ↠β M(ZM) ?" st={(i) => (i === 12 ? {c: C.amber} : undefined)} />
          </div>
        ) : null}
        <Pushpin x={gx(GX, s, 0) + cw(s) / 2} y={GY + 6} p={pin} />
        <Pushpin x={gx(GX, s, 8) + cw(s) / 2} y={GY + 6} p={pin} />
        <Note x={GX + 13 * cw(s) + 30} y={GY + 20} at="10.24s" s={34} c={C.orange}>a fixed point of M</Note>
        <Note x={GX} y={GY + 110} at="10.24s" s={28} c={C.dim}>M wraps round ZM and leaves it unchanged</Note>
        <Illus x={40} y={580} at="9.84s" />
      </QCard>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F25 W: Z makes a copy of itself
export const F25: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const s = 46, c0 = cw(s), LX = 440;
  const Y1 = 262, Y2 = 375, Y3 = 490, Y4 = 600;
  const T1 = 'ZM ≡ UUM ≡ (λzx. x(zzx)) U M';
  // copier: light bar over the argument U (index 25), two copies lift, then drop into the z slots (19, 20)
  const bar = S.on('2.84s') ? S.lin('2.84s', 14) : 0;
  const lift = P('3.10s', 14);
  const drop = P('4.72s', 16);
  const filled = drop >= 1;
  // M drops into both x slots of line 2
  const T2 = '→β (λx. x(UUx)) M';
  const mdrop = P('8.72s', 16);
  const T3 = '→β M(UUM)';
  const fuse = fade('10.56s');
  const turing = P('16.00s', 14), curry = P('18.72s', 14), bright = P('20.20s', 10);
  const PX = 1250, PY = 470;
  return (
    <>
      <Strip k={10}>Show {mo('ZM ↠β M(ZM)', C.text)}, with {mo('U := λzx. x(zzx)', C.text)} and {mo('Z := UU', C.text)}</Strip>
      <RuleMini glow={[{row: 3, at: 'z'}, {row: 3, at: 'x'}]} />
      <Tm x={LX} y={Y1} s={s} t={T1} wires lift={4} st={(i) => {
        if (i === 19 || i === 20) return filled ? {ch: 'U', c: C.green} : {hide: true};
        return undefined;
      }} />
      {/* the empty z slots */}
      {!filled ? [19, 20].map(i => <div key={i} style={{position: 'absolute', left: LX + i * c0 + 2, top: Y1 + 8, width: c0 - 4, height: s * 1.1, borderRadius: 6, border: `2.5px dashed ${HUE0}`}} />) : null}
      {/* the light bar sweeping the argument U */}
      {bar > 0 && bar < 1 ? <div style={{position: 'absolute', left: LX + 25 * c0 - 10 + bar * (c0 + 20), top: Y1 - 6, width: 8, height: s * 1.4, borderRadius: 4, background: '#fff6d8', boxShadow: '0 0 22px 8px rgba(255,240,190,0.7)'}} /> : null}
      {lift > 0 && !filled ? [19, 20].map((slot, k) => {
        const x0 = LX + 25 * c0 + (k ? 16 : -16), y0 = Y1 - 50 * lift;
        const x = lerp(x0, LX + slot * c0, drop), y = lerp(y0, Y1, drop);
        return <div key={k} style={{position: 'absolute', left: x, top: y, width: c0, textAlign: 'center', ...txt(s, 600, C.green, true), lineHeight: `${s * 1.3}px`, opacity: lift}}>U</div>;
      }) : null}
      <Note x={LX + 25 * c0 - 40} y={Y1 + 70} at="2.84s" out="4.72s" s={24} c={C.dim}>copy</Note>
      {/* line 2 */}
      {S.on('4.72s', 18) ? (
        <div style={{opacity: S.lin('4.72s', 10, 18)}}>
          <Tm x={LX + 8 * c0} y={Y2} s={s} t={T2} />
          <div style={{position: 'absolute', left: LX + 26 * c0, top: Y2 + 12, ...txt(26, 500, C.dim), whiteSpace: 'nowrap'}}>z := U   (no renaming: U is closed)</div>
          {mdrop > 0 && mdrop < 1 ? [8, 12].map(i => (
            <div key={i} style={{position: 'absolute', left: lerp(LX + 8 * c0 + 16 * c0, LX + 8 * c0 + i * c0, mdrop), top: lerp(Y2 - 60, Y2, mdrop) - Math.sin(Math.PI * mdrop) * 40, width: c0, textAlign: 'center', ...txt(s, 700, C.orange, true), lineHeight: `${s * 1.3}px`}}>M</div>
          )) : null}
        </div>
      ) : null}
      {/* line 3 */}
      {S.on('8.72s', 16) ? (
        <div style={{opacity: S.lin('8.72s', 10, 16)}}>
          <Glow x={LX + 8 * c0} y={Y3} s={s} a={5} b={7} c={C.blue} o={fuse} />
          <Tm x={LX + 8 * c0} y={Y3} s={s} t={T3} />
          <div style={{position: 'absolute', left: LX + 20 * c0, top: Y3 + 12, ...txt(26, 500, C.dim), whiteSpace: 'nowrap'}}>x := M</div>
          {fuse > 0 ? <div style={{position: 'absolute', left: LX + 8 * c0 + 5 * c0 - 10, top: Y3 - 44, opacity: fuse, ...txt(28, 700, C.blue, true)}}>UU ≡ Z</div> : null}
        </div>
      ) : null}
      {S.on('14.72s') ? (
        <div style={{opacity: S.lin('14.72s', 10)}}>
          <Tm x={LX + 8 * c0} y={Y4} s={s} t="≡  M(ZM)" ink={C.green} />
        </div>
      ) : null}
      <Ans x={LX} y={Y4 + 110} at="14.72s" s={38}>ZM ↠β M(ZM)</Ans>
      {/* side panel: Turing's Z against Curry's Y */}
      {S.on('16.00s') ? (
        <div style={{position: 'absolute', left: PX, top: PY, width: 570, height: 410, borderRadius: 18, border: `2px solid ${C.line}`, background: C.panel, opacity: turing}}>
          <div style={{position: 'absolute', left: 24, top: 16, ...txt(26, 800, C.slate)}}>Turing's Z</div>
          <svg width={620} height={410} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <text x={40} y={100} fill={C.text} fontFamily={MONO} fontSize={36}>ZM</text>
            <line x1={110} y1={88} x2={370} y2={88} stroke={bright > 0 ? C.green : C.text} strokeWidth={4 + 3 * bright} />
            <polygon points="384,88 366,78 366,98" fill={bright > 0 ? C.green : C.text} />
            <text x={245} y={74} fill={bright > 0 ? C.green : C.text} fontFamily={MONO} fontSize={28} textAnchor="middle">↠β</text>
            <text x={400} y={100} fill={C.text} fontFamily={MONO} fontSize={36}>M(ZM)</text>
            {curry > 0 ? (
              <g opacity={curry}>
                <text x={24} y={180} fill={C.slate} fontFamily={FONT} fontWeight={800} fontSize={26}>Curry's Y</text>
                <text x={60} y={236} fill={C.text} fontFamily={MONO} fontSize={36}>YM</text>
                <text x={360} y={236} fill={C.text} fontFamily={MONO} fontSize={36}>M(YM)</text>
                <line x1={100} y1={250} x2={262} y2={312} stroke={C.amber} strokeWidth={4} />
                <line x1={410} y1={250} x2={282} y2={312} stroke={C.amber} strokeWidth={4} />
                <circle cx={272} cy={318} r={9} fill={C.amber} />
              </g>
            ) : null}
          </svg>
          {curry > 0 ? <div style={{position: 'absolute', left: 24, top: 340, width: 530, opacity: curry, ...txt(24, 600, C.text)}}>Curry's Y only meets M(YM) at a common reduct.</div> : null}
        </div>
      ) : null}
      <Plain>Self-application lets a term make a copy of itself.</Plain>
    </>
  );
};
const HUE0 = '#5fd3e0';
