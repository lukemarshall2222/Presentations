// Scenes for section 10: Outro (S10-1)
import React from 'react';
import {C, MONO, FONT, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, lerp, clamp01, mix, txt, StopRow, rowW, Board, BRD, Facade, KnobCell, WOOD} from '../motifs';

// S10-1: four lessons engraved on four knobs, then a façade closed over them
export const F33: React.FC = () => {
  const S = useS();
  const KX = [160, 560, 960, 1360], KW = 400, KY = 330;
  const draws = ['5.60s', '10.64s', '23.04s', '31.28s'];
  const jamb = S.lin('0.80s', 12, 6);
  // the stop row: one knob, bit 2; it walks to bit 5 and back on "n"
  const CS = 76, G = 12, NG = 24;
  const RW = rowW(8, CS, G, NG), RX = 960 - RW / 2, RY = 800;
  const walk = S.ease('7.76s', 14) * (1 - S.ease('7.76s', 14, 30));
  const bitPos = 2 + 3 * walk;
  const drawn = (i: number) => clamp01(1 - Math.abs(i - bitPos)) * S.ease('0.80s', 14);
  const close = S.ease('46.12s', 18);
  const lit = (k: string) => S.lin(k, 6);
  const opC = (k: string) => mix(C.dim, C.gold, lit(k));
  const boardIn = S.ease('40.24s', 16);
  return (
    <>
      <H color={C.lilac} at="0.20s">Flip one bit, and know which one</H>
      {/* a short jamb of four knobs, each engraved as it draws */}
      <Svg>
        <g opacity={jamb}>
          <rect x={140} y={250} width={1640} height={430} rx={16} fill={rgba(WOOD, 0.14)} stroke={WOOD} strokeWidth={3} />
          {KX.map((x, k) => {
            const p = S.ease(draws[k], 16);
            return <KnobCell key={k} cx={x + KW / 2} cy={KY} cs={110} p={p} c={C.lilac} />;
          })}
        </g>
      </Svg>
      <Illus x={140} y={212} at="0.80s" t="illustration: a stop jamb" />
      {/* the four engravings */}
      {S.on(draws[0]) ? (
        <div style={{position: 'absolute', left: KX[0] + 20, top: 410, width: KW - 40, opacity: S.lin(draws[0], 10), textAlign: 'center'}}>
          <div style={{...txt(32, 800, C.text)}}>hex = nibbles</div>
          {S.on('7.76s') ? <div style={{marginTop: 14, opacity: S.lin('7.76s', 8), ...txt(30, 700, C.lilac, true)}}>1 &lt;&lt; n is bit n</div> : null}
        </div>
      ) : null}
      {S.on(draws[1]) ? (
        <div style={{position: 'absolute', left: KX[1] + 20, top: 410, width: KW - 40, opacity: S.lin(draws[1], 10)}}>
          <div style={{display: 'flex', justifyContent: 'center', gap: 22}}>
            {[['&', '11.20s'], ['|=', '12.56s'], ['&= ~', '14.32s'], ['^=', '16.56s']].map(([t, k]) => <span key={t} style={{...txt(34, 800, opC(k), true)}}>{t}</span>)}
          </div>
          {S.on('20.40s') ? (
            <div style={{marginTop: 10, opacity: S.lin('20.40s', 8)}}>
              <div style={{height: 14, borderLeft: `3px solid ${C.gold}`, borderRight: `3px solid ${C.gold}`, borderBottom: `3px solid ${C.gold}`, transform: `scaleX(${S.ease('20.40s', 12)})`}} />
              <div style={{...txt(28, 700, C.gold), textAlign: 'center', marginTop: 6}}>atomic</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {S.on(draws[2]) ? (
        <div style={{position: 'absolute', left: KX[2] + 20, top: 410, width: KW - 40, opacity: S.lin(draws[2], 10), textAlign: 'center'}}>
          <div style={{...txt(30, 800, C.text), whiteSpace: 'normal'}}>
            <span style={{color: mix(C.dim, C.text, lit('23.04s'))}}>name</span>
            <span style={{color: C.dim}}> · </span>
            <span style={{color: mix(C.dim, C.text, lit('24.00s'))}}>direction</span>
            <span style={{color: C.dim}}> · </span>
            <span style={{color: mix(C.dim, C.text, lit('24.72s'))}}>output</span>
          </div>
          {S.on('27.64s') ? <div style={{marginTop: 14, opacity: S.lin('27.64s', 8)}}><Pill c={C.slate} s={26}>check the schematic</Pill></div> : null}
        </div>
      ) : null}
      {S.on(draws[3]) ? (
        <div style={{position: 'absolute', left: KX[3] + 20, top: 410, width: KW - 40, opacity: S.lin(draws[3], 10), textAlign: 'center'}}>
          <div style={{...txt(30, 800, C.text), whiteSpace: 'normal'}}>board header · I/O module · facade</div>
          {S.on('36.72s') ? <div style={{marginTop: 14, opacity: S.lin('36.72s', 8)}}><Pill c={C.blue} s={28}>LED</Pill></div> : null}
        </div>
      ) : null}
      {/* the façade closes over the four knobs */}
      {close > 0 ? (
        <Svg>
          <g transform={`translate(0,${(1 - close) * -700})`}>
            <rect x={150} y={256} width={1620} height={418} fill={C.bg} />
            <Facade x0={180} x1={1740} yBase={650} hMax={380} n={17} />
          </g>
        </Svg>
      ) : null}
      {/* the stop row, one knob drawn */}
      <StopRow x={RX} y={RY} n={8} cs={CS} gap={G} ng={NG} d={drawn} o={S.lin('0.80s', 10)} lit={(i) => (i === 2 ? close : 0)} lab={(i) => (i === Math.round(bitPos) ? 1 : 0)} />
      {/* the board, with a plain button beside its LED */}
      {S.on('40.24s') ? (
        <Svg>
          <g opacity={boardIn}>
            <Board x={1500} y={830} s={0.6} id="f33" />
            <g transform={`translate(${1500 + 0.6 * 250},${830 + 0.6 * -110})`}>
              <rect x={-24} y={-14} width={48} height={28} rx={6} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
              <circle cx={0} cy={0} r={8} fill={C.slate} />
            </g>
          </g>
        </Svg>
      ) : null}
      <Lb at="42.76s" x={1704} y={740} s={36} c={C.gold} wt={800}>?</Lb>
    </>
  );
};
