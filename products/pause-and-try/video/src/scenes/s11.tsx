// Scenes for section 11: Outro
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {txt, useP, lerp, paint, Check} from '../motifs';
import {TileBack} from './s0';

const ANSWERS: {t: string; mono?: boolean}[] = [
  {t: 'λx. xzy(xx)', mono: true},
  {t: '=α λz. z(λz. y)', mono: true},
  {t: 'λv. (λz. zx)(λy. vy)', mono: true},
  {t: 'xxx(xx)', mono: true},
  {t: 'S K K ↠β I', mono: true},
  {t: 'suc one =β two', mono: true},
  {t: 'iszero n ↠β false', mono: true},
  {t: 'no normal form'},
  {t: 'no part runs forever'},
  {t: 'ZM ↠β M(ZM)', mono: true},
];

/** A small ring icon: arc p of the circle drawn, numeral in the middle. */
const MiniRing: React.FC<{r?: number; p: number; n?: string}> = ({r = 26, p, n}) => {
  const circ = 2 * Math.PI * r;
  return (
    <svg width={2 * r + 12} height={2 * r + 12} style={{overflow: 'visible'}}>
      <circle cx={r + 6} cy={r + 6} r={r} fill={rgba(C.amber, 0.1)} stroke={C.line} strokeWidth={6} />
      <circle cx={r + 6} cy={r + 6} r={r} fill="none" stroke={C.amber} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${circ} ${circ}`} strokeDashoffset={circ * (1 - p)} transform={`rotate(-90 ${r + 6} ${r + 6})`} />
      {n ? <text x={r + 6} y={r + 6 + r * 0.38} textAnchor="middle" fill={C.amber} fontFamily={MONO} fontWeight={700} fontSize={r * 1.05}>{n}</text> : null}
    </svg>
  );
};

export const F26: React.FC = () => {
  const S = useS();
  const P = useP();
  const TW = 112, TG = 22, TX = (1920 - (10 * TW + 9 * TG)) / 2, TY = 410;
  const W = 300, H = 150, G = 24, X0 = (1920 - (5 * W + 4 * G)) / 2, Y0 = 250;
  const lift = P('1.92s', 12) * (1 - P('4.72s', 14));
  const ring4 = P('3.60s', 10) * (1 - P('4.72s', 12));
  const title = P('7.28s', 18);
  const close = P('8.32s', 16);
  return (
    <>
      <div style={{position: 'absolute', left: X0 - 26, top: Y0 - 26, width: 5 * W + 4 * G + 52, height: 2 * H + G + 52, borderRadius: 24, background: '#2a2620', border: '2.5px solid #5a4c38', opacity: P('0.40s', 20, 10)}} />
      {ANSWERS.map((a, i) => {
        const d = i * 2;
        const m = S.on('0.40s', d) ? S.ease('0.40s', 18, d) : 0;
        const col = i % 5, row = Math.floor(i / 5);
        const x = lerp(TX + i * (TW + TG), X0 + col * (W + G), m), y = lerp(TY, Y0 + row * (H + G), m);
        const w = lerp(TW, W, m), h = lerp(140, H, m);
        const ang = m * 180;
        const front = ang < 90;
        const lf = i === 3 ? lift : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y - 34 * lf, width: w, height: h, perspective: 900, transform: `scale(${1 + 0.06 * lf})`, zIndex: i === 3 ? 2 : 1}}>
            <div style={{position: 'absolute', inset: 0, transform: `rotateY(${front ? ang : ang - 180}deg)`}}>
              {front ? <TileBack n={i + 1} w={w} h={h} /> : (
                <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#1f3a2c', border: `2.5px solid ${C.green}`, boxShadow: lf ? '0 20px 40px rgba(0,0,0,0.6)' : '0 8px 20px rgba(0,0,0,0.4)'}}>
                  <div style={{position: 'absolute', left: 14, top: 10, display: 'flex', alignItems: 'center', gap: 8}}>
                    <Check size={24} />
                    <span style={txt(24, 800, C.green)}>{i + 1}</span>
                  </div>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 58, textAlign: 'center', ...(a.mono ? txt(22, 600, C.text, true) : txt(26, 600, C.text)), whiteSpace: 'pre'}}>{a.mono ? paint(a.t) : a.t}</div>
                </div>
              )}
            </div>
          </div>
        );
      })}
      {ring4 > 0 ? (
        <div style={{position: 'absolute', left: X0 + 3 * (W + G) + W - 70, top: Y0 - 34 * lift + 8, opacity: ring4, zIndex: 3}}><MiniRing p={1 - 0.25 * P('3.60s', 30)} n="4" /></div>
      ) : null}
      {S.on('1.92s') && !S.on('4.72s', 12) ? <Illus x={X0 + 3 * (W + G)} y={Y0 - 80} t="for example" /> : null}
      {title > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 690, width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34, opacity: title, transform: `translateY(${(1 - title) * 40}px)`}}>
          <MiniRing r={52} p={0.7 + 0.3 * close} />
          <span style={txt(110, 800, C.text)}>Pause and Try</span>
        </div>
      ) : null}
    </>
  );
};
