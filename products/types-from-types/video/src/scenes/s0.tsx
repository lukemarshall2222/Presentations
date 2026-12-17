// Scenes for section 0: Cold open
import React from 'react';
import {C, M, H, In, rgba, useS} from '../kit';
import {Ex, Badge, Cap, Machine, machGeo, Drop, Tower, BedPlan, bedGeo, Layer, Pill, lerp, clamp01, exW, useFade, txt, CW} from '../motifs';

// ---------------------------------------------------------------- F01 One shape, many types
const TOP = [
  {t: 'β → β', x: 170},
  {t: 'γ → γ', x: 440},
  {t: '(γ → β) → (γ → β)', x: 710},
];
const BS = 46, BY = 262;
// operand spans [a, b) and the arrow index of each badge
const HALVES = [[[0, 1], [4, 5], 2], [[0, 1], [4, 5], 2], [[0, 7], [10, 17], 8]] as const;
export const F01: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const badgeIn = S.sp('0.4s');
  const tint = S.ease('1.68s', 14);
  // the rubbing: sheet settles, graphite rubs, then lifts away as the template
  const sheetIn = S.ease('template', 14);
  const rub = S.lin('template', 30, 4);
  const arrowsShow = S.ease('3.84s', 12);
  const rightShow = S.ease('5.12s', 12);
  const lift = S.ease('5.12s', 24, 14);
  const sheetO = S.on('template') ? (1 - lift) : 0;
  const tplO = S.on('5.12s', 14) ? clamp01(lift * 1.4) : 0;
  const fold = S.ease('machine', 22);
  const MX = 860, MY = 470, MW = 460;
  const g = machGeo(MX, MY, MW);
  const sx0 = 140, sx1 = 1240, sy0 = BY - 26, sy1 = BY + 92;
  const tx = lerp(1350, MX + 40, fold), ty = lerp(BY - 6, MY + 110, fold);
  return (
    <>
      <H color={M.ty}>One shape, many types</H>
      {TOP.map((b, i) => {
        const [l, r, ai] = HALVES[i];
        const w = BS * CW;
        return (
          <div key={i} style={{position: 'absolute', left: b.x, top: BY + (1 - badgeIn) * 30, opacity: Math.min(1, badgeIn * 1.6) * (S.on('machine') ? lerp(1, 0.45, fold) : 1)}}>
            <Badge t={b.t} s={BS} />
            {tint > 0 ? [l, r].map((sp, k) => (
              <div key={k} style={{position: 'absolute', left: BS * 0.5 + 2.5 + sp[0] * w - 3, top: BS * 0.22 + 2.5 + BS * 1.25 - 4, width: (sp[1] - sp[0]) * w + 6, height: 6, borderRadius: 3, background: [C.amber, C.green, C.blue][i], opacity: 0.8 * tint}} />
            )) : null}
            <span style={{display: 'none'}}>{ai}</span>
          </div>
        );
      })}
      {/* the rubbing sheet */}
      {sheetO > 0 ? (
        <div style={{position: 'absolute', left: sx0, top: lerp(sy0 - 60, sy0, sheetIn) - lift * 60, width: sx1 - sx0, height: sy1 - sy0, opacity: sheetO * sheetIn,
          background: 'rgba(235,231,224,0.88)', borderRadius: 6, boxShadow: '0 12px 30px rgba(0,0,0,0.4)', overflow: 'hidden'}}>
          <svg width={sx1 - sx0} height={sy1 - sy0} style={{position: 'absolute', left: 0, top: 0}}>
            {Array.from({length: 70}).map((_, i) => {
              const x = i * 17;
              const on = x / (sx1 - sx0) < rub;
              return on ? <line key={i} x1={x} y1={sy1 - sy0 + 6} x2={x + 40} y2={-6} stroke="#5d6068" strokeWidth={6} opacity={0.22} /> : null;
            })}
          </svg>
          {TOP.map((b, i) => {
            const [l, r, ai] = HALVES[i];
            const w = BS * CW, ox = b.x - sx0 + BS * 0.5 + 2.5, oy = BY - sy0 + BS * 0.22 + 2.5;
            const mid = (sp: readonly number[]) => ox + ((sp[0] + sp[1]) / 2) * w;
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: ox + ai * w, top: oy, width: w, textAlign: 'center', opacity: arrowsShow, ...txt(BS, 700, '#2b2e35'), fontFamily: 'inherit'}}><Ex t="→" s={BS} c="#2b2e35" /></div>
                <div style={{position: 'absolute', left: mid(l) - w / 2, top: oy, opacity: arrowsShow}}><Ex t="♦" s={BS} c="#2b2e35" /></div>
                <div style={{position: 'absolute', left: mid(r) - w / 2, top: oy, opacity: rightShow}}><Ex t="♦" s={BS} c="#2b2e35" /></div>
              </React.Fragment>
            );
          })}
        </div>
      ) : null}
      {/* the template the sheet carries away; it folds into the machine */}
      {tplO > 0 && fold < 1 ? (
        <div style={{position: 'absolute', left: tx, top: ty, opacity: tplO * (1 - fold), transform: `scale(${lerp(1, 0.7, fold)})`, transformOrigin: '0 0', padding: '10px 22px', borderRadius: 8, background: 'rgba(235,231,224,0.9)'}}>
          <Ex t="♦ → ♦" s={50} c="#2b2e35" />
        </div>
      ) : null}
      <Cap x={1350} y={BY + 92} at="5.6s" out="machine" s={26}>the shared shape</Cap>
      {/* List<T> */}
      <In at="list" x={140} y={450}>
        <div style={{padding: '16px 28px', borderRadius: 16, background: '#0d1018', border: `2px solid ${S.on('16.92s') ? M.ty : rgba(C.slate, 0.5)}`, boxShadow: S.on('16.92s') ? `0 0 ${30 * S.lin('16.92s', 14, 8)}px ${rgba(M.ty, 0.4)}` : undefined, display: 'flex', alignItems: 'center'}}>
          <Ex t="List<" s={44} c={M.ty} />
          <div style={{position: 'relative', width: exW(S.on('16.92s', 10) ? 'nat' : 'T', 44), transition: 'none'}}>
            {S.on('16.92s', 10) ? <Ex t="nat" s={44} c={M.ty} /> : <Ex t="T" s={44} c={C.dim} />}
          </div>
          <Ex t=">" s={44} c={M.ty} />
        </div>
      </In>
      {S.on('16.92s') && !S.on('16.92s', 10) ? <Drop t="nat" x0={460} y0={380} x1={300} y1={478} p={S.ease('16.92s', 10)} s={30} sink /> : null}
      <In at="11.6s" x={140} y={590}><Badge t="List nat" s={34} /></In>
      <In at="11.6s" d={6} x={420} y={590}><Badge t="List bool" s={34} /></In>
      <In at="15.2s" x={140} y={690}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <Badge t="List" s={34} c={C.dim} ink={C.dim} dash />
          <span style={txt(28, 600, C.dim)}><i>not a type</i></span>
        </div>
      </In>
      {/* the Type Machine */}
      <Machine x={MX} y={MY} w={MW} label="λα : ∗. α → α" ls={34} hop="∗" out="∗" o={fold} style={{transform: `scale(${lerp(0.85, 1, fold)})`, transformOrigin: `${MX + MW / 2}px ${MY + 140}px`}} />
      {S.on('21.92s') ? <Drop t="β" x0={g.hx - 160} y0={g.hy - 110} x1={g.hx} y1={g.hy + 30} p={S.ease('21.92s', 16)} s={36} sink /> : null}
      {S.on('25.2s') ? <Drop t="γ" x0={g.hx - 160} y0={g.hy - 110} x1={g.hx} y1={g.hy + 30} p={S.ease('25.2s', 16)} s={36} sink /> : null}
      {[{t: 'β → β', at: '23.84s', y: 740}, {t: 'γ → γ', at: '26.4s', y: 830}].map((r, i) => S.on(r.at) ? (
        <div key={i} style={{position: 'absolute', left: lerp(g.cx - 40, 1460, S.ease(r.at, 16)), top: lerp(g.cy - 20, r.y, S.ease(r.at, 16)), opacity: S.lin(r.at, 6)}}>
          <Badge t={r.t} s={36} fill={0.22} />
        </div>
      ) : null)}
      <In at="26.4s" d={10} x={1460} y={920}><Badge t="(γ → β) → (γ → β)" s={30} dash /></In>
      <Cap x={MX + MW / 2} y={MY + 250} w={MW} center at="31.2s" s={40} c={M.ty} wt={800}>type constructor</Cap>
      {fade('31.2s') ? null : null}
    </>
  );
};

