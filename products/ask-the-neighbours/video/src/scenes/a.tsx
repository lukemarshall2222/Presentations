// Chapters 0 and 1: cold open; models and memories.
import React from 'react';
import {barrelDistortion} from '@remotion/effects/barrel-distortion';
import {pattern} from '@remotion/effects/pattern';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS} from '../kit';
import {P, Fx, Illus, Lbl, Txt, lerp, clamp01, STREET, NEW_HOUSE, NEAR5, NEW_PRICE, SKIPPED, House, XS, RS, LINE_FIT, kSmooth, TRUE_G} from './_shared';

// ---------------------------------------------------------------- the street (recurring element 1)
const MAP = {x0: 110, y0: 230, x1: 1080, y1: 960};
const hs = (h: House) => 22 + h.size * 0.12;
/** A house outline seen from above: a square with a ridge line. */
export const HouseIcon: React.FC<{h: House; c?: string; roof?: string; o?: number}> = ({h, c = C.slate, roof, o = 1}) => {
  const s = hs(h), x = h.p[0] - s / 2, y = h.p[1] - s / 2;
  return (
    <g opacity={o}>
      <rect x={x} y={y} width={s} height={s} rx={4} fill={roof ? rgba(roof, 0.85) : C.panel2} stroke={roof || c} strokeWidth={3} />
      <line x1={x + 4} y1={y + s / 2} x2={x + s - 4} y2={y + s / 2} stroke={roof ? C.bg : rgba(c, 0.7)} strokeWidth={2.5} />
    </g>
  );
};
export const Street: React.FC<{tags?: number; dim?: number; lit?: (i: number) => number; hideTags?: (i: number) => number}> = ({tags = 1, dim = 0, lit = () => 0, hideTags = () => 0}) => (
  <>
    <Svg>
      <g opacity={1 - dim * 0.6}>
        <rect x={MAP.x0} y={MAP.y0} width={MAP.x1 - MAP.x0} height={MAP.y1 - MAP.y0} rx={18} fill={rgba(C.panel, 0.7)} stroke={C.line} strokeWidth={2} />
        {[0, 1, 2, 3].map(r => <rect key={'r' + r} x={MAP.x0 + 10} y={360 + r * 135} width={MAP.x1 - MAP.x0 - 20} height={16} fill={rgba(C.line, 0.7)} rx={4} />)}
        {[0, 1, 2, 3, 4].map(c => <rect key={'c' + c} x={268 + c * 150} y={MAP.y0 + 10} width={14} height={MAP.y1 - MAP.y0 - 20} fill={rgba(C.line, 0.7)} rx={4} />)}
        <rect x={MAP.x0 + 14} y={MAP.y0 + 14} width={40} height={MAP.y1 - MAP.y0 - 28} rx={10} fill={rgba(C.green, 0.18)} />
        {STREET.map((h, i) => <HouseIcon key={i} h={h} roof={lit(i) > 0 ? C.gold : undefined} o={1} />)}
      </g>
    </Svg>
    {STREET.map((h, i) => {
      const o = tags * (1 - hideTags(i)) * (1 - dim * 0.6);
      return o > 0.01 ? <Txt key={i} x={h.p[0] - 34} y={h.p[1] + hs(h) / 2 + 2} c={lit(i) > 0 ? C.gold : C.dim} s={19} mono o={o}>{`${h.price}k`}</Txt> : null;
    })}
  </>
);

