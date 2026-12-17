// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, MONO, H, Svg, rgba, useS, rnd} from '../kit';
import {Illus} from '../fx';
import {Mx, sp, ph, Lbl, Felt, Coin, TOSS, lik, X, Y, path, Axes, Pl, OddsBoard, B_P, D, lerp, clamp01} from '../motifs';

// ---------------------------------------------------------------- F01 Seven heads in ten
const COIN_Y = 946;
const coinX = (i: number) => 644 + i * 118;
const HEADS = TOSS.map((h, i) => (h ? i : -1)).filter(i => i >= 0);
const TAILS = TOSS.map((h, i) => (h ? -1 : i)).filter(i => i >= 0);
const TOK_Y = 470;
const headTokX = (k: number) => 150 + k * 62;
const tailTokX = (k: number) => 150 + 7 * 62 + 24 + k * 176;
const P01: Pl = {x: 1000, y: 330, w: 760, h: 460, xr: [0, 1], yr: [0, 0.0025]};

export const F01: React.FC = () => {
  const S = useS();
  const fHeads = S.at('17.52s'), fTails = S.at('18.40s');
  const headCol = S.lin('19.70s', 20), tailCol = S.lin('21.70s', 22);
  // the p cursor: sweep 0 -> 1, back to 0.5 on "fair", up to 0.7 on "peaks"
  const sweep = S.ease('23.48s', S.at('25.76s') - S.at('23.48s'));
  let u = sweep;
  if (S.on('26.80s')) u = lerp(1, 0.5, S.ease('26.80s', 14));
  if (S.on('31.76s')) u = lerp(0.5, 0.7, S.ease('31.76s', 22));
  const plotO = S.lin('23.48s', 10);
  const pen = sweep;
  return (
    <>
      <H color={C.gold}>Seven heads in ten</H>
      <Felt />
      <Svg>
        {TOSS.map((h, i) => {
          const t0 = S.at('0.52s') + Math.round(i * 2.6);
          if (S.f < t0) return null;
          const drop = S.sp(t0, 0, {damping: 14, stiffness: 170});
          const warm = h ? S.lin('2.32s', 12, HEADS.indexOf(i) * 2) : 0;
          // flight into the formula
          const k = h ? HEADS.indexOf(i) : TAILS.indexOf(i);
          const ft = h ? fHeads + k * 5 : fTails + k * 6;
          const fl = clamp01((S.f - ft) / 14);
          if (fl >= 1) return null;
          const tx = h ? headTokX(k) + 20 : tailTokX(k) + 80;
          const e = fl * fl * (3 - 2 * fl);
          const x = lerp(coinX(i), tx, e), y = lerp(COIN_Y - 120 * (1 - drop), TOK_Y + 10, e) - Math.sin(Math.PI * e) * 120;
          return <Coin key={i} x={x} y={y} r={34} head={!!h} lit={h ? warm : 1} o={Math.min(1, drop * 2) * (1 - clamp01((fl - 0.65) / 0.35))} s={1 - 0.3 * e} />;
        })}
      </Svg>
      <Lbl at="2.32s" out="23.48s" x={644} y={812} c={C.text} s={30} w={600}>7 heads · 3 tails</Lbl>
      {S.on('2.32s') && !S.on('23.48s', 10) ? <div style={{opacity: 1 - S.lin('23.48s', 10)}}><Illus x={1660} y={836} t="for example" at="2.32s" /></div> : null}
      {/* the p = ? tag over the row */}
      {S.on('7.52s') ? (
        <div style={{position: 'absolute', left: 1100, top: 760, opacity: S.lin('7.52s', 10) * (1 - S.lin('17.30s', 10)), transform: `translateY(${(1 - S.sp('7.52s')) * -30}px)`}}>
          <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.blue, background: rgba(C.blue, 0.14), border: `2px solid ${rgba(C.blue, 0.7)}`, borderRadius: 12, padding: '4px 18px'}}>p = ?</div>
        </div>
      ) : null}
      {/* tokens: each toss becomes a factor */}
      {HEADS.map((_, k) => {
        const ft = fHeads + k * 5 + 9;
        if (S.f < ft) return null;
        const o = S.lin(ft, 6);
        const x = lerp(headTokX(k), 150, headCol);
        return <div key={'h' + k} style={{position: 'absolute', left: x, top: TOK_Y - 44, opacity: o * (1 - headCol)}}><Mx s={72} c={C.gold}>p</Mx></div>;
      })}
      {TAILS.map((_, k) => {
        const ft = fTails + k * 6 + 9;
        if (S.f < ft) return null;
        const o = S.lin(ft, 6);
        const x = lerp(tailTokX(k), 248, tailCol);
        return <div key={'t' + k} style={{position: 'absolute', left: x, top: TOK_Y - 44, opacity: o * (1 - tailCol)}}><Mx s={72} c={C.text}>(1 − p)</Mx></div>;
      })}
      {S.on('19.70s') ? <div style={{position: 'absolute', left: 150, top: TOK_Y - 44, opacity: headCol}}><Mx s={72} c={C.gold}>p{sp('7')}</Mx></div> : null}
      {S.on('21.70s') ? <div style={{position: 'absolute', left: 248, top: TOK_Y - 44, opacity: tailCol}}><Mx s={72} c={C.text}>(1 − p){sp('3')}</Mx></div> : null}
      <Lbl at="23.48s" x={150} y={TOK_Y + 70} c={C.dim} s={30} w={500}>how probable this exact sequence is</Lbl>
      {/* the plot */}
      <Svg>
        <g opacity={plotO}>
          <Axes p={P01} xt={[0, 0.5, 1]} fmt={v => (v === 0.5 ? '0.5' : String(v))} xl="p" />
          {S.on('23.48s') ? <path d={path(P01, lik, 0, Math.max(0.001, pen), 220)} fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" /> : null}
          {S.on('23.48s') ? <g>
            <line x1={X(P01, u)} y1={P01.y + P01.h + 4} x2={X(P01, u)} y2={P01.y - 6} stroke={rgba(C.blue, 0.75)} strokeWidth={3} />
            <polygon points={`${X(P01, u)},${P01.y + P01.h - 2} ${X(P01, u) - 11},${P01.y + P01.h + 18} ${X(P01, u) + 11},${P01.y + P01.h + 18}`} fill={C.blue} />
            <circle cx={X(P01, u)} cy={Y(P01, lik(u))} r={9} fill={C.blue} stroke={C.bg} strokeWidth={2} />
          </g> : null}
          {S.on('31.76s') ? <circle cx={X(P01, 0.5)} cy={Y(P01, lik(0.5))} r={8} fill={rgba(C.blue, 0.55)} /> : null}
          {S.on('31.76s', 22) ? <line x1={X(P01, 0.7)} y1={Y(P01, lik(0.7)) + 12} x2={X(P01, 0.7)} y2={P01.y + P01.h} stroke={C.blue} strokeWidth={3} strokeDasharray="10 9" opacity={S.lin('31.76s', 10, 22)} /> : null}
        </g>
      </Svg>
      <Lbl at="26.80s" d={14} out="31.76s" x={1350} y={Y(P01, lik(0.5)) - 46} right c={C.blue} s={30} mono w={700}>{D.coin.l5.toFixed(5)}</Lbl>
      {S.on('31.76s') ? <div style={{position: 'absolute', left: 1350 - 1400, width: 1400, textAlign: 'right', top: Y(P01, lik(0.5)) - 46, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: rgba(C.blue, 0.55)}}>{D.coin.l5.toFixed(5)}</div> : null}
      <Lbl at="30.48s" x={1350} y={Y(P01, lik(0.5)) + 6} right c={C.dim} s={26} w={500}>less than half the peak</Lbl>
      <Lbl at="31.76s" d={22} x={X(P01, 0.7) + 22} y={Y(P01, lik(0.7)) - 40} c={C.blue} s={30} mono w={700}>{D.coin.l7.toFixed(5)}</Lbl>
      <Lbl at="33.68s" x={X(P01, 0.7) - 16} y={700} right s={44} c={C.blue} w={700}>{ph} = 0.7</Lbl>
      <OddsBoard at="36.72s" entries={[{node: B_P, at: '36.72s', d: 8}]} />
    </>
  );
};

