// Scenes for section 9: Uniqueness of Types
import React from 'react';
import {exposure} from '@remotion/effects/exposure';
import {C, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {At, PTag, QCard, QStrip, Legend, Banner, Term, Cap, Badge, Mark, Verdict, txt, lerp, mo, col} from '../motifs';

export const P9Strip = () => (
  <QStrip><span>Uniqueness of Types: if</span>{mo('Γ ⊢ M : σ')}<span>and</span>{mo('Γ ⊢ M : τ')}<span>, then</span>{mo('σ ≡ τ')}<span>.  Induction on the shape of</span>{mo('M')}<span>, using Generation.</span></QStrip>
);
const SYMS: [string, string, string][] = [['x', C.grey, '(var)'], ['M N', C.amber, '(appl)'], ['λx : ρ. M', C.blue, '(abst)']];
/** The three term shapes as legend symbols. */
const Sym: React.FC<{k: number; x: number; y: number; lit?: number; w?: number}> = ({k, x, y, lit = 0, w = 220}) => {
  const [t, c] = SYMS[k];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 64, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${c}`, background: rgba(c, 0.08 + 0.25 * lit), boxShadow: lit ? `0 0 ${20 * lit}px ${rgba(c, 0.6 * lit)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text, true)}}>{t}</div>
  );
};

// ---------------------------------------------------------------- F26 Q: Uniqueness of Types
export const F26: React.FC = () => {
  const S = useS();
  const GEN: [string, string][] = [
    ['if Γ ⊢ x : σ,', 'then x : σ ∈ Γ'],
    ['if Γ ⊢ M N : τ,', 'then Γ ⊢ M : ρ → τ and Γ ⊢ N : ρ, for some ρ'],
    ['if Γ ⊢ λx : ρ. M : σ,', 'then σ ≡ ρ → τ, with Γ, x : ρ ⊢ M : τ, for some τ'],
  ];
  const GY = 500;
  return (
    <>
      <PTag k={9} title="Uniqueness of Types" />
      <QCard y={200} h={700} />
      <At x={140} y={226} at="2.48s">
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={txt(32, 800, C.text)}>Uniqueness of Types.</span>
          <span style={txt(30, 600, C.text)}>If {mo('Γ ⊢ M : σ')} and {mo('Γ ⊢ M : τ')}, then {mo('σ ≡ τ')}.</span>
        </div>
        <div style={{...txt(26, 500, C.dim), marginTop: 8}}>In a fixed context, a term has at most one type.</div>
      </At>
      {S.on('5.76s') ? (
        <div style={{position: 'absolute', left: 1120, top: 280, opacity: S.lin('5.76s', 8)}}>
          <div style={{...txt(40, 800, C.text, true), marginLeft: 120}}>M</div>
          <Svg style={{left: -1120, top: -330}}>
            <line x1={1260} y1={385} x2={1190} y2={420} stroke={C.lilac} strokeWidth={3} />
            <line x1={1265} y1={385} x2={1340} y2={420} stroke={C.lilac} strokeWidth={3} />
          </Svg>
          <div style={{position: 'absolute', left: 30, top: 92}}><Badge t="σ" s={30} /></div>
          <div style={{position: 'absolute', left: 200, top: 92}}><Badge t="τ" s={30} /></div>
          {S.on('5.92s') ? <div style={{position: 'absolute', left: 100, top: 96, opacity: S.lin('5.92s', 8), padding: '0 8px', borderRadius: 8, border: `2px dashed ${C.lilac}`, ...txt(28, 700, C.lilac, true)}}>≡ ?</div> : null}
        </div>
      ) : null}
      <At x={120} y={GY - 50} w={1400} h={362} at="8.08s" dy={20}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, border: `2px solid ${rgba(C.slate, 0.5)}`, background: rgba(C.slate, 0.05)}} />
        <div style={{position: 'absolute', left: 20, top: 10, ...txt(28, 800, C.slate)}}>Generation</div>
      </At>
      {GEN.map(([a, b], k) => {
        const y = GY + 14 + k * 100;
        return (
          <React.Fragment key={k}>
            {S.on('9.68s') ? <div style={{opacity: S.ease('9.68s', 10, k * 3)}}><Sym k={k} x={150} y={y + 6} w={200} /></div> : null}
            {S.on('11.44s') ? (
              <>
                <Svg><line x1={352} y1={y + 38} x2={352 + 50 * S.ease('11.44s', 10, k * 2)} y2={y + 38} stroke={SYMS[k][1]} strokeWidth={4} /></Svg>
                <div style={{position: 'absolute', left: 410, top: y + 20, opacity: S.lin('11.44s', 8, k * 2), ...txt(26, 700, SYMS[k][1], true)}}>{SYMS[k][2]}</div>
              </>
            ) : null}
            <At x={560} y={y} at="8.08s" d={k * 3} dy={0}><Term t={a} s={28} /></At>
            <At x={560} y={y + 42} at="13.6s" d={k * 4} dy={0} dx={-12}><Term t={b} s={28} c={C.text} /></At>
          </React.Fragment>
        );
      })}
      <Cap x={140} y={830} at="2.48s" s={28} c={C.text} w={700}>Prove it by induction on the shape of {mo('M')}.</Cap>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F27 W: variables and applications