// ---------------------------------------------------------------- S0001 Ask the neighbours
export const S0001: React.FC = () => {
  const S = useS();
  const drop = S.sp('new');
  const lit = (i: number) => { const k = NEAR5.indexOf(i); return k < 0 ? 0 : S.on('pick', 10 + k * 12) ? 1 : 0; };
  const gather = (k: number) => S.ease('avg', 22, k * 5);
  const avgDone = S.lin('avg', 12, 50);
  const nh = NEW_HOUSE, s = hs(nh);
  return (
    <>
      <Street tags={S.lin('street', 20)} lit={lit} hideTags={i => (NEAR5.includes(i) ? gather(NEAR5.indexOf(i)) : 0)} />
      <Svg>
        {S.on('new') ? <g transform={`translate(0 ${(1 - drop) * -120})`} opacity={drop}>
          <rect x={nh.p[0] - s / 2} y={nh.p[1] - s / 2} width={s} height={s} rx={4} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={4} strokeDasharray="8 5" />
        </g> : null}
        {S.on('pick', 70) ? (() => { const h = STREET[SKIPPED]; return <circle cx={h.p[0]} cy={h.p[1]} r={hs(h) / 2 + 14} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="6 6" opacity={S.lin('pick', 10, 70)} />; })() : null}
      </Svg>
      {S.on('new') ? <Txt x={nh.p[0] - 60} y={nh.p[1] + s / 2 + 4} c={C.gold} s={24} mono w={800} o={drop}>{S.on('avg', 50) ? `≈ ${NEW_PRICE}k` : '?'}</Txt> : null}
      <Lbl at="pick" d={74} x={STREET[SKIPPED].p[0] - 90} y={STREET[SKIPPED].p[1] - hs(STREET[SKIPPED]) / 2 - 44} c={C.red} s={22}>near, but much bigger</Lbl>
      {/* the five tags gather in a column */}
      {NEAR5.map((i, k) => {
        const h = STREET[i], g = gather(k);
        if (g <= 0) return null;
        const x = lerp(h.p[0] - 34, 1220, g), y = lerp(h.p[1] + hs(h) / 2 + 2, 300 + k * 64, g);
        return <div key={i} style={{position: 'absolute', left: x, top: y, color: C.gold, fontFamily: MONO, fontSize: lerp(19, 34, g), fontWeight: 700}}>{`${h.price}k`}<span style={{color: C.dim, fontSize: 22, fontFamily: FONT, marginLeft: 16, opacity: g}}>{`${h.size} m²`}</span></div>;
      })}
      {S.on('avg', 40) ? <div style={{position: 'absolute', left: 1210, top: 625, width: 420, borderTop: `3px solid ${C.gold}`, opacity: S.lin('avg', 10, 40)}} /> : null}
      <Lbl at="avg" d={50} x={1220} y={640} c={C.gold} s={34} mono>{`average ${NEW_PRICE}k`}</Lbl>
      <Lbl at="avg" d={56} x={1220} y={700} c={C.dim} s={24}>{`for the new house, ${NEW_HOUSE.size} m²`}</Lbl>
      <In at="idea" x={1200} y={790} w={680}><T s={36} w={800} c={C.text}>similar inputs → similar outputs</T></In>
      <Illus x={MAP.x1 - 190} y={MAP.y0 - 46} o={S.lin('street', 12)} />
    </>
  );
};

// ---------------------------------------------------------------- S0002 What's ahead (a street elevation; windows light up)
const TOPICS = ['density', 'classification', 'keep less', 'distance', 'outliers', 'smoothing', 'how far to reach'];
export const S0002: React.FC = () => {
  const S = useS();
  const base = 760;
  return (
    <>
      <Svg>
        <rect x={80} y={base} width={1760} height={18} rx={6} fill={C.line} opacity={S.lin('road', 12)} />
        {TOPICS.map((t, i) => {
          const x = 130 + i * 245, w = 170, hgt = 140 + (i % 3) * 22, o = S.lin('road', 12, i * 3);
          const on = S.on('t' + (i + 1));
          const win = on ? S.lin('t' + (i + 1), 10) : 0;
          return (
            <g key={t} opacity={o}>
              <rect x={x} y={base - hgt} width={w} height={hgt} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
              <polygon points={`${x - 12},${base - hgt} ${x + w / 2},${base - hgt - 70} ${x + w + 12},${base - hgt}`} fill={C.panel} stroke={C.slate} strokeWidth={3} />
              {[0, 1].map(r => [0, 1].map(c => <rect key={`${r}${c}`} x={x + 22 + c * 76} y={base - hgt + 22 + r * 52} width={50} height={36} rx={3} fill={win > 0 ? rgba('#ffd76a', 0.25 + 0.7 * win) : rgba(C.line, 0.8)} stroke={C.slate} strokeWidth={1.5} />))}
              <rect x={x + w / 2 - 18} y={base - 46} width={36} height={46} fill={C.line} />
            </g>
          );
        })}
      </Svg>
      {TOPICS.map((t, i) => <Lbl key={t} at={'t' + (i + 1)} d={4} x={130 + i * 245 + 85} y={base + 34} c={C.gold} s={26} center>{t}</Lbl>)}
      <In at="t7" d={36} x={0} y={300} w={1920}><T s={96} w={800} center>Ask the Neighbours</T></In>
    </>
  );
};

