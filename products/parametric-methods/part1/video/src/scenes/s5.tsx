// Scenes for section 5: Outro
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Mx, sb, sp, s2, ph, ell, Lbl, Felt, Coin, TOSS, Wipe, Tick, lerp, clamp01, D, Badge} from '../motifs';

// ---------------------------------------------------------------- F25 From a sample to a distribution
const BIG = {x: 330, y: 200, w: 1260, h: 520};
const coinX = (i: number) => 644 + i * 118;
const RX = (u: number) => 660 + u * 900, RY = 805;
const betaBump = (u: number) => Math.exp(9 * Math.log(Math.max(1e-9, u)) + 9 * Math.log(Math.max(1e-9, 1 - u)) - (9 * Math.log(0.5) * 2));

const Line: React.FC<{x: number; y: number; lit?: string; at?: string; s?: number; c?: string; children: React.ReactNode}> = ({x, y, lit, at, s = 38, c = C.green, children}) => {
  const S = useS();
  const L = lit && S.on(lit) ? S.lin(lit, 10) : 0;
  const body = <span style={{fontFamily: FONT, fontSize: s, fontWeight: 600, color: c, whiteSpace: 'nowrap', textShadow: L ? `0 0 ${18 * L}px ${rgba(c, 0.9)}` : undefined}}>{children}</span>;
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      {L ? <div style={{position: 'absolute', left: -14, top: -4, right: -14, bottom: -4, borderRadius: 10, background: rgba(c, 0.12 * L), border: `1.5px solid ${rgba(c, 0.5 * L)}`}} /> : null}
      <span style={{position: 'relative'}}>{at ? <Wipe at={at} dur={16}>{body}</Wipe> : body}</span>
    </div>
  );
};
const Lit: React.FC<{k: string; c?: string; children: React.ReactNode}> = ({k, c = C.green, children}) => {
  const S = useS();
  const L = S.on(k) ? S.lin(k, 10) : 0;
  return <span style={{display: 'inline-block', borderRadius: 8, padding: '0 6px', background: rgba(c, 0.16 * L), textShadow: L ? `0 0 ${16 * L}px ${rgba(c, 0.9)}` : undefined}}>{children}</span>;
};

