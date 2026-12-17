// Scenes for section 10: What carries over
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, M, H, MONO, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Ex, Cap, Dial, Layer, lerp, clamp01, exW, txt, interpolateColor} from '../motifs';

// ---------------------------------------------------------------- F30 The Rule Wall, complete
type WC = {name: string; c: string; prem: string[]; concl: string; side?: string; dial: boolean; at: string; w: number; sl: string; tw: number};
const WS = 28;
// w: the big card's width; sl/tw: the line that mentions s, and the floor tile's width
const WALL: WC[] = [
  {name: 'sort', c: M.kd, prem: [], concl: '∅ ⊢ ∗ : □', dial: false, at: '3.76s', w: 210, sl: '∅ ⊢ ∗ : □', tw: 196},
  {name: 'var', c: M.tm, prem: ['Γ ⊢ A : s'], concl: 'Γ, x : A ⊢ x : A', side: 'x ∉ Γ', dial: true, at: '5.28s', w: 316, sl: 'Γ ⊢ A : s', tw: 212},
  {name: 'weak', c: M.ctx, prem: ['Γ ⊢ A : B', 'Γ ⊢ C : s'], concl: 'Γ, x : C ⊢ A : B', side: 'x ∉ Γ', dial: true, at: '6.48s', w: 316, sl: 'Γ ⊢ C : s', tw: 226},
  {name: 'form', c: M.ty, prem: ['Γ ⊢ A : s', 'Γ ⊢ B : s'], concl: 'Γ ⊢ A → B : s', dial: true, at: '8.88s', w: 270, sl: 'Γ ⊢ A → B : s', tw: 268},
  {name: 'appl', c: M.app, prem: ['Γ ⊢ M : A → B', 'Γ ⊢ N : A'], concl: 'Γ ⊢ M N : B', dial: false, at: '12.08s', w: 270, sl: 'Γ ⊢ M N : B', tw: 222},
  {name: 'abst', c: M.lam, prem: ['Γ, x : A ⊢ M : B', 'Γ ⊢ A → B : s'], concl: 'Γ ⊢ λx : A. M : A → B', side: undefined, dial: true, at: '13.04s', w: 400, sl: 'Γ ⊢ A → B : s', tw: 268},
  {name: 'conv', c: M.tl, prem: ['Γ ⊢ A : B', 'Γ ⊢ B′ : s'], concl: 'Γ ⊢ A : B′', side: 'if B =β B′', dial: true, at: '14.48s', w: 250, sl: 'Γ ⊢ B′ : s', tw: 226},
];
// the pinning wall: 4 + 3 big cards
const WH = 236, WGAP = 30, R1 = 270, R2 = 540;
const rowOf = (i: number) => (i < 4 ? 0 : 1);
const rowX0 = (r: number) => {
  const cs = WALL.filter((_, i) => rowOf(i) === r);
  const tot = cs.reduce((a, c) => a + c.w, 0) + (cs.length - 1) * WGAP;
  return (1920 - tot) / 2;
};
const cardX = (i: number) => {
  const r = rowOf(i);
  return rowX0(r) + WALL.filter((_, j) => rowOf(j) === r && j < i).reduce((a, c) => a + c.w + WGAP, 0);
};
const cardY = (i: number) => (rowOf(i) ? R2 : R1);
// the two-floor wall: one row of tiles per floor
const TGAP = 16, TX0 = 60, TH = 150, KY = 300, LINEY = 492, TY = 534;
const tileX = (i: number) => TX0 + WALL.slice(0, i).reduce((a, c) => a + c.tw + TGAP, 0);

