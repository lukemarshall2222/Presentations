// Scenes for section 3: Four numbers per joint (S3-1 … S3-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {R, L, txt, lerp, clamp01, bump, D2R, Benchmark, Frame2, Frame3, view3, add3, sc3, rotZ, rotAx, V3, Ar, Arc, mix, Mat, Cap, Arm, fk, P} from '../motifs';

// ---------------------------------------------------------------- S3-1 A frame on every joint
const M11 = {ox: 420, oy: 880, u: 290};
const T1 = 30, T2 = 70;

const MiniMat: React.FC<{x: number; y: number; label: string; o: number; c?: string}> = ({x, y, label, o, c = R.geo}) => (
  <g opacity={o} transform={`translate(${x},${y})`}>
    <rect x={-58} y={-38} width={116} height={76} rx={10} fill={rgba(C.bg, 0.92)} stroke={rgba(c, 0.8)} strokeWidth={2.5} />
    <path d="M-44,-26 h-6 v52 h6 M-4,-26 h6 v52 h-6" fill="none" stroke={C.text} strokeWidth={3} />
    {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(k => <circle key={r * 4 + k} cx={-38 + k * 10} cy={-18 + r * 12} r={2.6} fill={c} />))}
    <text x={30} y={12} fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700} textAnchor="middle">{label}</text>
  </g>
);