// ---------------------------------------------------------------- the noisy curve plot (recurring element 4)
export const NP = {x0: 160, x1: 1260, y0: 300, y1: 900, ylo: -1.5, yhi: 3.5};
export const nx = (v: number) => NP.x0 + (v / 8) * (NP.x1 - NP.x0);
export const ny = (v: number) => NP.y1 - ((v - NP.ylo) / (NP.yhi - NP.ylo)) * (NP.y1 - NP.y0);
export const curvePath = (f: (x: number) => number, a = 0, b = 8, n = 200) => Array.from({length: n + 1}, (_, i) => { const x = a + ((b - a) * i) / n, y = f(x); return isFinite(y) ? `${i ? 'L' : 'M'}${nx(x).toFixed(1)},${ny(y).toFixed(1)}` : ''; }).join('');
export const NoisyAxes: React.FC<{o?: number}> = ({o = 1}) => (
  <g opacity={o}>
    <line x1={NP.x0} y1={NP.y1} x2={NP.x1 + 20} y2={NP.y1} stroke={C.dim} strokeWidth={3} />
    <line x1={NP.x0} y1={NP.y1} x2={NP.x0} y2={NP.y0 - 20} stroke={C.dim} strokeWidth={3} />
    <text x={NP.x1} y={NP.y1 + 40} textAnchor="end" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>input x</text>
    <text x={NP.x0 + 14} y={NP.y0 - 14} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>output r</text>
  </g>
);

