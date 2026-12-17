// Scenes for section 6: Build an inhabitant
import React from 'react';
import {C, MONO, Svg, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {At, PTag, QCard, QStrip, Legend, Ans, Banner, Term, Deriv, DRow, Cap, Town, Pin, Path, txt, lerp, mo, flagX} from '../motifs';

const GA = '(α → α → γ) → α → β → γ', GB = '((α → γ) → α) → (α → γ) → β → γ';
export const P6Strip = () => (
  <QStrip><span>In the empty context, find a term of</span><span>(a)</span>{mo(GA, C.lilac)}<span>(b)</span>{mo(GB, C.lilac)}</QStrip>
);

// ---------------------------------------------------------------- F17 Q: build an inhabitant
export const F17: React.FC = () => {
  const S = useS();
  const pulse = S.on('5.84s') ? S.lin('5.84s', 24) : 0;
  return (
    <>
      <PTag k={6} title="Build an inhabitant" />
      <QCard y={200} h={640}>
        <div style={{position: 'absolute', left: 40, top: 24, ...txt(30, 600, C.text)}}>Find a term of each type.</div>
      </QCard>
      {[GA, GB].map((g, k) => (
        <At key={g} x={160} y={300 + k * 80} at="3.36s" d={k * 4}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={txt(28, 700, C.slate)}>({'ab'[k]})</span>
            <span style={{...txt(30, 700, C.dim, true), padding: '0 12px', borderRadius: 8, border: `2.5px dashed ${C.dim}`}}>?</span>
            <span style={txt(30, 700, C.dim, true)}>:</span>
            <Term t={g} s={34} c={C.lilac} />
          </div>
        </At>
      ))}
      <At x={300} y={500} at="4.56s" w={620} h={300}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: rgba(C.text, 0.04), border: `2px solid ${rgba(C.slate, 0.55)}`}} />
        <div style={{position: 'absolute', left: 18, top: 12, ...txt(26, 700, C.slate)}}>context: empty</div>
        <svg width={620} height={300} style={{position: 'absolute', left: 0, top: 0}}>
          <Pin x={310} y={190} c={C.amber} s={1.2} />
          {pulse > 0 && pulse < 1 ? <circle cx={310} cy={150} r={40 + 60 * pulse} fill="none" stroke={C.amber} strokeWidth={3} strokeDasharray="8 8" opacity={1 - pulse} /> : null}
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', ...txt(28, 700, C.amber)}}>you start here</div>
      </At>
      <Illus x={950} y={510} at="4.56s" />
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F18 W: (a), searching for γ
export const F18: React.FC = () => {
  const S = useS();
  const X = 140, Y = 286, LH = 56, s = 30, IND = 32;
  const dimO = S.on('9.36s') && !S.on('12.72s') ? 0.4 : 1;
  const rows: DRow[] = [
    {k: 'f', d: 0, t: 'x : α → α → γ', at: '4.8s', c: C.blue, hl: ['9.36s', '16.08s']},
    {k: 'f', d: 1, t: 'y : α', at: '5.2s', c: C.blue, close: '22.32s', o: dimO},
    {k: 'f', d: 2, t: 'z : β', at: '5.76s', c: C.blue, close: '22.0s', dash: '23.92s', o: dimO},
    {k: 'l', d: 3, n: '(1)', t: 'xy : α → γ', at: '17.68s', j: '(appl)'},
    {k: 'l', d: 3, n: '(2)', t: 'xyy : γ', at: '20.0s', j: '(appl on 1)'},
    {k: 'l', d: 2, n: '(3)', t: 'λz : β. xyy : β → γ', at: '22.0s', j: '(abst)'},
    {k: 'l', d: 1, n: '(4)', t: 'λy : α. λz : β. xyy : α → β → γ', at: '22.32s', j: '(abst)'},
  ];
  // the goal, peeling from the left
  const GX = 140, GY = 764, gs = 34, gcw = gs * 0.6;
  const seg: [string, number, string, number][] = [['(α → α → γ) → ', 0, '2.08s', 0], ['α → ', 14, '5.2s', 1], ['β → ', 18, '5.76s', 2]];
  const pinOn = S.on('8.0s');
  const pinX = GX + 22 * gcw + gcw / 2;
  const green = S.on('20.0s') ? S.lin('20.0s', 10) : 0;
  // two α slots after x; y flies into both
  const BX = 1110, BY = 320;
  const fly = S.on('15.04s') ? S.ease('15.04s', 18) : 0;
  const yfx = flagX(X, 1, IND, s), yfy = Y + LH + 8;
  const parts = ['λx : α → α → γ. ', 'λy : α. ', 'λz : β. ', 'xyy'];
  const partAt = ['26.96s', '28.0s', '29.04s', '30.08s'];
  const shown = parts.filter((_, i) => S.on(partAt[i])).join('');
  return (
    <>
      <P6Strip />
      <Legend glow={[['flags', '1.76s', 'search'], ['appl', 'lines', 'close'], ['abst', 'close', 'ans']]} />
      <Cap x={X} y={252} at="flags" s={26} c={C.text} w={800}>(a) goal {mo(GA, C.lilac)}</Cap>
      <Deriv x={X} y={Y} rows={rows} lh={LH} s={s} ind={IND} jx={900} />
      {/* the goal type peeling into flags */}
      {S.on('flags') ? (
        <>
          <div style={{position: 'absolute', left: GX, top: GY - 44, ...txt(24, 700, C.dim), opacity: S.lin('flags', 10)}}>what is left to make</div>
          {seg.map(([t, c0, at, i]) => {
            const p = S.on(at) ? S.ease(at, i === 0 ? 30 : 14) : 0;
            const tx = lerp(0, -40, p), ty = lerp(0, -(GY - (Y + i * LH)) * 0.5, p);
            return p < 1 ? <div key={t} style={{position: 'absolute', left: GX + c0 * gcw + tx, top: GY + ty, opacity: 1 - p, transform: `rotate(${-8 * p}deg)`}}><Term t={t} s={gs} c={C.lilac} /></div> : null;
          })}
          <div style={{position: 'absolute', left: GX + 22 * gcw, top: GY}}><Term t="γ" s={gs} c={green > 0.5 ? C.green : C.lilac} /></div>
          {S.on('2.08s') ? <div style={{position: 'absolute', left: GX, top: GY + gs * 1.3 + 6, width: 22 * gcw * (S.on('5.76s') ? 1 : 0.6), height: 0, borderTop: `2px dashed ${rgba(C.lilac, 0.25)}`}} /> : null}
        </>
      ) : null}
      {pinOn ? (
        <Svg><Pin x={pinX} y={GY - 4} c={green > 0.5 ? C.green : C.amber} o={S.lin('8.0s', 8)} label={green > 0.5 ? 'γ ✓' : '?'} /></Svg>
      ) : null}
      {/* the search: only x ends in γ, and it needs two αs */}
      {S.on('11.36s') ? (
        <div style={{position: 'absolute', left: BX, top: BY, opacity: S.lin('11.36s', 10)}}>
          <div style={{...txt(24, 700, C.dim), marginBottom: 14}}>only {mo('x')} ends in {mo('γ', C.lilac)}: feed it two {mo('α', C.lilac)}s</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <span style={{...txt(34, 700, C.amber, true), padding: '2px 14px', borderRadius: 10, border: `2.5px solid ${C.amber}`}}>x</span>
            {[0, 1].map(k => (
              <span key={k} style={{position: 'relative', width: 76, height: 76, borderRadius: 38, border: `3px dashed ${C.lilac}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, rgba(C.lilac, 0.7), true)}}>α</span>
            ))}
          </div>
        </div>
      ) : null}
      {fly > 0 ? [0, 1].map(k => {
        const tx = BX + 110 + k * 94, ty = BY + 84;
        return <div key={k} style={{position: 'absolute', left: lerp(yfx + 20, tx, fly), top: lerp(yfy + 10, ty, fly), transform: 'translate(-50%, -50%)', ...txt(32, 700, C.text, true), padding: '0 10px', borderRadius: 8, background: rgba(C.blue, 0.3), border: `2px solid ${C.blue}`}}>y</div>;
      }) : null}
      {S.on('23.92s') ? <Cap x={680} y={Y + 2 * LH + 8} at="23.92s" s={24} c={C.dim}>z is never used, and that's fine</Cap> : null}
      {S.on("26.96s") ? <Ans x={X} y={850} at="26.96s" s={30}><span style={{minWidth: 40, display: 'inline-block'}}>{shown}</span></Ans> : null}
    </>
  );
};

// ---------------------------------------------------------------- F19 W: (b), a chain of two
export const F19: React.FC = () => {
  const S = useS();
  const X = 140, Y = 290, LH = 60, s = 30, IND = 32;
  const rows: DRow[] = [
    {k: 'f', d: 0, t: 'x : (α → γ) → α', at: '1.92s', c: C.blue, close: '17.04s'},
    {k: 'f', d: 1, t: 'y : α → γ', at: '1.92s', c: C.blue, close: '17.04s', hl: ['10.96s', '12.6s'], hc: C.amber},
    {k: 'f', d: 2, t: 'z : β', at: '1.92s', c: C.blue, close: '17.04s'},
    {k: 'l', d: 3, n: '(1)', t: 'xy : α', at: '13.92s', j: '(appl)'},
    {k: 'l', d: 3, n: '(2)', t: 'y(xy) : γ', at: '16.16s', j: '(appl on 1)'},
  ];
  // the map: x's road from its sign to α, y's road from α to γ
  const SG = [900, 440], TA = [1160, 440], TG = [1420, 440];
  const yF = [flagX(X, 1, IND, s) + 9 * s * 0.6 + 26, Y + LH + LH / 2];
  const back1 = `M${TG[0] - 40},${TG[1] + 26} L${TA[0] + 40},${TA[1] + 26}`;
  const back2 = `M${TA[0] - 40},${TA[1] + 26} L${SG[0] + 70},${SG[1] + 26}`;
  const back3 = `M${SG[0] - 70},${SG[1]} C${SG[0] - 260},${SG[1]} ${yF[0] + 200},${yF[1]} ${yF[0]},${yF[1]}`;
  const whole = `${back1} ${back2.replace('M', 'L')} ${back3.replace('M', 'L')}`;
  const drive1 = S.on('13.92s') ? S.ease('13.92s', 18) : 0, drive2 = S.on('16.16s') ? S.ease('16.16s', 18) : 0;
  const mk = drive2 > 0 ? [lerp(TA[0], TG[0], drive2), TA[1] - 34] : [lerp(SG[0], TA[0], drive1), SG[1] - 34];
  const redo = S.on('27.12s');
  const green = S.on('16.16s') ? S.lin('16.16s', 10, 16) : 0;
  return (
    <>
      <P6Strip />
      <Legend glow={[['flags', 'flags', 'search'], ['appl', 'lines', 'close'], ['abst', 'close', 'ans']]} />
      <Cap x={X} y={244} at="flags" s={26} c={C.text} w={800}>(b) goal {mo(GB, C.lilac)}</Cap>
      <Deriv x={X} y={Y} rows={rows} lh={LH} s={s} ind={IND} jx={600} />
      {S.on('flags') ? (
        <>
          <Svg>
            <g opacity={S.lin('flags', 12)}>
              <line x1={SG[0] + 70} y1={SG[1]} x2={TA[0] - 34} y2={TA[1]} stroke={C.lilac} strokeWidth={6} />
              <line x1={TA[0] + 34} y1={TA[1]} x2={TG[0] - 34} y2={TG[1]} stroke={C.lilac} strokeWidth={6} />
              <text x={(SG[0] + TA[0]) / 2 + 30} y={SG[1] - 16} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>x</text>
              <text x={(TA[0] + TG[0]) / 2} y={TA[1] - 16} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>y</text>
              <Town x={TA[0]} y={TA[1]} a="α" c={S.on('6.96s') ? C.amber : C.lilac} />
              <Town x={TG[0]} y={TG[1]} a="γ" c={green > 0.5 ? C.green : C.lilac} />
            </g>
            {S.on('3.12s') ? <Pin x={TG[0]} y={TG[1] - 36} c={green > 0.5 ? C.green : C.amber} o={S.lin('3.12s', 8)} /> : null}
            {S.on('6.96s') ? <Pin x={TA[0]} y={TA[1] - 36} c={C.amber} s={0.8} o={S.lin('6.96s', 8)} /> : null}
            {!redo ? (
              <>
                <Path d={back1} at="4.88s" dur={20} c={C.amber} w={4} dash="10 9" len={300} />
                <Path d={back2} at="8.32s" dur={20} c={C.amber} w={4} dash="10 9" len={300} />
                <Path d={back3} at="10.96s" dur={18} c={C.amber} w={4} dash="10 9" len={900} />
              </>
            ) : <Path d={whole} at="27.12s" dur={24} c={C.amber} w={4} dash="10 9" len={1700} />}
            {drive1 > 0 ? <circle cx={mk[0]} cy={mk[1]} r={13} fill={C.blue} stroke={C.bg} strokeWidth={3} /> : null}
          </Svg>
          <div style={{position: 'absolute', left: SG[0] - 70, top: SG[1] - 30, width: 140, height: 60, borderRadius: 10, background: C.panel2, border: `2.5px solid ${C.lilac}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('flags', 12), ...txt(26, 700, C.lilac, true)}}>α → γ</div>
          <Illus x={1300} y={300} at="flags" />
          {S.on('10.96s') ? <Cap x={520} y={yF[1] - 18} at="10.96s" s={26} c={C.amber} w={800}>y itself</Cap> : null}
        </>
      ) : null}
      <Ans x={X} y={680} at="19.76s" s={30}>λx : (α → γ) → α. λy : α → γ. λz : β. y(xy)</Ans>
      <Banner>To make an atom, find what produces it, and work back to its inputs.</Banner>
    </>
  );
};