export const F11: React.FC = () => {
  const S = useS();
  const m = M11;
  const arm = S.ease('1.28s', 16);
  const rings = S.ease('4.56s', 12);
  const f0 = S.ease('5.76s', 14), f1 = S.ease('7.04s', 14), sw = S.ease('7.72s', 20), f2 = S.ease('16.32s', 14);
  const hop1 = S.ease('9.68s', 18), mat1 = S.ease('13.20s', 10), t1 = S.lin('14.72s', 8);
  const hop2 = S.ease('18.92s', 18), t2 = S.lin('20.88s', 8);
  const merge = S.ease('23.92s', 24), lab = S.ease('25.76s', 12);
  const six = S.ease('28.16s', 16);
  const {e, h} = fk(1, 1, T1, T2);
  const O0 = P(m, 0, 0), E = P(m, e[0], e[1]), Hh = P(m, h[0], h[1]);
  const curve = (a: number[], b: number[], bend: number) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy);
    return {cx: (a[0] + b[0]) / 2 + (dy / Ln) * bend, cy: (a[1] + b[1]) / 2 - (dx / Ln) * bend};
  };
  const c1 = curve(O0, E, 110), c2 = curve(E, Hh, 110), c3 = curve(O0, Hh, -130);
  const qpt = (a: number[], c: {cx: number; cy: number}, b: number[], t: number) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c.cx + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c.cy + t * t * b[1]];
  const hopPath = (a: number[], c: {cx: number; cy: number}, b: number[], p: number, col: string, o: number) => {
    if (p <= 0 || o <= 0) return null;
    const pts = Array.from({length: 31}, (_, i) => qpt(a, c, b, (i / 30) * p));
    const end = pts[pts.length - 1], pre = pts[pts.length - 3];
    const ang = Math.atan2(end[1] - pre[1], end[0] - pre[0]);
    return <g opacity={o}>
      <polyline points={pts.map(q => q.join(',')).join(' ')} fill="none" stroke={col} strokeWidth={5} />
      {p > 0.9 ? <polygon points={`${end[0]},${end[1]} ${end[0] - 22 * Math.cos(ang) + 11 * Math.sin(ang)},${end[1] - 22 * Math.sin(ang) - 11 * Math.cos(ang)} ${end[0] - 22 * Math.cos(ang) - 11 * Math.sin(ang)},${end[1] - 22 * Math.sin(ang) + 11 * Math.cos(ang)}`} fill={col} /> : null}
    </g>;
  };
  const sight = (a: number[], b: number[], p: number, o: number) => p > 0 ? <line x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], p)} y2={lerp(a[1], b[1], p)} stroke={R.hi} strokeWidth={3} strokeDasharray="8 8" opacity={o} /> : null;
  const sep = 1 - merge;
  const m1 = qpt(O0, c1, E, 0.5), m2 = qpt(E, c2, Hh, 0.5), m3 = qpt(O0, c3, Hh, 0.5);
  return (
    <>
      <H color={R.geo} at="0.20s">A frame on every joint</H>
      <Svg>
        <Arm m={m} t1={T1} t2={T2} o={arm} w={20} ring={18} />
        {rings > 0 ? [O0, E, Hh].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={36} fill="none" stroke={R.hi} strokeWidth={3} strokeDasharray="6 6" opacity={rings * 0.8} />) : null}
        <Benchmark x={O0[0]} y={O0[1] + 22} o={f0} />
        <Frame2 x={O0[0]} y={O0[1]} ang={0} len={150} p={f0} lx="x₀" ly="y₀" />
        <Frame2 x={E[0]} y={E[1]} ang={T1 * sw} len={130} p={f1} lx="x₁" ly="y₁" />
        <Frame2 x={Hh[0]} y={Hh[1]} ang={T1 + T2} len={120} p={f2} lx="x₂" ly="y₂" />
        {sight(O0, E, hop1, sep)}
        {hopPath(O0, c1, E, hop1, R.geo, sep)}
        {sight(E, Hh, hop2, sep)}
        {hopPath(E, c2, Hh, hop2, R.geo, sep)}
        {hopPath(O0, c3, Hh, merge, R.ok, merge)}
        <MiniMat x={m1[0] - 40} y={m1[1] - 20} label={t1 > 0 ? 'T₁' : ''} o={mat1 * sep} />
        <MiniMat x={m2[0] + 30} y={m2[1] - 30} label="T₂" o={t2 * sep} />
        {lab > 0 ? <L x={m3[0] - 120} y={m3[1] + 10} c={R.ok} s={44} mono o={lab} bg>T₁ T₂</L> : null}
      </Svg>
      <In at="5.76s" x={O0[0] + 60} y={O0[1] + 30} from="fade"><div style={{...txt(26, 600, C.dim)}}>base</div></In>
      <In at="7.04s" x={E[0] + 40} y={E[1] + 30} from="fade"><div style={{...txt(26, 600, C.dim)}}>elbow</div></In>
      <In at="16.32s" x={Hh[0] - 150} y={Hh[1] - 20} from="fade"><div style={{...txt(26, 600, C.dim)}}>hand</div></In>
      <In at="9.68s" x={1060} y={300} w={760} from="left"><div style={{...txt(38, 600, C.text)}}>one hop = one <span style={{color: R.geo, fontFamily: MONO}}>4 × 4</span> matrix</div></In>
      <In at="23.92s" x={1060} y={370} w={760} from="left"><div style={{...txt(38, 600, C.text)}}>base to hand: <span style={{color: R.ok, fontFamily: MONO}}>T₁ T₂</span>, in order</div></In>
      {six > 0 ? (
        <div style={{position: 'absolute', left: 1060, top: 640, width: 760, height: 250, opacity: six, borderRadius: 16, border: `2px solid ${rgba(C.dim, 0.5)}`, background: rgba(C.panel, 0.7)}}>
          <svg width={760} height={250} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1, 2, 3, 4, 5, 6].map(i => <circle key={i} cx={60 + i * 106} cy={150} r={14} fill={C.bg} stroke={R.body} strokeWidth={4} />)}
            {[0, 1, 2, 3, 4, 5].map(i => <g key={'h' + i}>
              <path d={`M${74 + i * 106},${140} Q${113 + i * 106},${90} ${152 + i * 106},${140}`} fill="none" stroke={R.geo} strokeWidth={3.5} />
              <text x={113 + i * 106} y={88} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="middle">{`T${'₁₂₃₄₅₆'[i]}`}</text>
            </g>)}
            <text x={380} y={222} fill={C.dim} fontFamily={FONT} fontSize={26} fontWeight={600} textAnchor="middle">six joints, six matrices in a row</text>
          </svg>
          <div style={{position: 'absolute', right: 14, top: 12}}><Illus x={-110} y={0} t="sketch" /></div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-2 Four moves per hop
