// Chapters 2 and 3: data has patterns; what goes with what.
import React from 'react';
import {interpolate} from 'remotion';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {C, FONT, MONO, In, T, H, Chip, rgba, useS, CL} from '../kit';
import {P, Illus, Lbl, lerp, rnd, KindMap, pieD, ck} from './_shared';

// ---------------------------------------------------------------- S0201 We generate data
const Icon: React.FC<{k: number; c: string}> = ({k, c}) => {
  const s = {fill: 'none', stroke: c, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <svg width={90} height={90} viewBox="0 0 90 90">
      {k === 0 ? <><path d="M14,34 L76,34 L66,76 L24,76 Z" {...s} /><path d="M30,34 Q45,8 60,34" {...s} /></> : null}
      {k === 1 ? <><path d="M10,28 L80,28 L80,40 Q72,45 80,50 L80,62 L10,62 L10,50 Q18,45 10,40 Z" {...s} /><line x1={58} y1={30} x2={58} y2={60} stroke={c} strokeWidth={3} strokeDasharray="4 4" /></> : null}
      {k === 2 ? <><rect x={20} y={12} width={50} height={66} rx={6} {...s} /><line x1={30} y1={30} x2={60} y2={30} {...s} /><line x1={30} y1={44} x2={60} y2={44} {...s} /><line x1={30} y1={58} x2={50} y2={58} {...s} /></> : null}
      {k === 3 ? <><path d="M12,18 L78,18 L78,58 L40,58 L24,74 L26,58 L12,58 Z" {...s} /></> : null}
      {k === 4 ? <><rect x={28} y={10} width={34} height={70} rx={8} {...s} /><circle cx={45} cy={70} r={3} fill={c} /></> : null}
    </svg>
  );
};
const ICONS = ['purchase', 'film', 'page', 'post', 'walk'];
export const S0201: React.FC = () => {
  const S = useS();
  const fields: [string, string][] = [['date', '2026-03-14'], ['customer', '#48120'], ['goods', 'milk, beer, chips'], ['amounts', '1 · 2 · 1'], ['total', '11.40']];
  const fieldStep = Math.max(10, (S.at('count') - S.at('receipt')) / 6);
  const count = Math.round(interpolate(S.f, [S.at('count'), S.at('count') + 70], [0, 1248302], CL));
  return (
    <>
      <H color={P.raw}>We generate data</H>
      {ICONS.map((t, i) => (
        <In key={i} at="icons" d={i * 5} x={760 + i * 210} y={250} w={160} from="pop">
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Icon k={i} c={P.raw} /><T s={24} w={700} c={C.dim}>{t}</T></div>
        </In>
      ))}
      {S.on('icons') ? Array.from({length: 30}, (_, k) => {
        const src = k % 5, t0 = S.at('icons') + 20 + k * 4;
        const q = interpolate(S.f, [t0, t0 + 30], [0, 1], CL);
        if (q <= 0 || q >= 1) return null;
        const x0 = 795 + src * 210, y0 = 340, x1 = 1220, y1 = 560;
        return <div key={k} style={{position: 'absolute', left: lerp(x0, x1, q) - 8, top: lerp(y0, y1, q * q) - 8, width: 16, height: 16, borderRadius: 3, background: P.raw, opacity: 0.85}} />;
      }) : null}
      {/* database cylinder */}
      <In at="icons" d={10} x={1080} y={560} w={300} h={260} from="up">
        <svg width={300} height={260}>
          <path d="M20,40 L20,210 Q150,250 280,210 L280,40" fill={rgba(P.raw, 0.08)} stroke={P.raw} strokeWidth={5} />
          <ellipse cx={150} cy={40} rx={130} ry={30} fill={rgba(P.raw, 0.14)} stroke={P.raw} strokeWidth={5} />
          <path d="M20,100 Q150,140 280,100 M20,160 Q150,200 280,160" fill="none" stroke={rgba(P.raw, 0.4)} strokeWidth={3} />
        </svg>
      </In>
      {S.on('count') ? (
        <div style={{position: 'absolute', left: 1030, top: 840, width: 400, textAlign: 'center'}}>
          <T s={50} w={800} mono>{count.toLocaleString('en-US')}</T>
          <T s={24} w={600} c={C.dim}>transactions today</T>
        </div>
      ) : null}
      <Illus x={1460} y={900} o={S.lin('count', 10)} />
      {/* receipt */}
      {S.on('receipt') ? (
        <div style={{position: 'absolute', left: 150, top: 300, width: 470, overflow: 'hidden', height: 40 + 80 * Math.min(5, Math.floor((S.f - S.at('receipt')) / 6 + 1)), borderRadius: '6px 6px 0 0', background: '#eef1f8', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', padding: '18px 26px', boxSizing: 'border-box'}}>
          <T s={26} w={800} c="#1a2140" mono>SUPERMARKET</T>
          {fields.map(([k, v], i) => {
            const lit = S.f >= S.at('receipt') + fieldStep * (i + 1) && S.f < S.at('receipt') + fieldStep * (i + 2);
            return (
              <div key={k} style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, padding: '4px 8px', borderRadius: 6, background: lit ? rgba(C.gold, 0.55) : undefined, fontFamily: MONO, fontSize: 24, color: '#1a2140'}}>
                <span style={{fontWeight: 700}}>{k}</span><span>{v}</span>
              </div>
            );
          })}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0202 Not random, not fully known
export const S0202: React.FC = () => {
  const S = useS();
  const settle = S.ease('pairs', 26);
  const bx = 100, by = 250, bw = 780, bh = 320;
  const pts = Array.from({length: 22}, (_, k) => {
    const pair = Math.floor(k / 2), beer = k % 2 === 0;
    const drift = S.on('pairs') ? 0 : 1;
    const nx = bx + 40 + rnd('nx' + k) * (bw - 80) + drift * 18 * Math.sin(S.f / 14 + k);
    const ny = by + 40 + rnd('ny' + k) * (bh - 80) + drift * 14 * Math.cos(S.f / 17 + k * 1.3);
    const gx = bx + 70 + (pair % 6) * 125 + (beer ? 0 : 46), gy = by + 90 + Math.floor(pair / 6) * 140;
    return {x: lerp(nx, gx, settle), y: lerp(ny, gy, settle), beer, pair};
  });
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const ice = [1, 1.5, 2.5, 4, 6, 8.5, 9.5, 9, 6.5, 3.5, 1.5, 1], hot = [9, 8.5, 7, 4.5, 2.5, 1, 0.8, 1, 2, 4.5, 7.5, 9.5];
  const sp = S.ease('season', 30);
  const fit = S.ease('approx', 30), fut = S.ease('future', 24);
  const X0 = 140, X1 = 1500, Y0 = 760;
  const real = Array.from({length: 61}, (_, i) => {
    const x = X0 + (i / 60) * (X1 - X0), base = 60 * Math.sin(i / 9) + i * 1.1;
    return [x, Y0 - base - 30 * (rnd('j' + i) - 0.5) - 14 * Math.sin(i * 1.7)];
  });
  const smooth = (x: number) => { const i = ((x - X0) / (X1 - X0)) * 60; return Y0 - 60 * Math.sin(i / 9) - i * 1.1; };
  const path = (a: number, b: number) => { let d = ''; for (let x = a; x <= b; x += 8) d += (d ? ' L' : 'M') + `${x},${smooth(x)}`; return d; };
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {S.on('noise') ? <rect x={bx} y={by} width={bw} height={bh} rx={20} fill={rgba(C.panel, 0.6)} stroke={C.line} strokeWidth={2} opacity={S.lin('noise', 10)} /> : null}
        {S.on('pairs') ? pts.filter(p => p.beer).map(p => {
          const q = pts[p.pair * 2 + 1];
          return <line key={'l' + p.pair} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={P.lrn} strokeWidth={4} opacity={S.lin('pairs', 10, 22)} />;
        }) : null}
        {S.on('noise') ? pts.map((p, k) => p.beer
          ? <circle key={k} cx={p.x} cy={p.y} r={14} fill={rgba(P.raw, 0.25)} stroke={P.raw} strokeWidth={3} opacity={S.lin('noise', 10)} />
          : <rect key={k} x={p.x - 13} y={p.y - 13} width={26} height={26} rx={4} fill={rgba(P.raw, 0.25)} stroke={P.raw} strokeWidth={3} opacity={S.lin('noise', 10)} />) : null}
        {/* seasonal bars */}
        {S.on('season') ? months.map((m, i) => (
          <g key={i}>
            <rect x={1010 + i * 66} y={540 - ice[i] * 28 * sp} width={26} height={ice[i] * 28 * sp} rx={5} fill={C.blue} />
            <rect x={1038 + i * 66} y={540 - hot[i] * 28 * sp} width={26} height={hot[i] * 28 * sp} rx={5} fill={C.gold} />
            <text x={1037 + i * 66} y={576} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{m}</text>
          </g>
        )) : null}
        {/* approximation */}
        {S.on('approx') ? <polyline points={real.map(p => p.join(',')).join(' ')} fill="none" stroke={rgba(P.raw, 0.6)} strokeWidth={3} opacity={S.lin('approx', 10)} /> : null}
        {S.on('approx') ? <path d={path(X0, X0 + (X1 - X0) * fit)} fill="none" stroke={P.lrn} strokeWidth={7} strokeLinecap="round" /> : null}
        {S.on('future') ? <>
          <rect x={X1} y={560} width={300} height={300} fill={rgba(P.lrn, 0.05)} stroke={rgba(P.lrn, 0.5)} strokeDasharray="10 9" strokeWidth={2} opacity={fut} />
          <path d={path(X1, X1 + 170 * fut)} fill="none" stroke={P.lrn} strokeWidth={7} strokeDasharray="14 10" />
          <path d={path(X1 + 170, X1 + 290)} fill="none" stroke={P.lrn} strokeWidth={7} strokeDasharray="14 10" opacity={0.25 * fut} />
        </> : null}
      </svg>
      <Lbl at="noise" x={bx} y={by - 44} c={C.dim} s={26}>baskets: ○ beer · □ chips</Lbl>
      <Lbl at="pairs" d={20} x={bx + bw - 330} y={by + bh + 12} c={P.lrn} s={28}>beer goes with chips</Lbl>
      <In at="season" x={1010} y={250} w={800}><T s={26} w={700} c={C.dim}><span style={{color: C.blue}}>■</span> ice cream · <span style={{color: C.gold}}>■</span> hot chocolate, by month</T></In>
      <Illus x={1640} y={590} o={S.lin('season', 10)} />
      <Lbl at="approx" x={X0} y={880} c={rgba(P.raw, 0.8)} s={26}>the real process: unknown</Lbl>
      <Lbl at="approx" d={16} x={X0 + 520} y={880} c={P.lrn} s={26}>our approximation</Lbl>
      <Lbl at="future" x={X1 + 10} y={880} c={P.lrn} s={26}>near future</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Data mining, and beyond
const USES: [string, string, string][] = [
  ['fin', 'finance', 'credit · fraud'], ['man', 'manufacturing', 'control · troubleshooting'], ['med', 'medicine', 'diagnosis'],
  ['tel', 'telecommunications', 'running networks'], ['sci', 'science', 'physics · astronomy · biology'], ['web', 'the web', 'too big to search by hand'],
];
const Strip: React.FC<{cx: number}> = ({cx}) => (
  <div style={{position: 'absolute', left: 960 - cx, top: 0, display: 'flex', gap: 60}}>
    {USES.map(([, t, s], i) => (
      <div key={i} style={{width: 640, height: 300, boxSizing: 'border-box', borderRadius: 28, border: `3px solid ${rgba(P.lrn, 0.7)}`, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <T s={64} w={800}>{t}</T><T s={34} w={500} c={C.dim} style={{marginTop: 12}}>{s}</T>
      </div>
    ))}
  </div>
);
export const S0203: React.FC = () => {
  const S = useS();
  // the mine
  const mineO = 1 - S.lin('pan', 12);
  const sieve = S.ease('mine', 60, 10);
  // the strip: the camera whip-pans to each tile in 8 frames (the video's only motion blur)
  const cues = USES.map(u => S.at(u[0]));
  let idx = 0; cues.forEach((c, i) => { if (S.f >= c) idx = i; });
  const from = idx === 0 ? 0 : idx - 1;
  const t = S.on('fin') ? interpolate(S.f, [cues[idx], cues[idx] + 8], [0, 1], CL) : 0;
  const cx = 320 + 700 * lerp(from, idx, idx === 0 ? 1 : t);
  const stripO = S.lin('pan', 12) * (1 - S.lin('ai', 12));
  // AI
  const ai = S.lin('ai', 12), terr = interpolate(S.f, [S.at('ai', 20), S.at('ai', 120)], [0, 2], CL);
  const tcol = [C.green, C.gold, '#e8f0ff'][Math.min(2, Math.floor(terr))];
  return (
    <>
      <H color={P.lrn}>Data mining, and beyond</H>
      {mineO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: mineO * S.lin('mine', 10)}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {Array.from({length: 120}, (_, k) => {
              const x0 = 420 + (rnd('mx' + k) - 0.5) * 420 * (1 - rnd('my' + k) * 0.6), y0 = 470 - rnd('my' + k) * 170;
              const d = rnd('md' + k) * 0.8, q = Math.max(0, Math.min(1, (sieve - d) * 4));
              const x = lerp(x0, 960 + (rnd('mz' + k) - 0.5) * 60, Math.min(1, q * 1.4)), y = lerp(y0, 640 + q * 260, q);
              return q < 1 ? <circle key={k} cx={x} cy={y} r={7} fill={rgba(P.raw, 0.75)} /> : null;
            })}
            <path d="M840,600 L1080,600 L1010,700 L910,700 Z" fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={5} />
            {Array.from({length: 9}, (_, i) => <line key={i} x1={860 + i * 25} y1={610} x2={918 + i * 11} y2={690} stroke={rgba(C.slate, 0.5)} strokeWidth={2} />)}
            <polygon points="960,760 990,790 960,830 930,790" fill={P.lrn} opacity={interpolate(sieve, [0.6, 0.85], [0, 1], CL)} />
          </svg>
          <Lbl at="mine" d={50} x={1010} y={770} c={P.lrn} s={30}>a simple, valuable model</Lbl>
          <Lbl at="mine" x={280} y={480} c={C.dim} s={26}>masses of data</Lbl>
        </div>
      ) : null}
      {stripO > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 380, width: 1920, height: 300, opacity: stripO}}>
          <CameraMotionBlur shutterAngle={180} samples={8}><Strip cx={cx} /></CameraMotionBlur>
        </div>
      ) : null}
      {ai > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: ai}}>
          <div style={{position: 'absolute', left: 260, top: 330, width: 640, height: 420, borderRadius: 26, background: rgba(tcol, 0.12), border: `3px solid ${rgba(tcol, 0.7)}`, overflow: 'hidden'}}>
            <svg width={640} height={420}>
              <path d={`M0,320 Q160,${290 - 20 * Math.sin(terr * 2)} 320,310 T640,300 L640,420 L0,420 Z`} fill={rgba(tcol, 0.35)} />
              <g transform={`translate(300 ${232 - 6 * Math.abs(Math.sin(terr * 3))}) rotate(${6 * Math.sin(terr * 4)})`}>
                <rect x={-34} y={-60} width={68} height={58} rx={12} fill={rgba(C.text, 0.15)} stroke={C.text} strokeWidth={4} />
                <circle cx={-12} cy={-34} r={6} fill={C.text} /><circle cx={12} cy={-34} r={6} fill={C.text} />
                <line x1={-20} y1={0} x2={-28 - 8 * (terr % 1)} y2={64} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
                <line x1={20} y1={0} x2={28 + 8 * (terr % 1)} y2={64} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
              </g>
            </svg>
            <T s={30} w={700} c={C.text} style={{position: 'absolute', left: 24, top: 18}}>{['grass', 'sand', 'snow'][Math.min(2, Math.floor(terr))]}: it adapts</T>
          </div>
          <div style={{position: 'absolute', left: 1040, top: 330, width: 620, height: 420, borderRadius: 26, border: `2px solid ${rgba(P.hum, 0.6)}`, background: rgba(P.hum, 0.06), overflow: 'hidden', padding: '20px 28px', boxSizing: 'border-box'}}>
            <T s={30} w={800} c={P.hum}>situations to foresee</T>
            <div style={{position: 'absolute', left: 28, right: 28, top: 70, bottom: 60, overflow: 'hidden'}}><div style={{transform: `translateY(${-((S.f - S.at('ai')) * 1.6) % 200}px)`}}>
              {['ice on the road', 'a closed door', 'a new kind of spam', 'a sensor fails', 'fog', 'a holiday rush', 'a new product', 'a power cut', 'ice on the road', 'a closed door'].map((s, i) => (
                <div key={i} style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 16}}>
                  <div style={{width: 28, height: 28, borderRadius: 6, border: `3px solid ${C.slate}`}} /><T s={28} w={500}>{s}</T>
                </div>
              ))}
            </div></div>
            <T s={44} w={800} c={C.dim} style={{position: 'absolute', left: 28, bottom: 12}}>…</T>
          </div>
          <Lbl at="ai" d={20} x={960} y={790} center c={P.lrn} s={34}>part of artificial intelligence</Lbl>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0301 Basket analysis
const BASKETS: string[][] = [['beer', 'chips', 'milk'], ['bread', 'eggs'], ['beer', 'chips'], ['milk', 'bread'], ['beer', 'bread'], ['beer', 'chips', 'eggs'], ['eggs', 'milk']];
const Basket: React.FC<{items: string[]; lift: number; green: number; ghost: number; x: number; y: number}> = ({items, lift, green, ghost, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y - lift * 120, width: 220}}>
    <div style={{display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center', minHeight: 150, justifyContent: 'flex-end', paddingBottom: 10}}>
      {items.map((it, i) => <Chip key={i} size={24} color={it === 'chips' && green > 0 ? P.ok : P.raw}>{it}</Chip>)}
      {ghost > 0 ? <span style={{opacity: ghost, padding: '5px 16px', borderRadius: 999, border: `2.5px dashed ${P.ok}`, fontFamily: FONT, fontWeight: 700, fontSize: 24, color: P.ok}}>chips?</span> : null}
    </div>
    <svg width={220} height={70}><path d="M10,6 L210,6 L186,64 L34,64 Z" fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} /></svg>
  </div>
);
export const S0301: React.FC = () => {
  const S = useS();
  const roll = interpolate(S.f, [S.at('belt'), S.at('belt') + 40], [-600, 0], {...CL, easing: (x: number) => 1 - (1 - x) ** 3});
  return (
    <>
      <H color={P.lrn}>What goes with what</H>
      <KindMap lit={S.on('map') ? [0] : []} fresh={0} fp={S.lin('map', 14)} />
      {S.on('belt') ? <>
        <div style={{position: 'absolute', left: 80, top: 610, width: 1760, height: 18, borderRadius: 9, background: rgba(C.slate, 0.3)}} />
        {BASKETS.map((b, i) => {
          const hasX = b.includes('beer'), hasY = b.includes('chips');
          const lift = hasX ? S.sp('lift', i * 2) : 0;
          return <Basket key={i} items={b} x={100 + i * 245 + roll} y={400} lift={lift} green={hasX && hasY ? S.lin('lift', 10, 18) : 0} ghost={hasX && !hasY ? S.lin('likely', 12) : 0} />;
        })}
      </> : null}
      <Lbl at="lift" x={100} y={232} c={C.dim} s={28}>baskets with beer lift up</Lbl>
      <Lbl at="likely" d={10} x={1080 - 140} y={232} c={P.ok} s={28}>likely chips customer</Lbl>
      <In at="prob" x={460} y={680} w={1000}>
        <div style={{textAlign: 'center', padding: '16px 0', borderRadius: 20, background: rgba(P.prob, 0.1), border: `2.5px solid ${rgba(P.prob, 0.7)}`}}>
          <T s={58} w={700} mono c={P.prob}>P(Y | X)</T>
          <T s={28} w={600} c={C.dim}>the probability of buying Y, given that the customer bought X</T>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0302 A rule from a number (the video's only pie)
export const S0302: React.FC = () => {
  const S = useS();
  const fill = 0.7 * S.ease('pie', 30, 6);
  const skin = S.on('film') ? 2 : S.on('book') ? 1 : 0;
  const X = ['beer', 'a book', 'a film'][skin], Y = ['chips', 'its author', 'a similar film'][skin];
  const cond = S.on('who');
  const base = S.on('base') ? 0.7 * S.ease('base', 30, 4) : 0;
  return (
    <>
      <H color={P.prob}>A rule from a number</H>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {S.on('pie') ? <>
          <circle cx={420} cy={520} r={170} fill={rgba(P.prob, 0.08)} stroke={rgba(P.prob, 0.5)} strokeWidth={3} />
          <path d={pieD(420, 520, 170, fill)} fill={rgba(P.prob, 0.75)} />
          <text x={420} y={540} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={56}>{Math.round(fill * 100)}%</text>
        </> : null}
        {S.on('base') ? <>
          <circle cx={1620} cy={520} r={150} fill={rgba(C.slate, 0.08)} stroke={rgba(C.slate, 0.5)} strokeWidth={3} />
          <path d={pieD(1620, 520, 150, base)} fill={rgba(C.slate, 0.6)} />
          <text x={1620} y={538} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={50}>{Math.round(base * 100)}%</text>
        </> : null}
      </svg>
      <Lbl at="pie" x={420} y={720} center c={P.prob} s={30} mono>{`P(chips | beer) = 0.7`}</Lbl>
      <Lbl at="pie" d={6} x={420} y={770} center c={C.dim} s={24}>for example · beer buyers</Lbl>
      <In at="rule" x={680} y={330} w={660}>
        <div style={{padding: '22px 30px', borderRadius: 22, background: rgba(P.lrn, 0.1), border: `3px solid ${rgba(P.lrn, 0.8)}`}}>
          <T s={22} w={800} c={P.lrn} style={{letterSpacing: 2, textTransform: 'uppercase'}}>the rule</T>
          <T s={40} w={700} style={{marginTop: 8}}>{skin === 0 ? '70 % of customers who buy beer also buy chips' : `people who chose ${X} may like ${Y}`}</T>
        </div>
      </In>
      <In at="who" x={680} y={560} w={660}>
        <T s={44} w={700} mono c={P.prob}>P(Y | X{cond ? ', D' : ''})</T>
        <div style={{display: 'flex', gap: 14, marginTop: 14}}>
          {['age', 'marital status'].map((t, i) => <span key={t} style={{opacity: S.lin('who', 10, 8 + i * 6), transform: `translateX(${(1 - S.ease('who', 16, 8 + i * 6)) * 60}px)`, display: 'inline-block'}}><Chip color={P.prob} size={26}>{t}</Chip></span>)}
          <T s={26} w={600} c={C.dim} style={{alignSelf: 'center'}}>D: who the customer is</T>
        </div>
      </In>
      {skin > 0 ? <Lbl at={skin === 1 ? 'book' : 'film'} x={680} y={800} c={C.dim} s={28}>{skin === 1 ? 'a bookseller: books and authors' : 'a film service: you may also enjoy…'}</Lbl> : null}
      <Lbl at="base" x={1620} y={700} center c={C.slate} s={26}>all customers</Lbl>
      <In at="base" d={24} x={1380} y={760} w={480}><T s={28} w={700} c={C.text} center>same as everyone: beer tells us nothing</T><T s={20} w={600} c={C.dim} center style={{marginTop: 4}}>an added caution</T></In>
    </>
  );
};
