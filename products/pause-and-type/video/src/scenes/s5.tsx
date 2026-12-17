// Scenes for section 5: Check two judgements
import React from 'react';
import {C, MONO, Svg, Ring, rgba, useS} from '../kit';
import {At, PTag, QCard, QStrip, Legend, Banner, Term, Deriv, DRow, Cap, Badge, Mark, txt, lerp, mo} from '../motifs';

const CTX = ['x : δ → δ → α', 'y : γ → α', 'z : α → β'];
const JA = '⊢ λu : δ. λv : γ. z(yv) : δ → γ → β', JB = '⊢ λu : δ. λv : γ. z(xuu) : δ → γ → β';
export const P5Strip = () => (
  <QStrip>{mo(CTX.join(', '), C.slate)}<span>(a)</span>{mo(JA)}<span>(b)</span>{mo(JB)}</QStrip>
);
// ---------------------------------------------------------------- F14 Q: check two judgements
export const F14: React.FC = () => {
  const S = useS();
  const page = (y: number) => {
    const p = S.on('5.12s') ? S.ease('5.12s', 22) : 0;
    const bl = S.on('6.32s') ? (S.lin('6.32s', 5) < 1 ? 1 - S.lin('6.32s', 5) : S.lin('6.32s', 5, 5)) : 1;
    return p > 0 ? (
      <div style={{position: 'absolute', left: 610, top: y, width: 900, height: 5 * 40 * p, overflow: 'hidden', borderRadius: 10, background: rgba(C.text, 0.03), border: `2px solid ${rgba(C.slate, 0.35)}`}}>
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: i * 40, height: 40, borderBottom: `1.5px solid ${rgba(C.slate, 0.25)}`, background: i === 0 ? rgba(C.amber, 0.18 * (1 - bl)) : undefined}}>
            <span style={{position: 'absolute', left: 12, top: 5, ...txt(24, 600, C.dim, true)}}>({i + 1})</span>
            <div style={{position: 'absolute', left: 640, top: 0, bottom: 0, borderLeft: `1.5px dashed ${rgba(C.slate, 0.35)}`}} />
          </div>
        ))}
      </div>
    ) : null;
  };
  return (
    <>
      <PTag k={5} title="Check two judgements" />
      <QCard y={200} h={640} />
      <At x={140} y={260} at="2.08s" dx={-20} dy={0}>
        <div style={{...txt(28, 800, C.slate), marginBottom: 12}}>Context</div>
        {CTX.map(t => <div key={t} style={{...txt(28, 600, C.text, true), padding: '6px 14px', marginBottom: 14, borderRadius: 10, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.12)}}>{t}</div>)}
      </At>
      <At x={560} y={260} at="4.24s"><div style={{display: 'flex', gap: 14, alignItems: 'center'}}><span style={txt(28, 700, C.slate)}>(a)</span><Term t={JA} s={28} /></div></At>
      {page(310)}
      <At x={560} y={532} at="4.24s" d={4}><div style={{display: 'flex', gap: 14, alignItems: 'center'}}><span style={txt(28, 700, C.slate)}>(b)</span><Term t={JB} s={28} /></div></At>
      <Cap x={610} y={798} at="4.24s" s={26} c={C.dim}>(b): shortened flag format allowed</Cap>
      {page(590)}
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F15 W: (a), line by line
export const F15: React.FC = () => {
  const S = useS();
  const X = 150, Y = 286, LH = 56, s = 30;
  const rows: DRow[] = [
    {k: 'f', d: 0, n: 'a', t: CTX[0], at: '1.12s', dash: '16.88s'},
    {k: 'f', d: 0, n: 'b', t: CTX[1], at: '1.12s'},
    {k: 'f', d: 0, n: 'c', t: CTX[2], at: '1.12s'},
    {k: 'f', d: 1, n: 'd', t: 'u : δ', at: '4.8s', c: C.blue, close: '12.8s', dash: '16.88s'},
    {k: 'f', d: 2, n: 'e', t: 'v : γ', at: '5.36s', c: C.blue, close: '11.92s'},
    {k: 'l', d: 3, n: '(1)', t: 'yv : α', at: '8.04s', j: '(appl on b, e)'},
    {k: 'l', d: 3, n: '(2)', t: 'z(yv) : β', at: '10.76s', j: '(appl on c, 1)'},
    {k: 'l', d: 2, n: '(3)', t: 'λv : γ. z(yv) : γ → β', at: '11.92s', j: '(abst on 2)'},
    {k: 'l', d: 1, n: '(4)', t: 'λu : δ. λv : γ. z(yv) : δ → γ → β', at: '12.8s', j: '(abst on 3)'},
  ];
  // the page under the derivation
  const fit = S.on('6.64s') ? S.ease('6.64s', 14) : 0, used = S.on('7.6s') ? S.ease('7.6s', 10) : 0;
  const demo = S.on('6.64s') ? (1 - (S.on('10.0s') ? S.lin('10.0s', 10) : 0)) : 0;
  // the claimed route and the derived one growing leftward onto it
  const RX = 1214, RY = 520, SEG = 106;
  const segs = ['δ', 'γ', 'β'];
  const segAt = ['12.8s', '11.92s', '10.76s'];
  const green = S.on('14.08s') ? S.lin('14.08s', 28) : 0;
  return (
    <>
      <P5Strip />
      <Legend glow={[['flags', '1.12s', '6.24s'], ['appl', '6.24s', 'abs'], ['abst', 'abs', '16.0s']]} />
      <div style={{position: 'absolute', left: X - 20, top: Y - 10, width: 1040, height: 9 * LH + 20, borderRadius: 14, background: rgba(C.text, 0.025), border: `2px solid ${rgba(C.slate, 0.25)}`}} />
      {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: X - 20, width: 1040, top: Y + (i + 1) * LH - 1, height: 1.5, background: rgba(C.slate, 0.15)}} />)}
      <Deriv x={X} y={Y} rows={rows} lh={LH} s={s} ind={30} jx={930} />
      {S.on('15.04s') ? <div style={{position: 'absolute', left: 1116, top: Y + 8 * LH + 8}}><Mark ok s={36} p={S.ease('15.04s', 10)} /></div> : null}
      {/* v's γ lines up under y's input */}
      {demo > 0 ? (
        <div style={{position: 'absolute', left: RX, top: 300, opacity: demo}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
            <span style={txt(26, 700, C.grey, true)}>y :</span>
            <span style={{opacity: 1 - 0.7 * used}}><Badge t="γ →" s={28} /></span>
            <Badge t="α" s={28} kind={used > 0.5 ? 'ok' : 'ty'} />
          </div>
          <div style={{position: 'absolute', left: lerp(200, 52, fit), top: 58, display: 'flex', alignItems: 'center', gap: 8, opacity: 1 - 0.7 * used}}>
            <Badge t="γ" s={28} /><span style={txt(26, 700, C.grey, true)}>: v</span>
          </div>
        </div>
      ) : null}
      {S.on('10.76s') ? (
        <div style={{position: 'absolute', left: RX - 10, top: RY - 110, opacity: S.lin('10.76s', 10)}}>
          <div style={txt(24, 700, C.dim)}>claimed type, as a route</div>
        </div>
      ) : null}
      {S.on('10.76s') ? (
        <Svg>
          {segs.map((t, i) => {
            const x0 = RX + i * SEG;
            return (
              <g key={t} opacity={S.lin('10.76s', 10)}>
                <line x1={x0 + 8} y1={RY - 40} x2={x0 + SEG - 8} y2={RY - 40} stroke={rgba(C.lilac, 0.4)} strokeWidth={10} strokeDasharray="10 8" strokeLinecap="round" />
                <text x={x0 + SEG / 2} y={RY - 58} textAnchor="middle" fill={rgba(C.lilac, 0.6)} fontFamily={MONO} fontSize={26} fontWeight={700}>{t}</text>
              </g>
            );
          })}
          {segs.map((t, i) => {
            if (!S.on(segAt[i])) return null;
            const p = S.ease(segAt[i], 14);
            const x0 = RX + i * SEG - (1 - p) * 80;
            const c = green > 0 ? (green > 0.5 ? C.green : C.lilac) : C.lilac;
            return (
              <g key={'d' + t} opacity={Math.min(1, p * 1.5)}>
                <line x1={x0 + 8} y1={RY + 10} x2={x0 + SEG - 8} y2={RY + 10} stroke={c} strokeWidth={12} strokeLinecap="round" />
                <text x={x0 + SEG / 2} y={RY + 50} textAnchor="middle" fill={c} fontFamily={MONO} fontSize={26} fontWeight={700}>{i < 2 ? `${t} →` : t}</text>
              </g>
            );
          })}
        </Svg>
      ) : null}
      {S.on('10.76s') ? <Cap x={RX - 10} y={RY + 70} at="10.76s" s={24} c={C.dim}>derived, growing leftward</Cap> : null}
      {green > 0.5 ? <div style={{position: 'absolute', left: RX + 3 * SEG + 12, top: RY - 10}}><Mark ok s={40} p={(green - 0.5) * 2} /></div> : null}
      <Cap x={X} y={Y + 9 * LH + 24} at="18.0s" s={28} c={C.dim} w={700}>unused declarations do no harm</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F16 W: (b), line by line
export const F16: React.FC = () => {
  const S = useS();
  const X = 140, Y = 282, LH = 52, s = 28;
  const rows: DRow[] = [
    {k: 'f', d: 0, n: 'a', t: CTX[0], at: '1.52s'},
    {k: 'f', d: 0, n: 'b', t: CTX[1], at: '1.52s'},
    {k: 'f', d: 0, n: 'c', t: CTX[2], at: '1.52s'},
    {k: 'f', d: 1, n: 'd', t: 'u : δ', at: '1.52s', c: C.blue, close: '11.84s'},
    {k: 'f', d: 2, n: 'e', t: 'v : γ', at: '1.52s', c: C.blue, close: '11.84s'},
    {k: 'l', d: 3, n: '(1)', t: 'xu : δ → α', at: '4.8s', j: '(appl on a, d)'},
    {k: 'l', d: 3, n: '(2)', t: 'xuu : α', at: '7.08s', j: '(appl on 1, d)'},
    {k: 'l', d: 3, n: '(3)', t: 'z(xuu) : β', at: '9.12s', j: '(appl on c, 2)'},
    {k: 'l', d: 2, n: '(4)', t: 'λv : γ. z(xuu) : γ → β', at: '11.84s', j: '(abst on 3)'},
    {k: 'l', d: 1, n: '(5)', t: 'λu : δ. λv : γ. z(xuu) : δ → γ → β', at: '12.4s', j: '(abst on 4)'},
  ];
  // x's road: three legs, used up one at a time by u
  const RX = 1120, RY = 330, LEG = 120;
  const legs = ['δ', 'δ', 'α'];
  const leg1 = S.on('4.8s') ? S.ease('4.8s', 16) : 0, leg2 = S.on('7.08s') ? S.ease('7.08s', 16) : 0;
  const zleg = S.on('9.12s') ? S.ease('9.12s', 16) : 0;
  const ux = leg2 > 0 ? RX + LEG + LEG * leg2 : RX + LEG * leg1;
  // the syntax tree of z(xuu), and the lines fitting its nodes
  const nodes: [string, number, number][] = [['z(xuu)', 1300, 540], ['z', 1170, 630], ['xuu', 1420, 630], ['xu', 1340, 720], ['u', 1500, 720], ['x', 1280, 810], ['u', 1400, 810]];
  const edges = [[0, 1], [0, 2], [2, 3], [2, 4], [3, 5], [3, 6]];
  const tree = S.on('15.68s') ? S.ease('15.68s', 16) : 0;
  const fitP = S.on('18.32s') ? S.ease('18.32s', 16) : 0;
  const tags: [string, number, number][] = [[': β', 0, 7], [': α', 2, 6], [': δ → α', 3, 5]];
  return (
    <>
      <P5Strip />
      <Legend glow={[['appl', 'x', 'abs'], ['abst', 'abs', 't']]} />
      <Deriv x={X} y={Y} rows={rows} lh={LH} s={s} ind={30} jx={880} />
      {S.on('12.4s') ? <div style={{position: 'absolute', left: 1080, top: Y + 9 * LH + 6}}><Mark ok s={36} p={S.ease('12.4s', 10)} /></div> : null}
      {S.on('x') ? (
        <>
          <div style={{position: 'absolute', left: RX - 10, top: RY - 62, opacity: S.lin('x', 10), ...txt(24, 700, C.dim)}}>x's road: {mo('δ → δ → α', C.lilac)}</div>
          <Svg>
            {legs.map((t, i) => {
              const gone = i === 0 ? leg1 : i === 1 ? leg2 : 0;
              const x0 = RX + i * LEG;
              return (
                <g key={i} opacity={S.lin('x', 10) * (1 - 0.8 * gone)}>
                  <line x1={x0 + 6} y1={RY} x2={x0 + LEG - 6} y2={RY} stroke={i === 2 && leg2 > 0.9 ? C.green : C.lilac} strokeWidth={10} strokeLinecap="round" />
                  <text x={x0 + LEG / 2} y={RY + 40} textAnchor="middle" fill={C.lilac} fontFamily={MONO} fontSize={26} fontWeight={700}>{t}</text>
                </g>
              );
            })}
            {leg1 > 0 && !S.on('z') ? <g><circle cx={ux} cy={RY - 20} r={13} fill={C.blue} /><text x={ux} y={RY - 40} textAnchor="middle" fill={C.blue} fontFamily={MONO} fontSize={24} fontWeight={700}>u</text></g> : null}
          </Svg>
        </>
      ) : null}
      {S.on('z') ? (
        <>
          <div style={{position: 'absolute', left: RX - 10, top: RY + 64, opacity: S.lin('z', 10), ...txt(24, 700, C.dim)}}>z's road: {mo('α → β', C.lilac)}</div>
          <Svg>
            <line x1={RX + 6} y1={RY + 130} x2={RX + 2 * LEG - 6} y2={RY + 130} stroke={C.lilac} strokeWidth={10} strokeLinecap="round" opacity={S.lin('z', 10) * (1 - 0.8 * zleg)} />
            <text x={RX + 20} y={RY + 170} fill={C.lilac} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={S.lin('z', 10)}>α</text>
            <text x={RX + 2 * LEG - 20} y={RY + 170} textAnchor="end" fill={zleg > 0.9 ? C.green : C.lilac} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={S.lin('z', 10)}>β</text>
            {zleg > 0 && zleg < 1 ? <circle cx={RX + 2 * LEG * zleg} cy={RY + 110} r={12} fill={C.amber} /> : null}
          </Svg>
        </>
      ) : null}
      {tree > 0 ? (
        <>
          <Svg>
            {edges.map(([a, b], i) => <line key={i} x1={nodes[a][1]} y1={nodes[a][2] + 20} x2={nodes[b][1]} y2={nodes[b][2] - 20} stroke={rgba(C.slate, 0.7)} strokeWidth={3} opacity={tree} />)}
          </Svg>
          {nodes.map(([t, x, y], i) => (
            <div key={i} style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', opacity: tree, ...txt(26, 700, C.text, true), padding: '2px 10px', borderRadius: 8, background: C.panel2, border: `2px solid ${i === 0 || i === 2 || i === 3 ? C.amber : C.slate}`}}>{t}</div>
          ))}
          {fitP > 0 ? tags.map(([t, ni, ri]) => {
            const [, nx, ny] = nodes[ni];
            const fx = lerp(880, ni === 3 ? nx - 200 : nx + (ni === 0 ? 70 : 54), fitP), fy = lerp(Y + ri * LH + 8, ny - 18, fitP);
            return <div key={t} style={{position: 'absolute', left: fx, top: fy, ...txt(24, 700, C.lilac, true), padding: '0 8px', borderRadius: 6, background: rgba(C.bg, 0.9), border: `2px solid ${rgba(C.lilac, 0.7)}`}}>{t}</div>;
          }) : null}
        </>
      ) : null}
      <Banner>Type checking is mechanical: each line follows from the shape of the term.</Banner>
    </>
  );
};