// ---------------------------------------------------------------- S0101 One model, or many local ones (barrelDistortion)
const STOPS = [1, 2.6, 4.2, 5.8, 7.2];
const LENS = 460;
export const S0101: React.FC = () => {
  const S = useS();
  const lineO = 1 - S.lin('local', 12);
  const t = S.on('local') ? (S.f - S.at('local')) / 34 : -1; // one stop every ~1.1 s
  const stop = Math.min(STOPS.length - 1, Math.floor(t));
  const qx = stop >= 0 ? STOPS[stop] : 0;
  const lensO = S.on('local') ? (S.on('grow') ? 1 - S.lin('grow', 10) : 1) : 0;
  const avgAt = (x: number) => kSmooth(x, 0.45);
  const lx = nx(qx), ly = ny(avgAt(qx));
  const pts = XS.map((x, i) => [nx(x), ny(RS[i])]);
  const Plot = ({dx = 0, dy = 0}: {dx?: number; dy?: number}) => (
    <svg width={LENS} height={LENS} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={LENS} height={LENS} fill={C.bg} />
      <g transform={`translate(${dx} ${dy})`}>
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={7} fill={P.raw} />)}
        <line x1={lx} y1={NP.y0} x2={lx} y2={NP.y1} stroke={rgba(C.gold, 0.6)} strokeWidth={3} strokeDasharray="8 6" />
      </g>
    </svg>
  );
  return (
    <>
      <H color={C.blue}>One model, or many local ones</H>
      <Svg>
        <NoisyAxes />
        {lineO > 0 ? <g opacity={lineO}>
          {S.on('gap') ? pts.map((p, i) => { const yl = ny(LINE_FIT[0] + LINE_FIT[1] * XS[i]); return Math.abs(p[1] - yl) > 40 ? <line key={i} x1={p[0]} y1={p[1]} x2={p[0]} y2={yl} stroke={C.red} strokeWidth={4} opacity={S.lin('gap', 12)} /> : null; }) : null}
          <line x1={nx(0)} y1={ny(LINE_FIT[0])} x2={nx(8)} y2={ny(LINE_FIT[0] + 8 * LINE_FIT[1])} stroke={C.gold} strokeWidth={5} opacity={S.lin('line', 14, 10)} />
        </g> : null}
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={7} fill={P.raw} opacity={S.lin('line', 10, (i % 10) * 0.8)} />)}
        {STOPS.slice(0, stop + 1).map((x, k) => <circle key={k} cx={nx(x)} cy={ny(avgAt(x))} r={11} fill={C.violet} opacity={S.lin('local', 8, k * 34 + 16)} />)}
        {S.on('grow') ? <path d={curvePath(avgAt, 0.2, 7.8)} fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray={`${3000 * S.ease('grow', 40)} 3000`} /> : null}
      </Svg>
      {lensO > 0.02 && stop >= 0 ? (
        <div style={{position: 'absolute', left: lx - LENS / 2, top: ly - LENS / 2, width: LENS, height: LENS, opacity: lensO, WebkitMaskImage: 'radial-gradient(circle, black 62%, transparent 70%)', maskImage: 'radial-gradient(circle, black 62%, transparent 70%)'}}>
          <Fx w={LENS} h={LENS} effects={[barrelDistortion({amount: 0.85})]}>
            <Plot dx={-(lx - LENS / 2)} dy={-(ly - LENS / 2)} />
          </Fx>
        </div>
      ) : null}
      {lensO > 0.02 && stop >= 0 ? <Svg><circle cx={lx} cy={ly} r={LENS * 0.33} fill="none" stroke={C.gold} strokeWidth={3} opacity={lensO * 0.8} /></Svg> : null}
      <Lbl at="line" d={20} x={1330} y={330} c={C.gold} s={30}>parametric: one line for everything</Lbl>
      <Lbl at="gap" x={1330} y={380} c={C.red} s={26}>large error where it's wrong</Lbl>
      <Lbl at="local" d={10} x={1330} y={470} c={C.text} s={30}>nonparametric: ask what's near</Lbl>
      <Lbl at="local" d={20} x={1330} y={520} c={C.dim} s={26}>no global model;</Lbl>
      <Lbl at="local" d={26} x={1330} y={556} c={C.dim} s={26}>local estimates, built when needed</Lbl>
      <Lbl at="grow" d={10} x={1330} y={650} c={C.violet} s={28}>complexity grows with the data</Lbl>
      <Illus x={NP.x1 - 170} y={NP.y0 - 50} />
    </>
  );
};

