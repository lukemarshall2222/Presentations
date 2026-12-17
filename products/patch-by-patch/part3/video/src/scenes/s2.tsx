// Scenes for section 2: Prototypes
import React from 'react';
import {C, FONT, MONO, In, H, Svg, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Lbl, sb, D, U, WH, lerp, clamp01} from '../motifs';

const LV = D.lvq as {A: number[][]; B: number[][]; L: number[]; hist: number[][][]; wrong: number[][]; acc: number[]; acc0: number; acc1: number};
const PTS = [...LV.A.map(p => ({p, c: 0})), ...LV.B.map(p => ({p, c: 1}))];
const CC = [C.blue, C.violet];

// ---------------------------------------------------------------- S2-1 Prototypes with labels (misdiagnosis marks)
export const F08: React.FC = () => {
  const S = useS();
  const k = 128, cx = 660, cy = 610;
  const m = (p: number[]) => [cx + k * p[0], cy - k * p[1]];
  const demoO = 1 - S.lin('20.80s', 12);
  const dataO = S.lin('20.80s', 14);
  // glide through the stored positions: 5 legs between "pushing" and "clump"
  const g0 = S.at('31.36s'), g1 = S.at('34.08s'), legF = (g1 - g0) / 5;
  const gt = S.on('31.36s') ? clamp01((S.f - g0) / (g1 - g0)) * 5 : 0;
  const leg = Math.min(4, Math.floor(gt)), lt = gt - leg;
  const sm = (t: number) => t * t * (3 - 2 * t);
  const proto = LV.hist[0].map((_, j) => {
    if (!S.on('31.36s')) return LV.hist[0][j];
    if (gt >= 5) return LV.hist[5][j];
    const a = LV.hist[leg][j], b = LV.hist[leg + 1][j];
    return [lerp(a[0], b[0], sm(lt)), lerp(a[1], b[1], sm(lt))];
  });
  const stop = !S.on('31.36s') ? 0 : gt >= 5 ? 5 : lt > 0.85 ? leg + 1 : leg;
  const wrong = new Set(LV.wrong[stop]);
  void legF;
  // the demonstration (illustration)
  const R = [640, 600];
  const hop = 26 * S.ease('15.52s', 12, 8) - 26 * S.ease('18.08s', 12, 8);
  const ring = [R[0] + hop, R[1]];
  const near = [[-70, -40], [-50, 60], [60, 70], [80, -50], [-100, 10], [10, -90]];
  const ninety = S.on('38.72s');
  return (
    <>
      <H color={C.slate}>Prototypes with labels</H>
      <Svg>
        {/* demonstration */}
        {demoO > 0 && S.on('3.76s') ? <g opacity={demoO}>
          {near.map((d, i) => <circle key={i} cx={R[0] + d[0] * 1.6} cy={R[1] + d[1] * 1.6} r={9} fill={S.on('7.36s', i * 3) ? C.blue : C.slate} opacity={S.on('7.36s', i * 3) ? 0.85 : 0.5} />)}
          {S.on('15.52s') && !S.on('18.08s') ? <circle cx={R[0] + 190} cy={R[1] + 20} r={14} fill={C.blue} opacity={S.lin('15.52s', 6)} /> : null}
          {S.on('18.08s') ? <circle cx={R[0] - 170} cy={R[1] + 20} r={14} fill={C.violet} opacity={S.lin('18.08s', 6)} /> : null}
          <circle cx={ring[0]} cy={ring[1]} r={24} fill="none" stroke={C.blue} strokeWidth={6} opacity={S.lin('3.76s', 10)} />
          <text x={ring[0] + 30} y={ring[1] - 26} fill={C.blue} fontFamily={FONT} fontWeight={800} fontSize={28} opacity={S.lin('3.76s', 10)}>A</text>
        </g> : null}
        {/* computed data */}
        {dataO > 0 ? <g opacity={dataO}>
          {PTS.map((q, i) => { const s = m(q.p); return <circle key={i} cx={s[0]} cy={s[1]} r={7.5} fill={CC[q.c]} opacity={0.85} />; })}
          {S.on('25.36s') ? PTS.map((q, i) => {
            if (!wrong.has(i)) return null;
            const s = m(q.p), o = S.lin('25.36s', 6, Math.round((i % 40) * 0.4));
            return <g key={'x' + i} stroke={C.rose} strokeWidth={3} opacity={o}><line x1={s[0] - 7} y1={s[1] - 19} x2={s[0] + 7} y2={s[1] - 5} /><line x1={s[0] - 7} y1={s[1] - 5} x2={s[0] + 7} y2={s[1] - 19} /></g>;
          }) : null}
          {S.on('25.36s') ? proto.map((p, j) => {
            const s = m(p), c = CC[LV.L[j]], filled = S.on('34.08s');
            return <g key={'p' + j} opacity={S.lin('25.36s', 10, j * 3)}>
              <circle cx={s[0]} cy={s[1]} r={22} fill={filled ? rgba(c, 0.85) : C.bg} stroke={c} strokeWidth={6} />
              <circle cx={s[0]} cy={s[1]} r={28} fill="none" stroke={C.bg} strokeWidth={2.5} />
            </g>;
          }) : null}
        </g> : null}
      </Svg>
      {S.on('3.76s') && !S.on('20.80s') ? <Illus x={130} y={250} t="illustration" /> : null}
      <Lbl at="15.52s" x={1180} y={300} c={C.text} s={34} mono>Δ{sb('m', 'i')} = <span style={{color: C.green}}>+η</span> (x − {sb('m', 'i')})</Lbl>
      <Lbl at="15.52s" x={1180} y={352} c={C.dim} s={26}>labels agree: toward</Lbl>
      <Lbl at="18.08s" x={1180} y={410} c={C.text} s={34} mono>Δ{sb('m', 'i')} = <span style={{color: C.rose}}>−η</span> (x − {sb('m', 'i')})</Lbl>
      <Lbl at="18.08s" x={1180} y={462} c={C.dim} s={26}>labels disagree: away</Lbl>
      <Lbl at="20.80s" x={1180} y={540} c={C.blue} s={30} w={700}>● class A</Lbl>
      <Lbl at="20.80s" x={1400} y={540} c={C.violet} s={30} w={700}>● class B</Lbl>
      <Lbl at="25.36s" x={1180} y={600} c={C.dim} s={26}>○ prototypes, started badly · <span style={{color: C.rose}}>×</span> wrong</Lbl>
      {S.on('25.36s') ? <div style={{position: 'absolute', left: 1180, top: 670, opacity: S.lin('25.36s', 10), fontFamily: FONT, color: C.text}}>
        <div style={{fontSize: 28, fontWeight: 700, color: C.dim}}>accuracy</div>
        <div style={{fontFamily: MONO, fontSize: S.on('36.16s') ? 76 : 44, fontWeight: 700, color: S.on('36.16s') ? C.text : C.dim, lineHeight: 1.1, whiteSpace: 'nowrap'}}>
          49 %{ninety ? <span style={{color: C.green, opacity: S.lin('38.72s', 8)}}> ⇒ 99 %</span> : null}
        </div>
      </div> : null}
      <Lbl at="37.60s" x={1180} y={830} c={C.dim} s={28}>49 %: a coin flip</Lbl>
      <Illus x={1180} y={890} t="one run, 20 passes" at="38.72s" />
    </>
  );
};