export const F27: React.FC = () => {
  const S = useS();
  const vLit = S.on('0.56s') && !S.on('a') ? S.lin('0.56s', 8) : 0;
  const aLit = S.on('a') ? S.lin('a', 8) : 0;
  // the gazetteer
  const GX = 1080, GY = 290, names = ['u', 'v', 'w', 'x', 'y'], RH = 42;
  const xRow = GY + 56 + 3 * RH;
  const go = S.on('6.4s') ? S.ease('6.4s', 18) : 0, arrive = S.on('9.68s') ? S.ease('9.68s', 16) : 0;
  const lab = (k: number) => {
    const sx = 560, sy = 330 + k * 70;
    const mx = 820, my = 320 + k * 100;
    const ex = GX + 62, ey = xRow - 2;
    const x = arrive > 0 ? lerp(mx, ex, arrive) : lerp(sx, mx, go), y = arrive > 0 ? lerp(my, ey, arrive) : lerp(sy, my, go);
    return {x, y};
  };
  // the application case
  const same = S.on('19.52s') ? S.ease('19.52s', 16) : 0;
  const outs = S.on('21.12s') ? S.lin('21.12s', 8) : 0;
  const fs = S.on('23.28s') ? S.ease('23.28s', 14) : 0, ft = S.on('24.08s') ? S.ease('24.08s', 10) : 0;
  const arrow = (a: string, b: string, y: number, o = 1) => (
    <div style={{position: 'absolute', left: 620, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 6, padding: '4px 14px', borderRadius: 10, border: `2.5px solid ${C.lilac}`, background: rgba(C.lilac, 0.12)}}>
      <span style={txt(28, 700, C.lilac, true)}>{a} →</span>
      <span style={{...txt(28, 700, C.lilac, true), padding: '0 6px', borderRadius: 6, background: rgba(C.amber, 0.35 * outs)}}>{b}</span>
    </div>
  );
  return (
    <>
      <P9Strip />
      <Legend glow={[['var', 'v', 'a'], ['induction', 'ih', 'a2'], ['appl', 'a', 'ih']]} />
      <At x={100} y={290} at="0.56s" dx={-20} dy={0}><Sym k={0} x={0} y={0} lit={vLit} /></At>
      <At x={100} y={600} at="0.56s" d={3} dx={-20} dy={0}><Sym k={1} x={0} y={0} lit={aLit} /></At>
      <At x={100} y={720} at="0.56s" d={6} dx={-20} dy={0}><div style={{opacity: 0.45}}><Sym k={2} x={0} y={0} /></div></At>
      {/* variable: the gazetteer */}
      <At x={380} y={300} at="v"><span style={txt(32, 700, C.text, true)}>M ≡ x</span></At>
      {S.on('2.88s') ? (
        <div style={{position: 'absolute', left: GX, top: GY, width: 400, height: 280, opacity: S.lin('2.88s', 10), borderRadius: 10, background: '#2a2d33', border: `2px solid ${rgba(C.slate, 0.6)}`}}>
          <div style={{position: 'absolute', left: 18, top: 10, ...txt(26, 800, C.slate)}}>{mo('Γ', C.slate)}, an index of names</div>
          {names.map((n, i) => (
            <div key={n} style={{position: 'absolute', left: 18, right: 18, top: 56 + i * RH, height: RH - 4, display: 'flex', alignItems: 'center', gap: 10, borderBottom: `1px dotted ${rgba(C.slate, 0.4)}`, background: n === 'x' && arrive > 0.5 ? rgba(C.amber, 0.15) : undefined}}>
              <span style={txt(26, 700, C.text, true)}>{n}</span>
              <span style={{flex: 1, borderBottom: `2px dotted ${rgba(C.slate, 0.4)}`, height: 0, marginTop: 10}} />
              <span style={txt(24, 600, C.dim, true)}>{n === 'x' ? 'one entry' : '…'}</span>
            </div>
          ))}
        </div>
      ) : null}
      <Illus x={GX + 230} y={GY + 290} at="2.88s" />
      {S.on('6.4s') ? [0, 1].map(k => {
        const {x, y} = lab(k);
        const o = k === 1 ? 1 - 0.85 * (S.on('9.68s') ? S.lin('9.68s', 10, 16) : 0) : 1;
        return <div key={k} style={{position: 'absolute', left: x, top: y, opacity: o, ...txt(26, 700, C.text, true), padding: '2px 10px', borderRadius: 8, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.2)}}>x : {k === 0 ? 'σ' : 'τ'}</div>;
      }) : null}
      {S.on('9.68s') && arrive > 0.95 ? <div style={{position: 'absolute', left: GX + 172, top: xRow - 2, ...txt(26, 700, C.lilac, true), opacity: S.lin('9.68s', 8, 18)}}>≡</div> : null}
      {S.on('10.96s') ? <div style={{position: 'absolute', left: 380, top: 470, display: 'flex', alignItems: 'center', gap: 12, opacity: S.lin('10.96s', 8)}}><Term t="σ ≡ τ" s={34} c={C.green} /><Mark ok s={40} p={S.ease('10.96s', 10)} /></div> : null}
      {/* application */}
      <At x={380} y={610} at="a"><span style={txt(32, 700, C.text, true)}>M ≡ PQ</span></At>
      {S.on('15.84s') ? (
        <>
          <Svg>
            <line x1={540} y1={640} x2={620} y2={lerp(690, 720, same)} stroke={C.lilac} strokeWidth={3} opacity={S.lin('15.84s', 8)} />
            <line x1={540} y1={640} x2={620} y2={lerp(780, 740, same)} stroke={C.lilac} strokeWidth={3} opacity={S.lin('15.84s', 8) * (1 - same)} />
          </Svg>
          <div style={{opacity: S.lin('15.84s', 8)}}>
            {arrow('ρ₁', 'σ', lerp(668, 700, same))}
            {same < 1 ? arrow('ρ₂', 'τ', lerp(760, 700, same), 1 - same) : null}
            {same >= 1 ? <div style={{position: 'absolute', left: 820, top: 704, ...txt(26, 600, C.dim, true)}}>≡ ρ₂ → τ</div> : null}
          </div>
        </>
      ) : null}
      {S.on('ih') ? <div style={{position: 'absolute', left: 500, top: 596, opacity: S.lin('ih', 8)}}><Mark ok s={34} p={S.ease('ih', 10)} /></div> : null}
      <Cap x={540} y={560} at="ih" s={24} c={C.green} w={700}>induction hypothesis on {mo('P', C.green)}</Cap>
      {fs > 0 ? <div style={{position: 'absolute', left: lerp(760, 1100, fs), top: lerp(704, 700, fs), ...txt(34, 700, C.green, true)}}>σ</div> : null}
      {ft > 0 ? <div style={{position: 'absolute', left: lerp(960, 1220, ft), top: 700, ...txt(34, 700, C.green, true)}}>τ</div> : null}
      {S.on('24.08s') ? <div style={{position: 'absolute', left: 1148, top: 700, opacity: S.lin('24.08s', 6, 8), display: 'flex', gap: 46, alignItems: 'center'}}><span style={txt(34, 700, C.green, true)}>≡</span><span style={{marginLeft: 30}}><Mark ok s={40} p={S.ease('24.08s', 8, 8)} /></span></div> : null}
    </>
  );
};