// ---------------------------------------------------------------- F02 Three questions
const BP = {x: 150, y: 250, w: 1160, h: 690};
export const F02: React.FC = () => {
  const S = useS();
  const bg = bedGeo(BP.x, BP.y, BP.w, BP.h);
  const labels = [
    {t: 'What is a machine’s type?', at: '13.6s', dy: 0, rot: -4},
    {t: 'Who checks a type is well formed?', at: '17.52s', dy: 82, rot: 3},
    {t: 'Is a computed type the same type?', at: '22.64s', dy: 164, rot: -3},
  ];
  const tow = S.ease('25.2s', 24);
  return (
    <>
      <H color={M.tl}>Three questions</H>
      <BedPlan {...BP} g={{tt: S.ease('0.64s', 30), TT: S.ease('5.76s', 34)}} lit={{TT: S.on('5.76s') ? 1 - S.lin('5.76s', 40, 30) * 0.6 : 0}} cap={S.lin('light', 14)} q={S.lin('light', 14)} />
      <Cap x={bg.px(0) + 16} y={bg.py(0) + 12} at="0.64s" s={24} c={M.lam} it={false}>terms depending on terms</Cap>
      <Cap x={bg.px(1) + 16} y={bg.py(1) + 12} at="5.76s" s={24} c={M.tl} it={false}>types depending on types</Cap>
      {labels.map((l, i) => {
        if (!S.on(l.at)) return null;
        const p = S.sp(l.at, 0, {damping: 13});
        return (
          <div key={i} style={{position: 'absolute', left: bg.px(1) + 28, top: bg.py(1) + 66 + l.dy * 0.95 - (1 - p) * 40, opacity: Math.min(1, p * 1.6), transform: `rotate(${l.rot}deg)`, transformOrigin: '10% 100%'}}>
            <div style={{padding: '8px 16px', borderRadius: 8, background: '#efe9dc', boxShadow: '0 6px 16px rgba(0,0,0,0.45)', ...txt(25, 700, '#22252b'), whiteSpace: 'nowrap'}}>{l.t}</div>
            <div style={{position: 'absolute', left: 26, top: '100%', width: 6, height: 26, background: '#cdbf9f'}} />
          </div>
        );
      })}
      <Tower x={1530} y={800} w={200} fh={Math.max(1, 100 * tow)} p={[tow, tow, tow, tow]} names={false} nums={false} o={0.85 * tow} />
      {Array.from({length: 7}).map((_, i) => S.on('26.72s', i * 2) ? (
        <div key={i} style={{position: 'absolute', left: 1424 + i * 60, top: 840, width: 48, height: 30, borderRadius: 15, border: `2.5px solid ${rgba(C.text, 0.7)}`, background: rgba(C.text, 0.06), opacity: S.lin('26.72s', 8, i * 2)}} />
      ) : null)}
      <Cap x={1424} y={890} at="26.72s" d={14} s={24} it>seven rules</Cap>
    </>
  );
};
