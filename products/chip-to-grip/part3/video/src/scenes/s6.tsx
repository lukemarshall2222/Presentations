// Scenes for section 6: Outro (S6-1 Recap, S6-2 Title card)
import React from 'react';
import {C, MONO, rgba, useS, In, Svg} from '../kit';
import {Illus} from '../fx';
import {City, Lamps, R, Tx, txt, lerp, clamp01, bump, mix, Barrier, Signal, cityPt, EAST, BLK, Dist} from '../motifs';

export const F16: React.FC = () => {
  const S = useS();
  const e = (k: string, dur = 14, d = 0) => (S.on(k, d) ? S.ease(k, dur, d) : 0);
  const X = 660, Y = 330, Z = 600;
  const P = (lx: number, ly: number) => cityPt(X, Y, Z, lx, ly);
  const lit: Partial<Record<Dist, number>> = {cpu: e('5.76s'), flash: e('6.52s'), ram: e('6.52s'), tim: e('7.08s')};
  const gatesAll = e('7.76s');
  // the C card, its hex, and the archive
  const card = e('16.64s', 10);
  const toHex = e('17.92s', 10);
  const file = e('19.76s', 18);
  const rows = file;
  const cardP = {x: lerp(P(-130, 500).x, P(195, 195).x, file), y: lerp(P(0, 500).y, P(195, 195).y, file)};
  // the register over the east gates
  const eastO = e('22.32s', 10);
  const drop = e('23.68s', 22);
  const v1 = S.on('24.72s') && !S.on('26.64s');
  const v2 = S.on('26.64s');
  const bits = v2 ? '00000010' : v1 ? '00000101' : '00000000';
  const lampPos = (i: number) => ({x: lerp(1330 + i * 52, P(980, 0).x, drop), y: lerp(Y - 26, P(0, EAST[i]).y, drop)});
  const open = (id: string) => {
    if (id.startsWith('e')) { const i = +id.slice(1); return Math.max(0.25 * eastO, bits[i] === '1' ? 1 : 0); }
    return 0.5 * gatesAll;
  };
  // callbacks along the top
  const cb1 = e('10.00s', 10), cb2 = e('12.64s', 10), cb3 = e('14.08s', 10);
  const lift = S.on('12.64s') ? clamp01(S.lin('12.64s', 8, 8)) : 0;
  const sig = S.on('14.08s') ? (Math.floor((S.f - S.at('14.08s')) / 8) % 3 === 0 ? 2 : Math.floor((S.f - S.at('14.08s')) / 8) % 3 === 1 ? 1 : 0) : 0;
  const PW = 440, PX = [270, 740, 1210];
  return (
    <>
      {/* callback panels */}
      {[cb1, cb2, cb3].map((o, i) => o > 0 ? (
        <div key={i} style={{position: 'absolute', left: PX[i], top: 118, width: PW, height: 190, borderRadius: 18, background: C.panel2, border: `2px solid ${C.line}`, opacity: o, transform: `translateY(${(1 - o) * 20}px)`}}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 12, textAlign: 'center', ...txt(26, 700, C.dim)}}>{['how many bits at once', 'how memory is wired', 'what instructions are like'][i]}</div>
        </div>
      ) : null)}
      <Svg>
        {cb1 > 0 ? <g opacity={cb1}><Lamps x0={PX[0] + 52} y={185} step={48} r={18} lit={i => ('00000101'[i] === '1' ? 1 : 0)} /></g> : null}
        {cb2 > 0 ? (
          <g opacity={cb2}>
            {[160, 230].map((y, i) => <g key={i}><rect x={PX[1] + 30} y={y - 18} width={380} height={36} fill={R.road} /><g transform={`rotate(90 ${PX[1] + 260} ${y - 18})`}><Barrier x={PX[1] + 260} y={y - 18} len={36} up={lift} /></g></g>)}
          </g>
        ) : null}
        {cb3 > 0 ? (
          <g opacity={cb3}>
            <rect x={PX[2] + 40} y={190} width={360} height={36} fill={R.road} />
            <rect x={PX[2] + 330} y={130} width={36} height={130} fill={R.road} />
            <Signal x={PX[2] + 290} y={185} state={sig} s={0.5} />
          </g>
        ) : null}
        <City x={X} y={Y} size={Z} o={e('0.80s', 12)} wall={e('3.12s', 12)} lit={{...lit, cpu: Math.max(lit.cpu ?? 0, 0.25), flash: Math.max(lit.flash ?? 0, rows)}} gates={0.5 * gatesAll + 0.5 * eastO} open={open} rows={rows} hand={0} />
        {/* the C card filing into the archive */}
        {card > 0 && file < 1 ? (
          <g opacity={card * (1 - file)} transform={`translate(${cardP.x},${cardP.y}) scale(${lerp(1, 0.4, file)})`}>
            <rect x={-90} y={-45} width={180} height={90} rx={10} fill="#111318" stroke={toHex > 0.5 ? C.teal : C.blue} strokeWidth={3} />
            <Tx x={0} y={toHex > 0.5 ? -4 : 10} s={toHex > 0.5 ? 22 : 34} c={toHex > 0.5 ? '#bff3ea' : C.text} mono>{toHex > 0.5 ? ':1000…' : 'blink.c'}</Tx>
            {toHex > 0.5 ? <Tx x={0} y={26} s={24} c="#bff3ea" mono>:0000…</Tx> : null}
          </g>
        ) : null}
        {/* the register laid over the east gates */}
        {drop > 0 || S.on('23.68s') ? Array.from({length: 8}, (_, i) => {
          const q = lampPos(i);
          return <Lamps key={i} x0={q.x} y={q.y} step={0} r={20} n={1} lit={() => (bits[i] === '1' ? 1 : 0)} o={S.lin('23.68s', 8)} />;
        }) : null}
      </Svg>
      {S.on('24.72s') ? <div style={{position: 'absolute', left: P(980, 0).x + 40, top: P(0, 480).y - 24, ...txt(34, 800, '#cfe3ff', true)}}>{bits}</div> : null}
      <Illus x={X - 190} y={Y + Z - 40} at="0.80s" />
      <In at="28.08s" x={100} y={944} w={1720} from="up">
        <div style={{textAlign: 'center', padding: '8px 20px', borderRadius: 14, background: rgba(C.green, 0.14), border: `2px solid ${C.green}`, ...txt(30, 800, C.green)}}>A microcontroller is a whole computer on one chip; programming it means writing the bits that are its pins.</div>
      </In>
    </>
  );
};

