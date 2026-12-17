// Scenes for section 0: Cold open
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Lbl, mk, Axes, KinkDots, KX, KY, PATCH, PFIT, U, WH, lerp, DeskGlyph, ShareBar, Room, Glyph} from '../motifs';

// ---------------------------------------------------------------- S0-1 Who should answer? (the x-axis as a clinic corridor)
export const F01: React.FC = () => {
  const S = useS();
  const P = mk(220, 250, 1180, 400, [-3.2, 3.2], [-0.3, 3.5]);
  const ax = P.y + P.h;
  const q = 1.2;
  const share = [0.15, 0.35, 0.5];
  const blend = share.reduce((s, g, i) => s + g * PFIT[i].mean, 0);
  const pick = S.ease('23.00s', 14);
  const tilt = S.ease('27.92s', 24);
  const dotY = S.on('27.92s') ? lerp(PFIT[2].mean, PFIT[2].at(q), tilt) : lerp(blend, PFIT[2].mean, pick);
  const vals = S.on('23.00s') ? share.map((v, i) => lerp(v, i === 2 ? 1 : 0, pick)) : share;
  const lit = (i: number) => (i === 2 ? 1 : 1 - pick);
  const rooms = S.lin('12.16s', 14);
  const ptO = (i: number) => KX[i] < 0 ? S.lin('1.36s', 10, Math.round((KX[i] + 3) * 8)) : S.lin('3.04s', 10, Math.round(KX[i] * 8));
  return (
    <>
      <H color={C.slate}>Who should answer?</H>
      <Svg>
        {/* floor: three rooms along the corridor */}
        {PATCH.map(([a, b], i) => (
          <g key={i} opacity={rooms}>
            <rect x={P.X(a) + 4} y={ax + 4} width={P.X(Math.min(b, 3)) - P.X(a) - 8} height={240} rx={10} fill={rgba(U[i], 0.07 + 0.06 * lit(i))} />
            <line x1={P.X(a) + 4} y1={ax + 4} x2={P.X(a) + 4} y2={ax + 244} stroke={U[i]} strokeWidth={4} opacity={0.4 + 0.6 * lit(i)} />
            <line x1={P.X(Math.min(b, 3)) - 4} y1={ax + 4} x2={P.X(Math.min(b, 3)) - 4} y2={ax + 244} stroke={U[i]} strokeWidth={4} opacity={0.4 + 0.6 * lit(i)} />
          </g>
        ))}
        <Axes P={P} yAxis={false} />
        <KinkDots P={P} o={ptO} r={6} />
        {S.on('5.28s') ? <circle cx={P.X(0)} cy={P.Y(0.05)} r={34} fill="none" stroke={C.slate} strokeWidth={3} opacity={S.lin('5.28s', 10)} /> : null}
        {S.on('5.28s') ? <text x={P.X(0)} y={P.Y(0.05) + 70} textAnchor="middle" fill={C.slate} fontFamily={FONT} fontWeight={700} fontSize={26} opacity={S.lin('5.28s', 10)}>kink</text> : null}
        {/* each room's answer: a flat dash that tilts into a line */}
        {S.on('12.16s') ? PATCH.map(([a, b], i) => {
          const x0 = a + 0.15, x1 = Math.min(b, 3) - 0.15, f = PFIT[i];
          const y0 = lerp(f.mean, f.at(x0), tilt), y1 = lerp(f.mean, f.at(x1), tilt);
          return <line key={i} x1={P.X(x0)} y1={P.Y(y0)} x2={P.X(x1)} y2={P.Y(y1)} stroke={U[i]} strokeWidth={7} strokeLinecap="round" opacity={rooms * (0.35 + 0.65 * lit(i))} />;
        }) : null}
        {/* arrows into one blended dot */}
        {S.on('18.64s') && !S.on('27.92s') ? PATCH.map(([a, b], i) => {
          const fx = (a + Math.min(b, 3)) / 2, o = i === 2 ? 1 : 1 - pick;
          const p = S.ease('18.64s', 16, i * 3);
          const x1 = P.X(fx), y1 = P.Y(PFIT[i].mean), x2 = P.X(q), y2 = P.Y(i === 2 ? dotY : blend);
          const L = Math.hypot(x2 - x1, y2 - y1), ex = x2 - ((x2 - x1) / L) * 18, ey = y2 - ((y2 - y1) / L) * 18;
          if (o <= 0.02 || L < 30) return null;
          return <line key={i} x1={x1} y1={y1} x2={lerp(x1, ex, p)} y2={lerp(y1, ey, p)} stroke={U[i]} strokeWidth={3.5} strokeDasharray="10 7" opacity={o * 0.9} />;
        }) : null}
        {S.on('18.64s', 12) ? <circle cx={P.X(q)} cy={P.Y(dotY)} r={13} fill={C.text} stroke={C.bg} strokeWidth={3} opacity={S.lin('18.64s', 8, 12)} /> : null}
        {/* the patient */}
        {S.on('s1') ? (() => {
          const p = S.sp('s1');
          const cx = lerp(P.X(q) + 120, P.X(q), p);
          return <g opacity={Math.min(1, p * 1.5)}>
            <polygon points={`${cx - 16},${ax + 44} ${cx},${ax + 10} ${cx + 16},${ax + 44} ${cx},${ax + 32}`} fill={WH} />
            <line x1={cx} y1={ax - 6} x2={cx} y2={P.y + 20} stroke={WH} strokeWidth={2} strokeDasharray="5 8" opacity={0.45} />
          </g>;
        })() : null}
        {S.on('17.12s') && !S.on('18.64s') ? <text x={P.X(q) + 34} y={ax - 30} fill={WH} fontFamily={FONT} fontWeight={800} fontSize={52} opacity={S.lin('17.12s', 8) * (1 - S.lin('18.64s', 6))}>?</text> : null}
        {S.on('17.12s') ? <g opacity={S.lin('17.12s', 12)}>
          <DeskGlyph x={1490} y={300} />
          <ShareBar x={1490} y={380} w={330} vals={vals} fill={S.on('18.64s') ? S.ease('18.64s', 18) : 0} dp={2} nums={vals.map(v => (v > 0.12 ? v.toFixed(2) : null))} ns={24} />
        </g> : null}
      </Svg>
      <Lbl at="17.12s" x={1580} y={306} c={C.gold} s={28} w={700}>the desk</Lbl>
      <Lbl at="17.12s" x={1490} y={450} c={C.dim} s={24} w={600}>shares of the answer</Lbl>
      {/* room cards */}
      {[0, 1, 2].map(i => {
        const [a, b] = PATCH[i];
        const cx = (P.X(a) + P.X(Math.min(b, 3))) / 2;
        return (
          <In key={i} at="8.24s" d={i * 4} x={cx - 140} y={ax + 72} w={280} h={140}>
            <Room x={0} y={0} w={280} h={140} c={U[i]} name={`unit ${i + 1}`} lit={lit(i)}>
              {!S.on('12.16s') ? <span style={{color: C.dim}}>…</span>
                : S.on('27.92s') ? <Glyph kind="line" c={U[i]} w={120} tilt={Math.sign(PFIT[i].slope) * S.ease('27.92s', 24)} />
                  : <span style={{color: U[i]}}>{PFIT[i].mean.toFixed(2)}</span>}
            </Room>
          </In>
        );
      })}
      <Illus x={1490} y={540} t="illustration: three patches" at="12.16s" />
      <Illus x={1490} y={590} t="for example" at="s1" />
      <Lbl at="23.00s" x={1490} y={650} c={C.cyan} s={28} w={700} out="27.92s">only unit 3 answers</Lbl>
      <Lbl at="27.92s" x={1490} y={650} c={C.text} s={28} w={700}>each unit: a line of its own</Lbl>
      {['average', 'pick one', 'a line each'].map((t, i) => (
        <Lbl key={i} at="32.40s" d={i * 3} x={P.X(-2 + 2 * i)} y={ax + 250} c={C.dim} s={28} w={700} center width={360}>{t}</Lbl>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- S0-2 Title (a lobby directory)
export const F02: React.FC = () => {
  const S = useS();
  const up = S.ease('s1', 22);
  const rows: {t: React.ReactNode; at: string}[] = [
    {t: <>cooperate{S.on('7.04s') ? <span style={{opacity: S.lin('7.04s', 10)}}> or compete</span> : null}</>, at: '6.00s'},
    {t: 'prototypes', at: '13.20s'},
    {t: 'mixture of experts', at: '17.92s'},
    {t: 'soft trees', at: '24.08s'},
  ];
  const bx = 460, by = 400, bw = 1000, rh = 120;
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1920, top: lerp(400, 140, up), textAlign: 'center', opacity: S.lin(0, 12)}}>
        <T s={lerp(124, 96, up)} w={800} c={C.text} center>Ask the Expert</T>
      </div>
      <Lbl at="0.64s" x={960} y={lerp(560, 262, up)} c={C.dim} s={lerp(40, 34, up)} w={500} center width={1400}>Local models that decide who answers</Lbl>
      <In at="s1" d={4} x={bx} y={by} w={bw} h={rh * 4 + 40} from="up">
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${C.line}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
        {rows.map((r, i) => (
          <div key={i} style={{position: 'absolute', left: 20, right: 20, top: 20 + i * rh, height: rh - 12, borderBottom: i < 3 ? `2px solid ${C.line}` : undefined}}>
            <div style={{position: 'absolute', left: 0, top: 22, width: 64, height: 64, borderRadius: 12, border: `2.5px solid ${C.slate}`, color: C.slate, fontFamily: MONO, fontWeight: 700, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            {S.on(r.at) ? <div style={{position: 'absolute', left: 190, top: 26, color: C.text, fontFamily: FONT, fontWeight: 700, fontSize: 46, whiteSpace: 'nowrap', opacity: S.lin(r.at, 10), transform: `translateX(${(1 - S.ease(r.at, 16)) * 60}px)`}}>{r.t}</div> : null}
          </div>
        ))}
        {S.on('20.64s') ? (
          <svg width={80} height={100} style={{position: 'absolute', left: 104, top: 20 + 3 * rh + 4, opacity: S.lin('20.64s', 10), overflow: 'visible'}}>
            <g transform="translate(6,6) scale(0.62)"><DeskGlyph x={0} y={0} /></g>
            <line x1={34} y1={44} x2={34} y2={56} stroke={C.gold} strokeWidth={3} opacity={S.lin('20.64s', 8, 6)} />
            <g transform="translate(14,52) scale(0.5)" opacity={S.lin('20.64s', 10, 8)}><DeskGlyph x={0} y={0} /></g>
          </svg>
        ) : null}
      </In>
      <Illus x={bx + bw - 190} y={by + rh * 4 + 56} at="s1" d={10} />
    </>
  );
};