// ---------------------------------------------------------------- S2-2 Pause: away (a vector cut to a fifth and turned round)
export const F09: React.FC = () => {
  const S = useS();
  const k = 280, ox = 220, oy = 860;
  const X = (v: number) => ox + k * v, Y = (v: number) => oy - k * v;
  const ans = S.on('19.00s');
  const card = ans ? C.green : C.gold;
  const cut = S.ease('26.32s', 14);
  const turn = S.ease('27.48s', 22);
  const slide = S.ease('28.44s', 20);
  const len = lerp(1, 0.2, cut) * k;
  const ang = Math.PI * turn; // 0: toward the input (right); pi: away (left)
  const rx = X(lerp(1, 0.8, slide)), ry = Y(1);
  const ax0 = X(1), ex = ax0 + Math.cos(ang) * len, ey = Y(1) - Math.sin(ang) * len;
  const head = (x: number, y: number, a: number, c: string) => <polygon points={`0,0 -22,-11 -22,11`} transform={`translate(${x},${y}) rotate(${-a * 180 / Math.PI})`} fill={c} />;
  return (
    <>
      <H color={C.slate}>Pause: away</H>
      <Ring x={1760} y={160} />
      <Svg>
        {[0, 0.5, 1, 1.5, 2, 2.5, 3].map(v => <line key={'v' + v} x1={X(v)} y1={Y(0)} x2={X(v)} y2={Y(2)} stroke={C.line} strokeWidth={v % 1 ? 1.5 : 2.5} />)}
        {[0, 0.5, 1, 1.5, 2].map(v => <line key={'h' + v} x1={X(0)} y1={Y(v)} x2={X(3)} y2={Y(v)} stroke={C.line} strokeWidth={v % 1 ? 1.5 : 2.5} />)}
        {[0, 1, 2, 3].map(v => <text key={'tx' + v} x={X(v)} y={Y(0) + 38} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{v}</text>)}
        {[0, 1, 2].map(v => <text key={'ty' + v} x={X(0) - 18} y={Y(v) + 8} textAnchor="end" fill={C.dim} fontFamily={MONO} fontSize={24}>{v}</text>)}
        {S.on('6.40s') ? <g opacity={S.lin('6.40s', 10)}>
          <circle cx={X(2)} cy={Y(1)} r={16} fill={C.violet} />
          <text x={X(2) + 26} y={Y(1) - 22} fill={C.violet} fontFamily={FONT} fontWeight={800} fontSize={32}>B</text>
          <text x={X(2) - 30} y={Y(1) + 56} fill={C.violet} fontFamily={MONO} fontWeight={700} fontSize={26}>(2, 1)</text>
        </g> : null}
        {ans ? <circle cx={X(0.8)} cy={Y(1)} r={24} fill="none" stroke={C.green} strokeWidth={4} strokeDasharray="8 7" opacity={S.lin('19.00s', 8)} /> : null}
        {S.on('23.80s') ? <g opacity={S.lin('23.80s', 6)}>
          <line x1={ax0} y1={Y(1)} x2={ax0 + (ex - ax0) * S.ease('23.80s', 14) - Math.cos(ang) * 18} y2={Y(1) + (ey - Y(1)) * S.ease('23.80s', 14) + Math.sin(ang) * 18} stroke={WH} strokeWidth={6} strokeLinecap="round" />
          {S.ease('23.80s', 14) > 0.9 ? head(ex, ey, ang, WH) : null}
          {cut > 0 && cut < 1 ? <line x1={X(1.2)} y1={Y(1)} x2={X(2) - 18} y2={Y(1)} stroke={WH} strokeWidth={6} opacity={1 - cut} /> : null}
        </g> : null}
        {S.on('2.80s') ? <g opacity={S.lin('2.80s', 10)}>
          <circle cx={rx} cy={ry} r={24} fill={C.bg} stroke={C.blue} strokeWidth={6} />
          <text x={X(1) - 22} y={Y(1) - 38} fill={C.blue} fontFamily={FONT} fontWeight={800} fontSize={32}>A</text>
          <text x={X(1) - 36} y={Y(1) + 60} fill={C.blue} fontFamily={MONO} fontWeight={700} fontSize={26} opacity={1 - S.lin('19.00s', 8)}>(1, 1)</text>
        </g> : null}
      </Svg>
      <Lbl at="20.88s" x={X(1.5)} y={Y(1) - 100} c={C.text} s={34} w={800} center width={300}><span style={{color: C.blue}}>A</span> ≠ <span style={{color: C.violet}}>B</span></Lbl>
      <Lbl at="23.80s" x={X(1.5)} y={Y(1) + 26} c={WH} s={26} w={700} mono center width={300} out="26.32s">x − m = (1, 0)</Lbl>
      <Lbl at="26.32s" x={X(1)} y={Y(1) + 70} c={WH} s={26} w={700} mono center width={300}>0.2 (1, 0)</Lbl>
      <Lbl at="10.96s" x={1200} y={300} c={C.text} s={36} mono>η = 0.2</Lbl>
      <In at="12.80s" x={1200} y={400} w={620}>
        <div style={{borderRadius: 18, border: `3px solid ${card}`, background: rgba(card, 0.08), padding: '22px 28px', fontFamily: FONT, color: C.text}}>
          <div style={{fontSize: 36, fontWeight: 700, color: C.text}}>Where does m go?</div>
          {ans ? <div style={{fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.green, marginTop: 14, opacity: S.lin('19.00s', 8)}}>(0.8, 1)</div> : null}
          {S.on('20.88s') ? <div style={{fontSize: 28, color: C.text, marginTop: 10, opacity: S.lin('20.88s', 8)}}>labels disagree: it moves away</div> : null}
          {S.on('28.44s') ? <div style={{fontFamily: MONO, fontSize: 28, color: C.text, marginTop: 16, opacity: S.lin('28.44s', 8)}}>(1, 1) − 0.2 (1, 0) = (0.8, 1)</div> : null}
        </div>
      </In>
    </>
  );
};
