// Scenes for section 3: Experts
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, FONT, MONO, In, H, Svg, rgba, useS, Chip} from '../kit';
import {Illus, Fx} from '../fx';
import {Lbl, sb, sp, Frac, gc, gh, fh, wh, mh, vh, Sh, D, mk, Pm, Axes, pathF, pathXY, bell, KinkDots, KX, KY, GRID, U, WH, lerp, clamp01, DeskGlyph, ShareBar, Room, Glyph} from '../motifs';

const EQ = 36;
const interpGrid = (ys: number[], x: number) => {
  const t = (x - GRID[0]) / (GRID[1] - GRID[0]), i = Math.max(0, Math.min(GRID.length - 2, Math.floor(t)));
  return lerp(ys[i], ys[i + 1], t - i);
};

// ---------------------------------------------------------------- S3-1 Constants are not enough (a flat bar tilts into the tangent)
export const F10: React.FC = () => {
  const S = useS();
  const p1o = 1 - S.lin('s1', 12);
  const P1 = mk(160, 290, 880, 520, [-0.5, 4.5], [0, 3]);
  const f = (x: number) => 1.4 + Math.sin(x), fp = (x: number) => Math.cos(x);
  const mv = S.ease('13.92s', 26);
  const m0 = lerp(0.6, Math.PI / 2, mv);
  const tilt = S.ease('7.60s', 22) * (1 - S.ease('11.12s', 16));
  const sl = fp(m0) * tilt, half = 1.1;
  const CL = D.cl;
  const P2 = mk(160, 270, 940, 470, [-3.2, 3.2], [-0.3, 3.5]);
  const gS = mk(160, 790, 940, 120, [-3.2, 3.2], [0, 1]);
  const gate2 = (x: number, h: number) => { const p = [bell(x, -2.7, 3.24), bell(x, 2.7, 3.24)]; return p[h] / (p[0] + p[1]); };
  const rows: [number, number, number][] = [[2, CL['2'].ec, CL['2'].el], [3, CL['3'].ec, CL['3'].el], [6, CL['6'].ec, CL['6'].el], [12, CL['12'].ec, CL['12'].el]];
  return (
    <>
      <H color={C.slate}>Constants are not enough</H>
      {p1o > 0 ? <>
        <Svg style={{opacity: p1o}}>
          <Axes P={P1} xl="x" />
          <path d={pathF(P1, f)} fill="none" stroke={C.slate} strokeWidth={5} opacity={S.lin('4.16s', 12)} />
          {S.on('4.16s') ? <g opacity={S.lin('4.16s', 10, 6)}>
            <line x1={P1.X(m0 - half)} y1={P1.Y(f(m0) - sl * half)} x2={P1.X(m0 + half)} y2={P1.Y(f(m0) + sl * half)} stroke={C.text} strokeWidth={8} strokeLinecap="round" />
            <circle cx={P1.X(m0)} cy={P1.Y(f(m0))} r={11} fill={C.text} stroke={C.bg} strokeWidth={3} />
            <line x1={P1.X(m0)} y1={P1.Y(f(m0)) + 16} x2={P1.X(m0)} y2={P1.y + P1.h} stroke={C.dim} strokeWidth={2} strokeDasharray="6 7" />
            <text x={P1.X(m0)} y={P1.y + P1.h + 38} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>m</text>
          </g> : null}
        </Svg>
        <Lbl at="7.60s" x={1130} y={420} c={C.text} s={EQ + 2} mono o={p1o}>f(x) ≈ f(m) <span style={{color: S.on('11.12s') ? C.dim : C.text, opacity: S.on('11.12s') ? 0.45 : 1}}>+ f′(m)(x − m)</span></Lbl>
        <Lbl at="11.12s" x={1130} y={500} c={C.text} s={32} w={600} o={p1o}>a constant keeps only f(m)</Lbl>
        <Lbl at="13.92s" x={1130} y={556} c={C.dim} s={30} w={600} o={p1o}>good only where the function is flat</Lbl>
        <Illus x={1130} y={340} at="4.16s" />
      </> : null}
      {S.on('s1') ? <>
        <Svg style={{opacity: S.lin('s1', 12)}}>
          <Axes P={P2} xt={[-3, -2, -1, 0, 1, 2, 3]} yAxis={false} />
          {S.on('23.44s') ? KX.map((x, i) => <line key={i} x1={P2.X(x)} y1={P2.Y(KY[i])} x2={P2.X(x)} y2={P2.Y(interpGrid(CL['2'].c, x))} stroke={C.rose} strokeWidth={3} opacity={0.3 * S.lin('23.44s', 14)} />) : null}
          <KinkDots P={P2} r={6} />
          {S.on('20.16s') ? <path d={pathXY(P2, GRID, CL['2'].c)} fill="none" stroke={C.rose} strokeWidth={6} strokeDasharray="3000" strokeDashoffset={3000 * (1 - S.ease('20.16s', 26))} /> : null}
          {S.on('28.40s') ? <path d={pathXY(P2, GRID, CL['2'].l)} fill="none" stroke={C.green} strokeWidth={6} strokeDasharray="3000" strokeDashoffset={3000 * (1 - S.ease('28.40s', 26))} /> : null}
          {[0, 1].map(h => <path key={h} d={pathF(gS, v => gate2(v, h), -3.2, 3.2)} fill={rgba(U[h], 0.12)} stroke={U[h]} strokeWidth={4} />)}
          <line x1={gS.x} y1={gS.y + gS.h} x2={gS.x + gS.w} y2={gS.y + gS.h} stroke={C.slate} strokeWidth={2} />
        </Svg>
        <Lbl at="s1" d={6} x={160} y={936} c={C.dim} s={24} w={600}>two normalised units</Lbl>
        <Lbl at="20.16s" x={1200} y={290} c={C.rose} s={32} w={700}>constant per unit</Lbl>
        <Lbl at="25.84s" x={1200} y={334} c={C.rose} s={34} w={700} mono>RMSE 0.73</Lbl>
        <Lbl at="28.40s" x={1520} y={290} c={C.green} s={32} w={700}>line per unit</Lbl>
        <Lbl at="29.92s" x={1520} y={334} c={C.green} s={34} w={700} mono>RMSE 0.17</Lbl>
        {S.on('32.00s') ? <div style={{position: 'absolute', left: 1200, top: 450, width: 560, fontFamily: MONO, fontSize: 32, color: C.text}}>
          <div style={{display: 'flex', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, borderBottom: `2px solid ${C.line}`, paddingBottom: 8, opacity: S.lin('32.00s', 8)}}>
            <span style={{width: 140}}>H</span><span style={{width: 210, color: C.rose}}>constants</span><span style={{color: C.green}}>lines</span>
          </div>
          {rows.map(([h, a, b], i) => {
            const lit = h === 6 && S.on('35.64s');
            return <div key={h} style={{display: 'flex', padding: '10px 0', opacity: S.lin('32.00s', 8, 6 + i * 6), background: lit ? rgba(C.text, 0.08) : undefined, borderRadius: 8, fontWeight: lit ? 700 : 500}}>
              <span style={{width: 140, color: C.text}}>{h}</span><span style={{width: 210, color: C.rose}}>{a.toFixed(2)}</span><span style={{color: C.green}}>{b.toFixed(2)}</span>
            </div>;
          })}
        </div> : null}
      </> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-2 A mixture of experts (the network as a clinic floor plan)
export const F11: React.FC = () => {
  const S = useS();
  const RY = [252, 372, 492], RX = 830, RW = 360, RH = 100;
  const anyModel = S.on('40.16s');
  const deskLbl = S.on('36.56s') ? 'any classifier' : S.on('20.80s') ? 'gate: softmax' : 'gating network';
  // softmax floor (illustration)
  const fc = [1290, 825], half = 150;
  const angs = [90, 210, 330].map(a => (a * Math.PI) / 180);
  const walls = [30, 150, 270].map(a => (a * Math.PI) / 180);
  const cone = (i: number) => {
    const a0 = angs[i] - Math.PI / 3, a1 = angs[i] + Math.PI / 3, pts: number[][] = [fc];
    for (let k = 0; k <= 24; k++) { const a = lerp(a0, a1, k / 24); const r = half / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); pts.push([fc[0] + r * Math.cos(a), fc[1] - r * Math.sin(a)]); }
    return pts.map(p => p.join(',')).join(' ');
  };
  const BI = mk(150, 760, 700, 180, [-1.5, 3.5], [0, 1.05]);
  const ng = (x: number, h: number) => { const p = [bell(x, 0, 1), bell(x, 2, 1)]; return p[h] / (p[0] + p[1]); };
  return (
    <>
      <H color={C.slate}>A mixture of experts</H>
      <Svg>
        {S.on('3.36s') ? <rect x={100} y={232} width={1720} height={382} rx={18} fill="none" stroke={C.slate} strokeWidth={3} opacity={0.6 * S.lin('3.36s', 10)} /> : null}
        {S.on('8.88s') ? <g opacity={S.lin('8.88s', 10)}>
          <rect x={96} y={380} width={10} height={90} fill={C.bg} />
          <line x1={70} y1={425} x2={300} y2={425} stroke={WH} strokeWidth={5} />
          <polygon points="300,425 280,414 280,436" fill={WH} />
          <text x={150} y={408} fill={WH} fontFamily={MONO} fontWeight={700} fontSize={32}>x</text>
          <DeskGlyph x={318} y={380} k={1.2} />
          {[0, 1, 2].map(i => <path key={i} d={`M420,425 C600,425 640,${RY[i] + RH / 2} ${RX - 6},${RY[i] + RH / 2}`} fill="none" stroke={C.gold} strokeWidth={2.5} strokeDasharray="8 8" opacity={0.7} />)}
        </g> : null}
        {S.on('10.88s') ? <ShareBar x={300} y={500} w={340} h={50} vals={[0.6, 0.3, 0.1]} fill={S.ease('10.88s', 18)} nums={['0.6', '0.3', null]} ns={24} /> : null}
        {S.on('13.76s') ? <g opacity={S.lin('13.76s', 10)}>
          {[0, 1, 2].map(i => <line key={i} x1={RX + RW + 4} y1={RY[i] + RH / 2} x2={1336} y2={422} stroke={U[i]} strokeWidth={3} />)}
          <circle cx={1370} cy={422} r={38} fill={C.panel2} stroke={C.text} strokeWidth={3} />
          <text x={1370} y={436} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={40}>Σ</text>
        </g> : null}
        {/* left inset: the two bells, normalised (callback) */}
        {S.on('16.24s') ? <g opacity={S.lin('16.24s', 12)}>
          <line x1={BI.x} y1={BI.y + BI.h} x2={BI.x + BI.w} y2={BI.y + BI.h} stroke={C.slate} strokeWidth={2.5} />
          {[0, 1].map(h => <path key={'b' + h} d={pathF(BI, v => bell(v, 2 * h, 1))} fill="none" stroke={U[h]} strokeWidth={2.5} strokeDasharray="6 7" opacity={0.6} />)}
          {[0, 1].map(h => <path key={'g' + h} d={pathF(BI, v => ng(v, h))} fill="none" stroke={U[h]} strokeWidth={5} />)}
          {[0, 2].map(m => <text key={m} x={BI.X(m)} y={BI.y + BI.h + 32} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={24}>{m}</text>)}
        </g> : null}
        {/* right inset: the softmax floor (illustration) */}
        {S.on('20.80s') ? <g opacity={S.lin('20.80s', 12)}>
          {S.on('27.36s') ? [0, 1, 2].map(i => <polygon key={i} points={cone(i)} fill={rgba(U[i], 0.22 * S.lin('27.36s', 14))} />) : null}
          <rect x={fc[0] - half} y={fc[1] - half} width={2 * half} height={2 * half} fill="none" stroke={C.slate} strokeWidth={3} />
          {S.on('31.20s') ? walls.map((a, i) => { const r = half / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) * S.ease('31.20s', 14); return <line key={i} x1={fc[0]} y1={fc[1]} x2={fc[0] + r * Math.cos(a)} y2={fc[1] - r * Math.sin(a)} stroke={C.text} strokeWidth={5} />; }) : null}
          {angs.map((a, i) => <g key={i}>
            <line x1={fc[0]} y1={fc[1]} x2={fc[0] + 92 * Math.cos(a)} y2={fc[1] - 92 * Math.sin(a)} stroke={C.gold} strokeWidth={5} />
            <polygon points="0,0 -18,-9 -18,9" transform={`translate(${fc[0] + 100 * Math.cos(a)},${fc[1] - 100 * Math.sin(a)}) rotate(${-a * 180 / Math.PI})`} fill={C.gold} />
          </g>)}
          {S.on('29.36s') ? <g opacity={S.lin('29.36s', 8)}>
            <circle cx={fc[0]} cy={fc[1] - 112} r={11} fill={C.text} />
            <line x1={fc[0] - 18} y1={fc[1] - 130} x2={fc[0] + 18} y2={fc[1] - 94} stroke={C.rose} strokeWidth={5} opacity={S.lin('29.36s', 6, 8)} />
          </g> : null}
        </g> : null}
      </Svg>
      {[0, 1, 2].map(i => (
        <In key={i} at="3.36s" d={i * 3} x={RX} y={RY[i]} w={RW} h={RH}>
          <Room x={0} y={0} w={RW} h={RH} c={U[i]} name={`expert ${i + 1}`} ns={22}>
            {S.on('7.04s') ? (anyModel ? <span style={{fontFamily: FONT, fontSize: 28, color: U[i], opacity: S.lin('40.16s', 8)}}>any model</span>
              : <span style={{display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin('7.04s', 8)}}><Glyph kind="line" c={U[i]} w={70} /><span style={{fontSize: 28, color: C.text}}>{sb('w', i + 1)} = {sb('v', i + 1)}<sup style={{fontSize: '0.64em'}}>T</sup>x</span></span>) : null}
          </Room>
        </In>
      ))}
      <Lbl at="8.88s" x={300} y={566} c={C.gold} s={26} w={700}>{deskLbl}</Lbl>
      <Illus x={540} y={570} at="10.88s" t="for example" />
      <Lbl at="13.76s" x={1430} y={398} c={C.text} s={EQ} mono>y = {Sh} {wh} {gc(gh)}</Lbl>
      <Lbl at="16.24s" x={150} y={650} c={C.text} s={28} w={700}>normalised bells: centers 0 and 2</Lbl>
      <Lbl at="16.24s" d={10} x={150} y={690} c={C.dim} s={26} w={600}>looks at distances to centers</Lbl>
      <Lbl at="20.80s" x={1470} y={650} c={C.text} s={30} mono>{gc(gh)} = <Frac n={<>exp({sb('m', 'h')}<sup style={{fontSize: '0.64em'}}>T</sup>x)</>} d={<>{sb('Σ', 'l')} exp({sb('m', 'l')}<sup style={{fontSize: '0.64em'}}>T</sup>x)</>} /></Lbl>
      <Lbl at="29.36s" x={1470} y={790} c={C.rose} s={28} w={700}>{sb('m', 'h')}: not a center</Lbl>
      <Lbl at="31.20s" x={1470} y={836} c={C.text} s={28} w={600} width={340}>hyperplanes split the input space</Lbl>
      <Illus x={1000} y={660} at="20.80s" />
    </>
  );
};

// ---------------------------------------------------------------- S3-3 Cooperate or compete (exposure: the gate's gain)
const STRIP_H = 46;
const Strip: React.FC<{P: Pm; g: number[]; x0?: number; y: number}> = ({P, g, x0 = 0, y}) => {
  const cw = P.w / (GRID.length - 1);
  return (
    <g>
      {GRID.map((x, i) => {
        const v = Math.abs(2 * g[i] - 1);
        return <rect key={i} x={P.X(x) - cw / 2 - x0} y={y} width={cw + 0.8} height={STRIP_H} fill={C.gold} opacity={v} />;
      })}
    </g>
  );
};
export const F12: React.FC = () => {
  const S = useS();
  const E = D.moe;
  const PL = mk(130, 290, 780, 300, [-3.2, 3.2], [-0.5, 3.5]);
  const PR = mk(1010, 290, 780, 300, [-3.2, 3.2], [-0.5, 3.5]);
  const SY = 760;
  const panel = (P: Pm, e: any, k: string) => {
    const keep = (ys: number[]) => GRID.map((x, i) => [x, ys[i]] as [number, number]).filter(q => q[1] > -0.5 && q[1] < 3.5);
    const seg = (ys: number[]) => { const q = keep(ys); return pathXY(P, q.map(a => a[0]), q.map(a => a[1])); };
    return <g>
      <Axes P={P} yAxis={false} />
      <KinkDots P={P} r={5} o={0.75} />
      {S.on('20.56s') ? <g opacity={S.lin('20.56s', 12)}>
        <path d={seg(e.e1)} fill="none" stroke={U[0]} strokeWidth={4} strokeDasharray="12 9" />
        <path d={seg(e.e2)} fill="none" stroke={U[1]} strokeWidth={4} strokeDasharray="12 9" />
      </g> : null}
      {S.on('20.56s', 14) ? <path d={pathXY(P, GRID, e.y)} fill="none" stroke={C.green} strokeWidth={6} strokeDasharray="3000" strokeDashoffset={3000 * (1 - S.ease('20.56s', 22, 14))} /> : null}
      {S.on('25.60s') ? <g opacity={S.lin('25.60s', 12)}>
        <Strip P={P} g={e.g} y={SY} />
        <rect x={P.x - 2} y={SY - 2} width={P.w + 4} height={STRIP_H + 4} rx={4} fill="none" stroke={C.gold} strokeWidth={3} />
      </g> : null}
    </g>;
    void k;
  };
  // exposure copy: slides from the left strip to under the right one, brightens, lands, fades
  const slideIn = S.ease('28.80s', 14);
  const stops = 1.7 * S.ease('28.80s', 54, 14);
  const land = S.ease('31.60s', 26);
  const copyO = 1 - S.lin('32.60s', 28);
  const inWin = S.on('28.80s') && !S.on('33.56s');
  const cx = lerp(PL.x, PR.x, slideIn), cy = lerp(SY + 64, SY, land);
  return (
    <>
      <H color={C.slate}>Cooperate or compete</H>
      <Lbl at={0} x={130} y={232} c={C.text} s={32} w={800}>cooperative</Lbl>
      <Lbl at={0} x={1010} y={232} c={C.text} s={32} w={800}>competitive</Lbl>
      <Svg>
        {panel(PL, E.coop, 'c')}
        {panel(PR, E.comp, 'k')}
        {S.on('33.56s') ? <g opacity={S.lin('33.56s', 8)}>
          <line x1={PR.X(-0.0)} y1={SY - 14} x2={PR.X(-0.0)} y2={SY + STRIP_H + 14} stroke={C.gold} strokeWidth={4} />
        </g> : null}
        {S.on('36.51s') ? (() => {
          const [a, b] = E.coop.band, y = SY + STRIP_H + 20;
          return <g opacity={S.lin('36.51s', 10)} stroke={C.text} strokeWidth={3}>
            <line x1={PL.X(a)} y1={y} x2={PL.X(b)} y2={y} /><line x1={PL.X(a)} y1={y - 10} x2={PL.X(a)} y2={y + 6} /><line x1={PL.X(b)} y1={y - 10} x2={PL.X(b)} y2={y + 6} />
          </g>;
        })() : null}
      </Svg>
      {S.on('28.80s') && copyO > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: copyO}}>
          <Fx x={cx - 10} y={cy - 10} w={PL.w + 20} h={STRIP_H + 20} effects={inWin ? [exposure({stops: Math.min(5, Math.max(-5, stops))})] : []}>
            <svg width={PL.w + 20} height={STRIP_H + 20} style={{position: 'absolute', left: 0, top: 0}}>
              <g transform={`translate(${10 - PL.x + PL.x},10)`}><Strip P={{...PL, X: (v: number) => PL.X(v) - PL.x}} g={E.coop.g} y={0} /></g>
            </svg>
          </Fx>
        </div>
      ) : null}
      <Lbl at="2.96s" x={130} y={616} c={C.text} s={28} mono>Δ{vh} ∝ (r − y) {gc(gh)} x</Lbl>
      <Lbl at="2.96s" d={6} x={130} y={660} c={C.text} s={28} mono>Δ{mh} ∝ (r − y)({wh} − y) {gc(gh)} x</Lbl>
      <Lbl at="12.56s" x={1010} y={616} c={C.text} s={28} mono>Δ{vh} ∝ (r − {wh}) {fh} x</Lbl>
      <Lbl at="12.56s" d={6} x={1010} y={660} c={C.text} s={28} mono>Δ{mh} ∝ ({fh} − {gc(gh)}) x</Lbl>
      <Lbl at="23.60s" x={140} y={290} c={C.green} s={30} w={700} mono>RMSE 0.078</Lbl>
      <Lbl at="23.60s" x={1020} y={290} c={C.green} s={30} w={700} mono>RMSE 0.073</Lbl>
      <Lbl at="25.60s" x={130} y={716} c={C.dim} s={24} w={600}>gate {sb('g', 1)}(x): dark where it blends</Lbl>
      <Lbl at="25.60s" x={1010} y={716} c={C.dim} s={24} w={600}>gate {sb('g', 1)}(x): dark where it blends</Lbl>
      <Lbl at="28.80s" x={1010} y={884} c={C.gold} s={30} w={700}>gate weights ×3.3 (1.31 ⇒ 4.32)</Lbl>
      {S.on('28.80s') && !S.on('33.56s') ? <Illus x={1520} y={890} t="illustration" /> : null}
      <Lbl at="36.51s" x={PL.X((D.moe.coop.band[0] + D.moe.coop.band[1]) / 2)} y={SY + STRIP_H + 34} c={C.text} s={26} w={600} center width={500}>0.1 &lt; g &lt; 0.9: about 1.7 wide</Lbl>
      <Lbl at="38.88s" x={130} y={930} c={C.text} s={30} w={700}>smoother: suits regression</Lbl>
      <Lbl at="43.20s" x={1010} y={936} c={C.text} s={30} w={700}>faster, more decisive splits</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S3-4 Experts for classes (cut, stack, stretch)
