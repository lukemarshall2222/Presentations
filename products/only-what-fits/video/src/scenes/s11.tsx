// Scenes for section 11: Outro
import React from 'react';
import {C, H, Svg, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Tm, Cap, Badge, Adapter, Trouble, KindCard, DTag, Crate, txt, lerp, Kind, KIND} from '../motifs';

// ---------------------------------------------------------------- F42 One arrow, three rules
export const F42: React.FC = () => {
  const S = useS();
  const dim = S.on('23.2s') ? S.ease('23.2s', 18) : 0;
  const cols: {k: Kind; cx: number; rule: string}[] = [
    {k: 'var', cx: 420, rule: 'what the context says'},
    {k: 'app', cx: 960, rule: 'must fit'},
    {k: 'abs', cx: 1500, rule: 'moves a declaration into the λ'},
  ];
  const varC = S.on('4.1s') ? S.ease('4.1s', 16) : 0;
  const fit = S.on('6.6s') ? S.ease('6.6s', 12) : 0;
  const mv = S.on('8.4s') ? S.ease('8.4s', 18) : 0;
  // the loading gauge, once more
  const gauge = S.on('11.8s') ? S.ease('11.8s', 16) : 0;
  const pass = S.on('11.8s') ? S.ease('11.8s', 36, 12) : 0;
  const turn = S.on('16.1s') ? S.ease('16.1s', 18) : 0;
  const DY = 900;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.85 * dim}}>
        <H color={C.lilac}>One arrow, three rules</H>
        {/* a larger, empty socket outline far behind everything */}
        {S.on('19.6s') ? <div style={{position: 'absolute', left: 560, top: 230, width: 800, height: 600, borderRadius: 120, border: `6px dashed ${rgba(C.lilac, 0.3)}`, opacity: S.lin('19.6s', 30)}} /> : null}
        {S.on('0.3s') ? <Adapter t="σ → τ" s={44} x={960} y={300} anchor="c" o={S.lin('0.3s', 10)} /> : null}
        {cols.map((c, i) => S.on('1.7s', i * 4) ? (
          <div key={c.k} style={{opacity: S.lin('1.7s', 10, i * 4)}}>
            <KindCard k={c.k} x={c.cx - 220} y={390} w={440} h={250} s={0.9} glow={[varC, fit, mv][i] > 0 && [varC, fit, mv][i] < 1 ? 0.6 : 0}>
              <div style={{marginTop: 8, ...txt(26, 600, C.text)}}>{KIND[c.k].rule} {c.rule}</div>
            </KindCard>
          </div>
        ) : null)}
        {/* (var) copies a tag off the shelf; (appl) clicks; (abst) moves a tag into its λ */}
        {varC > 0 ? <DTag t="x : σ" x={300} y={lerp(570, 590, varC)} s={26} glow={1 - varC} /> : null}
        {fit > 0 ? (
          <div style={{position: 'absolute', left: 800, top: 588, display: 'flex', alignItems: 'center'}}>
            <div style={{transform: `translateX(${-(1 - fit) * 80}px)`, marginRight: 6}}><Badge t="σ" plug s={26} /></div>
            <Badge t="σ → τ" sock s={26} glow={fit} />
          </div>
        ) : null}
        {mv > 0 ? <DTag t="x : σ" x={lerp(1560, 1310, mv)} y={lerp(660, 590, mv)} s={26} o={1 - mv} /> : null}
        {mv > 0.8 ? <Tm t="λx : σ." s={30} x={1320} y={594} o={(mv - 0.8) / 0.2} /> : null}
        {/* the gauge lowers; one badged crate passes through */}
        {gauge > 0 ? (
          <>
            <Svg><rect x={500} y={DY} width={920} height={10} rx={4} fill={rgba(C.slate, 0.35)} /></Svg>
            <div style={{position: 'absolute', left: 910, top: DY - 210 - (1 - gauge) * 300, width: 100, height: 210, border: `6px solid ${C.lilac}`, borderBottom: 'none', borderRadius: '46px 46px 0 0', opacity: gauge}} />
            <Crate x={lerp(560, 1120, pass)} y={DY - 110} w={200} h={110} label="λx : A. x" s={24} c="#8f8a80" />
            <div style={{position: 'absolute', left: lerp(560, 1120, pass) + 20, top: DY - 180, width: 240, height: 60, perspective: 800}}>
              <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${turn * 180}deg)`}}>
                <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden'}}><Badge t="A → A" s={28} /></div>
                <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)'}}><Badge t="A ⇒ A" s={28} gold /></div>
              </div>
            </div>
          </>
        ) : null}
        <Cap x={1340} y={DY - 160} at="16.1s" s={30} c={C.gold} wt={700}>a theorem</Cap>
        <Trouble at="21.6s" x={100} y={700} sc={0.62} strikes={[-20, -20, -20]} weak={-20} pulse="21.6s" />
        <Illus x={1600} y={960} at="11.8s" />
      </div>
      {/* title card */}
      {S.on('24.2s') ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', opacity: S.lin('24.2s', 14)}}>
          <div style={{...txt(120, 800, C.text), transform: `translateY(${(1 - S.ease('24.2s', 18)) * 30}px)`}}>Only What Fits</div>
          {S.on('25.0s') ? <div style={{...txt(44, 600, C.lilac), marginTop: 20, opacity: S.lin('25.0s', 14)}}>one arrow, three rules</div> : null}
        </div>
      ) : null}
    </>
  );
};