export const F25: React.FC = () => {
  const S = useS();
  const g = S.ease(0, 18);
  const bx = lerp(40, BIG.x, g), by = lerp(698, BIG.y, g), bw = lerp(440, BIG.w, g), bh = lerp(302, BIG.h, g);
  const inner = S.lin(0, 10, 10);
  const rub = S.lin('35.44s', 14);
  const slide = S.ease('28.00s', 20);
  const mA = S.on('35.44s') ? lerp(0.7, D.coinPrior.small, S.ease('35.44s', 20, 6)) : 0.7;
  const LX = 50, RXc = 690;
  return (
    <>
      <H color={C.green}>From a sample to a distribution</H>
      <div style={{position: 'absolute', left: bx, top: by, width: bw, height: bh, borderRadius: 18, background: `linear-gradient(180deg, ${C.board}, #20262b)`, border: `7px solid ${C.brass}`, boxSizing: 'border-box', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
        <div style={{position: 'absolute', left: 24, top: 12, fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 4, color: rgba(C.chalk, 0.55)}}>ODDS BOARD</div>
        <div style={{position: 'absolute', inset: 0, opacity: inner}}>
          {/* headers */}
          <Line x={LX} y={54} at="2.72s" c={C.chalk} s={40}>p(x | θ)</Line>
          <Line x={360} y={54} at="7.44s" c={C.chalk} s={40}>max log {ell}</Line>
          <div style={{position: 'absolute', left: 30, right: 30, top: 118, height: 2, background: rgba(C.chalk, 0.25)}} />
          {/* left column */}
          <div style={{position: 'absolute', left: LX, top: 142}}>
            <Line x={0} y={0} lit="11.80s">
              <span style={{opacity: 1 - rub}}>{ph} = 0.7 <Tick /> = 7/10</span>
            </Line>
            {S.on('35.44s', 12) ? <Line x={0} y={0} at="35.44s" c={C.green}><span>{ph} = 0.57 <span style={{fontSize: 30, color: C.dim}}>(7 in 10)</span></span></Line> : null}
            {S.on('35.44s') && rub < 1 ? <div style={{position: 'absolute', left: -10 + rub * 330, top: 2, width: 80, height: 48, borderRadius: 8, background: '#59606a', border: `2px solid ${C.brass}`}} /> : null}
            {S.on('38.24s') ? <Line x={0} y={62} at="38.24s" c={C.green}><span>70 in 100: 0.67</span></Line> : null}
            <Line x={0} y={124}>{ph}{sb('i')} = count{sb('i')} / N</Line>
            <Line x={0} y={186}><Lit k="12.48s">m</Lit>,&nbsp; <Lit k="14.36s">{s2}</Lit></Line>
            {S.on('17.04s') ? <Line x={0} y={248} at="17.04s">error = <Lit k="17.68s">variance</Lit> + <Lit k="17.04s">bias{sp('2')}</Lit></Line> : null}
          </div>
          {/* right column */}
          <div style={{position: 'absolute', left: RXc, top: 142}}>
            <Line x={0} y={0} lit="22.16s">5 ≤ θ ≤ 9: 9 to 1 on</Line>
            {S.on('26.08s') ? <Line x={0} y={62} at="26.08s">MAP: the posterior's peak</Line> : null}
            <Line x={0} y={124}>8.5 {S.on('26.80s') ? <Wipe at="26.80s" dur={14}><span>&nbsp;Bayes: its mean</span></Wipe> : null}</Line>
          </div>
        </div>
      </div>
      {/* back to the coin */}
      {S.on('28.00s') ? <>
        <Felt o={slide} />
        <Svg>
          {TOSS.map((h, i) => <Coin key={i} x={lerp(2100 + i * 40, coinX(i), clamp01(slide * 1.3 - i * 0.03))} y={946} r={30} head={!!h} />)}
          <g opacity={slide}>
            <line x1={RX(0)} y1={RY} x2={RX(1)} y2={RY} stroke={C.slate} strokeWidth={4} />
            {[0, 0.5, 1].map(u => <g key={u}><line x1={RX(u)} y1={RY - 10} x2={RX(u)} y2={RY + 10} stroke={C.slate} strokeWidth={3} /></g>)}
          </g>
          {S.on('34.08s') ? <path d={Array.from({length: 121}, (_, i) => { const u = 0.2 + (0.6 * i) / 120; return `${i ? 'L' : 'M'}${RX(u).toFixed(1)},${(RY - 4 - 62 * betaBump(u) * S.ease('34.08s', 16)).toFixed(1)}`; }).join('')} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={4} /> : null}
          {S.on('31.88s') ? <g opacity={S.lin('31.88s', 8)}>
            <polygon points={`${RX(mA)},${RY - 4} ${RX(mA) - 13},${RY - 26} ${RX(mA) + 13},${RY - 26}`} fill={C.blue} />
            <line x1={RX(mA)} y1={RY - 4} x2={RX(mA)} y2={RY + 6} stroke={C.blue} strokeWidth={4} />
          </g> : null}
          {S.on('38.24s') ? <g opacity={S.lin('38.24s', 8, 8)}>
            <polygon points={`${RX(D.coinPrior.big)},${RY - 4} ${RX(D.coinPrior.big) - 13},${RY - 26} ${RX(D.coinPrior.big) + 13},${RY - 26}`} fill={C.blue} />
          </g> : null}
          {S.on('35.44s') ? <line x1={RX(0.7)} y1={RY - 30} x2={RX(0.7)} y2={RY + 76} stroke={rgba(C.blue, 0.5)} strokeWidth={2} strokeDasharray="5 6" /> : null}
          {S.on('40.32s') ? <g opacity={S.lin('40.32s', 8)}>
            <path d={`M${RX(D.coinPrior.small)},${RY + 50} L${RX(D.coinPrior.small)},${RY + 62} L${RX(0.7)},${RY + 62} L${RX(0.7)},${RY + 50}`} fill="none" stroke={C.red} strokeWidth={4} />
            <path d={`M${RX(D.coinPrior.big)},${RY + 70} L${RX(D.coinPrior.big)},${RY + 82} L${RX(0.7)},${RY + 82} L${RX(0.7)},${RY + 70}`} fill="none" stroke={C.red} strokeWidth={4} />
          </g> : null}
        </Svg>
        <div style={{opacity: slide}}>
          <div style={{position: 'absolute', left: RX(0) - 40, top: RY + 12, fontFamily: MONO, fontSize: 24, color: C.dim}}>0</div>
          <div style={{position: 'absolute', left: RX(1) + 18, top: RY - 14, fontFamily: MONO, fontSize: 24, color: C.dim}}>1</div>
        </div>
      </> : null}
      <Lbl at="31.88s" out="35.44s" x={RX(0.7) + 18} y={RY + 10} c={C.blue} s={26} w={700}>0.7</Lbl>
      <Lbl at="35.44s" d={14} x={RX(D.coinPrior.small) - 12} y={RY + 10} right c={C.blue} s={26} w={700}>7 in 10</Lbl>
      <Lbl at="38.24s" d={8} x={RX(0.7) + 14} y={RY + 10} c={C.blue} s={26} w={700}>70 in 100</Lbl>
      <Lbl at="40.32s" x={RX(0.7) + 20} y={RY + 56} c={C.red} s={26} w={700}>pulled further with fewer tosses</Lbl>
      {S.on('34.08s') ? <div style={{opacity: S.lin('34.08s', 10)}}>
        <Badge x={330} y={770} t="illustration" />
        <div style={{position: 'absolute', left: 330, top: 810, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.violet, lineHeight: 1.25}}>a prior worth twenty<br />tosses of a fair coin</div>
      </div> : null}
    </>
  );
};