const Y1 = [0.9, 0.06, 0.04], Y2 = [0.2, 0.5, 0.3];
export const F13: React.FC = () => {
  const S = useS();
  const g = [0.5, 0.5];
  const fv = [0.45 / 0.55, 0.10 / 0.55];
  const step = S.ease('40.00s', 26);
  const y1 = Y1.map((v, i) => v + 0.6 * fv[0] * step * ((i === 0 ? 1 : 0) - v));
  const y2 = Y2.map((v, i) => v + 0.6 * fv[1] * step * ((i === 0 ? 1 : 0) - v));
  const cards = [{x: 120, y: 250, ys: y1, c: U[0], n: 'expert 1'}, {x: 120, y: 610, ys: y2, c: U[1], n: 'expert 2'}];
  const CW = 460, CH = 330, BW = 74, BG = 46, MAXH = 190;
  const bx = (cx: number, i: number) => cx + 70 + i * (BW + BG);
  const base = (cy: number) => cy + CH - 50;
  const cut = S.ease('30.08s', 22), str = S.ease('31.76s', 20);
  const SBX = 1150, SBW = 620, SBY = 520;
  const out = Y1.map((v, i) => 0.5 * v + 0.5 * Y2[i]);
  const chart = (cx: number, cy: number, ys: number[], c: string, opts: {skip0?: boolean; outline?: boolean} = {}) => ys.map((v, i) => {
    if (opts.skip0 && i === 0) return null;
    const h = v * MAXH;
    return <g key={i}>
      {opts.outline ? <rect x={bx(cx, i)} y={base(cy) - h} width={BW} height={Math.max(0, h)} fill="none" stroke={WH} strokeWidth={3} strokeDasharray={h > 0 ? undefined : undefined} />
        : <rect x={bx(cx, i)} y={base(cy) - h} width={BW} height={h} rx={4} fill={rgba(c, 0.85)} />}
      <text x={bx(cx, i) + BW / 2} y={base(cy) + 32} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>{i + 1}</text>
    </g>;
  });
  return (
    <>
      <H color={C.slate}>Experts for classes</H>
      {cards.map((cd, k) => (
        <In key={k} at="4.16s" d={k * 4} x={cd.x} y={cd.y} w={CW} h={CH}>
          <Room x={0} y={0} w={CW} h={CH} c={cd.c} name={cd.n} />
          {S.on('8.00s') ? <div style={{position: 'absolute', right: 14, top: 44, opacity: S.lin('8.00s', 8)}}><Chip color={C.slate} size={22}>softmax</Chip></div> : null}
        </In>
      ))}
      {S.on('11.20s') ? <div style={{position: 'absolute', left: 640, top: 250, width: CW, height: CH, borderRadius: 16, border: `2.5px solid ${C.slate}`, background: C.panel, opacity: S.lin('11.20s', 10)}}>
        <div style={{padding: '6px 16px', fontFamily: MONO, fontSize: 26, color: C.text, fontWeight: 700}}>{sb('y', 'i')} = {Sh} {gc(gh)} {sb('y', 'ih')}</div>
      </div> : null}
      {S.on('38.80s') ? <div style={{position: 'absolute', left: 640, top: 610, width: CW, height: CH, borderRadius: 16, border: `2.5px solid ${WH}`, background: C.panel, opacity: S.lin('38.80s', 10)}}>
        <div style={{padding: '6px 16px', fontFamily: FONT, fontSize: 26, color: WH, fontWeight: 700}}>one-hot target</div>
      </div> : null}
      <Svg>
        {S.on('4.16s') ? cards.map((cd, k) => <g key={k} opacity={S.lin('4.16s', 10, k * 4)}>{chart(cd.x, cd.y, cd.ys, cd.c)}</g>) : null}
        {S.on('11.20s') ? <g opacity={S.lin('11.20s', 10)}>{chart(640, 250, out, C.slate)}</g> : null}
        {S.on('38.80s') ? <g opacity={S.lin('38.80s', 10)}>{chart(640, 610, [1, 0, 0], WH, {outline: true})}</g> : null}
        {S.on('20.80s') ? cards.map((cd, k) => <rect key={'o' + k} x={bx(cd.x, 0) - 7} y={base(cd.y) - cd.ys[0] * MAXH - 7} width={BW + 14} height={cd.ys[0] * MAXH + 14} rx={6} fill="none" stroke={WH} strokeWidth={3.5} opacity={S.lin('20.80s', 8)} />) : null}
        {S.on('23.76s') ? <ShareBar x={SBX} y={300} w={SBW} h={56} vals={g} nums={['0.5', '0.5']} o={S.lin('23.76s', 10)} /> : null}
        {/* cut, stack, stretch */}
        {S.on('30.08s') ? cards.map((cd, k) => {
          const v = [0.9, 0.2][k] * g[k];
          const off = k === 0 ? 0 : 0.45;
          const tw = lerp(v * SBW, fv[k] * SBW, str), tx = SBX + lerp(off * SBW, k === 0 ? 0 : fv[0] * SBW, str);
          const x = lerp(bx(cd.x, 0), tx, cut), w = lerp(BW, tw, cut);
          const h = lerp(v * MAXH, 56, cut), y = lerp(base(cd.y) - v * MAXH, SBY, cut);
          return <rect key={'c' + k} x={x} y={y} width={w} height={h} fill={rgba(cd.c, 0.9)} stroke={C.bg} strokeWidth={2} />;
        }) : null}
        {S.on('31.76s') ? <rect x={SBX} y={SBY} width={SBW} height={56} rx={10} fill="none" stroke={C.gold} strokeWidth={3.5} strokeDasharray="14 9" opacity={S.lin('31.76s', 10)} /> : null}
        {S.on('31.76s', 18) ? <g opacity={S.lin('31.76s', 8, 18)}>
          <text x={SBX + fv[0] * SBW / 2} y={SBY + 38} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={26}>0.82</text>
          <text x={SBX + fv[0] * SBW + fv[1] * SBW / 2} y={SBY + 38} textAnchor="middle" fill={C.bg} fontFamily={MONO} fontWeight={700} fontSize={26}>0.18</text>
        </g> : null}
      </Svg>
      {cards.map((cd, k) => <Lbl key={k} at={k ? '28.40s' : '26.88s'} x={bx(cd.x, 0) + BW + 14} y={base(cd.y) - [0.9, 0.2][k] * MAXH - 6} c={WH} s={26} w={700} mono out="30.08s">{['0.9', '0.2'][k]}</Lbl>)}
      <Lbl at="20.80s" x={1150} y={380} c={WH} s={24} w={600}>white outline: the true class</Lbl>
      <Lbl at="23.76s" x={SBX} y={256} c={C.gold} s={26} w={700}>g: trusted equally</Lbl>
      <Lbl at="30.08s" x={SBX} y={470} c={C.dim} s={26} w={600} out="31.76s">0.5 × 0.9 = 0.45 · 0.5 × 0.2 = 0.10</Lbl>
      <Lbl at="31.76s" x={SBX} y={470} c={C.gold} s={26} w={700}>f: after seeing the label</Lbl>
      <Lbl at="31.76s" d={10} x={SBX} y={600} c={C.text} s={EQ} mono>{fh} ∝ {gc(gh)} {sb('y', 'ch')}</Lbl>
      <Lbl at="42.64s" x={SBX} y={760} c={C.text} s={30} mono>Δ{sb('v', 'ih')} = η ({sb('r', 'i')} − {sb('y', 'ih')}) {fh} x</Lbl>
      <Lbl at="42.64s" d={6} x={SBX} y={820} c={C.text} s={30} mono>Δ{mh} = η ({fh} − {gc(gh)}) x</Lbl>
      <Illus x={SBX} y={890} at="4.16s" t="illustration: three classes" />
    </>
  );
};

