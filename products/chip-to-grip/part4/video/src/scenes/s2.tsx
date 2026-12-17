// Scenes for section 2: Rotations and the 4 × 4 trick (S2-1 … S2-5)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {R, L, txt, lerp, clamp01, bump, D2R, Benchmark, Frame3, view3, add3, sc3, rotZ, rotX, V3, Ar, Arc, mix, Mat, Cap, Grid, P} from '../motifs';

// ---------------------------------------------------------------- S2-1 Where the axes go
const M6 = {ox: 520, oy: 720, u: 300};
const TH6 = 30;

export const F06: React.FC = () => {
  const S = useS();
  const m = M6;
  const grid = S.ease('3.76s', 20);
  const sheet = S.ease('6.64s', 16);
  const ang = TH6 * (S.ease('11.84s', 30) - S.ease('34.40s', 24) + S.ease('36.80s', 26));
  const readsO = 1 - 0.7 * S.lin('34.40s', 10);
  const c = Math.cos(TH6 * D2R), s = Math.sin(TH6 * D2R);
  const O0 = P(m, 0, 0);
  const X1 = P(m, c, s), Y1 = P(m, -s, c);
  const plX = S.ease('12.96s', 12), cosX = S.lin('13.76s', 10), sinX = S.lin('15.52s', 10);
  const yB = S.ease('17.44s', 12);
  const plY = S.ease('20.16s', 12), cosY = S.lin('22.08s', 10);
  const lead1 = S.ease('24.08s', 18), lead2 = S.ease('25.84s', 18), leadO = 1 - S.lin('29.36s', 12);
  const MX = 1180, MY = 470, CW = 200, CH = 92;
  const cell = (r: number, k: number) => [MX + 14 + CW * k + CW / 2, MY + 8 + CH * r + CH / 2];
  const pt = S.ease('34.40s', 12, 14);
  const p0: [number, number] = [0.75, 0.3];
  const pr = (x: number, y: number) => { const a = ang * D2R; return P(m, x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)); };
  const Pp = pr(...p0);
  return (
    <>
      <H color={R.geo} at="0.20s">Where the axes go</H>
      <Svg>
        <Grid m={m} x0={-0.8} x1={1.3} y0={-0.4} y1={1.2} o={grid} step={0.25} />
        {grid > 0 ? <circle cx={O0[0]} cy={O0[1]} r={m.u} fill="none" stroke={rgba(C.dim, 0.35)} strokeWidth={2} strokeDasharray="6 8" opacity={grid} /> : null}
        {/* the tracing sheet, pinned at the origin */}
        {sheet > 0 ? <g opacity={sheet} transform={`rotate(${-ang} ${O0[0]} ${O0[1]})`}>
          <rect x={O0[0] - 0.18 * m.u} y={O0[1] - 1.18 * m.u} width={1.36 * m.u} height={1.36 * m.u} rx={8} fill={rgba(R.paper, 0.09)} stroke={rgba(R.paper, 0.35)} strokeWidth={2} />
          <Ar x1={O0[0]} y1={O0[1]} x2={O0[0] + m.u} y2={O0[1]} c={R.geo} w={7} />
          <Ar x1={O0[0]} y1={O0[1]} x2={O0[0]} y2={O0[1] - m.u} c={C.blue} w={7 + 3 * yB} />
          <L x={O0[0] + m.u + 8} y={O0[1] - 22} c={R.geo} s={32} a="start" mono>x̂</L>
          <L x={O0[0] + 22} y={O0[1] - m.u + 10} c={C.blue} s={32} a="start" mono>ŷ</L>
          {pt > 0 ? <circle cx={O0[0] + p0[0] * m.u} cy={O0[1] - p0[1] * m.u} r={12} fill={R.read} opacity={pt} /> : null}
        </g> : null}
        {sheet > 0 ? <circle cx={O0[0]} cy={O0[1]} r={9} fill={R.hi} stroke={C.bg} strokeWidth={3} /> : null}
        {ang > 1 && !S.on('34.40s') ? <Arc x={O0[0]} y={O0[1]} r={95} a0={0} a1={ang} label="θ" lr={128} ls={30} /> : null}
        {/* plumb lines and readings */}
        <g opacity={readsO}>
          {plX > 0 ? <line x1={X1[0]} y1={X1[1]} x2={X1[0]} y2={lerp(X1[1], O0[1], plX)} stroke={R.geo} strokeWidth={3} strokeDasharray="6 6" /> : null}
          {cosX > 0 ? <><line x1={O0[0]} y1={O0[1] + 6} x2={X1[0]} y2={O0[1] + 6} stroke={R.geo} strokeWidth={7} opacity={cosX} /><L x={(O0[0] + X1[0]) / 2} y={O0[1] + 70} c={R.geo} s={30} o={cosX} mono bg>cos θ</L></> : null}
          {sinX > 0 ? <L x={X1[0] + 18} y={(X1[1] + O0[1]) / 2 + 10} c={R.geo} s={30} a="start" o={sinX} mono bg>sin θ</L> : null}
          {plY > 0 ? <line x1={Y1[0]} y1={Y1[1]} x2={Y1[0]} y2={lerp(Y1[1], O0[1], plY)} stroke={C.blue} strokeWidth={3} strokeDasharray="6 6" /> : null}
          {plY > 0 ? <><line x1={O0[0]} y1={O0[1] + 16} x2={lerp(O0[0], Y1[0], plY)} y2={O0[1] + 16} stroke={C.blue} strokeWidth={7} /><L x={(O0[0] + Y1[0]) / 2 - 20} y={O0[1] + 70} c={C.blue} s={30} o={S.lin('20.16s', 10, 8)} mono bg>−sin θ</L></> : null}
          {cosY > 0 ? <L x={Y1[0] - 18} y={(Y1[1] + O0[1]) / 2 + 10} c={C.blue} s={30} a="end" o={cosY} mono bg>cos θ</L> : null}
        </g>
        {/* leader lines into the columns */}
        {lead1 > 0 && leadO > 0 ? <g opacity={readsO * leadO}>
          <Ar x1={(O0[0] + X1[0]) / 2 + 60} y1={O0[1] + 60} x2={lerp((O0[0] + X1[0]) / 2 + 60, cell(0, 0)[0] - 70, lead1)} y2={lerp(O0[1] + 60, cell(0, 0)[1], lead1)} c={rgba(R.geo, 0.7)} w={3} />
          <Ar x1={X1[0] + 130} y1={(X1[1] + O0[1]) / 2} x2={lerp(X1[0] + 130, cell(1, 0)[0] - 70, lead1)} y2={lerp((X1[1] + O0[1]) / 2, cell(1, 0)[1], lead1)} c={rgba(R.geo, 0.7)} w={3} />
        </g> : null}
        {lead2 > 0 && leadO > 0 ? <g opacity={readsO * leadO}>
          <Ar x1={(O0[0] + Y1[0]) / 2 + 40} y1={O0[1] + 80} x2={lerp((O0[0] + Y1[0]) / 2 + 40, cell(0, 1)[0] - 70, lead2)} y2={lerp(O0[1] + 80, cell(0, 1)[1] + 30, lead2)} c={rgba(C.blue, 0.7)} w={3} />
          <Ar x1={Y1[0] - 10} y1={(Y1[1] + O0[1]) / 2 - 30} x2={lerp(Y1[0] - 10, cell(1, 1)[0] - 70, lead2)} y2={lerp((Y1[1] + O0[1]) / 2 - 30, cell(1, 1)[1] + 20, lead2)} c={rgba(C.blue, 0.7)} w={3} />
        </g> : null}
        {Pp && pt > 0 && S.on('36.80s') ? <L x={Pp[0] + 30} y={Pp[1] - 14} c={R.read} s={32} a="start" o={S.lin('36.80s', 10)} mono bg>R p</L> : null}
        {pt > 0 && !S.on('36.80s') ? <L x={Pp[0] + 26} y={Pp[1] - 12} c={R.read} s={32} a="start" o={pt} mono bg>p</L> : null}
      </Svg>
      {S.on('6.64s') ? <Illus x={160} y={930} at="6.64s" /> : null}
      <In at="24.08s" x={MX} y={MY} from="fade">
        <Mat x={0} y={0} cw={CW} ch={CH} s={36} cells={[
          [{t: 'cos θ', c: R.geo, o: S.lin('24.08s', 8, 14)}, {t: '−sin θ', c: C.blue, o: S.lin('25.84s', 8, 14)}],
          [{t: 'sin θ', c: R.geo, o: S.lin('24.08s', 8, 14)}, {t: 'cos θ', c: C.blue, o: S.lin('25.84s', 8, 14)}],
        ]} />
      </In>
      <In at="29.36s" x={MX} y={MY + 2 * CH + 30} w={2 * CW + 28} from="up"><div style={{...txt(40, 800, C.text, true), textAlign: 'center'}}>R(θ)</div></In>
      <In at="32.80s" x={MX + 14} y={MY - 56} w={CW} from="fade"><div style={{...txt(26, 700, R.geo), textAlign: 'center'}}>x̂ goes to</div></In>
      <In at="32.80s" d={4} x={MX + 14 + CW} y={MY - 56} w={CW} from="fade"><div style={{...txt(26, 700, C.blue), textAlign: 'center'}}>ŷ goes to</div></In>
      <Cap at="32.80s" x={MX - 40} w={520} y={MY + 2 * CH + 110} s={30} c={C.dim}>columns = where the axes go</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-2 Up to three dimensions
const GX = 660, GY = 330, GW = 140, GH = 100;
const cellXY = (r: number, k: number) => [GX + 14 + k * GW + GW / 2, GY + 8 + r * GH + GH / 2];
const V7 = view3(1520, 560, 150, 30, 20);

export const F07: React.FC = () => {
  const S = useS();
  const grid = S.ease('3.44s', 16);
  const tileIn = S.ease('10.24s', 20);
  const one = S.ease('13.52s', 14);
  const lift = S.ease('16.88s', 10);
  const toX = S.ease('17.84s', 24);
  const split = S.ease('23.20s', 24);
  const hop = S.ease('25.44s', 22);
  const chain = S.ease('43.76s', 24);
  // tile cells: positions per phase (row, col)
  const posZ = [[0, 0], [0, 1], [1, 0], [1, 1]], posX = [[1, 1], [1, 2], [2, 1], [2, 2]], posY = [[0, 0], [0, 2], [2, 0], [2, 2]];
  const where = (i: number) => {
    const a = posZ[i], b = posX[i], c = posY[i];
    const r = lerp(lerp(a[0], b[0], toX), c[0], split), k = lerp(lerp(a[1], b[1], toX), c[1], split);
    return cellXY(r, k);
  };
  const onePos = (() => { const r = lerp(lerp(2, 0, toX), 1, split), k = lerp(lerp(2, 0, toX), 1, split); return cellXY(r, k); })();
  const occ = split > 0 ? [...posY, [1, 1]] : toX > 0 ? [...posX, [0, 0]] : [...posZ, [2, 2]];
  const moving = (lift > 0 && toX < 1) || (split > 0 && split < 1);
  const zeroO = one * (moving ? 0.25 : 1);
  const name = split > 0 ? 'y' : toX > 0.5 ? 'x' : 'z';
  const labels = ['c', '−s', 's', 'c'];
  // 3-D glyph: which plane is shaded, and how far it turns
  const v = V7;
  const zT = S.ease('10.24s', 20) * (1 - S.lin('16.88s', 10));
  const xT = S.ease('20.72s', 20) * (1 - S.lin('23.20s', 10));
  const yT = S.ease('25.44s', 20) * (1 - S.lin('s4', 10));
  const ex = rotZ(rotX([1, 0, 0], 0), 22 * zT), ey = rotX(rotZ([0, 1, 0], 22 * zT), 30 * xT), ez = rotX([0, 0, 1], 30 * xT);
  const quad = (a: V3, b: V3, o: number, c: string) => o > 0 ? <polygon points={[[0, 0, 0], a, add3(a, b), b].map(q => v.pr(q as V3).join(',')).join(' ')} fill={rgba(c, 0.2 * o)} stroke={rgba(c, 0.5 * o)} strokeWidth={2} /> : null;
  // cycle ring
  const RC = {x: 1520, y: 850, r: 80};
  const rp = (i: number) => [RC.x + RC.r * Math.cos((-90 + i * 120) * D2R), RC.y + RC.r * Math.sin((-90 + i * 120) * D2R)];
  const ring = S.ease('29.84s', 14);
  const lit = [S.on('30.80s'), S.on('31.92s'), S.on('33.04s')];
  const keep = S.on('35.44s');
  const signP = bump(S.lin('39.44s', 18));
  const cellBox = (r: number, k: number, c: string, o: number) => <div key={r + '_' + k} style={{position: 'absolute', left: GX + 14 + k * GW + 6, top: GY + 8 + r * GH + 6, width: GW - 12, height: GH - 12, borderRadius: 10, background: rgba(c, 0.14), border: `2px solid ${rgba(c, 0.6)}`, opacity: o}} />;
  const mini = (cells: string[][], label: string, x: number) => (
    <div style={{position: 'absolute', left: x, top: 790}}>
      <Mat x={0} y={0} cw={56} ch={40} s={24} cells={cells.map(r => r.map(t => ({t, c: t === '0' ? C.dim : t === '1' ? R.hi : t === '−s' && label === 'y' ? C.red : C.text})))} />
      <div style={{position: 'absolute', left: 0, width: 196, top: 140, textAlign: 'center', ...txt(28, 800, C.text, true)}}>R<sub>{label}</sub></div>
    </div>
  );
  return (
    <>
      <H color={R.geo} at="0.20s">Up to three dimensions</H>
      <In at="4.88s" x={1300} y={250} from="fade" out="43.76s"><div style={{...txt(32, 700, C.text, true)}}>c = cos θ</div></In>
      <In at="6.72s" x={1580} y={250} from="fade" out="43.76s"><div style={{...txt(32, 700, C.text, true)}}>s = sin θ</div></In>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.85 * chain, transform: `scale(${1 - 0.2 * chain})`, transformOrigin: `${GX + 224}px ${GY}px`}}>
        <div style={{opacity: grid}}>
          <Mat x={GX} y={GY} cw={GW} ch={GH} s={40} cells={[0, 1, 2].map(r => [0, 1, 2].map(k => ({t: occ.some(o => o[0] === r && o[1] === k) ? '' : '0', c: C.dim, o: zeroO})))} />
          {/* tile background */}
          {tileIn > 0 && split === 0 ? (() => { const a = where(0); return <div style={{position: 'absolute', left: a[0] - GW / 2 + 4, top: a[1] - GH / 2 + 4 - 18 * lift * (1 - toX), width: 2 * GW - 8, height: 2 * GH - 8, borderRadius: 12, background: rgba(R.geo, 0.12), border: `3px solid ${rgba(R.geo, 0.7)}`, opacity: tileIn}} />; })() : null}
          {split > 0 ? posY.map((p, i) => cellBox(p[0], p[1], R.geo, split)) : null}
          {labels.map((t, i) => {
            const [x, y] = where(i);
            const yy = y - 18 * lift * (1 - toX) * (split > 0 ? 0 : 1);
            const tile = tileIn;
            if (tile <= 0) return null;
            if (i === 1) return <div key={i} style={{position: 'absolute', left: x - 60, top: yy - 30, width: 120, textAlign: 'center', opacity: tile, ...txt(44, 700, C.text, true)}}><span style={{opacity: 1 - hop}}>−</span>s</div>;
            return <div key={i} style={{position: 'absolute', left: x - 60, top: yy - 30, width: 120, textAlign: 'center', opacity: tile, ...txt(44, 700, C.text, true)}}>{i === 2 && hop > 0 ? <span style={{color: C.red, opacity: hop}}>−</span> : null}{t}</div>;
          })}
          {/* the hopping minus sign */}
          {hop > 0 && hop < 1 ? (() => { const a = cellXY(0, 2), b = cellXY(2, 0); const x = lerp(a[0] - 30, b[0] - 30, hop), y = lerp(a[1], b[1], hop) - 120 * Math.sin(Math.PI * hop); return <div style={{position: 'absolute', left: x - 20, top: y - 30, ...txt(52, 800, mix(C.text, C.red, hop), true)}}>−</div>; })() : null}
          {one > 0 ? <div style={{position: 'absolute', left: onePos[0] - 60, top: onePos[1] - 30 - 30 * (1 - one), width: 120, textAlign: 'center', opacity: one, ...txt(44, 800, R.hi, true)}}>1</div> : null}
          {one > 0 ? <div style={{position: 'absolute', left: GX, width: 3 * GW + 28, top: GY + 3 * GH + 36, textAlign: 'center', ...txt(48, 800, C.text, true)}}>R<sub>{name}</sub></div> : null}
        </div>
      </div>
      {chain > 0 ? <div style={{opacity: chain}}>
        {mini([['c', '−s', '0'], ['s', 'c', '0'], ['0', '0', '1']], 'z', 430)}
        <div style={{position: 'absolute', left: 660, top: 840, ...txt(44, 700, C.dim, true)}}>×</div>
        {mini([['1', '0', '0'], ['0', 'c', '−s'], ['0', 's', 'c']], 'x', 720)}
        <div style={{position: 'absolute', left: 950, top: 840, ...txt(44, 700, C.dim, true)}}>×</div>
        {mini([['c', '0', 's'], ['0', '1', '0'], ['−s', '0', 'c']], 'y', 1010)}
      </div> : null}
      <Svg>
        <g opacity={grid}>
          {quad(sc3(ex, 1.2), sc3(ey, 1.2), zT, R.geo)}
          {quad(sc3(ey, 1.2), sc3(ez, 1.2), xT, R.geo)}
          {quad(sc3(ez, 1.2), [1.2, 0, 0], yT, R.geo)}
          <Frame3 v={v} ex={ex} ey={ey} ez={ez} len={1.6} ls={28} />
        </g>
        {ring > 0 ? <g opacity={ring}>
          {[0, 1, 2].map(i => {
            const a = rp(i), b = rp((i + 1) % 3);
            const on = lit[i] && (!keep || i === 2);
            const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
            return <Ar key={i} x1={a[0] + Math.cos(ang) * 30} y1={a[1] + Math.sin(ang) * 30} x2={b[0] - Math.cos(ang) * 30} y2={b[1] - Math.sin(ang) * 30} c={on ? (i === 2 ? R.read : R.geo) : rgba(C.dim, 0.6)} w={on ? 5 : 3} />;
          })}
          {['x', 'y', 'z'].map((t, i) => <L key={t} x={rp(i)[0]} y={rp(i)[1] + 11} c={C.text} s={32} mono>{t}</L>)}
          {keep ? <L x={RC.x + 200} y={RC.y + 10} c={R.read} s={26} it>for y: z, then x</L> : null}
        </g> : null}
        {signP > 0 ? (() => { const b = cellXY(2, 0); return <circle cx={b[0] - 22} cy={b[1]} r={34 + 10 * signP} fill="none" stroke={C.red} strokeWidth={4} opacity={signP * (1 - chain)} />; })() : null}
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 Order matters
const BW = 300, BD = 220, BT = 50; // book: along world y, along world x (spine side), thickness
const face = (w: number, h: number, tf: string, bg: string, child?: React.ReactNode) => (
  <div style={{position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h, transform: tf, background: bg, border: '2px solid rgba(0,0,0,0.45)', boxSizing: 'border-box', backfaceVisibility: 'hidden'}}>{child}</div>
);
const Book: React.FC<{px: number; pz: number; order: 'xz' | 'zx'; o?: number}> = ({px, pz, order, o = 1}) => {
  const a = 90 * px * D2R, b = 90 * pz * D2R;
  const sa = Math.abs(Math.sin(a)), ca = Math.abs(Math.cos(a));
  const zext = order === 'xz' ? sa * BW / 2 + ca * BT / 2 : sa * Math.abs(Math.sin(b)) * BD / 2 + sa * Math.abs(Math.cos(b)) * BW / 2 + ca * BT / 2;
  const rot = order === 'xz' ? `rotateY(${90 * pz}deg) rotateZ(${-90 * px}deg)` : `rotateZ(${-90 * px}deg) rotateY(${90 * pz}deg)`;
  const pages = `repeating-linear-gradient(0deg, ${rgba(R.body, 0.95)} 0 4px, ${rgba('#8d7bd0', 0.95)} 4px 6px)`;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, transformStyle: 'preserve-3d', transform: `translate3d(0px, ${-zext}px, 0px) ${rot}`, opacity: o}}>
      {face(BW, BD, `rotateX(90deg) translateZ(${BT / 2}px)`, `linear-gradient(135deg, ${R.geo}, #3b8f86)`, <div style={{position: 'absolute', left: 30, top: 40, right: 30, height: 34, borderRadius: 6, background: rgba('#ffffff', 0.4)}} />)}
      {face(BW, BD, `rotateX(-90deg) translateZ(${BT / 2}px)`, '#2f6f68')}
      {face(BW, BT, `translateZ(${BD / 2}px)`, R.read)}
      {face(BW, BT, `rotateY(180deg) translateZ(${BD / 2}px)`, pages)}
      {face(BD, BT, `rotateY(90deg) translateZ(${BW / 2}px)`, pages)}
      {face(BD, BT, `rotateY(-90deg) translateZ(${BW / 2}px)`, pages)}
    </div>
  );
};
const Axis3: React.FC<{len: number; tf: string; c: string; label: string; ltf?: string}> = ({len, tf, c, label, ltf}) => (
  <div style={{position: 'absolute', left: 0, top: -3, width: len, height: 6, background: c, transformOrigin: 'left center', transform: tf, transformStyle: 'preserve-3d'}}>
    <div style={{position: 'absolute', right: -14, top: -9, width: 0, height: 0, borderLeft: `18px solid ${c}`, borderTop: '12px solid transparent', borderBottom: '12px solid transparent'}} />
    <div style={{position: 'absolute', left: len + 14, top: -22, ...txt(32, 700, c, true), transform: ltf}}>{label}</div>
  </div>
);
const Stage: React.FC<{x: number; y: number; children: React.ReactNode; o?: number}> = ({x, y, children, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, perspective: '2400px', opacity: o}}>
    <div style={{position: 'absolute', left: 0, top: 0, transformStyle: 'preserve-3d', transform: 'rotateX(-24deg) rotateY(38deg)'}}>
      <div style={{position: 'absolute', left: -230, top: -230, width: 460, height: 460, transform: 'rotateX(90deg)', background: rgba(R.grey, 0.07), border: `2px solid ${rgba(R.grey, 0.35)}`, borderRadius: 10}} />
      <Axis3 len={300} tf="rotateY(-90deg)" c={R.geo} label="x" ltf="rotateY(90deg)" />
      <Axis3 len={300} tf="none" c={R.geo} label="y" />
      <Axis3 len={300} tf="rotateZ(-90deg)" c={R.geo} label="z" ltf="rotateZ(90deg)" />
      {children}
    </div>
  </div>
);

