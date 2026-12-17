// Scenes for section 4: One derivation, three readings
import React from 'react';
import {hue} from '@remotion/effects/hue';
import {C, MONO, Svg, Ring, rgba, useS, rnd} from '../kit';
import {Fx, Illus} from '../fx';
import {At, PTag, QStrip, Legend, Ans, Banner, Term, Deriv, DRow, Cap, Badge, Mark, txt, lerp, mo, qp} from '../motifs';

export const P4Strip = () => (
  <QStrip>
    <span>(a)</span>{mo('g ∘ f : A → C', C.grey)}<span>(b)</span>{mo('(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))', C.gold)}<span>(c)</span>{mo('λz : α. y(xz)', C.blue)}<span>is legal</span><span>(d) in common?</span>
  </QStrip>
);
const SHEETC = [C.grey, C.gold, C.blue];

// ---------------------------------------------------------------- F11 Q: composition, logic, and a typed term
export const F11: React.FC = () => {
  const S = useS();
  const fan = S.on('1.84s') ? S.ease('1.84s', 20) : 0;
  const W = 460, Y = 210, H = 560;
  const fx = (k: number) => lerp(590, 100 + k * 490, fan);
  const body = (k: number): React.ReactNode => k === 0 ? (
    <>
      <div style={{...txt(30, 600, C.text), whiteSpace: 'normal'}}>Show: if {mo('f : A → B')} and {mo('g : B → C')},</div>
      <div style={{...txt(30, 600, C.text), marginTop: 4, whiteSpace: 'normal'}}>then {mo('g ∘ f : A → C')}.</div>
      <div style={{...txt(28, 700, C.grey), marginTop: 22}}>function application</div>
      <div style={{...txt(28, 500, C.text), whiteSpace: 'normal'}}>{mo('f ∈ A → B')} and {mo('c ∈ A')} give {mo('f(c) ∈ B')}</div>
      <div style={{...txt(28, 700, C.grey), marginTop: 18}}>function abstraction</div>
      <div style={{...txt(28, 500, C.text), whiteSpace: 'normal'}}>if {mo('f(x) ∈ B')} for an arbitrary {mo('x ∈ A')}, then {mo('f ∈ A → B')}</div>
    </>
  ) : k === 1 ? (
    <>
      <div style={{...txt(30, 600, C.text), whiteSpace: 'normal'}}>Derive</div>
      <div style={{...txt(32, 700, C.gold, true), marginTop: 12, whiteSpace: 'pre'}}>{'(A ⇒ B) ⇒\n  ((B ⇒ C) ⇒ (A ⇒ C))'}</div>
      <div style={{...txt(30, 600, C.text), marginTop: 20, whiteSpace: 'normal'}}>with {mo('⇒', C.gold)}-elim and {mo('⇒', C.gold)}-intro.</div>
    </>
  ) : (
    <>
      <div style={{...txt(30, 600, C.text), whiteSpace: 'normal'}}>Show that</div>
      <div style={{...txt(40, 700, C.blue, true), marginTop: 12}}>λz : α. y(xz)</div>
      <div style={{...txt(30, 600, C.text), marginTop: 20, whiteSpace: 'normal'}}>is legal: find a context where it has a type, in flag format.</div>
    </>
  );
  const fillAt = ['3.16s', '7.52s', '11.12s'];
  const title = ['(a) Maths', '(b) Logic', '(c) λ→'];
  return (
    <>
      <PTag k={4} title="Composition, logic, and a typed term" />
      {[2, 1, 0].map(k => (
        <At key={k} x={fx(k)} y={Y} w={W} h={H} at={0} d={4} dy={30}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(fan > 0.3 ? SHEETC[k] : C.slate, 0.6)}`, borderTop: `6px solid ${fan > 0.3 ? SHEETC[k] : C.slate}`, boxShadow: '0 20px 50px rgba(0,0,0,0.45)', transform: `rotate(${(k - 1) * 2 * (1 - fan)}deg)`}} />
          {fan > 0.5 ? <div style={{position: 'absolute', left: 24, top: 18, ...txt(28, 800, SHEETC[k]), opacity: (fan - 0.5) * 2}}>{title[k]}</div> : null}
          <At x={24} y={72} w={W - 48} at={fillAt[k]} dy={12}><div style={{whiteSpace: 'normal'}}>{body(k)}</div></At>
        </At>
      ))}
      {S.on('16.96s') ? (
        <>
          <Svg><path d={`M110,${Y + H + 20} v20 H1530 v-20`} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="8 8" opacity={S.lin('16.96s', 10)} /></Svg>
          <Cap x={600} y={Y + H + 50} at="16.96s" s={30} c={C.text} w={700}>(d) what do the three have in common?</Cap>
        </>
      ) : null}
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F12 W: maths and logic
export const F12: React.FC = () => {
  const S = useS();
  const MX = 100, MY = 270;
  const A = [240, 470], B = [460, 470], Cc = [680, 470];
  const t1 = S.on('3.76s') ? S.ease('3.76s', 20) : 0, t2 = S.on('5.52s') ? S.ease('5.52s', 20) : 0;
  const pt = (t1v: number, t2v: number, ox = 0, oy = 0) => {
    if (t2v > 0) { const [x, y] = qp(B[0] + ox, B[1] + oy, Cc[0] + ox, Cc[1] + oy, -50, t2v); return [x, y]; }
    const [x, y] = qp(A[0] + ox, A[1] + oy, B[0] + ox, B[1] + oy, -50, t1v); return [x, y];
  };
  const sc = S.on('8.72s') ? S.ease('8.72s', 10) : 0;
  const s1 = S.on('8.72s') ? S.ease('8.72s', 14, 8) : 0, s2 = S.on('8.72s') ? S.ease('8.72s', 14, 22) : 0;
  const merge = S.on('10.0s') ? S.ease('10.0s', 18) : 0;
  const scatter = Array.from({length: 8}, (_, i) => [(rnd('sx' + i) - 0.5) * 100, (rnd('sy' + i) - 0.5) * 140]);
  const rows: DRow[] = [
    {k: 'f', d: 0, t: 'A ⇒ B', at: '14.56s', c: C.gold, close: '25.84s'},
    {k: 'f', d: 1, t: 'B ⇒ C', at: '15.92s', c: C.gold, close: '24.0s'},
    {k: 'f', d: 2, t: 'A', at: '17.52s', c: C.gold, close: '22.64s'},
    {k: 'l', d: 3, t: 'B', at: '19.12s', j: '(⇒-elim)'},
    {k: 'l', d: 3, t: 'C', at: '21.44s', j: '(⇒-elim)'},
    {k: 'l', d: 2, t: 'A ⇒ C', at: '22.64s', j: '(⇒-intro)'},
    {k: 'l', d: 1, t: '(B ⇒ C) ⇒ (A ⇒ C)', at: '24.0s', j: '(⇒-intro)'},
    {k: 'l', d: 0, t: '(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))', at: '25.84s', j: '(⇒-intro)'},
  ];
  const LX = 884, LY = 340, LH = 58;
  const line = (at: string, a: string, j?: string, d = 0) => (
    <At x={MX + 30} y={0} at={at} d={d} dy={0} dx={-12}><div style={{display: 'flex', gap: 24, alignItems: 'baseline'}}><span style={txt(28, 600, C.text, true)}>{a}</span>{j ? <span style={txt(24, 500, C.dim, true)}>{j}</span> : null}</div></At>
  );
  return (
    <>
      <P4Strip />
      <Legend glow={[['appl', '19.12s', '22.4s'], ['abst', '22.4s']]} />
      {/* the maths sheet */}
      <div style={{position: 'absolute', left: MX, top: MY, width: 744, height: 630, borderRadius: 20, border: `2px solid ${rgba(C.grey, 0.5)}`, borderTop: `6px solid ${C.grey}`, background: rgba(C.panel, 0.6)}} />
      <div style={{position: 'absolute', left: MX + 24, top: MY + 14, ...txt(28, 800, C.grey)}}>(a) Maths</div>
      {S.on('m') ? (
        <>
          <Svg>
            {[[A, 'A'], [B, 'B'], [Cc, 'C']].map(([p, l]) => (
              <g key={l as string} opacity={S.lin('m', 12)}>
                <ellipse cx={(p as number[])[0]} cy={(p as number[])[1]} rx={78} ry={92} fill={rgba(C.grey, 0.08)} stroke={rgba(C.grey, 0.6)} strokeWidth={3} />
                <text x={(p as number[])[0]} y={(p as number[])[1] - 104} textAnchor="middle" fill={C.grey} fontFamily={MONO} fontWeight={700} fontSize={30}>{l as string}</text>
              </g>
            ))}
            {t1 > 0 ? <path d={`M${A[0]},${A[1]} Q${(A[0] + B[0]) / 2},${A[1] - 100} ${B[0]},${B[1]}`} fill="none" stroke={rgba(C.grey, 0.8)} strokeWidth={4} strokeDasharray="300" strokeDashoffset={300 * (1 - t1)} opacity={1 - merge * 0.8} /> : null}
            {t2 > 0 ? <path d={`M${B[0]},${B[1]} Q${(B[0] + Cc[0]) / 2},${B[1] - 100} ${Cc[0]},${Cc[1]}`} fill="none" stroke={rgba(C.grey, 0.8)} strokeWidth={4} strokeDasharray="300" strokeDashoffset={300 * (1 - t2)} opacity={1 - merge * 0.8} /> : null}
            {t1 > 0 ? <text x={(A[0] + B[0]) / 2} y={A[1] - 62} textAnchor="middle" fill={C.grey} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={1 - merge}>f</text> : null}
            {t2 > 0 ? <text x={(B[0] + Cc[0]) / 2} y={B[1] - 62} textAnchor="middle" fill={C.grey} fontFamily={MONO} fontSize={26} fontWeight={700} opacity={1 - merge}>g</text> : null}
            {merge > 0 ? (
              <>
                <path d={`M${A[0]},${A[1] + 30} Q${(A[0] + Cc[0]) / 2},${A[1] + 150} ${Cc[0]},${Cc[1] + 30}`} fill="none" stroke={C.green} strokeWidth={5} strokeDasharray="600" strokeDashoffset={600 * (1 - merge)} />
                <text x={(A[0] + Cc[0]) / 2} y={A[1] + 122} textAnchor="middle" fill={C.green} fontFamily={MONO} fontSize={28} fontWeight={700} opacity={merge}>g ∘ f</text>
              </>
            ) : null}
            {S.on('2.24s') && sc < 1 ? (() => { const [x, y] = pt(t1, t2); return <circle cx={x} cy={y} r={10} fill={C.amber} opacity={1 - sc} />; })() : null}
            {sc > 0 ? scatter.map(([ox, oy], i) => { const [x, y] = pt(s1, s2, ox * 0.6, oy * 0.6); return <circle key={i} cx={x} cy={y} r={7} fill={C.amber} opacity={sc} />; }) : null}
          </Svg>
          <Illus x={MX + 520} y={MY + 16} at="m" />
          {S.on('3.76s') && !S.on('8.72s') ? <Cap x={B[0] - 34} y={B[1] + 98} at="3.76s" s={26} mono c={C.text}>f(x)</Cap> : null}
          {S.on('5.52s') && !S.on('8.72s') ? <Cap x={Cc[0] - 60} y={Cc[1] + 98} at="5.52s" s={26} mono c={C.text}>g(f(x))</Cap> : null}
          {!S.on('8.72s') ? <Cap x={A[0] - 8} y={A[1] + 98} at="2.24s" s={26} mono c={C.amber}>x</Cap> : null}
        </>
      ) : null}
      <div style={{position: 'absolute', left: 0, top: 654}}>{line('2.24s', 'let x ∈ A be arbitrary')}</div>
      <div style={{position: 'absolute', left: 0, top: 702}}>{line('3.76s', 'f(x) ∈ B', '(function application)')}</div>
      <div style={{position: 'absolute', left: 0, top: 750}}>{line('5.52s', 'g(f(x)) ∈ C', '(function application)')}</div>
      <Ans x={MX + 16} y={804} at="11.04s" s={26}>
        <div><div>so x ↦ g(f(x)), that is g ∘ f, is in A → C</div><div style={{color: C.dim, marginTop: 2}}>(function abstraction)</div></div>
      </Ans>
      {/* the logic sheet */}
      {S.on('l') ? (
        <>
          <div style={{position: 'absolute', left: 860, top: MY, width: 670, height: 630, borderRadius: 20, border: `2px solid ${rgba(C.gold, 0.5)}`, borderTop: `6px solid ${C.gold}`, background: rgba(C.panel, 0.6), opacity: S.lin('l', 10)}} />
          <div style={{position: 'absolute', left: 884, top: MY + 14, ...txt(28, 800, C.gold), opacity: S.lin('l', 10)}}>(b) Logic</div>
        </>
      ) : null}
      <Deriv x={LX} y={LY} rows={rows} lh={LH} s={26} ind={32} jx={1386} />
      {S.on('25.84s') ? <div style={{position: 'absolute', left: LX + 10, top: LY + 7 * LH + 2, width: 29 * 15.6 + 24, height: LH - 4, border: `3px solid ${C.green}`, borderRadius: 12, opacity: S.lin('25.84s', 10)}} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F13 W: the typed term, and what the three share
export const F13: React.FC = () => {
  const S = useS();
  const p1 = S.on('d') ? 1 - S.ease('d', 12) : 1;
  const T = 'λz : α. y(xz)', TX = 140, TY = 290, ts = 44, tcw = ts * 0.6;
  const rows: DRow[] = [
    {k: 'f', d: 0, t: 'x : α → β', at: '6.4s'},
    {k: 'f', d: 0, t: 'y : β → γ', at: '8.52s'},
    {k: 'f', d: 1, t: 'z : α', at: '9.68s', c: C.blue, close: '13.52s'},
    {k: 'l', d: 2, n: '(1)', t: 'xz : β', at: '11.04s', j: '(appl)'},
    {k: 'l', d: 2, n: '(2)', t: 'y(xz) : γ', at: '11.04s', j: '(appl on 1)'},
    {k: 'l', d: 1, n: '(3)', t: 'λz : α. y(xz) : α → γ', at: '13.52s', j: '(abst on 2)'},
  ];
  const clipLit = S.on('8.52s') ? S.lin('8.52s', 8) : 0;
  // the three sheets: fanned, stacked together, fanned
  const tog = (S.on('16.4s') ? S.ease('16.4s', 22) : 0) * (S.on('d2') ? 1 - S.ease('d2', 20) : 1) + (S.on('41.92s') ? S.ease('41.92s', 16) * (S.on('43.68s') ? 1 - S.ease('43.68s', 14) : 1) : 0);
  const SW = 440, SY = 296;
  const sx = (k: number) => lerp(100 + k * 490, 180 + k * SW, tog);
  const head = ['Maths', 'Logic', 'λ→'];
  const cells: React.ReactNode[][] = [
    [<>arbitrary {mo('x ∈ A')}</>, <>assume {mo('A')}</>, <>flag {mo('z : α')}</>],
    ['function application (twice)', <>{mo('⇒')}-elim (twice)</>, <>{mo('(appl)')} (twice)</>],
    ['function abstraction', <>{mo('⇒')}-intro</>, mo('(abst)')],
    [<>{mo('f')}, {mo('g')} given</>, <>assumptions {mo('A ⇒ B')}, {mo('B ⇒ C')}</>, <>context {mo('x')}, {mo('y')}</>],
  ];
  const rowAt = ['18.0s', '22.4s', '28.96s'];
  const lit = (r: number) => r < 3 && S.on(rowAt[r]) ? (r < 2 && S.on(rowAt[r + 1]) ? 0.35 : S.lin(rowAt[r], 8)) : 0;
  const hp = S.on('21.2s') ? S.lin('21.2s', 105) : 0;
  const deg = hp > 0 && hp < 1 ? -171 * Math.sin(hp * Math.PI) : 0;
  const closed = S.on('31.6s') ? S.ease('31.6s', 12) : 0;
  const sheets = (
    <div style={{position: 'relative', width: 1460, height: 520}}>
      {[0, 1, 2].map(k => (
        <div key={k} style={{position: 'absolute', left: sx(k) - 90, top: 0, width: SW, height: 500, borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(SHEETC[k], 0.6)}`, borderTop: `6px solid ${SHEETC[k]}`, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 22, top: 12, ...txt(30, 800, SHEETC[k])}}>{head[k]}</div>
          {cells.map((row, r) => (
            <div key={r} style={{position: 'absolute', left: 12, right: 12, top: 70 + r * 104, height: 92, borderRadius: 12, background: rgba(SHEETC[k], 0.06 + 0.22 * lit(r)), border: `2px solid ${rgba(SHEETC[k], 0.2 + 0.6 * lit(r))}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 14px'}}>
              <span style={{...txt(28, 700, C.text), whiteSpace: 'normal'}}>{row[k]}</span>
              {r === 3 && k === 1 && closed > 0 ? <span style={{...txt(24, 700, C.gold), opacity: closed}}>both closed by {mo('⇒', C.gold)}-intro</span> : null}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
  return (
    <>
      <P4Strip />
      <Legend glow={[['appl', '11.04s', '13.52s'], ['abst', '13.52s', 'd'], ['flags', '9.68s', '11.04s']]} />
      {p1 > 0 ? (
        <div style={{opacity: p1}}>
          <div style={{position: 'absolute', left: 100, top: 270, width: 1400, height: 470, borderRadius: 20, border: `2px solid ${rgba(C.blue, 0.5)}`, borderTop: `6px solid ${C.blue}`, background: rgba(C.panel, 0.5)}} />
          <div style={{position: 'absolute', left: TX, top: TY}}><Term t={T} s={ts} c={C.text} /></div>
          {S.on('2.44s') ? [8, 10].map(c => <div key={c} style={{position: 'absolute', left: TX + c * tcw - 3, top: TY - 2, width: tcw + 6, height: ts * 1.3 + 4, borderRadius: 8, border: `2.5px dashed ${C.grey}`, opacity: S.lin('2.44s', 8)}} />) : null}
          <Cap x={TX + 13 * tcw + 20} y={TY + 12} at="2.44s" s={26} c={C.grey}>x and y are free</Cap>
          {S.on('3.6s') ? (
            <div style={{position: 'absolute', left: 820, top: 370, display: 'flex', alignItems: 'center', gap: 0, opacity: S.lin('3.6s', 10)}}>
              <span style={{...txt(26, 700, C.grey, true), marginRight: 10}}>x :</span>
              <Badge t={S.on('6.4s') ? 'α → β' : '  →  '} kind={S.on('6.4s') ? 'ty' : 'empty'} s={30} style={{whiteSpace: 'pre'}} />
              <div style={{width: 46, height: 10, background: rgba(C.lilac, 0.5 + 0.5 * clipLit), borderRadius: 4, boxShadow: clipLit ? `0 0 14px ${C.lilac}` : undefined}} />
              <Badge t={S.on('8.52s') ? 'β → γ' : '  →  '} kind={S.on('8.52s') ? 'ty' : 'empty'} s={30} style={{whiteSpace: 'pre'}} />
              <span style={{...txt(26, 700, C.grey, true), marginLeft: 10}}>: y</span>
            </div>
          ) : null}
          {S.on('8.52s') ? <Cap x={926} y={430} at="8.52s" s={24} c={C.lilac}>the shared β</Cap> : null}
          <Illus x={1320} y={290} at="6.4s" t="for example" />
          <Deriv x={TX} y={390} rows={rows} lh={54} s={28} ind={36} jx={640} />
        </div>
      ) : null}
      {S.on('d') ? (
        <Fx x={90} y={SY - 10} w={1460} h={530} style={{opacity: S.lin('d', 10)}} effects={deg !== 0 ? [hue({degrees: deg})] : []}>
          <div style={{position: 'absolute', left: 0, top: 10}}>{sheets}</div>
        </Fx>
      ) : null}
      {S.on('34.72s') ? (
        <At x={100} y={824} at="34.72s" dy={-20}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '6px 18px', borderRadius: 12, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.1)}}>
            <span style={txt(24, 700, C.slate)}>kept as given:</span>
            {[['f', C.grey], ['g', C.grey], ['x', C.blue], ['y', C.blue]].map(([t, c]) => <span key={t} style={{...txt(24, 700, c, true), padding: '0 10px', borderRadius: 6, border: `2px solid ${c}`}}>{t}</span>)}
          </div>
        </At>
      ) : null}
      <Banner>Composing functions, chaining implications, and typing {mo('y(xz)')} are one derivation, read three ways.</Banner>
    </>
  );
};