/** A big rule card for the wall: premisses stacked, a line, the conclusion, the side condition. */
const WallCard: React.FC<{r: WC; x: number; y: number; o?: number; dial?: number | null; dialO?: number}> = ({r, x, y, o = 1, dial = null, dialO = 1}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: r.w, height: WH, opacity: o, boxSizing: 'border-box', padding: '12px 20px', borderRadius: 18,
    background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(r.c, 0.55)}`, borderTop: `6px solid ${r.c}`, boxShadow: '0 14px 34px rgba(0,0,0,0.45)'}}>
    <div style={{...txt(28, 800, r.c), fontFamily: MONO}}>({r.name})</div>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: r.prem.length ? 4 : 44, minHeight: r.prem.length ? 70 : 0, justifyContent: 'flex-end'}}>
      {r.prem.map((p, i) => <Ex key={i} t={p} s={WS} />)}
    </div>
    {r.prem.length ? <div style={{height: 3, background: rgba(C.text, 0.7), margin: '5px 0 5px', borderRadius: 2}} /> : null}
    <div style={{display: 'flex', justifyContent: 'center'}}><Ex t={r.concl} s={WS} /></div>
    {r.side ? <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 2}}><Ex t={r.side} s={24} c={C.dim} /></div> : null}
    {dial !== null ? <Dial x={r.w - 52} y={34} r={18} v={dial} o={dialO} /> : null}
  </div>
) : null;

/** A floor tile: the rule's name, its dial, and the line that mentions s with s set for that floor. */
const Tile: React.FC<{r: WC; x: number; y: number; h?: number; o?: number; v?: number | null; style?: React.CSSProperties}> = ({r, x, y, h = TH, o = 1, v = null, style}) => {
  if (o <= 0) return null;
  const line = v === null ? r.sl : r.sl.replace(/ s$/, v > 0.5 ? ' □' : ' ∗');
  return (
    <div style={{position: 'absolute', left: x, top: y, width: r.tw, height: h, opacity: o, boxSizing: 'border-box', padding: '10px 16px', borderRadius: 16,
      background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(r.c, 0.55)}`, borderTop: `6px solid ${r.c}`, boxShadow: '0 12px 30px rgba(0,0,0,0.45)', ...style}}>
      <div style={{...txt(28, 800, r.c), fontFamily: MONO}}>({r.name})</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: h / 2 + 4, display: 'flex', justifyContent: 'center'}}><Ex t={line} s={28} /></div>
      {v !== null ? <Dial x={r.tw - 48} y={32} r={17} v={v} /> : null}
    </div>
  );
};

export const F30: React.FC = () => {
  const S = useS();
  const outl = S.lin('2.08s', 12);
  const dialIn = S.lin('16.96s', 10);
  const fold = S.on('18.48s') ? S.ease('18.48s', 18) : 0; // the big cards give way to floor tiles
  const hinge = S.on('18.48s') ? S.ease('18.48s', 24, 12) : 0;
  const lineP = S.ease('18.48s', 18);
  const stretch = S.ease('20.16s', 22);
  return (
    <>
      <H color={M.tl}>Seven rules</H>
      {/* phase 1: empty outlines, then big cards pinned as named */}
      {fold < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - fold, transform: `translateY(${-30 * fold}px)`}}>
          {WALL.map((r, i) => {
            const x = cardX(i), y = cardY(i);
            const pin = S.ease(r.at, 14);
            return (
              <React.Fragment key={r.name}>
                {outl > 0 ? <div style={{position: 'absolute', left: x, top: y, width: r.w, height: WH, boxSizing: 'border-box', borderRadius: 18, border: `2px dashed ${rgba(C.dim, 0.55)}`, opacity: outl * (1 - pin)}} /> : null}
                {S.on(r.at) ? (
                  <>
                    <WallCard r={r} x={x} y={y - 22 * (1 - pin)} o={pin} dial={r.dial && S.on('16.96s') ? 0.5 : null} dialO={dialIn} />
                    <div style={{position: 'absolute', left: x + r.w / 2 - 8, top: y - 22 * (1 - pin) - 8, width: 16, height: 16, borderRadius: 8, background: C.stem, border: `2px solid ${C.text}`, opacity: pin}} />
                  </>
                ) : null}
              </React.Fragment>
            );
          })}
          {S.on('7.68s') ? (
            <Layer o={S.lin('7.68s', 10)}>
              <path d={`M${cardX(1) + 8},${R1 - 16} L${cardX(1) + 8},${R1 - 30} L${cardX(2) + WALL[2].w - 8},${R1 - 30} L${cardX(2) + WALL[2].w - 8},${R1 - 16}`} fill="none" stroke={M.ctx} strokeWidth={3} />
            </Layer>
          ) : null}
          <Cap x={(cardX(1) + cardX(2) + WALL[2].w) / 2} w={400} center y={R1 - 66} at="7.68s" s={26} c={M.ctx}>build contexts</Cap>
          <Cap x={cardX(3) + WALL[3].w / 2} w={360} center y={R1 - 66} at="9.84s" s={26} c={M.ty}>builds types and kinds</Cap>
        </div>
      ) : null}
      {/* phase 2, from 'two': a floor line; each dial card becomes a hinged pair of tiles, one per floor */}
      {fold > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, perspective: 1400}}>
          {WALL.map((r, i) => {
            const x = tileX(i);
            const isAppl = r.name === 'appl';
            return (
              <React.Fragment key={r.name}>
                <Tile r={r} x={x} y={KY + 20 * (1 - fold)} o={fold} v={r.dial ? lerp(0.5, 1, hinge) : null}
                  h={isAppl ? lerp(TH, TY + TH - KY, stretch) : TH} />
                {r.dial && hinge > 0 ? (
                  <Tile r={r} x={x} y={TY} o={clamp01(hinge * 1.6)} v={lerp(0.5, 0, hinge)}
                    style={{transformOrigin: `50% ${LINEY - TY}px`, transform: `rotateX(${(1 - hinge) * 150}deg)`}} />
                ) : null}
              </React.Fragment>
            );
          })}
          <Layer>
            <line x1={40} y1={LINEY} x2={40 + 1840 * lineP} y2={LINEY} stroke={M.kd} strokeWidth={3} strokeDasharray="14 8" />
          </Layer>
          <div style={{position: 'absolute', left: tileX(7) - 4, top: KY + 38, width: 110, opacity: S.lin('18.48s', 12, 8), ...txt(28, 700, M.kd), textAlign: 'center'}}>kinds<br /><Ex t="(□)" s={28} /></div>
          <div style={{position: 'absolute', left: tileX(7) - 4, top: TY + 38, width: 110, opacity: S.lin('18.48s', 12, 8), ...txt(28, 700, M.ty), textAlign: 'center'}}>types<br /><Ex t="(∗)" s={28} /></div>
        </div>
      ) : null}
      <Cap x={960} w={1500} center y={S.on('18.48s') ? lerp(R2 + WH + 40, TY + TH + 80, fold) : R2 + WH + 40} at="16.96s" s={32} c={C.text} wt={700}>five mention a sort s: they work on two floors at once</Cap>
      <Cap x={960} w={1500} center y={TY + TH + 136} at="20.88s" s={30} c={M.app}>(appl) spans both floors without one</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F31 Unique, up to conversion