// ---------------------------------------------------------------- S0102 Lazy learning has a price (pattern)
const WALL = {x: 900, y: 300, w: 900, h: 540};
export const S0102: React.FC = () => {
  const S = useS();
  const n = S.on('mem', 80) ? 1000 : S.on('mem', 40) ? 100 : S.on('mem') ? 10 : 0;
  const rows = n === 10 ? 1 : 10;
  const scale = n === 1000 ? 1 / 31.6 : 0.1;
  const reveal = n === 0 ? 0 : n === 10 ? S.ease('mem', 16) * (1 / 10) : n === 100 ? lerp(0.1, 1, S.ease('mem', 30, 40)) : 1;
  const per = Math.round(1 / scale), tw = WALL.w / per, th = WALL.h / per;
  const head = S.on('time') ? (S.f - S.at('time')) / 120 : -1;
  const hr = Math.floor(clamp01(head) * per), hc = Math.floor((clamp01(head) * per - hr) * per);
  return (
    <>
      <H color={C.blue}>Lazy learning has a price</H>
      {/* eager */}
      <In at="eager" x={130} y={290} w={620}>
        <T s={30} w={800} c={C.gold}>eager: fit once</T>
      </In>
      <In at="eager" d={10} x={130} y={350} w={620}>
        <div style={{display: 'flex', gap: 10, padding: 18, borderRadius: 16, background: C.panel2, border: `2px solid ${C.gold}`, width: 'fit-content', color: C.text}}>
          {['w₀', 'w₁', 'w₂', '…', 'w_d'].map(w => <div key={w} style={{fontFamily: MONO, fontSize: 30, color: C.text, padding: '6px 12px', borderRadius: 8, background: rgba(C.gold, 0.15)}}>{w}</div>)}
        </div>
      </In>
      <Lbl at="eager" d={20} x={130} y={460} c={C.dim} s={24}>numbers: grow with d, or d²</Lbl>
      <Svg>
        {Array.from({length: 24}, (_, i) => <circle key={i} cx={160 + (i % 8) * 60} cy={560 + Math.floor(i / 8) * 46} r={8} fill={P.raw} opacity={(1 - S.lin('eager', 30, 30)) * S.lin('eager', 8)} />)}
      </Svg>
      <Lbl at="eager" d={40} x={130} y={560} c={C.dim} s={24}>the training data can go</Lbl>
      {S.on('time', 40) ? <Lbl at="time" d={40} x={130} y={700} c={C.gold} s={28}>a query: one step ✓</Lbl> : null}
      {/* lazy: one example card, tiled */}
      <Lbl at="lazy" x={WALL.x} y={250} c={C.text} s={30}>lazy: keep every example</Lbl>
      <In at="lazy" d={8} x={WALL.x} y={WALL.y} from="pop">
        {n === 0 ? <div style={{width: 90, height: 54, borderRadius: 8, background: C.panel2, border: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: C.text}}>
          <div style={{width: 14, height: 14, borderRadius: 7, background: C.amber}} /><div style={{fontFamily: MONO, fontSize: 18, color: C.dim}}>x, r</div>
        </div> : null}
      </In>
      {n > 0 ? (
        <div style={{position: 'absolute', left: WALL.x, top: WALL.y, width: WALL.w, height: WALL.h, WebkitMaskImage: `linear-gradient(to bottom, black ${reveal * 100}%, transparent ${reveal * 100}%)`, maskImage: `linear-gradient(to bottom, black ${reveal * 100}%, transparent ${reveal * 100}%)`}}>
          <Fx w={WALL.w} h={WALL.h} effects={[pattern({scale, gapX: 0, gapY: 0})]}>
            <div style={{position: 'absolute', inset: 0, background: C.bg}}>
              <div style={{position: 'absolute', left: '6%', top: '10%', width: '88%', height: '80%', borderRadius: 60, background: C.panel2, border: `22px solid ${C.slate}`}} />
              <div style={{position: 'absolute', left: '22%', top: '34%', width: '18%', height: '30%', borderRadius: '50%', background: C.amber}} />
              <div style={{position: 'absolute', left: '50%', top: '40%', width: '34%', height: '18%', borderRadius: 30, background: C.dim}} />
            </div>
          </Fx>
        </div>
      ) : null}
      {S.on('time') && head <= 1 ? <Svg><rect x={WALL.x + hc * tw} y={WALL.y + hr * th} width={tw} height={th} fill="none" stroke={C.gold} strokeWidth={5} rx={6} /></Svg> : null}
      {n > 0 ? <Txt x={WALL.x} y={WALL.y + WALL.h + 20} c={C.dim} s={28} mono>{`N = ${n.toLocaleString('en-GB')}`}</Txt> : null}
      <Lbl at="mem" d={10} x={WALL.x + 300} y={WALL.y + WALL.h + 20} c={C.text} s={28}>memory grows with N</Lbl>
      <Lbl at="time" d={10} x={WALL.x + 300} y={WALL.y + WALL.h + 66} c={C.gold} s={28}>time per query grows with N</Lbl>
    </>
  );
};