// ---------------------------------------------------------------- F02 Title: the split-flap board
const ROWS: {t: string; c: string; at: string; more?: string; moreAt?: string}[] = [
  {t: 'THE LIKELIHOOD', c: C.teal, at: '4.96s', more: ' + ITS LOG', moreAt: '7.04s'},
  {t: 'THREE DISTRIBUTIONS', c: C.gold, at: '8.00s'},
  {t: 'JUDGING A GUESS', c: C.red, at: '13.68s'},
  {t: 'A BELIEF FIRST', c: C.violet, at: '18.00s'},
];
const NCELL = 24, CW = 50, CH = 74, CG = 6;
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ+';
const Flap: React.FC<{ch: string; t0: number; settle: number; color: string; seed: string}> = ({ch, t0, settle, color, seed}) => {
  const S = useS();
  let shown = '';
  let flip = 0;
  if (S.f >= t0 && S.f < settle) {
    const step = Math.floor((S.f - t0) / 2);
    shown = ABC[Math.floor(rnd(seed + step) * ABC.length)];
    flip = ((S.f - t0) % 2) / 2;
  } else if (S.f >= settle) shown = ch;
  return (
    <div style={{position: 'relative', width: CW, height: CH, borderRadius: 7, background: '#101216', border: `1.5px solid ${rgba('#ffffff', 0.08)}`, overflow: 'hidden', boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 46, color: S.f >= settle ? color : C.text}}>{shown}</div>
      {flip > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: CH / 2, background: '#1b1e24', transformOrigin: 'bottom', transform: `scaleY(${1 - flip})`}} /> : null}
      <div style={{position: 'absolute', left: 0, right: 0, top: CH / 2 - 1, height: 2, background: 'rgba(0,0,0,0.75)'}} />
    </div>
  );
};