// ---------------------------------------------------------------- S3-5 A model per question (radial-progressive-pixelate)
export const F14: React.FC = () => {
  const S = useS();
  const L = D.local as {q: number; idx: number[]; lo: number; hi: number; slope: number; icpt: number; pred: number};
  const P = mk(150, 270, 1160, 600, [-3.2, 3.2], [-0.3, 3.5]);
  const FX = {x: 120, y: 240, w: 1230, h: 700};
  const called = (i: number) => { const r = L.idx.indexOf(i); return r < 0 ? -1 : r; };
  const callP = (r: number) => S.on('7.56s', r * 2.4);
  const ghost = S.on('13.16s') && !S.on('14.28s');
  const lineO = S.on('13.16s') ? (ghost ? 1 - 0.65 * S.lin('13.16s', 10) : 0.35 + 0.65 * S.lin('14.28s', 10)) : 1;
  const pulse = S.on('24.08s') ? Math.sin(Math.PI * clamp01((S.f - S.at('24.08s')) / 20)) : 0;
  // pixelate window: s1 .. "cost"
  const a0 = S.at('s1'), a1 = S.at('18.80s'), b0 = S.at('22.30s'), b1 = S.at('23.28s');
  const inWin = S.f >= a0 && S.f < b1;
  const amt = inWin ? Math.min(clamp01((S.f - a0) / Math.max(1, a1 - a0)), 1 - clamp01((S.f - b0) / Math.max(1, b1 - b0))) : 0;
  const qx = P.X(L.q) - FX.x, qy = P.Y(L.pred) - FX.y;
  const effects = inWin ? [radialProgressivePixelate({center: [qx / FX.w, qy / FX.h], width: 1.7, height: 1.7 * FX.w / FX.h, start: 0.1, startBlockSize: 1, endBlockSize: Math.max(1, 1 + 39 * amt)})] : [];
  const plot = (
    <svg width={FX.w} height={FX.h} viewBox={`${FX.x} ${FX.y} ${FX.w} ${FX.h}`} style={{position: 'absolute', left: 0, top: 0}}>
      <Axes P={P} xt={[-3, -2, -1, 0, 1, 2, 3]} yAxis={false} />
      {KX.map((x, i) => {
        const r = called(i), on = r >= 0 && callP(r);
        return <circle key={i} cx={P.X(x)} cy={P.Y(KY[i])} r={7 * (1 + 0.6 * pulse)} fill={on ? C.green : C.slate} opacity={on ? 1 : 0.75} />;
      })}
      {S.on('7.56s') ? L.idx.map((i, r) => callP(r) && !S.on('8.96s') ? <line key={'h' + i} x1={P.X(L.q)} y1={P.y + P.h} x2={P.X(KX[i])} y2={P.Y(KY[i])} stroke={C.green} strokeWidth={1.5} opacity={0.6} /> : null) : null}
      {S.on('8.96s') ? (() => {
        const xa = L.lo - 0.2, xb = L.hi + 0.2, p = S.ease('8.96s', 16);
        return <line x1={P.X(xa)} y1={P.Y(L.icpt + L.slope * xa)} x2={P.X(lerp(xa, xb, p))} y2={P.Y(L.icpt + L.slope * lerp(xa, xb, p))} stroke={C.green} strokeWidth={7} strokeLinecap="round" opacity={lineO} strokeDasharray={ghost ? '14 10' : undefined} />;
      })() : null}
      {S.on('5.28s') ? <g opacity={S.lin('5.28s', 8)}>
        <line x1={P.X(L.q)} y1={P.y + P.h - 26} x2={P.X(L.q)} y2={P.y + P.h} stroke={WH} strokeWidth={5} />
        <circle cx={P.X(L.q)} cy={P.y + P.h - 34} r={11} fill={WH} />
      </g> : null}
      {S.on('12.00s') ? <g opacity={S.lin('12.00s', 8) * (ghost ? 0.5 : 1)}>
        <circle cx={P.X(L.q)} cy={P.Y(L.pred)} r={13} fill={C.bg} stroke={C.green} strokeWidth={5} />
      </g> : null}
      {S.on('25.92s') ? <g opacity={S.lin('25.92s', 8)}>
        <line x1={P.X(-1.5)} y1={P.y + P.h - 26} x2={P.X(-1.5)} y2={P.y + P.h} stroke={WH} strokeWidth={5} />
        <circle cx={P.X(-1.5)} cy={P.y + P.h - 34} r={11} fill={WH} />
      </g> : null}
    </svg>
  );
  return (
    <>
      <H color={C.slate}>A model per question</H>
      <Fx x={FX.x} y={FX.y} w={FX.w} h={FX.h} effects={effects}>{plot}</Fx>
      <Lbl at="3.76s" x={1400} y={290} c={C.dim} s={30} w={700}>nothing trained</Lbl>
      <Lbl at="5.28s" x={P.X(L.q) - 60} y={P.y + P.h + 70} c={WH} s={26} w={700} mono>x = 1.6</Lbl>
      <Lbl at="12.00s" x={1400} y={350} c={C.green} s={30} w={700} mono>prediction 1.76</Lbl>
      <Lbl at="13.16s" x={1400} y={400} c={C.dim} s={30} w={700} out="14.28s">discarded</Lbl>
      <Lbl at="14.28s" x={1400} y={400} c={C.text} s={30} w={700}>k = 15, a line</Lbl>
      <Lbl at="14.28s" d={6} x={1400} y={446} c={C.dim} s={26} w={600} mono>x from 1.31 to 1.93</Lbl>
      <Lbl at="20.88s" x={1400} y={540} c={C.text} s={30} w={700} width={420}>fitted exactly where it's needed</Lbl>
      <Lbl at="24.08s" x={1400} y={660} c={C.text} s={30} w={700}>keep all the data</Lbl>
      <Lbl at="25.92s" x={1400} y={720} c={C.text} s={30} w={700} width={420}>a new model for every query</Lbl>
      <Lbl at="25.92s" x={P.X(-1.5) - 70} y={P.y + P.h + 70} c={WH} s={26} w={700} mono>x = −1.5</Lbl>
      <Illus x={1400} y={820} at="25.92s" t="for example" />
    </>
  );
};
