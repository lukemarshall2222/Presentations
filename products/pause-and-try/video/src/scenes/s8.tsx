// Scenes for section 8: Problem 8, loops with no answer
import React from 'react';
import {radialProgressiveBlur} from '@remotion/effects/radial-progressive-blur';
import {C, FONT, MONO, rgba, useS, Ring} from '../kit';
import {Fx} from '../fx';
import {QCard, Strip, RuleMini, Plain, Note, Verdict, txt, useP, useFade, mo, paint, Pop, lerp, Cross} from '../motifs';

type K = string | number;

/** Points of a zigzag between (x1, y) and (x2, y), n strokes, amplitude a, blended from a straight line by p. */
const zig = (x1: number, x2: number, y: number, n: number, a: number, p: number) =>
  Array.from({length: n + 1}, (_, i) => [x1 + ((x2 - x1) * i) / n, y + (i === 0 || i === n ? 0 : (i % 2 ? -a : a)) * p]);
const head = (x: number, y: number, ang: number, c: string, s = 12) => (
  <polygon points={`0,0 ${-s * 1.5},${-s * 0.7} ${-s * 1.5},${s * 0.7}`} fill={c} transform={`translate(${x},${y}) rotate(${ang})`} />
);

// ---------------------------------------------------------------- F19 Q: loops with no answer
const NFBox: React.FC<{x: number; y: number; crossed?: number}> = ({x, y, crossed = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 250, height: 68, borderRadius: 12, border: `2.5px dashed ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 600, C.dim)}}>
    normal form
    {crossed > 0 ? <svg width={250} height={68} style={{position: 'absolute', left: 0, top: 0}}><line x1={10} y1={58} x2={10 + 230 * crossed} y2={58 - 48 * crossed} stroke={C.red} strokeWidth={5} strokeLinecap="round" /></svg> : null}
  </div>
);
export const F19: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const bend = P('8.64s', 20);
  const L1 = 300, L2 = 470, AX1 = 330, AX2 = 640;
  const pts = zig(AX1, AX2, L2 + 34, 6, 24, bend);
  return (
    <>
      <QCard k={8} h={640}>
        <div style={{position: 'absolute', left: 40, top: 84, ...txt(34, 600, C.text)}}>These two terms never reduce to a normal form. Prove something stronger.</div>
        <Pop x={40} y={160} at="1.52s"><span style={{...txt(42, 600, C.text, true), whiteSpace: 'pre'}}>{paint('Ω := (λx. xx)(λx. xx)')}</span></Pop>
        <Pop x={760} y={160} at="1.52s" d={5}><span style={{...txt(42, 600, C.text, true), whiteSpace: 'pre'}}>ΔΔ<span style={{...txt(30, 500, C.dim)}}>   with  </span>{paint('Δ := λx. xxx')}</span></Pop>
        {/* line 1: reduces to a normal form, crossed, given */}
        {S.on('3.28s') ? (
          <div style={{opacity: S.lin('3.28s', 10)}}>
            <div style={{position: 'absolute', left: 40, top: L1 + 8, ...txt(40, 600, C.text, true)}}>Ω, ΔΔ</div>
            <svg width={1420} height={700} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <line x1={AX1} y1={L1 + 34} x2={AX2 - 14} y2={L1 + 34} stroke={C.text} strokeWidth={4} />
              {head(AX2, L1 + 34, 0, C.text)}
              <text x={(AX1 + AX2) / 2} y={L1 + 14} fill={C.text} fontFamily={MONO} fontSize={32} textAnchor="middle">↠β</text>
            </svg>
            <NFBox x={AX2 + 20} y={L1} crossed={S.ease('3.28s', 14, 8)} />
            <div style={{position: 'absolute', left: AX2 + 300, top: L1 + 12}}><span style={{padding: '4px 14px', borderRadius: 10, border: `2px solid ${C.slate}`, ...txt(28, 700, C.slate)}}>given</span></div>
          </div>
        ) : null}
        {/* line 2: not even β-equal: an arrow that learns to go backwards */}
        {S.on('6.32s') ? (
          <div style={{opacity: S.lin('6.32s', 10), transform: `translateY(${(1 - S.ease('6.32s', 14)) * 30}px)`}}>
            <div style={{position: 'absolute', left: 40, top: L2 + 8, ...txt(40, 600, C.text, true)}}>Ω, ΔΔ</div>
            <svg width={1420} height={700} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <polyline points={pts.map(p => p.join(',')).join(' ')} fill="none" stroke={bend > 0 ? C.amber : C.text} strokeWidth={4} strokeLinejoin="round" />
              {bend > 0.5 ? pts.slice(1).map((p, i) => {
                const q = pts[i];
                const fwd = i % 2 === 0;
                const [hx, hy] = fwd ? p : q;
                const ang = Math.atan2(fwd ? p[1] - q[1] : q[1] - p[1], fwd ? p[0] - q[0] : q[0] - p[0]) * 180 / Math.PI;
                return <g key={i} opacity={(bend - 0.5) * 2}>{head(hx, hy, ang, C.amber, 9)}</g>;
              }) : head(AX2, L2 + 34, 0, C.text)}
              <text x={(AX1 + AX2) / 2} y={L2 - 8} fill={bend > 0 ? C.amber : C.text} fontFamily={MONO} fontSize={32} textAnchor="middle">{bend > 0.5 ? '=β' : '↠β'}</text>
            </svg>
            <NFBox x={AX2 + 20} y={L2} />
            <div style={{position: 'absolute', left: AX2 + 300, top: L2 + 12, opacity: S.on('8.64s') ? S.lin('8.64s', 10, 10) : 0}}><span style={{padding: '4px 14px', borderRadius: 10, border: `2px solid ${C.amber}`, background: rgba(C.amber, 0.12), ...txt(28, 700, C.amber)}}>prove this</span></div>
            <div style={{position: 'absolute', left: 40, top: L2 + 96, ...txt(30, 600, C.text), opacity: S.on('8.64s') ? S.lin('8.64s', 10, 10) : 0}}>not even β-equal to one: steps may go forwards and backwards</div>
          </div>
        ) : null}
      </QCard>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F20 W: the bridge
export const F20: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const MX = 640, NX = 1340, TY = 360;
  const L0x = 990, L0y = 760;
  const back = P('2.24s', 10), fwd = P('3.52s', 10);
  const run = P('cr', 26);
  const meet = P('6.16s', 10);
  const merge = P('9.48s', 22);
  const Lx = lerp(L0x, NX, merge), Ly = lerp(L0y, TY, merge);
  const blurUp = P('6.16s', 24), blurDown = P('11.0s', 28);
  const blur = blurUp * (1 - blurDown);
  const straight = P('16.40s', 18);
  const pts = zig(MX + 50, NX - 50, TY, 8, 50, 1 - straight);
  const W = 1420, H = 680, FX = 400, FY = 220;
  const nfTag = fade('nf');
  return (
    <>
      <Strip k={8}>If {mo('M =β N', C.text)} and N is a normal form, then {mo('M ↠β N', C.text)}</Strip>
      <RuleMini glow={[{row: 4, at: 'cr', dur: 50}, {row: 4, at: 'nf', dur: 50}]} />
      <Fx x={FX} y={FY} w={W} h={H} effects={blur > 0.01 ? [radialProgressiveBlur({center: [(Lx - FX) / W, (Ly - FY) / H], width: 1.1, height: 1.6, start: 0.12, startBlur: 0, endBlur: 22 * blur})] : []}>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          <g transform={`translate(${-FX} ${-FY})`}>
            {/* the zigzag: backward strokes and forward strokes */}
            {pts.slice(1).map((p, i) => {
              const q = pts[i];
              const isFwd = i % 2 === 0;
              const lit = straight > 0 ? 1 : isFwd ? fwd : back;
              const col = straight > 0 ? C.green : lit > 0 ? (isFwd ? C.amber : C.pink) : C.dim;
              const [hx, hy] = isFwd ? p : q;
              const ang = Math.atan2(isFwd ? p[1] - q[1] : q[1] - p[1], isFwd ? p[0] - q[0] : q[0] - p[0]) * 180 / Math.PI;
              return (
                <g key={i}>
                  <line x1={q[0]} y1={q[1]} x2={p[0]} y2={p[1]} stroke={col} strokeWidth={4 + 2 * lit} strokeLinecap="round" />
                  {straight < 0.5 ? head(hx, hy, ang, col, 10) : null}
                </g>
              );
            })}
            {straight > 0.5 ? head(NX - 50, TY, 0, C.green, 13) : null}
            {/* reduction arrows from M and from N down to L */}
            {run > 0 ? (
              <>
                <path d={`M${MX} ${TY + 50} Q${lerp(MX + 40, (MX + NX) / 2, merge)} ${L0y + 40 + 120 * merge} ${lerp(MX, Lx - 30 * (1 - merge), run)} ${lerp(TY + 50, Ly + 50 * merge, run)}`} fill="none" stroke={C.amber} strokeWidth={5} opacity={1 - straight} />
                {merge < 0.9 ? <path d={`M${NX} ${TY + 50} L${lerp(NX, Lx + 30, run)} ${lerp(TY + 50, Ly, run)}`} fill="none" stroke={C.amber} strokeWidth={5} opacity={1 - merge} /> : null}
              </>
            ) : null}
            <text x={MX} y={TY + 16} fill={C.text} fontFamily={MONO} fontSize={60} fontWeight={600} textAnchor="middle">M</text>
            <text x={NX} y={TY + 16} fill={C.text} fontFamily={MONO} fontSize={60} fontWeight={600} textAnchor="middle">N</text>
          </g>
        </svg>
      </Fx>
      {/* crisp labels, outside the blur */}
      <Note x={(MX + NX) / 2 - 100} y={TY - 120} at={0} out="16.40s" s={34} c={C.text}>{mo('M =β N', C.text)}</Note>
      <Note x={(MX + NX) / 2 - 100} y={TY - 120} at="16.40s" s={34} c={C.green}>{mo('M ↠β N', C.green)}</Note>
      <Note x={MX - 160} y={TY + 110} at="2.24s" out="cr" s={26} c={C.pink}>backwards</Note>
      <Note x={NX + 60} y={TY + 110} at="3.52s" out="cr" s={26} c={C.amber}>forwards</Note>
      {meet > 0 && merge < 1 ? <div style={{position: 'absolute', left: Lx - 16, top: Ly - 16, width: 32, height: 32, borderRadius: 16, background: C.green, opacity: meet, boxShadow: `0 0 24px ${rgba(C.green, 0.6)}`}} /> : null}
      {meet > 0 ? <div style={{position: 'absolute', left: Lx + 26, top: Ly - 22, opacity: meet * (1 - merge), ...txt(40, 700, C.green, true)}}>L</div> : null}
      <Note x={L0x - 130} y={L0y + 40} at="6.16s" out="9.48s" s={28} c={C.text}>a common reduct (Church–Rosser)</Note>
      {nfTag > 0 ? <div style={{position: 'absolute', left: NX - 120, top: TY - 110, opacity: nfTag, padding: '4px 14px', borderRadius: 10, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.12), ...txt(28, 700, C.green)}}>normal form</div> : null}
      <Note x={NX + 50} y={TY - 30} at="nf" out="16.40s" s={26}>no step leaves it</Note>
      <Note x={NX + 50} y={TY + 20} at="10.2s" s={32} c={C.green}>{mo('L ≡ N', C.green)}</Note>
    </>
  );
};

// ---------------------------------------------------------------- F21 W: what the loopers reduce to
const DT = 70;
const DTile: React.FC<{x: number; y: number; glow?: number; o?: number}> = ({x, y, glow = 0, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: DT, height: DT, borderRadius: 10, boxSizing: 'border-box', background: glow ? rgba(C.amber, 0.22 * glow) : C.panel2, border: `2.5px solid ${glow ? C.amber : C.slate}`, opacity: o, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(38, 700, C.text, true)}}>Δ</div>
);
export const F21: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const OX = 440, PX = 1110, PY = 230;
  const flip = P('om', 22);
  const og = fade('4.72s', 'om', 8);
  const rows = [{n: 2, at: 'dd'}, {n: 3, at: '10.16s'}, {n: 4, at: '12.32s'}];
  const still = P('14.16s', 10);
  return (
    <>
      <Strip k={8}>What do Ω and ΔΔ reduce to?</Strip>
      <RuleMini glow={[{row: 3, at: '4.72s'}, {row: 4, at: '7.36s'}, {row: 4, at: '14.16s'}]} />
      {/* panel: reducts of Ω */}
      <Pop x={OX} y={PY} at="1.20s">
        <div style={{width: 620, height: 600, borderRadius: 18, border: `2px solid ${C.line}`, background: C.panel}}>
          <div style={{position: 'absolute', left: 24, top: 16, ...txt(28, 800, C.slate), letterSpacing: 1}}>reducts of Ω</div>
        </div>
      </Pop>
      <Pop x={PX} y={PY} at="1.20s" d={4}>
        <div style={{width: 710, height: 600, borderRadius: 18, border: `2px solid ${C.line}`, background: C.panel}}>
          <div style={{position: 'absolute', left: 24, top: 16, ...txt(28, 800, C.slate), letterSpacing: 1}}>reducts of ΔΔ</div>
          <div style={{position: 'absolute', right: 24, top: 18, ...txt(26, 500, C.dim, true), whiteSpace: 'pre'}}>{paint('Δ := λx. xxx', C.dim)}</div>
        </div>
      </Pop>
      {/* the Ω tile turns over to the same face */}
      {S.on('1.20s') ? (
        <div style={{position: 'absolute', left: OX + 90, top: PY + 110, width: 440, height: 120, perspective: 1200, opacity: S.lin('1.20s', 10, 6)}}>
          {[0, 1].map(face => {
            const ang = flip * 180 + face * 180;
            const vis = Math.cos((ang * Math.PI) / 180) > 0;
            if (!vis) return null;
            return (
              <div key={face} style={{position: 'absolute', inset: 0, transform: `rotateY(${face ? ang - 360 : ang}deg)`, borderRadius: 16, background: og > 0 ? rgba(C.amber, 0.16 * og) : C.panel2, border: `3px solid ${og > 0 ? C.amber : C.slate}`, boxShadow: og > 0 ? `0 0 24px ${rgba(C.amber, 0.4 * og)}` : '0 10px 24px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(38, 600, C.text, true), whiteSpace: 'pre', backfaceVisibility: 'hidden'}}>
                {paint('(λx. xx)(λx. xx)')}
              </div>
            );
          })}
        </div>
      ) : null}
      <Note x={OX + 90} y={PY + 64} at="4.72s" out="om" s={26} c={C.amber}>its only redex: the whole term</Note>
      <Note x={OX + 90} y={PY + 250} at="6.40s" s={26}>one step gives back the same term</Note>
      <Note x={OX + 90} y={PY + 320} at="6.40s" s={44} c={C.text}>{mo('{ Ω }', C.text)}</Note>
      <Verdict x={OX + 90} y={PY + 420} at="7.36s" s={30}>no normal form</Verdict>
      {/* ΔΔ grows */}
      {rows.map((r, k) => {
        if (!S.on(r.at)) return null;
        const y = PY + 100 + k * 110;
        const slide = k === 0 ? 1 : S.ease(r.at, 16);
        return (
          <React.Fragment key={k}>
            {k > 0 ? <div style={{position: 'absolute', left: PX + 30, top: y + 12, ...txt(36, 600, C.dim, true), opacity: S.lin(r.at, 8)}}>→</div> : null}
            {Array.from({length: r.n}, (_, i) => {
              const last = i === r.n - 1 && k > 0;
              return <DTile key={i} x={PX + 90 + i * (DT + 10) + (last ? (1 - slide) * 200 : 0)} y={y} o={last ? slide : k === 0 ? S.lin(r.at, 10) : 1} glow={i < 2 ? still : 0} />;
            })}
          </React.Fragment>
        );
      })}
      {S.on('12.32s') ? <div style={{position: 'absolute', left: PX + 30, top: PY + 100 + 3 * 110, ...txt(36, 600, C.dim, true), opacity: S.lin('12.32s', 10, 8)}}>→ …</div> : null}
      <Note x={PX + 420} y={PY + 120} at="10.16s" s={26}>one more Δ each step</Note>
      <Note x={PX + 420} y={PY + 230} at="14.16s" s={26} c={C.amber}>leftmost ΔΔ: still a redex</Note>
      <Verdict x={PX + 420} y={PY + 440} at="14.40s" s={30}>no normal form</Verdict>
      <Plain>If it's equal to an answer, it reduces to that answer, and these two never do.</Plain>
    </>
  );
};