const LIST = [
  {t: 'Subject Reduction', g: 'computing preserves types', at: '4s'},
  {t: 'Church–Rosser', g: 'the order of computing doesn’t matter', at: '6.88s'},
  {t: 'every computation ends', g: '', at: '9.92s'},
];
const PW = 380, PH = 300, PY = 330, P1 = 990, P2 = 1460;
/** A photograph: a pale print border round a dark image. */
const Photo: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, boxSizing: 'border-box', padding: '16px 16px 58px', borderRadius: 6, background: '#e9e4d8', boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}}>
    <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 3, background: '#3c4250', overflow: 'hidden'}}>{children}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: '#2c2a27'}}>x</div>
  </div>
);
export const F31: React.FC = () => {
  const S = useS();
  const u = S.on('11.76s') ? S.lin('11.76s', 12) : 0;
  const amber = S.ease('14.32s', 14);
  const frames = S.ease('20.64s', 16);
  const dev1 = S.lin('21.44s', 20), dev2 = S.lin('25.28s', 20);
  // the white balance: casts from development until the sweep ends
  const SW0 = S.at('28.24s'), SW1 = SW0 + 60;
  const sweep = S.ease('28.24s', 60);
  const live = S.f < SW1;
  const fx1 = S.on('21.44s') && live ? [whiteBalance({temperature: lerp(0.95, 0, sweep), tint: lerp(0.25, 0, sweep)})] : [];
  const fx2 = S.on('25.28s') && live ? [whiteBalance({temperature: lerp(-0.95, 0, sweep), tint: lerp(-0.2, 0, sweep)})] : [];
  const reduct = S.on('28.24s') ? S.lin('28.24s', 20, 30) : 0;
  const eq = S.on('28.24s') ? S.lin('28.24s', 14, 48) : 0;
  const sweepX = lerp(P1 - 20, P2 + PW + 20, sweep);
  const badgeY = 150;
  const leftT = '(λα : ∗. α → α) β';
  return (
    <>
      <H color={M.tl}>Unique, up to conversion</H>
      {LIST.map((r, i) => {
        const o = S.lin(r.at, 12);
        return o > 0 ? (
          <div key={i} style={{position: 'absolute', left: 120, top: 250 + i * 70, opacity: o, display: 'flex', alignItems: 'baseline', gap: 18, whiteSpace: 'nowrap'}}>
            <span style={{...txt(34, 800, M.ok)}}>✓</span>
            <span style={{...txt(32, 700, C.text)}}>{r.t}</span>
            {r.g ? <span style={{...txt(24, 500, C.dim), fontStyle: 'italic'}}>{r.g}</span> : null}
          </div>
        ) : null;
      })}
      <Cap x={120} y={466} at="9.92s" d={10} s={24} c={C.dim}>proofs not shown (Barendregt, 1992)</Cap>
      {u > 0 ? (
        <div style={{position: 'absolute', left: 120, top: 560, opacity: u, display: 'flex', alignItems: 'baseline', gap: 18, whiteSpace: 'nowrap'}}>
          <span style={{...txt(34, 800, interpolateColor(M.ok, M.app, amber))}}>✓</span>
          <span style={{...txt(32, 700, C.text)}}>Uniqueness of Types</span>
          <span style={{...txt(28, 700, M.app), fontStyle: 'italic', opacity: amber}}>up to conversion</span>
        </div>
      ) : null}
      <Ex t="Γ ⊢ A : B₁,  Γ ⊢ A : B₂  ⇒  B₁ =β B₂" s={30} x={120} y={650} o={S.lin('18.48s', 12)} />
      {/* the example: one subject, two photographs */}
      <Ex t="x" s={52} x={(P1 + P2 + PW) / 2 - exW('x', 52) / 2} y={232} o={frames} c={M.tm} />
      {frames > 0 ? (
        <Layer o={frames}>
          <path d={`M${(P1 + P2 + PW) / 2 - 12},${292} L${P1 + PW / 2},${PY - 4}`} stroke={rgba(C.text, 0.5)} strokeWidth={2.5} strokeDasharray="6 6" fill="none" />
          <path d={`M${(P1 + P2 + PW) / 2 + 12},${292} L${P2 + PW / 2},${PY - 4}`} stroke={rgba(C.text, 0.5)} strokeWidth={2.5} strokeDasharray="6 6" fill="none" />
        </Layer>
      ) : null}
      {[{x: P1, fx: fx1, dev: dev1}, {x: P2, fx: fx2, dev: dev2}].map((p, k) => frames > 0 ? (
        <Fx key={k} x={p.x} y={PY + (1 - frames) * 20} w={PW} h={PH} effects={p.fx} style={{opacity: frames}}>
          <Photo>
            <div style={{position: 'absolute', inset: 0, opacity: p.dev}}>
              {k === 0 ? (
                <>
                  <div style={{position: 'absolute', left: 0, right: 0, top: 50, display: 'flex', justifyContent: 'center'}}>
                    <div style={{padding: '4px 12px', borderRadius: 14, border: `2.5px solid ${M.ty}`, background: rgba(M.ty, 0.16)}}><Ex t={leftT} s={26} /></div>
                  </div>
                  <div style={{position: 'absolute', left: 0, right: 0, top: badgeY - 64, display: 'flex', justifyContent: 'center', opacity: reduct * 0.5}}>
                    <Ex t="↓" s={26} c={M.tl} />
                  </div>
                  <div style={{position: 'absolute', left: 0, right: 0, top: badgeY - 30, display: 'flex', justifyContent: 'center', opacity: reduct * 0.5}}>
                    <div style={{padding: '4px 12px', borderRadius: 14, border: `2.5px dashed ${M.ty}`}}><Ex t="β → β" s={34} /></div>
                  </div>
                </>
              ) : (
                <div style={{position: 'absolute', left: 0, right: 0, top: badgeY - 30, display: 'flex', justifyContent: 'center'}}>
                  <div style={{padding: '4px 12px', borderRadius: 14, border: `2.5px solid ${M.ty}`, background: rgba(M.ty, 0.16)}}><Ex t="β → β" s={34} /></div>
                </div>
              )}
            </div>
          </Photo>
        </Fx>
      ) : null)}
      {S.on('28.24s') && S.f < SW1 + 6 ? (
        <div style={{position: 'absolute', left: sweepX - 3, top: PY - 14, width: 6, height: PH + 28, borderRadius: 3, background: rgba('#ffffff', 0.75), boxShadow: '0 0 18px rgba(255,255,255,0.6)', opacity: 1 - S.lin(SW1, 6)}} />
      ) : null}
      <Ex t="=β" s={36} x={(P1 + PW + P2) / 2 - exW('=β', 36) / 2} y={PY + 16 + badgeY - 26} o={eq} />
      <Cap x={(P1 + P2 + PW) / 2} w={700} center y={PY + PH + 40} at="29.6s" s={32} c={C.text} wt={700}>one type, up to computing</Cap>
    </>
  );
};