// ---------------------------------------------------------------- F28 W: abstractions
export const F28: React.FC = () => {
  const S = useS();
  const HT = 'M ≡ λx : ρ. P', HX = 380, HY = 328, hs = 34, hcw = hs * 0.6;
  const rhoC = col(HT, 'ρ');
  const rhoLit = S.on('12.08s') ? S.lin('12.08s', 8) : 0;
  const drop = S.on('13.84s') ? S.ease('13.84s', 18) : 0;
  const ext = S.on('8.4s') ? S.lin('8.4s', 8) : 0;
  const L = 380, R = 940, RY = 424, rs = 28, rcw = rs * 0.6;
  const res = (x: number, eq: string, body: string, at: number) => (
    <At x={x} y={RY} at="4.8s" d={at} dy={16}>
      <Term t={eq} s={rs} paint={i => i === 4 && drop > 0.95 ? {color: C.blue, textShadow: `0 0 12px ${C.blue}`} : i === 4 && drop < 0.95 && S.on('13.84s') ? {opacity: 0.3} : undefined} />
      <div style={{position: 'absolute', left: -6, top: 50, width: tw8(8, rcw) + 12, height: 42, borderRadius: 8, background: rgba(C.slate, 0.25 * ext), border: ext > 0 ? `2px solid ${rgba(C.slate, ext)}` : undefined}} />
      <div style={{marginTop: 12}}><Term t={body} s={rs} paint={i => i < 8 ? C.slate : undefined} /></div>
    </At>
  );
  // the chain, link by link
  const chain = 'σ ≡ ρ → σ′ ≡ ρ → τ′ ≡ τ';
  const links = ['24.16s', '24.4s', '25.12s', '25.36s'];
  const cuts = [1, 10, 19, chain.length];
  let n = 0;
  links.forEach((k, i) => { if (S.on(k)) n = cuts[i]; });
  // the identity without annotations: the exposure washes : ρ out
  const CX = 380, CY = 736, cs = 34, ccw = cs * 0.6;
  const ex = S.on('28.32s') ? S.ease('28.32s', 14) : 0;
  const gone = S.on('28.32s') ? S.ease('28.32s', 12, 16) : 0;
  const back = S.on('28.32s') ? S.lin('28.32s', 18, 30) : 0;
  const stops = 5 * ex * (1 - back);
  const fxOn = S.on('28.32s') && !S.on('28.32s', 50);
  const fan = ['α → α', 'β → β', 'γ → γ', '…'];
  return (
    <>
      <P9Strip />
      <Legend glow={[['abst', '2.48s', 'g'], ['induction', 'ih', 'chain'], ['types', 'curry', 't']]} />
      <At x={100} y={290} at={0} dx={-20} dy={0}><div style={{opacity: 0.45}}><Sym k={0} x={0} y={0} /></div></At>
      <At x={100} y={380} at={0} d={3} dx={-20} dy={0}><div style={{opacity: 0.45}}><Sym k={1} x={0} y={0} /></div></At>
      <At x={100} y={470} at={0} d={6} dx={-20} dy={0}><Sym k={2} x={0} y={0} lit={S.on('2.48s') ? S.lin('2.48s', 8) : 0} /></At>
      <At x={HX} y={HY - 6} at="2.48s"><Term t={HT} s={hs} paint={i => i === rhoC && rhoLit ? {color: C.blue, textShadow: `0 0 ${14 * rhoLit}px ${C.blue}`} : undefined} /></At>
      {S.on('34.24s') ? <div style={{position: 'absolute', left: HX + rhoC * hcw - 30, top: HY - 48, opacity: S.lin('34.24s', 8), ...txt(24, 700, C.lilac), padding: '0 10px', borderRadius: 8, border: `2px solid ${C.lilac}`, background: rgba(C.lilac, 0.15)}}>carried with it</div> : null}
      {S.on('38.4s') ? <div style={{position: 'absolute', left: HX + HT.length * hcw + 30, top: HY - 2, transform: `scale(${0.7 + 0.3 * S.sp('38.4s', 0, {damping: 12, stiffness: 160})})`, transformOrigin: 'left center'}}><Badge t="σ" s={32} /></div> : null}
      <Cap x={HX + 360} y={HY + 6} at="g" s={24} c={C.dim}>Generation, used twice</Cap>
      {res(L, 'σ ≡ ρ → σ′', 'Γ, x : ρ ⊢ P : σ′', 0)}
      {res(R, 'τ ≡ ρ → τ′', 'Γ, x : ρ ⊢ P : τ′', 4)}
      {drop > 0 && drop < 1 ? [L, R].map(x => <div key={x} style={{position: 'absolute', left: lerp(HX + rhoC * hcw, x + 4 * rcw, drop), top: lerp(HY - 6, RY, drop), ...txt(rs, 700, C.blue, true)}}>ρ</div>) : null}
      {S.on('18.56s') ? (
        <div style={{position: 'absolute', left: L, top: 544, display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin('18.56s', 8)}}>
          <Term t="σ′ ≡ τ′" s={30} /><Mark ok s={34} p={S.ease('18.56s', 10)} /><span style={txt(24, 700, C.green)}>induction hypothesis</span>
        </div>
      ) : null}
      <Cap x={L + 500} y={550} at="22.72s" s={24} c={C.dim}>used in a bigger context, so it must hold for every context</Cap>
      {n > 0 ? (
        <div style={{position: 'absolute', left: L, top: 626, display: 'flex', alignItems: 'center', gap: 16}}>
          <Term t={chain} s={32} paint={i => i >= n ? {opacity: 0} : undefined} />
          {S.on('26.64s') ? <Mark ok s={40} p={S.ease('26.64s', 10)} /> : null}
        </div>
      ) : null}
      {/* without the annotations */}
      {S.on('curry') ? (
        <div style={{opacity: S.lin('curry', 10)}}>
          <div style={{position: 'absolute', left: CX - 4, top: CY - 40, ...txt(24, 600, C.dim)}}>without annotations</div>
          <div style={{position: 'absolute', left: CX, top: CY}}><Term t="λx" s={cs} c={C.grey} /></div>
          {gone < 1 ? (
            <Fx x={Math.round(CX + 2 * ccw)} y={CY} w={Math.round(4 * ccw)} h={Math.round(cs * 1.3)} style={{opacity: 1 - gone}} effects={fxOn && stops > 0.01 ? [exposure({stops})] : []}>
              <div style={{width: Math.round(4 * ccw), height: Math.round(cs * 1.3), borderRadius: 8, background: rgba(C.blue, 0.22)}}><Term t=" : ρ" s={cs} c={C.blue} /></div>
            </Fx>
          ) : null}
          <div style={{position: 'absolute', left: CX + lerp(6, 2, gone) * ccw, top: CY}}><Term t=". x" s={cs} c={C.grey} /></div>
        </div>
      ) : null}
      {S.on('31.6s') ? fan.map((t, i) => {
        const p = S.ease('31.6s', 14, i * 3);
        return <div key={t} style={{position: 'absolute', left: CX + 160 + i * 190 * p, top: CY + 60 * p - 4, opacity: Math.min(1, p * 1.5)}}><Badge t={t} s={28} /></div>;
      }) : null}
      <Cap x={CX + 160} y={CY + 6} at="31.6s" s={24} c={C.dim}>many types</Cap>
      <Banner>Church-style terms carry their types with them, so the type is never in doubt.</Banner>
    </>
  );
};
const tw8 = (n: number, cw: number) => n * cw;