export const F08: React.FC = () => {
  const S = useS();
  const books = S.ease('5.04s', 18);
  const p1x = S.ease('8.28s', 30), p1z = S.ease('12.40s', 30);
  const b2 = S.on('17.36s') ? 1 : 0.55 + 0.45 * books;
  const p2z = S.ease('20.64s', 30), p2x = S.ease('22.48s', 30);
  const swap = S.ease('36.88s', 20);
  const Ls = 560, Rs = 1360, SY = 640;
  return (
    <>
      <H color={R.read} at="0.20s">Order matters</H>
      <Stage x={Ls} y={SY} o={books}><Book px={p1x} pz={p1z} order="xz" /></Stage>
      <Stage x={Rs} y={SY} o={books * (S.on('15.52s') ? b2 : 0.55)}><Book px={p2x} pz={p2z} order="zx" /></Stage>
      <In at="7.12s" x={Ls - 200} y={260} w={400} from="fade" out="s1"><div style={{...txt(30, 600, C.dim), textAlign: 'center', fontStyle: 'italic'}}>cover up</div></In>
      <In at="7.12s" x={Rs - 200} y={260} w={400} from="fade" out="s3"><div style={{...txt(30, 600, C.dim), textAlign: 'center', fontStyle: 'italic'}}>cover up</div></In>
      <In at="8.28s" x={Ls - 230} y={810} w={460} from="up"><div style={{...txt(30, 700, R.read, true), textAlign: 'center'}}>1. 90° about x</div></In>
      <In at="12.40s" x={Ls - 230} y={856} w={460} from="up"><div style={{...txt(30, 700, R.read, true), textAlign: 'center'}}>2. 90° about z</div></In>
      <In at="20.64s" x={Rs - 230} y={810} w={460} from="up"><div style={{...txt(30, 700, R.read, true), textAlign: 'center'}}>1. 90° about z</div></In>
      <In at="22.48s" x={Rs - 230} y={856} w={460} from="up"><div style={{...txt(30, 700, R.read, true), textAlign: 'center'}}>2. 90° about x</div></In>
      <In at="14.72s" x={Ls - 230} y={260} w={460} from="fade"><div style={{...txt(32, 700, C.text), textAlign: 'center'}}>x, then z: <span style={{color: R.geo}}>cover faces you</span></div></In>
      <In at="24.08s" x={Rs - 230} y={260} w={460} from="fade"><div style={{...txt(32, 700, C.text), textAlign: 'center'}}><span style={{color: R.read}}>spine on top</span></div></In>
      <In at="26.36s" x={Rs - 230} y={304} w={460} from="fade"><div style={{...txt(32, 700, C.text), textAlign: 'center'}}>z, then x: <span style={{color: R.geo}}>cover sideways</span></div></In>
      <In at="30.08s" x={910} y={520} w={100} from="pop"><div style={{...txt(110, 800, C.red), textAlign: 'center'}}>≠</div></In>
      {S.on('34.08s') ? (
        <div style={{position: 'absolute', left: 760, top: 920, width: 400, height: 90, opacity: S.lin('34.08s', 10)}}>
          {[['A', 0], ['B', 1]].map(([t, k]) => {
            const x0 = (k as number) * 90, x1 = (1 - (k as number)) * 90;
            const x = lerp(x0, x1, swap), y = -50 * Math.sin(Math.PI * swap) * ((k as number) ? 1 : -1);
            return <div key={t as string} style={{position: 'absolute', left: x, top: y, width: 76, height: 80, borderRadius: 10, border: `3px solid ${C.text}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44, 800, C.text, true)}}>{t}</div>;
          })}
          <div style={{position: 'absolute', left: 186, top: 6, ...txt(54, 800, C.red, true)}}>≠</div>
          <div style={{position: 'absolute', left: 240, top: 0, display: 'flex', gap: 14}}>
            {['B', 'A'].map(t => <div key={t} style={{width: 76, height: 80, borderRadius: 10, border: `3px solid ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(44, 800, C.dim, true)}}>{t}</div>)}
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-4 The 4 × 4 trick
const HX = 470, HY = 330, HC = 100, HR = 80;
export const F09: React.FC = () => {
  const S = useS();
  const fold = S.ease('s1', 14);
  const nestW = S.ease('10.48s', 30);
  const col = S.ease('s1', 14, 10);
  const fourth = S.ease('15.52s', 12), oneG = S.ease('17.28s', 10);
  const grid = S.ease('18.80s', 14), rot = S.ease('20.76s', 12), sl = S.ease('22.64s', 12);
  const zs = ['24.72s', '25.12s', '25.52s', '26.04s'].map(k => S.lin(k, 6));
  const mul = S.ease('30.16s', 14), rp = S.lin('32.88s', 8), tp = S.lin('33.52s', 8);
  const gold = S.ease('35.44s', 20);
  const res = S.ease('37.04s', 12);
  const chain = S.ease('38.96s', 14), merge = S.ease('40.56s', 20), ord = S.ease('43.52s', 12);
  const PXc = HX + 4 * HC + 28 + 50; // the point column
  const cellC = (r: number, k: number) => [HX + 14 + k * HC + HC / 2, HY + 8 + r * HR + HR / 2];
  return (
    <>
      <H color={R.geo} at="0.20s">The 4 × 4 trick</H>
      <div style={{opacity: 1 - fold}}>
        <In at="2.96s" x={140} y={260} from="left"><div style={{...txt(44, 700, R.geo, true)}}>p′ = R p <span style={{...txt(30, 600, C.dim)}}>turn: multiply</span></div></In>
        <In at="5.44s" x={140} y={330} from="left"><div style={{...txt(44, 700, C.blue, true)}}>p′ = p + t <span style={{...txt(30, 600, C.dim)}}>slide: add</span></div></In>
        <In at="6.64s" x={140} y={460} w={1780} from="left">
          <div style={{position: 'relative', height: 70, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(90deg, #000 85%, transparent 100%)'}}>
            <div style={{position: 'absolute', left: 0, top: 0, ...txt(46, 700, mix(C.text, C.red, nestW), true), opacity: 1 - nestW}}>p″ = R₂(R₁ p + t₁) + t₂</div>
            {nestW > 0 ? <div style={{position: 'absolute', left: 0, top: 0, ...txt(46, 700, C.red, true), opacity: nestW, transform: `scaleX(${0.8 + 0.2 * nestW})`, transformOrigin: 'left'}}>p⁗ = R₄(R₃(R₂(R₁ p + t₁) + t₂) + t₃) + t₄ + …</div> : null}
          </div>
        </In>
        <Cap at="10.48s" x={140} y={560} left w={900} c={C.red} s={32}>worse with every joint</Cap>
      </div>
      {/* the point column, then H */}
      {col > 0 ? (
        <div style={{position: 'absolute', left: PXc, top: HY, opacity: col}}>
          <Mat x={0} y={0} cw={HC} ch={HR} s={40} cells={[[{t: 'x'}], [{t: 'y'}], [{t: 'z'}], [{t: oneG > 0 ? '1' : '', c: R.hi, o: oneG, bg: rgba(R.hi, 0.18 * fourth)}]]} style={{clipPath: `inset(0 0 ${(1 - fourth) * (HR + 4)}px 0)`}} />
        </div>
      ) : null}
      {grid > 0 ? (
        <div style={{opacity: grid}}>
          <Mat x={HX} y={HY} cw={HC} ch={HR} s={40} cells={[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(k => {
            if (r === 3) return {t: k === 3 ? '1' : '0', c: k === 3 ? R.hi : C.dim, o: zs[k]};
            if (k === 3) return {t: '', bg: rgba(C.blue, 0.25 * sl)};
            return {t: '', bg: rgba(R.geo, 0.22 * rot)};
          }))} />
          <div style={{position: 'absolute', left: HX + 14, top: HY + 8, width: 3 * HC, height: 3 * HR, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(84, 800, R.geo, true), opacity: rot}}>R</div>
          <div style={{position: 'absolute', left: HX + 14 + 3 * HC, top: HY + 8, width: HC, height: 3 * HR, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(64, 800, C.blue, true), opacity: sl}}>t</div>
          <div style={{position: 'absolute', left: HX, width: 4 * HC + 28, top: HY + 4 * HR + 30, textAlign: 'center', opacity: S.lin('28.08s', 10)}}><span style={{...txt(56, 800, C.text, true)}}>H</span></div>
        </div>
      ) : null}
      <In at="28.08s" x={HX - 20} y={HY + 4 * HR + 110} w={4 * HC + 70} from="fade"><div style={{...txt(30, 600, C.dim), textAlign: 'center'}}>a homogeneous transformation</div></In>
      {mul > 0 ? (
        <div style={{opacity: mul}}>
          <div style={{position: 'absolute', left: PXc + HC + 50, top: HY + 2 * HR - 26, ...txt(56, 700, C.text, true)}}>=</div>
          <div style={{position: 'absolute', left: PXc + HC + 110, top: HY}}>
            <div style={{position: 'relative', width: 330, height: 4 * HR + 16}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: 14, height: 4 * HR + 16, border: `4px solid ${C.dim}`, borderRight: 'none', boxSizing: 'border-box', borderRadius: '6px 0 0 6px'}} />
              <div style={{position: 'absolute', right: 0, top: 0, width: 14, height: 4 * HR + 16, border: `4px solid ${C.dim}`, borderLeft: 'none', boxSizing: 'border-box', borderRadius: '0 6px 6px 0'}} />
              <div style={{position: 'absolute', left: 14, right: 14, top: 8, height: 3 * HR, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>
                <span style={{...txt(44, 700, R.geo, true), opacity: rp}}>R p</span><span style={{...txt(44, 700, C.blue, true), opacity: tp}}>+ t</span>
              </div>
              <div style={{position: 'absolute', left: 14, right: 14, top: 8 + 3 * HR, height: HR, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 700, R.hi, true), opacity: res}}>1</div>
            </div>
          </div>
        </div>
      ) : null}
      <Svg>
        {gold > 0 ? (() => {
          const a = [PXc + 14 + HC / 2 - 20, HY + 8 + 3.5 * HR - 10], b = cellC(1, 3);
          return <Ar x1={a[0]} y1={a[1]} x2={b[0] + 20} y2={b[1] + 40} p={gold} c={R.hi} w={5} o={1 - chain * 0.8} />;
        })() : null}
      </Svg>
      <Cap at="35.44s" x={HX + 4 * HC + 60} w={700} y={HY + 4 * HR + 160} left s={30} c={R.hi} out="38.96s">the 1 is what picks up the slide</Cap>
      {chain > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 860, width: 1920, opacity: chain}}>
          <div style={{display: 'flex', justifyContent: 'center', gap: lerp(28, 0, merge)}}>
            {[1, 2, 3, 4].map(i => <div key={i} style={{...txt(48, 800, C.text, true), padding: '4px 20px', borderRadius: 12, border: `3px solid ${rgba(R.geo, 0.8)}`, background: rgba(R.geo, 0.1), opacity: i === 1 ? 1 : 1 - merge, width: i === 1 ? undefined : lerp(80, 0, merge), overflow: 'hidden'}}>{i === 1 && merge > 0.5 ? 'H' : `H${'₁₂₃₄'[i - 1]}`}</div>)}
          </div>
          {ord > 0 ? <svg width={1920} height={60} style={{position: 'absolute', left: 0, top: 84}}><Ar x1={800} y1={30} x2={800 + 320 * ord} y2={30} c={C.dim} w={4} /></svg> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-5 Worked: turn, then slide
const W10 = {x: 560, y: 300, c: 96, r: 76};
const HV = [[0, -1, 0, 2], [1, 0, 0, 0], [0, 0, 1, 1], [0, 0, 0, 1]];
const V10 = view3(620, 790, 205, 35, 22);
const fmt = (n: number) => (n < 0 ? '−' + -n : String(n));

export const F10: React.FC = () => {
  const S = useS();
  const rotF = S.lin('2.48s', 10), slF = S.lin('4.96s', 10), botF = S.lin('8.56s', 10);
  const cornerO = S.ease('10.08s', 12), sideO = S.ease('11.68s', 12);
  const pt = S.ease('13.20s', 12), eq = S.ease('17.20s', 12);
  const row = S.on('s3') ? 2 : S.on('s2') ? 1 : 0;
  const se = S.on('s1') && !S.on('s4');
  const ans = ['19.36s', '21.04s', '22.64s'].map(k => S.ease(k, 10));
  const shift = S.ease('s4', 26);
  const sums = ['0·1 + (−1)·0 + 0·0 + 2·1', '1·1 + 0·0 + 0·0 + 0·1', '0·1 + 0·0 + 1·0 + 1·1'];
  const cells = HV.map((r, i) => r.map((v, k) => {
    const o = i === 3 ? botF : k === 3 ? slF : rotF;
    const c = i === 3 ? (k === 3 ? R.hi : C.dim) : k === 3 ? C.blue : R.geo;
    return {t: fmt(v), c, o};
  }));
  const MW = 4 * W10.c + 28;
  const PX = W10.x + MW + 30, AX = PX + W10.c + 28 + 90;
  // the 3-D replay
  const v = V10;
  const floorO = S.ease('s4', 20, 10);
  const blk = S.ease('25.68s', 14);
  const dot = S.ease('28.08s', 14);
  const sw = S.ease('30.88s', 24), li = S.ease('35.20s', 18), ca = S.ease('36.00s', 26);
  const gO = S.on('30.88s') ? 1 : 0;
  const gx = rotZ([1, 0, 0], 90 * sw), gy = rotZ([0, 1, 0], 90 * sw);
  const go: V3 = [2 * ca, 0, li];
  const tip = v.pr([2, 1, 1]), drop = v.pr([2, 1, 0]);
  return (
    <>
      <H color={R.geo} at="0.20s">Worked: turn, then slide</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${560 * shift}px, ${60 * shift}px) scale(${1 - 0.25 * shift})`, transformOrigin: `${W10.x}px ${W10.y}px`}}>
        <Mat x={W10.x} y={W10.y} cw={W10.c} ch={W10.r} s={40} cells={cells} />
        {cornerO > 0 ? <div style={{position: 'absolute', left: W10.x + 10, top: W10.y + 4, width: 3 * W10.c + 8, height: 3 * W10.r + 8, border: `4px solid ${R.geo}`, borderRadius: 10, opacity: cornerO}} /> : null}
        {sideO > 0 ? <div style={{position: 'absolute', left: W10.x + 10 + 3 * W10.c + 4, top: W10.y + 4, width: W10.c, height: 3 * W10.r + 8, border: `4px solid ${C.blue}`, borderRadius: 10, opacity: sideO}} /> : null}
        <div style={{position: 'absolute', left: W10.x, width: MW, top: W10.y + 4 * W10.r + 30, textAlign: 'center', ...txt(48, 800, C.text, true), opacity: botF}}>H</div>
        {pt > 0 ? <div style={{opacity: pt}}><Mat x={PX} y={W10.y} cw={W10.c} ch={W10.r} s={40} cells={[[{t: '1', c: R.read}], [{t: '0'}], [{t: '0'}], [{t: '1', c: R.hi}]]} /></div> : null}
        {eq > 0 ? <div style={{opacity: eq}}>
          <div style={{position: 'absolute', left: PX + W10.c + 28 + 24, top: W10.y + 2 * W10.r - 24, ...txt(52, 700, C.text, true)}}>=</div>
          <Mat x={AX} y={W10.y} cw={W10.c} ch={W10.r} s={44} cells={[0, 1, 2, 3].map(i => [i === 3 ? {t: '1', c: R.hi} : {t: ['2', '1', '1'][i], c: R.ok, o: ans[i]}])} />
        </div> : null}
        {se ? <>
          <div style={{position: 'absolute', left: W10.x - 16, top: W10.y + 8 + row * W10.r + 2, width: PX + W10.c + 28 - W10.x + 32, height: W10.r - 4, borderRadius: 8, background: rgba(R.read, 0.18), border: `3px solid ${rgba(R.read, 0.8)}`, transition: 'none'}} />
          <div style={{position: 'absolute', left: W10.x, top: W10.y + 4 * W10.r + 110, ...txt(38, 700, R.read, true)}}>row {row + 1}: {sums[row]} = {['2', '1', '1'][row]}</div>
        </> : null}
      </div>
      {floorO > 0 ? (
        <Svg>
          <g opacity={floorO}>
            {[0, 1, 2, 3].map(i => { const a = v.pr([i, 0, 0]), b = v.pr([i, 2, 0]); return <line key={'a' + i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba(R.grey, 0.25)} strokeWidth={1.5} />; })}
            {[0, 1, 2].map(i => { const a = v.pr([0, i, 0]), b = v.pr([3, i, 0]); return <line key={'b' + i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={rgba(R.grey, 0.25)} strokeWidth={1.5} />; })}
            <Frame3 v={v} len={1.2} ls={26} />
            <Benchmark x={v.pr([0, 0, 0])[0]} y={v.pr([0, 0, 0])[1] + 6} s={0.8} />
          </g>
          {blk > 0 ? <g opacity={blk}>
            <Frame3 v={v} o={[2, 0, 1]} ex={[0, 1, 0]} ey={[-1, 0, 0]} ez={[0, 0, 1]} len={1} c={R.body} ls={26} />
            {(() => { const q = v.pr([2, 0, 1]); return <L x={q[0] - 30} y={q[1] + 46} c={R.body} s={26} a="end" it>block (2, 0, 1)</L>; })()}
          </g> : null}
          {dot > 0 ? <g opacity={dot}>
            <line x1={tip[0]} y1={tip[1]} x2={drop[0]} y2={drop[1]} stroke={R.ok} strokeWidth={3} strokeDasharray="7 7" />
            <circle cx={tip[0]} cy={tip[1]} r={13} fill={R.ok} />
            <L x={Math.max(tip[0] + 22, v.pr([0, 0, 0])[0] + 30)} y={tip[1] - 18} c={R.ok} s={34} a="start" mono bg>(2, 1, 1)</L>
          </g> : null}
          {gO > 0 && ca < 1 ? <Frame3 v={v} o={go} ex={gx} ey={gy} len={1} c={R.read} op={0.85} labels={['x', 'y', 'z']} ls={24} /> : null}
        </Svg>
      ) : null}
      <Cap at="30.88s" x={100} w={800} y={930} left s={28} c={C.dim} out="35.20s">the turn swings x round to y</Cap>
      <Cap at="35.20s" x={100} w={800} y={930} left s={28} c={C.dim}>the slide lifts it 1 and carries it over by 2</Cap>
    </>
  );
};
