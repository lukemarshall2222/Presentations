// Scenes for section 9: Your turn
import React from 'react';
import {C, H, Svg, Ring, rgba, useS} from '../kit';
import {Tx, Wire, Parch, Shelf, Goal, lerp, txt, useFade, CW} from '../motifs';

const reveal = (k: number) => ({clipPath: `inset(-20px ${100 - 100 * k}% -20px -20px)`});

// ---------------------------------------------------------------- F34: your turn
export const F34: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const ss = 36, sc = CW * ss;
  const part = (k: string, from: number, t: string) => (
    <div style={{position: 'absolute', left: 150 + from * sc, top: 262, ...reveal(S.on(k) ? S.lin(k, 18) : 0)}}>
      <Tx x={0} y={0} t={t} s={ss} c={C.parch} style={{position: 'relative'}} />
    </div>
  );
  // flags
  const fs = 32, fc = CW * fs, FX = 120, FY = 480, GX = 290, GY = 900;
  const flags = [
    {k: '11.84s', t: 'f : {c|Π}x : S. P x → Q x', x: FX, y: FY},
    {k: '12.4s', t: 'g : {c|Π}y : S. P y', x: FX + 50, y: FY + 76},
    {k: '13.04s', t: 'z : S', x: FX + 100, y: FY + 152},
  ];
  const flagLen = [21, 15, 5];
  // forwards
  const rs = 34, rc = CW * rs, RX = GX, R1Y = 724, R2Y = 806;
  const fz = S.on('fg') ? S.lin('fg', 12) : 0;
  const wireP = S.on('21.44s') ? S.ease('21.44s', 14) : 0;
  const tokP = S.on('21.44s') ? Math.min(1, S.lin('21.44s', 28)) : 0;
  const gz = S.on('26s') ? S.lin('26s', 12) : 0;
  const slide = S.on('done') ? S.ease('done', 16) : 0;
  const gx = lerp(RX + 620, RX, slide);
  const ruler = S.on('30.24s') ? S.ease('30.24s', 8) : 0;
  const drop = S.on('31.2s') ? S.ease('31.2s', 14) : 0;
  const po = S.on('35.04s') ? S.lin('35.04s', 36) : 0;
  const col = S.on('38.84s') ? S.ease('38.84s', 10) : 0;
  const PX = 760, PY = 440, ps = 24;
  return (
    <>
      <H color={C.amber}>Your turn</H>
      <Ring x={1760} y={160} />
      <Parch x={120} y={240} w={1040} h={80} o={fade('1.2s')} />
      {part('1.84s', 0, '∀x∈S (P(x) ⇒ Q(x))')}
      {part('4.72s', 18, ' ⇒ (∀y∈S P(y)')}
      {part('6.48s', 31, ' ⇒ ∀z∈S Q(z))')}
      <Shelf x={120} y={340} w={560} s={26} o={fade('1.2s')} items={[{t: 'S : {r|∗}'}, {t: 'P, Q : S → {r|∗}'}]} />
      {/* the flags and their poles */}
      {flags.map((f, i) => S.on(f.k) ? (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: f.x, top: f.y + (1 - S.ease(f.k, 10)) * -20, width: flagLen[i] * fc + 28, height: fs * 1.5, borderRadius: 6, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.14), opacity: S.lin(f.k, 8)}}>
            <Tx x={14} y={(fs * 1.5 - fs * 1.3) / 2} t={f.t} s={fs} c={C.paper} />
          </div>
          <div style={{position: 'absolute', left: f.x + 8, top: f.y + fs * 1.5, width: 4, height: (GY + 50 - f.y - fs * 1.5) * S.ease(f.k, 14, 4), background: C.slate}} />
        </React.Fragment>
      ) : null)}
      <div style={{position: 'absolute', left: FX, top: FY - 44, opacity: fade('10.88s'), ...txt(26, 700, C.slate)}}>flags raised by abstraction</div>
      {/* the goal */}
      {drop < 1 ? <Goal x={GX} y={GY} t="Q z" s={36} o={fade('14s')} /> : null}
      {drop > 0 && drop < 1 ? <Tx x={RX} y={lerp(R2Y + 90, GY + 5, drop)} t="f z (g z)" s={36} c={C.amber} w={700} /> : null}
      {drop >= 1 ? <Goal x={GX} y={GY} t="Q z" s={36} fill="f z (g z)" done={1} /> : null}
      {/* f z and g z */}
      {fz > 0 ? <Tx x={RX} y={R1Y} t="{a|f z} : P z → Q z" s={rs} c={C.lilac} o={fz} /> : null}
      <Svg>
        <Wire x1={RX + 2.5 * rc} y1={R1Y + 2} x2={RX + 8.5 * rc} y2={R1Y + 2} h={46} p={wireP} tok="z" tp={tokP} ts={26} />
        <Wire x1={RX + 2.5 * rc} y1={R1Y + 2} x2={RX + 14.5 * rc} y2={R1Y + 2} h={70} p={wireP} />
      </Svg>
      {gz > 0 ? <Tx x={gx} y={R2Y} t="{a|g z} : P z" s={rs} c={C.lilac} o={gz} /> : null}
      {ruler > 0 ? <>
        <div style={{position: 'absolute', left: RX + 6 * rc - 6, top: R1Y - 10, width: 3, height: (R2Y - R1Y + rs * 1.3 + 20) * ruler, background: C.amber}} />
        <div style={{position: 'absolute', left: RX + 9 * rc + 4, top: R1Y - 10, width: 3, height: (R2Y - R1Y + rs * 1.3 + 20) * ruler, background: C.amber}} />
        <div style={{position: 'absolute', left: RX + 6 * rc - 4, top: R1Y - 6, width: 3 * rc + 10, height: rs * 1.3 + 8, borderRadius: 6, background: rgba(C.amber, 0.14 * ruler)}} />
        <div style={{position: 'absolute', left: RX + 6 * rc - 4, top: R2Y - 6, width: 3 * rc + 10, height: rs * 1.3 + 8, borderRadius: 6, background: rgba(C.amber, 0.14 * ruler)}} />
        <div style={{position: 'absolute', left: RX + 15 * rc + 20, top: R2Y + 2, opacity: ruler, ...txt(28, 700, C.amber)}}>output fits input</div>
      </> : null}
      {/* the proof object and its column of types */}
      {po > 0 ? <>
        <div style={{position: 'absolute', left: PX, top: PY - 44, opacity: Math.min(1, po * 3), ...txt(26, 700, C.paper)}}>the proof object</div>
        <div style={{position: 'absolute', left: PX, top: PY, ...reveal(po)}}>
          <Tx x={0} y={0} t="{b|λf : (}{c|Π}x : S. P x → Q x{b|). λg : (}{c|Π}y : S. P y{b|). λz : S.} {a|f z (g z)}" s={ps} c={C.paper} style={{position: 'relative'}} />
        </div>
      </> : null}
      {col > 0 ? <div style={{position: 'absolute', left: PX + 380, top: PY + 70, opacity: col}}>
        <Tx x={0} y={0} t="{a|g z} : P z" s={28} c={C.lilac} />
        <Tx x={0} y={48} t="{a|f z} : P z → Q z" s={28} c={C.lilac} />
        <Tx x={0} y={96} t="{a|f z (g z)} : Q z" s={28} c={C.lilac} />
      </div> : null}
    </>
  );
};
