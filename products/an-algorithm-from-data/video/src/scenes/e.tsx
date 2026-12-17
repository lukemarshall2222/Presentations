// Chapters 6, 7 and 8: what a rule gives; which number; no right answers.
import React from 'react';
import {interpolate} from 'remotion';
import {glow} from '@remotion/effects/glow';
import {interpolatePath, evolvePath, getPointAtLength, getTangentAtLength, getLength} from '@remotion/paths';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS, CL} from '../kit';
import {P, Illus, Lbl, lerp, rnd, gauss, KindMap, LOANS, TH1, TH2, Mark, px, py, Axes, CARS, W0, W1, Q, CAR_PLOT, DialBoard, Callout, Fx, ck} from './_shared';

// ---------------------------------------------------------------- S0601 Knowledge and compression
export const S0601: React.FC = () => {
  const S = useS();
  const pl = {x: 140, y: 280, w: 420, h: 320, xmin: 0, xmax: 100, ymin: 0, ymax: 100};
  const lift = S.ease('lift', 30, 10);
  const fly = S.ease('flyer', 26);
  const cx0 = px(pl, TH1), cy0 = pl.y, cw0 = pl.x + pl.w - cx0, ch0 = py(pl, TH2) - pl.y;
  const card = {x: lerp(cx0, 640, lift), y: lerp(cy0, 300, lift) + fly * 410, w: lerp(cw0, 420, lift), h: lerp(ch0, 150, lift)};
  const wipe = S.ease('wipe', 30);
  return (
    <>
      <H color={P.lrn}>Knowledge and compression</H>
      <Svg>
        <g opacity={S.lin('lift', 10) * (1 - 0.5 * lift)}>
          <Axes p={pl} xl="income" yl="savings" />
          {LOANS.map((l, i) => <Mark key={i} x={px(pl, l.inc)} y={py(pl, l.sav)} ok={l.ok} s={0.6} />)}
        </g>
      </Svg>
      {S.on('lift') ? (
        <div style={{position: 'absolute', left: card.x, top: card.y, width: card.w, height: card.h, boxSizing: 'border-box', borderRadius: 18 * lift, background: rgba(P.lrn, 0.16 + 0.5 * lift), border: `3px solid ${P.lrn}`, padding: lift > 0.6 ? '14px 20px' : 0, overflow: 'hidden', zIndex: 2}}>
          {lift > 0.6 ? <><T s={22} w={800} c={C.bg} style={{letterSpacing: 2, textTransform: 'uppercase', opacity: (lift - 0.6) * 2.5}}>low-risk customers</T><T s={28} w={700} c={C.bg} style={{opacity: (lift - 0.6) * 2.5}}>income above θ₁, savings above θ₂</T></> : null}
        </div>
      ) : null}
      {S.on('flyer') ? (
        <div style={{position: 'absolute', left: 620, top: 540, width: 460, height: 340, borderRadius: 16, background: '#eef1f8', opacity: S.lin('flyer', 10), padding: 24, boxSizing: 'border-box'}}>
          <T s={40} w={800} c="#1a2140">NEW: SAVINGS PLUS</T>
          <T s={24} w={600} c="#59607a" style={{marginTop: 8}}>an offer for…</T>
          <T s={22} w={700} c="#59607a" style={{position: 'absolute', bottom: 16, right: 20}}>audience filter ↑</T>
        </div>
      ) : null}
      <Illus x={620} y={896} o={S.lin('flyer', 10)} />
      {/* compression: a 10 x 10 addition table, wiped down to one card */}
      {S.on('table') ? (
        <div style={{position: 'absolute', left: 1180, top: 270, width: 640, height: 560, opacity: S.lin('table', 10)}}>
          <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${wipe * 100}%)`, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 4}}>
            {Array.from({length: 100}, (_, k) => <div key={k} style={{fontFamily: MONO, fontSize: 22, color: C.text, background: rgba(C.panel2, 0.9), borderRadius: 4, textAlign: 'center', lineHeight: '50px'}}>{Math.floor(k / 10) + (k % 10)}</div>)}
          </div>
          {wipe > 0 ? <div style={{position: 'absolute', left: 0, top: 200, width: 640 * wipe, height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden'}}>
            <div style={{padding: '18px 26px', borderRadius: 18, border: `3px solid ${P.lrn}`, background: rgba(P.lrn, 0.12), whiteSpace: 'nowrap'}}><T s={34} w={800}>the rules of addition</T></div>
          </div> : null}
        </div>
      ) : null}
      {S.on('table') ? (
        <div style={{position: 'absolute', left: 1180, top: 860, width: 640, opacity: S.lin('table', 10)}}>
          <div style={{height: 22, borderRadius: 11, background: rgba(C.slate, 0.2), overflow: 'hidden'}}><div style={{height: '100%', width: `${lerp(100, 2, wipe)}%`, background: C.gold}} /></div>
          <T s={22} w={600} c={C.dim} style={{marginTop: 6}}>storage: {wipe >= 1 ? 'one card' : '100 sums'}</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0602 Exceptions (the video's only glow)
const CLOUD = Array.from({length: 60}, (_, k) => ({x: 760 + gauss('cx' + k) * 120, y: 560 + gauss('cy' + k) * 70}));
const OUT = [{x: 1260, y: 340, c: P.bad, t: 'fraud?', cue: 'fraud'}, {x: 420, y: 760, c: P.hum, t: 'new, but valid', cue: 'novel'}, {x: 1180, y: 820, c: C.slate, t: '', cue: 'out'}];
export const S0602: React.FC = () => {
  const S = useS();
  const ell = S.ease('cloud', 24, 20);
  const g = S.lin('out', 10);
  return (
    <>
      <H color={P.lrn}>Exceptions</H>
      <Svg>
        {CLOUD.map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={8} fill={P.raw} opacity={S.lin('cloud', 10, k * 0.3) * 0.85} />)}
        {S.on('cloud') ? <ellipse cx={760} cy={560} rx={300 * ell} ry={180 * ell} fill={rgba(P.lrn, 0.06)} stroke={P.lrn} strokeWidth={4} opacity={ell} /> : null}
      </Svg>
      <Lbl at="cloud" d={30} x={760} y={340} center c={P.lrn} s={28}>a simple rule covering the typical</Lbl>
      {S.on('out') ? (
        <Fx w={1920} h={1080} effects={[glow({radius: 26, intensity: 1.6 * g, threshold: 0.2, color: '#ffd27a'})]}>
          <svg width={1920} height={1080}>{OUT.map((o, i) => <circle key={i} cx={o.x} cy={o.y} r={13} fill={C.gold} opacity={S.lin(o.cue, 10)} />)}</svg>
        </Fx>
      ) : null}
      {OUT.filter(o => o.t).map(o => S.on(o.cue) ? <Callout key={o.t} x={o.x - 140 + (o.x < 800 ? 120 : 0)} y={o.y - 120} w={280} tx={o.x} ty={o.y} c={o.c} o={S.lin(o.cue, 10)}>{o.t}</Callout> : null)}
      <Lbl at="novel" d={14} x={420} y={860} center c={P.hum} s={30}>novelty detection</Lbl>
      <Illus x={1500} y={900} o={S.lin('cloud', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0701 The price of a used car
const CP = CAR_PLOT;
const lineD = (w1: number, w0: number) => `M${px(CP, 0)},${py(CP, w0)} L${px(CP, 130)},${py(CP, w0 + w1 * 130)}`;
export const S0701: React.FC = () => {
  const S = useS();
  const odo = Math.round(interpolate(S.f, [S.at('car'), S.at('car', 90)], [12000, 118000], CL));
  const tag = interpolate(S.f, [S.at('car'), S.at('car', 90)], [21.9, 8.1], CL);
  const ln = S.ease('line', 30, 4);
  const d = lineD(W1, W0);
  const ev = evolvePath(ln, d);
  return (
    <>
      <H color={P.lrn}>Which number: a used car's price</H>
      <KindMap lit={S.on('map') ? [0, 1, 2] : [0, 1]} fresh={2} fp={S.lin('map', 14)} />
      <In at="car" x={1300} y={270} w={520}>
        <svg width={520} height={170}>
          <path d="M40,120 L70,60 Q90,40 130,40 L300,40 Q340,40 370,70 L430,100 Q470,108 470,130 L470,140 L40,140 Z" fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={5} />
          <circle cx={130} cy={142} r={26} fill={C.bg} stroke={C.slate} strokeWidth={6} /><circle cx={380} cy={142} r={26} fill={C.bg} stroke={C.slate} strokeWidth={6} />
        </svg>
        <div style={{display: 'flex', gap: 20, marginTop: 6}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 700, background: '#000', color: C.gold, padding: '4px 12px', borderRadius: 8}}>{odo.toLocaleString('en-US')} km</div>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, background: C.text, color: C.bg, padding: '4px 14px', borderRadius: 8, transform: `scale(${0.7 + 0.3 * (tag / 21.9)})`, transformOrigin: 'left center'}}>{tag.toFixed(1)}k</div>
        </div>
        <Illus x={0} y={250} />
      </In>
      <Svg>
        {S.on('pts') ? <Axes p={CP} xl="mileage" yl="price" o={S.lin('pts', 10)} /> : null}
        {CARS.map(([m, pr], i) => { const p = S.sp('pts', i * 4); return S.on('pts', i * 4) ? <circle key={i} cx={px(CP, m)} cy={lerp(CP.y - 60, py(CP, pr), p)} r={13} fill={P.raw} opacity={Math.min(1, p * 2)} /> : null; })}
        {S.on('line') ? <path d={d} fill="none" stroke={P.lrn} strokeWidth={6} strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} strokeLinecap="round" /> : null}
        {S.on('slope') ? <g opacity={S.lin('slope', 10)}>
          <line x1={px(CP, 40)} y1={py(CP, W0 + W1 * 40)} x2={px(CP, 80)} y2={py(CP, W0 + W1 * 40)} stroke={C.slate} strokeWidth={4} strokeDasharray="8 6" />
          <line x1={px(CP, 80)} y1={py(CP, W0 + W1 * 40)} x2={px(CP, 80)} y2={py(CP, W0 + W1 * 80)} stroke={P.bad} strokeWidth={6} />
        </g> : null}
        {S.on('w0') ? <g opacity={S.lin('w0', 10)}><circle cx={px(CP, 0)} cy={py(CP, W0)} r={16} fill="none" stroke={P.par} strokeWidth={5} /></g> : null}
      </Svg>
      <Lbl at="line" d={20} x={px(CP, 86)} y={py(CP, W0 + W1 * 86) - 170} c={P.lrn} s={34} mono>y = wx + w₀</Lbl>
      <Lbl at="slope" d={8} x={px(CP, 82) + 14} y={py(CP, W0 + W1 * 60)} c={P.bad} s={30} mono>w &lt; 0</Lbl>
      <Lbl at="w0" d={8} x={px(CP, 0) + 30} y={py(CP, W0) - 70} c={P.par} s={28}>w₀: the price at zero mileage</Lbl>
      <Illus x={CP.x + 380} y={CP.y + CP.h + 64} t="illustrative data · least-squares line" o={S.lin('pts', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0702 Supervised learning in one line (the video's only path morph)
const SSE = (w1: number, w0: number) => CARS.reduce((a, [m, p]) => a + (p - (w0 + w1 * m)) ** 2, 0);
const G1 = 0, G0 = 20;                       // the poor first guess: flat, too high
const SSE0 = SSE(G1, G0), SSEF = SSE(W1, W0);
const qD = () => { let d = ''; for (let m = 0; m <= 130; m += 5) d += (d ? ' L' : 'M') + `${px(CP, m)},${py(CP, Q[0] + Q[1] * m + Q[2] * m * m)}`; return d; };
const lineAsPolyD = (w1: number, w0: number) => { let d = ''; for (let m = 0; m <= 130; m += 5) d += (d ? ' L' : 'M') + `${px(CP, m)},${py(CP, w0 + w1 * m)}`; return d; };
const ang = (v: number, lo: number, hi: number) => -120 + 240 * (v - lo) / (hi - lo);
export const S0702: React.FC = () => {
  const S = useS();
  const t = S.on('turn') ? S.ease('turn', 70) : 0;
  const w1 = lerp(G1, W1, t), w0 = lerp(G0, W0, t);
  const err = Math.sqrt(SSE(w1, w0) / SSE0);
  const morph = S.ease('curve', 30, 10);
  const d = morph > 0 ? interpolatePath(morph, lineAsPolyD(W1, W0), qD()) : lineAsPolyD(w1, w0);
  const dials = [{v: ang(w1, -0.3, 0.1), label: 'w'}, {v: ang(w0, 0, 30), label: 'w₀'}];
  if (S.on('curve')) dials.push({v: ang(Q[2], -0.002, 0.002) * S.ease('curve', 20), label: 'w₂'});
  return (
    <>
      <H color={P.lrn}>Supervised learning in one line</H>
      <Svg>
        <Axes p={CP} xl="mileage" yl="price" />
        {S.on('guess') && !S.on('curve') ? CARS.map(([m, p], i) => <line key={i} x1={px(CP, m)} y1={py(CP, p)} x2={px(CP, m)} y2={py(CP, w0 + w1 * m)} stroke={rgba(P.bad, 0.8)} strokeWidth={4} />) : null}
        {CARS.map(([m, p], i) => <circle key={i} cx={px(CP, m)} cy={py(CP, p)} r={13} fill={P.raw} />)}
        {S.on('guess') ? <path d={d} fill="none" stroke={P.lrn} strokeWidth={6} strokeLinecap="round" /> : null}
      </Svg>
      <In at="dials" x={0} y={0} from="fade">
        <DialBoard x={1320} y={290} cols={3} size={110} dials={dials} label="parameters" err={S.on('guess') ? err * 0.9 : undefined} />
      </In>
      <Lbl at="dials" x={1320} y={240} c={C.dim} s={26}>supervised: the right answers are given</Lbl>
      <In at="g" x={1320} y={600} w={520}>
        <div style={{padding: '16px 22px', borderRadius: 18, border: `3px solid ${P.lrn}`, background: rgba(P.lrn, 0.1)}}>
          <T s={44} w={700} mono>y = g(x | <span style={{color: P.par}}>θ</span>)</T>
          <T s={24} w={600} c={C.dim}>learning chooses θ</T>
        </div>
      </In>
      <Lbl at="curve" d={20} x={1320} y={760} c={C.dim} s={26} mono>y = w₂x² + w₁x + w₀</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0703 Steering and ranking
const ROAD = 'M120,760 C320,760 360,420 600,420 S900,700 1120,640 S1300,360 1460,330';
const FILMS: [string, number][] = [['Harbour Lights', 3], ['Iron Orchard', 1], ['Paper Moons', 5], ['The Long Field', 2], ['Quiet Engine', 4]];
export const S0703: React.FC = () => {
  const S = useS();
  const L = getLength(ROAD);
  const drive = interpolate(S.f, [S.at('road', 10), S.at('rank')], [0, 1], CL);
  const at = (q: number) => { const l = Math.max(0, Math.min(L - 1, q * L)); return {p: getPointAtLength(ROAD, l), t: getTangentAtLength(ROAD, l)}; };
  const cur = at(drive), ahead = at(Math.min(1, drive + 0.035)), lead = at(Math.min(1, drive + 0.07));
  const head = (t: {x: number; y: number}) => Math.atan2(t.y, t.x) * 180 / Math.PI;
  const turn = (a: number, b: number) => { let d = b - a; while (d > 180) d -= 360; while (d < -180) d += 360; return Math.max(-90, Math.min(90, d * 4)); };
  const wheel = turn(head(cur.t), head(ahead.t)), ghost = turn(head(ahead.t), head(lead.t));
  const rankP = S.ease('rank', 40, 20);
  const roadO = 1 - S.lin('rank', 12) * 0.75;
  const Wheel: React.FC<{x: number; y: number; r: number; a: number; o: number; c: string}> = ({x, y, r, a, o, c}) => (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <circle r={r} fill="none" stroke={c} strokeWidth={10} />
      <line x1={-r} y1={0} x2={r} y2={0} stroke={c} strokeWidth={8} /><line x1={0} y1={0} x2={0} y2={r} stroke={c} strokeWidth={8} />
    </g>
  );
  return (
    <>
      <H color={P.lrn}>Steering and ranking</H>
      <Svg>
        <g opacity={roadO * S.lin('road', 10)}>
          <path d={ROAD} fill="none" stroke={rgba(C.slate, 0.35)} strokeWidth={70} strokeLinecap="round" />
          <path d={ROAD} fill="none" stroke={rgba(C.text, 0.5)} strokeWidth={4} strokeDasharray="22 18" />
          <g transform={`translate(${cur.p.x} ${cur.p.y}) rotate(${head(cur.t)})`}>
            <rect x={-36} y={-20} width={72} height={40} rx={10} fill={P.lrn} /><rect x={8} y={-16} width={18} height={32} rx={4} fill={rgba(C.bg, 0.6)} />
          </g>
          <Wheel x={1680} y={560} r={80} a={wheel} o={1} c={C.text} />
          {S.on('ghost') ? <Wheel x={1680} y={560} r={80} a={ghost} o={0.35 * S.lin('ghost', 10)} c={P.hum} /> : null}
        </g>
      </Svg>
      <Lbl at="road" d={10} x={1680} y={680} center c={C.dim} s={24} o={roadO > 0.9 ? 1 : 0}>steering angle</Lbl>
      <Lbl at="ghost" x={1680} y={716} center c={P.hum} s={24} o={roadO > 0.9 ? 1 : 0}>recorded from a human driver</Lbl>
      {S.on('rank') ? FILMS.map(([t, r], i) => {
        const x = lerp(160 + i * 330, 160 + (r - 1) * 330, rankP);
        return (
          <div key={t} style={{position: 'absolute', left: x, top: 640, width: 290, opacity: S.lin('rank', 10)}}>
            <div style={{height: 200, borderRadius: 14, background: `linear-gradient(160deg, ${rgba([C.blue, C.violet, C.teal, C.gold, C.red][i], 0.55)}, ${C.panel})`, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'flex-end', padding: 14, boxSizing: 'border-box'}}><T s={26} w={800}>{t}</T></div>
            <div style={{textAlign: 'center', marginTop: 8, fontFamily: MONO, fontWeight: 700, fontSize: 34, color: rankP >= 1 ? P.lrn : C.dim}}>{rankP >= 1 ? r : '?'}</div>
          </div>
        );
      }) : null}
      <Lbl at="rank" d={50} x={160} y={600} c={P.lrn} s={26}>only the order matters</Lbl>
      <Illus x={1640} y={900} o={S.lin('rank', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0801 Structure in the inputs
const BLOBS = [{x: 560, y: 520, sx: 90, sy: 60}, {x: 1080, y: 420, sx: 70, sy: 80}, {x: 1300, y: 700, sx: 110, sy: 55}];
const UPTS = Array.from({length: 90}, (_, k) => { const b = BLOBS[k % 3]; return {x: b.x + gauss('ux' + k) * b.sx, y: b.y + gauss('uy' + k) * b.sy, g: k % 3}; });
export const S0801: React.FC = () => {
  const S = useS();
  const walk = S.ease('walk', 50);
  return (
    <>
      <H color={P.lrn}>No right answers</H>
      <KindMap lit={S.on('map') ? [0, 1, 2, 3] : [0, 1, 2]} fresh={3} fp={S.lin('map', 14)} />
      <Svg>
        {UPTS.map((p, k) => <circle key={k} cx={p.x} cy={p.y} r={8} fill={P.raw} opacity={0.85 * S.lin('map', 10, k * 0.2)} />)}
        {S.on('rings') ? BLOBS.map((b, i) => [1, 1.7, 2.4].map((r, j) => {
          const q = S.ease('rings', 20, i * 8 + j * 8);
          return <ellipse key={i + '_' + j} cx={b.x} cy={b.y} rx={b.sx * r * q} ry={b.sy * r * q} fill={rgba(P.lrn, 0.07)} stroke={P.lrn} strokeWidth={3} opacity={q * (1 - j * 0.25)} />;
        })) : null}
        {/* the supervisor walks off with the answers */}
        <g transform={`translate(${lerp(1640, 2100, walk)} 620)`} opacity={1 - walk * 0.3}>
          <circle cx={0} cy={-120} r={30} fill={rgba(P.hum, 0.3)} stroke={P.hum} strokeWidth={5} />
          <path d="M-40,40 Q-40,-80 0,-80 Q40,-80 40,40 Z" fill={rgba(P.hum, 0.3)} stroke={P.hum} strokeWidth={5} />
          {[0, 1, 2].map(i => <rect key={i} x={30 + i * 6} y={-40 - i * 8} width={60} height={44} rx={6} fill={C.panel2} stroke={P.ok} strokeWidth={3} />)}
        </g>
      </Svg>
      <Lbl at="map" d={10} x={1520} y={680} c={P.hum} s={24} o={1 - walk}>supervisor · answers</Lbl>
      <Lbl at="rings" d={30} x={960} y={250} center c={P.lrn} s={32}>density estimation: where inputs crowd</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0802 Clustering customers and documents
const STOP = new Set(['the', 'on', 'and', 'of', 'in', 'a', 'its', 'is']);
const stem = (w: string) => { let s = w.toLowerCase().replace(/[^a-z]/g, ''); if (s.endsWith('s')) s = s.slice(0, -1); if (s.endsWith('ing')) s = s.slice(0, -3); return s; };
const VOCAB = ['parliament', 'vote', 'poll', 'election', 'team', 'score', 'goal', 'match', 'album', 'paint', 'stage'];
const ARTS: [string, string][] = [
  ['politics', 'Parliament votes on polling and the election'], ['sports', 'Team scores goals in the match'], ['arts', 'Album and painting on the stage'],
  ['politics', 'Election polls and votes'], ['sports', 'The match and its goals'], ['arts', 'Paintings on stage'],
];
const BOW = ARTS.map(([, t]) => VOCAB.map(v => (t.split(' ').filter(w => !STOP.has(w.toLowerCase())).map(stem).includes(v) ? 1 : 0)));
export const S0802: React.FC = () => {
  const S = useS();
  const grp = S.ease('groups', 30);
  const docsO = S.lin('doc', 12), custO = 1 - 0.75 * docsO;
  const words = ARTS[0][1].split(' ');
  const cols = [P.lrn, C.gold, P.hum];
  const piles = S.ease('piles', 30);
  return (
    <>
      <H color={P.lrn}>Clustering</H>
      <Svg>
        <g opacity={custO}>
          {UPTS.map((p, k) => {
            const isNiche = k === 7;
            const gx = isNiche ? 960 : BLOBS[p.g].x * 0.9 - 200 + (p.x - BLOBS[p.g].x) * 0.4, gy = isNiche ? 330 : BLOBS[p.g].y * 0.7 + 40 + (p.y - BLOBS[p.g].y) * 0.4;
            return <circle key={k} cx={lerp(p.x * 0.9 - 200, gx, grp)} cy={lerp(p.y * 0.7 + 40, gy, grp)} r={8} fill={isNiche ? C.gold : grp > 0.5 ? cols[p.g] : P.raw} />;
          })}
        </g>
      </Svg>
      {['young families', 'students', 'retirees'].map((t, i) => <Lbl key={t} at="groups" d={30 + i * 6} x={BLOBS[i].x * 0.9 - 200} y={BLOBS[i].y * 0.7 + 40 + BLOBS[i].sy * 0.7 + 10} center c={cols[i]} s={24} o={custO}>{t}</Lbl>)}
      <Lbl at="niche" x={960} y={360} center c={C.gold} s={26} o={custO}>a niche?</Lbl>
      <Illus x={100} y={210} o={S.lin('groups', 10) * custO} />
      {S.on('doc') ? <>
        <div style={{position: 'absolute', left: 1080, top: 250, width: 740, opacity: docsO}}>
          <div style={{background: '#eef1f8', borderRadius: 12, padding: '14px 20px', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: '#1a2140', display: 'flex', flexWrap: 'wrap', gap: 10}}>
            {words.map((w, i) => {
              const stop = STOP.has(w.toLowerCase());
              const drop = stop ? S.lin('snip', 10, 10) : 0;
              const st = stem(w), cut = w.length - st.length;
              const snip = !stop && cut > 0 && S.on('snip');
              return <span key={i} style={{opacity: 1 - drop, transform: `translateY(${drop * 40}px)`}}>{snip ? <>{w.slice(0, w.length - cut)}<span style={{color: P.bad, textDecoration: 'line-through'}}>{w.slice(w.length - cut)}</span></> : w}</span>;
            })}
          </div>
          {S.on('snip') ? <T s={22} w={700} c={P.bad} style={{marginTop: 6}}>✂ endings cut · little words dropped</T> : null}
        </div>
        <div style={{position: 'absolute', left: 1080, top: 420, display: 'flex', gap: 6, opacity: docsO}}>
          {VOCAB.map((v, i) => {
            const on = BOW[0][i] && S.on('doc', 30 + i * 4);
            return <div key={v} style={{width: 62, textAlign: 'center'}}>
              <div style={{height: 54, borderRadius: 8, border: `2px solid ${on ? P.lrn : C.line}`, background: on ? rgba(P.lrn, 0.3) : rgba(C.panel2, 0.9), fontFamily: MONO, fontWeight: 700, fontSize: 30, lineHeight: '54px', color: on ? C.text : C.dim}}>{on ? 1 : 0}</div>
              <div style={{fontFamily: FONT, fontSize: 15, color: C.dim, marginTop: 4, transform: 'rotate(-35deg)', transformOrigin: 'top left', whiteSpace: 'nowrap', marginLeft: 22}}>{v}</div>
            </div>;
          })}
        </div>
      </> : null}
      {S.on('piles') ? ARTS.map(([topic], k) => {
        const pi = ['politics', 'sports', 'arts'].indexOf(topic), row = k < 3 ? 0 : 1;
        const x = lerp(1080, 120 + pi * 600, piles), y = lerp(620 + k * 40, 640 + row * 70, piles);
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, display: 'flex', gap: 3, opacity: S.lin('piles', 10)}}>
            {BOW[k].map((b, i) => <div key={i} style={{width: 34, height: 34, borderRadius: 5, background: b ? cols[pi] : rgba(C.slate, 0.15)}} />)}
          </div>
        );
      }) : null}
      {['politics', 'sports', 'the arts'].map((t, i) => <Lbl key={t} at="piles" d={30} x={120 + i * 600} y={800} c={cols[i]} s={30}>{t}</Lbl>)}
      <Lbl at="piles" d={40} x={960} y={860} center c={C.dim} s={22}>each row: one story's bag of words · stories written for this example</Lbl>
    </>
  );
};