export const F17: React.FC = () => {
  const S = useS();
  const X = 660, Y = 240, Z = 600;
  const P = (lx: number, ly: number) => cityPt(X, Y, Z, lx, ly);
  const slide = S.ease(0, 26);
  const light = S.on('1.12s') ? S.lin('1.12s', 14) : 0;
  const lit: Partial<Record<Dist, number>> = {};
  (Object.keys(BLK) as Dist[]).forEach(d => { lit[d] = clamp01(light * 2.2 - (BLK[d][0] / 1000) * 1.2); });
  const east = P(1000, 500);
  return (
    <>
      <Svg>
        <City x={X} y={Y} size={Z} o={0.55 + 0.45 * light} lit={lit} wall={light * 0.5} />
        {light > 0 ? <circle cx={east.x + 46} cy={east.y} r={60} fill={rgba(R.glow, 0.4 * light)} /> : null}
        <circle cx={east.x + 46} cy={east.y} r={20} fill={mix('#2a2f3a', R.glow, light)} stroke="#8a93a6" strokeWidth={3} />
      </Svg>
      <div style={{position: 'absolute', left: lerp(260, P(20, 0).x - 210, slide), top: P(0, 500).y - 26, opacity: Math.min(1, slide * 2) * (1 - (S.on('1.12s') ? S.lin('1.12s', 10) : 0)), padding: '6px 16px', borderRadius: 10, background: '#111318', border: `2px solid ${C.blue}`, ...txt(30, 600, C.text, true)}}>
        <span style={{fontFamily: MONO}}>led = 0;</span>
      </div>
      <In at="1.44s" x={0} y={460} w={1920} from="pop">
        <div style={{textAlign: 'center'}}><span style={{padding: '10px 40px', borderRadius: 20, background: rgba('#11141a', 0.85), ...txt(110, 800, C.text), letterSpacing: -1}}>A Computer on a Chip</span></div>
      </In>
    </>
  );
};