export const F02: React.FC = () => {
  const S = useS();
  const x0 = 960 - ((NCELL + 1) * (CW + CG) + 18) / 2;
  return (
    <>
      <Lbl at="0.72s" x={960} y={170} center s={112} w={800} c={C.text}>As Likely as Possible</Lbl>
      <Lbl at="2.56s" x={960} y={322} center s={42} w={500} c={C.dim}>Estimating a distribution from a sample</Lbl>
      {ROWS.map((r, i) => {
        const rowAt = S.at('3.60s') + i * 3;
        if (S.f < rowAt) return null;
        const sIn = S.sp(rowAt, 0, {damping: 16});
        const full = r.t + (r.more || '');
        const tMain = S.at(r.at), tMore = r.moreAt ? S.at(r.moreAt) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x0, top: 450 + i * 116, display: 'flex', gap: CG, opacity: Math.min(1, sIn * 1.5), transform: `translateY(${(1 - sIn) * 20}px)`}}>
            <div style={{width: CW, height: CH, borderRadius: 7, background: r.c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.bg, marginRight: 18}}>{i + 1}</div>
            {Array.from({length: NCELL}, (_, j) => {
              const ch = full[j] || ' ';
              const isMore = j >= r.t.length;
              const t0 = isMore ? tMore : tMain;
              const settle = t0 + 8 + Math.round((isMore ? j - r.t.length : j) * 1.3);
              return <Flap key={j} ch={ch === ' ' ? '' : ch} t0={ch === ' ' || (isMore && !r.moreAt) ? 1e9 : t0} settle={ch === ' ' || (isMore && !r.moreAt) ? 1e9 : settle} color={r.c} seed={`f${i}_${j}`} />;
            })}
          </div>
        );
      })}
      <Illus x={x0} y={920} t="illustration" at="3.60s" />
    </>
  );
};
