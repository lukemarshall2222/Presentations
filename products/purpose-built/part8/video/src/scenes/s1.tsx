// Scenes for section 1: The output side (S1-1)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Lb, Pill, Tx, BoardPic, Led, LED_C, lerp, clamp01, mix, bump} from '../motifs';

const Cell: React.FC<{x: number; y: number; v: string; fill?: number; w?: number}> = ({x, y, v, fill = 0, w = 54}) => (
  <g>
    <rect x={x} y={y} width={w} height={70} rx={8} fill={mix(rgba(C.lilac, 0.1), C.lilac, fill)} stroke={C.lilac} strokeWidth={3} />
    <text x={x + w / 2} y={y + 48} fill={fill > 0.5 ? C.bg : C.text} fontFamily={MONO} fontWeight={700} fontSize={34} textAnchor="middle">{v}</text>
  </g>
);

// S1-1: the mask as a stencil over the register; one header per board; the layers
export const F03: React.FC = () => {
  const S = useS();
  const PW = 550, PG = 35, PY = 240, PH = 740;
  const px = (i: number) => 100 + i * (PW + PG);
  const slide = S.ease('35.52s', 24);
  const panelO = (i: number) => {
    const keys = ['2.16s', 's3', 's4'];
    const lit = S.on(keys[i]) ? S.ease(keys[i], 14) : 0;
    const prevDim = i === 0 ? S.ease('s3', 14) : i === 1 ? S.ease('s4', 14) : 0;
    return 0.35 + 0.65 * lit - 0.45 * prevDim;
  };
  // register: bit k (from the right) is cell index 7-k
  const CW = 54, CG = 6, RX = px(0) + (PW - (8 * CW + 7 * CG)) / 2, RY = 560;
  const cx = (k: number) => RX + (7 - k) * (CW + CG);
  const set = S.on('10.88s') ? S.ease('10.88s', 12) : 0;
  const clr = S.on('16.48s') ? S.ease('16.48s', 12) : 0;
  const b2 = set * (1 - clr);
  const stDown = S.ease('8.88s', 18);
  const inv = S.on('15.44s') ? S.ease('15.44s', 14) : 0;
  const ledL = S.on('12.80s') ? S.ease('12.80s', 8) * (1 - (S.on('18.40s') ? S.ease('18.40s', 8) : 0)) : 0;
  const isAnd = S.on('s2');
  const light = S.on('10.88s') ? bump(S.lin('10.88s', 20)) : 0;
  const light2 = S.on('16.48s') ? bump(S.lin('16.48s', 20)) : 0;
  const bits = b2 > 0.5 ? '0000 0100' : '0000 0000';
  // middle: header per board
  const v2 = S.on('25.20s');
  const MX = px(1);
  const chipX = MX + 70, chipY = 640;
  const pinY = (n: number) => chipY + 40 + n * 60;
  const routeP = S.ease('23.60s', 18);
  const reroute = v2 ? S.ease('25.20s', 18) : 0;
  const ty = lerp(pinY(2), pinY(3), reroute);
  // right: layers
  const RXp = px(2) + 40, LW = PW - 80;
  const LY = [300, 450, 600, 790];
  const req = (k: string, a: number, b: number) => S.on(k) ? lerp(a, b, S.ease(k, 16)) : null;
  const r1 = req('30.16s', LY[0] + 100, LY[1] + 20);
  const r2 = S.on('31.28s') ? lerp(LY[1] + 100, LY[2] + 20, S.ease('31.28s', 16)) : null;
  return (
    <>
      <H color={C.lilac} at="0.30s">The output side, in three pictures</H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.75 * slide, transform: `translateX(${-slide * 700}px) scale(${1 - 0.12 * slide})`, transformOrigin: '0 60%'}}>
        <Svg>
          {[0, 1, 2].map(i => S.on('2.16s', i * 4) ? (
            <rect key={i} x={px(i)} y={PY} width={PW} height={PH} rx={22} fill={rgba(C.panel, 0.55 * panelO(i))} stroke={rgba(C.line, 0.4 + 0.6 * panelO(i))} strokeWidth={3} opacity={S.ease('2.16s', 12, i * 4)} />
          ) : null)}
        </Svg>
        {/* ---- left: the register and the stencil */}
        <div style={{position: 'absolute', inset: 0, opacity: clamp01(panelO(0))}}>
          {S.on('s1') ? (
            <In at="s1" x={px(0)} y={380} w={PW}>
              <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700, color: C.blue}}>{isAnd ? 'P1OUT &= ~BIT2;' : 'P1OUT |= BIT2;'}</div>
            </In>
          ) : null}
          <Svg>
            {S.on('5.20s') ? (
              <g opacity={S.ease('5.20s', 14)}>
                <text x={RX} y={RY - 22} fill={C.lilac} fontFamily={MONO} fontWeight={700} fontSize={30}>P1OUT</text>
                {[7, 6, 5, 4, 3, 2, 1, 0].map(k => (
                  <g key={k}>
                    <Cell x={cx(k)} y={RY} v={k === 2 ? (b2 > 0.5 ? '1' : '0') : '0'} fill={k === 2 ? b2 : 0} w={CW} />
                    <text x={cx(k) + CW / 2} y={RY + 104} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="middle">{k}</text>
                  </g>
                ))}
              </g>
            ) : null}
            {/* the stencil */}
            {S.on('8.88s') ? (
              <g transform={`translate(0,${(1 - stDown) * -140})`} opacity={clamp01(stDown * 2)}>
                {[7, 6, 5, 4, 3, 2, 1, 0].map(k => {
                  const open = k === 2 ? 1 - inv : inv;
                  return open > 0.5
                    ? <rect key={k} x={cx(k) - 3} y={RY - 6} width={CW + 6} height={82} rx={9} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="6 5" />
                    : <rect key={k} x={cx(k) - 3} y={RY - 6} width={CW + 6} height={82} rx={9} fill="#2c313c" stroke={C.slate} strokeWidth={2} opacity={0.94} />;
                })}
                {light > 0 && !isAnd ? <rect x={cx(2)} y={RY - 120} width={CW} height={120} fill={rgba(C.gold, 0.35 * light)} /> : null}
                {light2 > 0 ? [7, 6, 5, 4, 3, 1, 0].map(k => <rect key={k} x={cx(k)} y={RY - 120} width={CW} height={120} fill={rgba(C.gold, 0.25 * light2)} />) : null}
              </g>
            ) : null}
            {/* LED beside the row */}
            {S.on('5.20s') ? <g opacity={S.ease('5.20s', 14)}><Led x={px(0) + PW / 2} y={880} c={LED_C.red} lit={ledL} r={34} /></g> : null}
          </Svg>
          {S.on('8.88s') ? (
            <In at="8.88s" x={px(0)} y={700} w={PW}>
              <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.gold}}>
                {inv > 0.5 ? <>~BIT2 = 1111 1011</> : <>BIT2 = 1 &lt;&lt; 2 = 0x04</>}
              </div>
              <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.lilac, marginTop: 8}}>{S.on('10.88s') ? <>P1OUT = {bits}</> : <>mask {inv > 0.5 ? '1111 1011' : '0000 0100'}</>}</div>
            </In>
          ) : null}
        </div>
        {/* ---- middle: one header per board */}
        <div style={{position: 'absolute', inset: 0, opacity: clamp01(panelO(1))}}>
          {S.on('21.92s') ? (
            <In at="21.92s" x={MX + 40} y={290} w={PW - 80}>
              <div style={{borderRadius: 16, background: '#11151c', border: `2px solid ${rgba(C.teal, 0.6)}`, overflow: 'hidden'}}>
                <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.teal, padding: '10px 18px', borderBottom: `1px solid ${C.line}`, background: rgba(C.panel2, 0.9)}}>{v2 ? 'ioMapping_v2.h' : 'ioMapping_v1.h'}</div>
                <div style={{padding: '12px 0'}}>
                  <div style={{fontFamily: MONO, fontSize: 28, color: C.text, padding: '4px 18px', whiteSpace: 'pre'}}>#define LED_PORT 1</div>
                  <div style={{fontFamily: MONO, fontSize: 28, color: C.text, padding: '4px 18px', whiteSpace: 'pre', background: v2 ? rgba(C.gold, 0.16) : undefined, borderLeft: `6px solid ${v2 ? C.gold : 'transparent'}`}}>{v2 ? '#define LED_PIN  3' : '#define LED_PIN  2'}</div>
                </div>
              </div>
            </In>
          ) : null}
          <Svg>
            {S.on('21.92s') ? (
              <g opacity={S.ease('21.92s', 14, 6)}>
                <rect x={chipX} y={chipY} width={150} height={260} rx={14} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={3} />
                {[0, 1, 2, 3].map(n => (
                  <g key={n}>
                    <line x1={chipX + 150} y1={pinY(n)} x2={chipX + 180} y2={pinY(n)} stroke={C.copper} strokeWidth={6} />
                    <text x={chipX + 130} y={pinY(n) + 9} fill={C.dim} fontFamily={MONO} fontSize={24} textAnchor="end">pin {n}</text>
                  </g>
                ))}
                <Led x={MX + 440} y={760} c={LED_C.red} r={26} lit={0.3} />
              </g>
            ) : null}
            {routeP > 0 ? (
              <path d={`M${chipX + 180},${ty} L${MX + 340},${ty} L${MX + 340},770 L${MX + 410},770`} fill="none" stroke={C.copper} strokeWidth={5} strokeDasharray="800 800" strokeDashoffset={800 * (1 - routeP)} strokeLinejoin="round" />
            ) : null}
          </Svg>
          <Lb at="25.20s" d={8} x={MX + 20} y={540} w={PW - 40} s={24} c={C.dim} wt={600} center it>ioMapping.h includes one of them</Lb>
        </div>
        {/* ---- right: the layers */}
        <div style={{position: 'absolute', inset: 0, opacity: clamp01(panelO(2))}}>
          {[
            {t: <><span style={{fontFamily: MONO}}>main</span></>, c: C.blue, d: 0},
            {t: <>LED facade<div style={{fontFamily: MONO, fontSize: 24, color: C.dim, marginTop: 4}}>LEDInit() · LEDBlink()</div></>, c: C.teal, d: 4},
            {t: <>I/O module<div style={{fontFamily: MONO, fontSize: 24, color: C.dim, marginTop: 4}}>IOSetDir · IOToggle</div></>, c: C.teal, d: 8},
            {t: <>processor</>, c: C.slate, d: 12},
          ].map((l, i) => (
            <In key={i} at="s4" d={l.d} x={RXp} y={LY[i]} w={LW} h={i === 0 ? 100 : i === 3 ? 120 : 110}>
              <div style={{boxSizing: 'border-box', height: '100%', borderRadius: 16, border: `3px solid ${l.c}`, background: rgba(l.c, i === 3 ? 0.18 : 0.12), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>{l.t}</div>
            </In>
          ))}
          <Svg>
            {r1 !== null && !S.on('31.28s', 4) ? <circle cx={RXp + LW / 2} cy={r1} r={14} fill={C.blue} /> : null}
            {r2 !== null && !S.on('34.04s', 4) ? <circle cx={RXp + LW / 2} cy={r2} r={14} fill={C.blue} /> : null}
            {S.on('34.04s') ? (
              <g>
                <line x1={RXp + LW / 2} y1={LY[2] + 112} x2={RXp + LW / 2} y2={LY[3] - 8} stroke={C.teal} strokeWidth={6} strokeDasharray="200 200" strokeDashoffset={200 * (1 - S.ease('34.04s', 12))} />
                <circle cx={RXp + LW / 2} cy={LY[3] - 8} r={9} fill={C.teal} opacity={S.ease('34.04s', 8, 8)} />
              </g>
            ) : null}
          </Svg>
          <Lb at="34.04s" d={6} x={RXp} y={LY[3] + 134} w={LW} s={26} c={C.dim} wt={600} center it>main never touches the processor</Lb>
        </div>
      </div>
      {/* the turn to the input */}
      <Svg>
        {S.on('35.52s') ? <BoardPic x={1100} y={330} s={1.0} pinGlow={S.on('37.20s') ? S.ease('37.20s', 10) : 0} o={S.ease('35.52s', 16, 8)} /> : null}
      </Svg>
      <Lb at="37.20s" x={1100} y={790} s={48} c={C.gold} wt={800}>Now the input.</Lb>
    </>
  );
};