const V12 = view3(440, 800, 270, -20, 20);
type St = {o: V3; ex: V3; ey: V3; ez: V3};
const TH = 40, BB = 1, AA = 1.5, AL = 50;
const state = (k1: number, k2: number, k3: number, k4: number): St => {
  const ex = rotZ([1, 0, 0], TH * k1), ey0 = rotZ([0, 1, 0], TH * k1), ez0: V3 = [0, 0, 1];
  const o = add3([0, 0, BB * k2], sc3(ex, AA * k3));
  const ey = rotAx(ey0, ex, AL * k4), ez = rotAx(ez0, ex, AL * k4);
  return {o, ex, ey, ez};
};

export const F12: React.FC = () => {
  const S = useS();
  const v = V12;
  const g = S.ease('0.80s', 16);
  const slots = S.ease('3.20s', 14);
  const k = [S.ease('5.84s', 30), S.ease('11.12s', 26), S.ease('16.00s', 26), S.ease('21.28s', 30)];
  const cur = state(k[0], k[1], k[2], k[3]);
  const ghosts: St[] = [state(0, 0, 0, 0), state(1, 0, 0, 0), state(1, 1, 0, 0), state(1, 1, 1, 0)];
  const gOn = ['5.84s', '11.12s', '16.00s', '21.28s'].map(t => S.on(t));
  const fill = ['9.36s', '14.24s', '19.52s', '24.48s'].map(t => S.lin(t, 10));
  const lightT = ['27.76s', '28.16s', '28.56s', '28.96s'].map(t => bump(S.lin(t, 14)));
  const links = S.ease('30.56s', 24);
  const close = S.ease('39.44s', 16);
  const newL = S.ease('16.80s', 14) * (1 - S.lin('20.48s', 12));
  const spinZ = S.on('5.84s') && !S.on('10.40s') ? S.lin('5.84s', 12) : 0;
  const spinX = S.on('21.28s') && !S.on('25.52s') ? S.lin('21.28s', 12) : 0;
  const slotInfo = [['θ', 'joint angle', 'turn about z'], ['b', 'joint offset', 'slide along z'], ['a', 'link length', 'slide along new x'], ['α', 'twist angle', 'twist about x']];
  const SW = 390, gap = lerp(20, 0, close);
  // spin arrow: an arc round an axis drawn as an ellipse segment in 3-D
  const spin = (o: V3, ax: V3, p1: V3, p2: V3, p: number) => {
    if (p <= 0) return null;
    const pts = Array.from({length: 25}, (_, i) => { const a = (i / 24) * 300 * D2R * p; return v.pr(add3(add3(o, sc3(ax, 0.6)), add3(sc3(p1, 0.28 * Math.cos(a)), sc3(p2, 0.28 * Math.sin(a))))); });
    const e = pts[pts.length - 1], q = pts[pts.length - 2];
    const an = Math.atan2(e[1] - q[1], e[0] - q[0]);
    return <g opacity={p}>
      <polyline points={pts.map(z => z.join(',')).join(' ')} fill="none" stroke={R.read} strokeWidth={5} />
      <polygon points={`${e[0] + 12 * Math.cos(an)},${e[1] + 12 * Math.sin(an)} ${e[0] - 8 * Math.sin(an)},${e[1] + 8 * Math.cos(an)} ${e[0] + 8 * Math.sin(an)},${e[1] - 8 * Math.cos(an)}`} fill={R.read} />
    </g>;
  };
  const g1 = ghosts[1];
  return (
    <>
      <H color={R.geo} at="0.20s">Four moves per hop</H>
      <Svg>
        {/* a faint reference floor */}
        <g opacity={g * 0.6}>
          {[0, 1, 2].map(i => { const a = v.pr([i, -0.5, 0]), b = v.pr([i, 2, 0]); return <line key={'a' + i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba(R.grey, 0.18)} strokeWidth={1.5} />; })}
          {[0, 1, 2].map(i => { const a = v.pr([-0.3, i, 0]), b = v.pr([2, i, 0]); return <line key={'b' + i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba(R.grey, 0.18)} strokeWidth={1.5} />; })}
        </g>
        {links > 0 ? [0, 1, 2].map(i => { const a = v.pr(ghosts[i].o), b = v.pr(i < 3 ? ghosts[i + 1].o : cur.o); return <line key={'l' + i} x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], links)} y2={lerp(a[1], b[1], links)} stroke={R.hi} strokeWidth={3} opacity={0.8} />; }) : null}
        {links > 0 ? (() => { const a = v.pr(ghosts[3].o), b = v.pr(cur.o); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={R.hi} strokeWidth={3} opacity={0.8} />; })() : null}
        {ghosts.map((gh, i) => gOn[i] ? <Frame3 key={i} v={v} o={gh.o} ex={gh.ex} ey={gh.ey} ez={gh.ez} len={0.75} op={0.3 + 0.6 * lightT[i]} c={mix(R.geo, R.hi, lightT[i])} w={3.5} ls={22} labels={['', '', '']} /> : null)}
        {newL > 0 ? (() => { const a = v.pr(ghosts[2].o), b = v.pr(add3(ghosts[2].o, [1.6, 0, 0])); return <g opacity={newL}><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" /><L x={b[0] - 10} y={b[1] + 40} c={C.dim} s={24} it>old x</L></g>; })() : null}
        <Frame3 v={v} o={cur.o} ex={cur.ex} ey={cur.ey} ez={cur.ez} len={1} p={g} ls={28} />
        {spin([0, 0, 0], [0, 0, 1], [1, 0, 0], [0, 1, 0], spinZ * (1 - S.lin('9.36s', 10)))}
        {spin(state(1, 1, 1, 0).o, sc3(g1.ex, 0.6), g1.ey, [0, 0, 1], spinX * (1 - S.lin('24.48s', 10)))}
      </Svg>
      {/* four slots */}
      {slotInfo.map((si, i) => (
        <div key={i} style={{position: 'absolute', left: 110 + i * (SW + gap), top: 870, width: SW, height: 110, opacity: slots, boxSizing: 'border-box', borderRadius: close > 0 ? (i === 0 ? '14px 0 0 14px' : i === 3 ? '0 14px 14px 0' : 0) : 14, border: `3px solid ${rgba(R.read, 0.7)}`, background: rgba(R.read, 0.07 * fill[i] + 0.05 * close), display: 'flex', alignItems: 'center', gap: 16, padding: '0 18px'}}>
          <div style={{...txt(24, 700, C.dim, true)}}>{i + 1}</div>
          <div style={{opacity: fill[i], display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{...txt(52, 800, R.read)}}>{si[0]}</span>
            <span><div style={{...txt(30, 700, C.text)}}>{si[1]}</div><div style={{...txt(24, 500, C.dim)}}>{si[2]}</div></span>
          </div>
        </div>
      ))}
      <In at="27.76s" x={1150} y={300} w={680} from="left"><div style={{...txt(32, 600, C.text), whiteSpace: 'normal'}}>always these four, in this order: each move is made in the frame the last one left behind</div></In>
      <In at="33.20s" x={1150} y={470} w={680} from="left">
        <div style={{borderRadius: 16, border: `3px solid ${R.hi}`, background: rgba(R.hi, 0.08), padding: '14px 22px', ...txt(34, 700, C.text), whiteSpace: 'normal'}}>Denavit–Hartenberg, 1955: <span style={{color: R.read}}>four numbers per joint</span></div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S3-3 The arm as a table
const PG = {x: 110, y: 250, w: 640, h: 330};
const COLS = [{t: 'joint', w: 140}, {t: 'b', w: 110}, {t: 'θ', w: 130}, {t: 'a', w: 130}, {t: 'α', w: 110}];
const TCW = [160, 160, 70, 200], TCH = 56;
const tm = (i: 1 | 2, lit: (r: number, k: number) => string | undefined) => {
  const s = '₁₂'[i - 1];
  const v = [[`cos θ${s}`, `−sin θ${s}`, '0', `l${s} cos θ${s}`], [`sin θ${s}`, `cos θ${s}`, '0', `l${s} sin θ${s}`], ['0', '0', '1', '0'], ['0', '0', '0', '1']];
  return v.map((r, a) => r.map((t, b) => ({t, c: lit(a, b) || (t === '0' ? C.dim : t === '1' ? R.hi : C.text), s: 26})));
};

export const F13: React.FC = () => {
  const S = useS();
  const page = S.ease('2.08s', 16);
  const rows = S.ease('3.20s', 12);
  const zero = S.lin('8.40s', 10), ang = S.lin('10.96s', 10), len = S.lin('12.48s', 10);
  const u1 = S.ease('15.92s', 20), u2 = S.ease('23.84s', 20);
  const lit1c = S.on('19.12s'), lit1t = S.on('21.12s');
  const pa = S.ease('22.84s', 14);
  const tog = S.ease('24.80s', 24);
  const col = S.ease('26.56s', 14);
  const xw = S.lin('30.00s', S.at('34.80s') - S.at('30.00s'));
  const yw = S.ease('36.40s', 14);
  const pageO = page * (1 - tog);
  const T1p = {x: lerp(860, 110, tog), y: lerp(240, 250, tog)}, T2p = {x: lerp(860, 760, tog), y: lerp(560, 250, tog)};
  const lit = (on1: boolean, on2: boolean) => (r: number, k: number) => (on1 && r < 2 && k < 2 ? R.geo : on2 && r < 3 && k === 3 ? C.blue : undefined);
  const X = 'x = l₁ cos θ₁ + l₂ cos(θ₁ + θ₂)';
  const rowY = (i: number) => PG.y + 92 + i * 80;
  const cx = (k: number) => PG.x + 30 + COLS.slice(0, k).reduce((a, c) => a + c.w, 0);
  const cell = (r: number, k: number, t: string, c: string, o: number) => <div key={r + '_' + k} style={{position: 'absolute', left: cx(k), top: rowY(r), width: COLS[k].w, textAlign: 'center', ...txt(38, 700, c, true), opacity: o}}>{t}</div>;
  const lift = (r: number, p: number, to: {x: number; y: number}) => p > 0 && p < 1 ? <div style={{position: 'absolute', left: lerp(PG.x + 20, to.x, p), top: lerp(rowY(r) - 8, to.y, p), width: lerp(PG.w - 40, 620, p), height: lerp(64, 240, p), border: `3px solid ${rgba(R.hi, 0.8)}`, borderRadius: 10, opacity: 1 - p * 0.6}} /> : null;
  return (
    <>
      <H color={R.geo} at="0.20s">The arm as a table</H>
      {pageO > 0 ? (
        <div style={{position: 'absolute', left: PG.x, top: PG.y, width: PG.w, height: PG.h, opacity: pageO}}>
          <div style={{position: 'absolute', inset: 0, background: rgba(R.paper, 0.09), border: `2px solid ${rgba(R.paper, 0.3)}`, borderRadius: 10, backgroundImage: `repeating-linear-gradient(180deg, transparent 0 79px, ${rgba(R.geo, 0.25)} 79px 81px)`, backgroundPosition: '0 2px'}} />
          <div style={{position: 'absolute', left: 30, top: 24, display: 'flex'}}>{COLS.map(c => <div key={c.t} style={{width: c.w, textAlign: 'center', ...txt(32, 700, C.dim, c.t.length === 1 && c.t !== 'b' && c.t !== 'a' ? false : false)}}>{c.t}</div>)}</div>
        </div>
      ) : null}
      {pageO > 0 ? <div style={{opacity: pageO}}>
        {[0, 1].map(r => <React.Fragment key={r}>
          {cell(r, 0, String(r + 1), C.text, rows)}
          {cell(r, 1, '0', C.dim, zero)}
          {cell(r, 4, '0', C.dim, zero)}
          {cell(r, 2, `θ${'₁₂'[r]}`, R.read, ang)}
          {cell(r, 3, `l${'₁₂'[r]}`, R.body, len)}
        </React.Fragment>)}
        <Illus x={PG.x} y={PG.y + PG.h + 14} at="2.08s" />
      </div> : null}
      {lift(0, u1, T1p)}
      {lift(1, u2, T2p)}
      {u1 > 0 ? <div style={{position: 'absolute', left: T1p.x, top: T1p.y, opacity: u1, transform: `scaleY(${u1})`, transformOrigin: 'top'}}>
        <Mat x={0} y={0} cw={TCW} ch={TCH} cells={tm(1, lit(lit1c, lit1t))} label="T₁" />
      </div> : null}
      {u2 > 0 ? <div style={{position: 'absolute', left: T2p.x, top: T2p.y, opacity: u2, transform: `scaleY(${u2})`, transformOrigin: 'top'}}>
        <Mat x={0} y={0} cw={TCW} ch={TCH} cells={tm(2, () => undefined)} label="T₂" />
      </div> : null}
      {pa > 0 ? (
        <Svg><g opacity={pa * (1 - tog)}>
          <circle cx={1560} cy={460} r={10} fill={R.body} />
          <Ar x1={1560} y1={460} x2={1560 + 190 * Math.cos(35 * D2R) * pa} y2={460 - 190 * Math.sin(35 * D2R) * pa} c={C.blue} w={6} />
          <line x1={1560} y1={460} x2={1790} y2={460} stroke={C.dim} strokeWidth={2} strokeDasharray="6 6" />
          <Arc x={1560} y={460} r={80} a0={0} a1={35} label="θ₁" lr={118} ls={28} />
          <L x={1600} y={370} c={C.blue} s={30} mono>l₁</L>
        </g></Svg>
      ) : null}
      {tog > 0 ? <>
        <div style={{position: 'absolute', left: 1390, top: 250 + 4 * TCH / 2 - 30, ...txt(56, 700, C.text, true), opacity: tog}}>=</div>
        <div style={{position: 'absolute', left: 1460, top: 250, opacity: col}}>
          <Mat x={0} y={0} cw={[70, 70, 70, 120]} ch={TCH} s={30} cells={[0, 1, 2, 3].map(r => [0, 1, 2].map(() => ({t: '·', c: C.dim})).concat([{t: ['x', 'y', '0', '1'][r], c: r < 2 ? R.ok : r === 3 ? R.hi : C.dim, bg: rgba(R.ok, 0.15)} as any]))} label="T₁ T₂" lc={R.ok} />
        </div>
      </> : null}
      {S.on('30.00s') ? <div style={{position: 'absolute', left: 300, top: 640, ...txt(46, 700, R.ok, true)}}>{X.slice(0, Math.round(X.length * xw))}</div> : null}
      {yw > 0 ? <div style={{position: 'absolute', left: 300, top: 720, opacity: yw, ...txt(46, 700, R.ok, true)}}>y = l₁ sin θ₁ + l₂ sin(θ₁ + θ₂)</div> : null}
      <Cap at="30.00s" x={300} y={820} w={1300} left s={30} c={C.dim}>the last column is where the hand is</Cap>
    </>
  );
};
