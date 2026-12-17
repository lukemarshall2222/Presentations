// Scenes for section 11: The wider world
import React from 'react';
import {C, M, H, MONO, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Ex, Cap, Layer, BedPlan, Sprig, Drop, Pill, lerp, clamp01, exW, chX, txt} from '../motifs';

// ---------------------------------------------------------------- F32 System Fω
const NUM_LINE = 'its functions on numbers: exactly those higher-order arithmetic proves total'.split(' ');
export const F32: React.FC = () => {
  const S = useS();
  const card = S.ease('3.04s', 14);
  const names = S.ease('5.84s', 14);
  const wed = S.ease('9.2s', 18);
  const child = S.ease('12.32s', 16);
  const grid = S.on('grid') ? S.ease('grid', 20) : 0;
  const stone = S.on('22.24s') ? S.ease('22.24s', 22) : 0;
  const poly = S.on('23.92s') ? S.ease('23.92s', 40) : 0;
  const light = S.on('27.2s') ? S.lin('27.2s', 10) : 0;
  // family tree geometry
  const LB = {x: 130, y: 420, w: 300, h: 96}, RB = {x: 550, y: 420, w: 300, h: 96};
  const MY = LB.y + LB.h / 2, MX = (LB.x + LB.w + RB.x) / 2;
  const CB = {x: MX - 160, y: 610, w: 320, h: 84};
  // the numbers line, word by word from 'numbers' to 'total.'
  const t0 = S.at('14.24s'), t1 = S.at('18.76s');
  const BP = {x: 1000, y: 250, w: 820, h: 560};
  return (
    <>
      <H color={M.poly}>System Fω</H>
      {card > 0 ? (
        <div style={{position: 'absolute', left: 120, top: 236 + (1 - card) * 16, opacity: card, padding: '14px 26px', borderRadius: 14, background: C.panel2, border: `2px solid ${C.line}`, display: 'flex', gap: 18, alignItems: 'baseline', whiteSpace: 'nowrap'}}>
          <span style={{...txt(32, 800, C.amber)}}>1972</span>
          <span style={{...txt(30, 500, C.dim)}}>·</span>
          <span style={{...txt(30, 700, C.text)}}>Jean-Yves Girard</span>
          <span style={{...txt(30, 500, C.dim)}}>·</span>
          <span style={{...txt(30, 700, M.poly)}}>System Fω</span>
        </div>
      ) : null}
      {/* the marriage line */}
      {names > 0 ? (
        <>
          <div style={{position: 'absolute', left: LB.x, top: LB.y, width: LB.w, height: LB.h, opacity: names, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${M.tl}`, background: rgba(M.tl, 0.12), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{...txt(30, 800, M.tl)}}>types on types</div>
            <Ex t="λω" s={26} c={M.tl} />
          </div>
          <div style={{position: 'absolute', left: RB.x, top: RB.y, width: RB.w, height: RB.h, opacity: names, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${M.poly}`, background: rgba(M.poly, 0.12), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{...txt(30, 800, M.poly)}}>polymorphism</div>
            <div style={{...txt(24, 600, C.dim), fontStyle: 'italic'}}>terms on types</div>
          </div>
        </>
      ) : null}
      {wed > 0 ? (
        <Layer>
          <line x1={LB.x + LB.w + 4} y1={MY - 5} x2={lerp(LB.x + LB.w + 4, RB.x - 4, wed)} y2={MY - 5} stroke={C.text} strokeWidth={3} />
          <line x1={LB.x + LB.w + 4} y1={MY + 5} x2={lerp(LB.x + LB.w + 4, RB.x - 4, wed)} y2={MY + 5} stroke={C.text} strokeWidth={3} />
          {child > 0 ? <line x1={MX} y1={MY + 6} x2={MX} y2={lerp(MY + 6, CB.y, child)} stroke={C.text} strokeWidth={3} /> : null}
        </Layer>
      ) : null}
      {child > 0 ? (
        <div style={{position: 'absolute', left: CB.x, top: CB.y + (1 - child) * 14, width: CB.w, height: CB.h, opacity: child, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.text}`, background: `linear-gradient(90deg, ${rgba(M.tl, 0.18)}, ${rgba(M.poly, 0.18)})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{...txt(36, 800, C.text)}}>System Fω</span>
        </div>
      ) : null}
      {S.f >= t0 ? (
        <div style={{position: 'absolute', left: 110, top: 730, width: 820, ...txt(28, 600, C.text), fontStyle: 'italic'}}>
          {NUM_LINE.map((w, i) => {
            const fi = lerp(t0, t1 - 8, i / (NUM_LINE.length - 1));
            const o = clamp01((S.f - fi) / 6);
            return <span key={i} style={{color: C.text, opacity: o}}>{w}{' '}</span>;
          })}
        </div>
      ) : null}
      {/* the stepping stone */}
      {stone > 0 ? (
        <>
          <Layer o={stone}>
            <path d={`M${LB.x + 70},${LB.y + LB.h + 4} L${LB.x + 70},${CB.y + CB.h / 2} L${CB.x - 6},${CB.y + CB.h / 2}`} fill="none" stroke={rgba(C.stem, 0.9)} strokeWidth={3} strokeDasharray="4 9" strokeLinecap="round" />
          </Layer>
          <div style={{position: 'absolute', left: LB.x + 70 - 70, top: lerp(LB.y + 20, 572, stone), width: 140, height: lerp(56, 40, stone), borderRadius: '50%', opacity: stone, background: '#5d616b', border: `2px solid ${rgba(M.tl, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 0 rgba(0,0,0,0.35)'}}>
            <Ex t="λω" s={26} c={M.tl} />
          </div>
        </>
      ) : null}
      <Cap x={LB.x + 154} y={532} w={190} at="22.64s" s={24} c={M.tl}>mostly a stepping stone</Cap>
      {/* the grid */}
      <BedPlan {...BP} o={grid} g={{tt: 1, TT: 1, tT: poly}} lit={{tt: light, tT: light, TT: light}} cap={1} q={1} />
      <Cap x={BP.x + 120} y={BP.y + BP.h + 20} at="27.2s" s={28} c={C.text} wt={700}>three of four cells planted</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F33 In real languages
const hsCols = (t: string) => {
  const c: Record<number, string> = {};
  for (let i = 0; i < t.length; i++) if (t[i] === '*' || (t[i] === '-' && t[i + 1] === '>') || (t[i] === '>' && t[i - 1] === '-')) c[i] = M.kd;
  return c;
};
const LEN = 'length : Πα : ∗. List α → nat';
export const F33: React.FC = () => {
  const S = useS();
  const cardO = S.ease('2.72s', 14);
  const lines = [
    {t: '[] :: * -> *', s: 38, at: '4.16s', y: 320},
    {t: 'Maybe :: * -> *', s: 26, at: '5.68s', y: 384},
    {t: 'Either :: * -> * -> *', s: 38, at: '7.44s', y: 430},
  ];
  // the graft
  const GX = 1000, GY = 420, GS = 36;
  const g = S.ease('length', 16);
  const gold = S.ease('15.24s', 12), teal = S.ease('16.64s', 12);
  const tape = S.ease('23.36s', 14);
  const cols: Record<number, string> = {};
  for (let i = 0; i < LEN.length; i++) cols[i] = C.text;
  for (let i = 9; i <= 15; i++) cols[i] = gold > 0.5 ? M.poly : C.text;
  for (let i = 17; i <= 22; i++) if (i !== 21) cols[i] = teal > 0.5 ? M.tl : C.text;
  const stemY = GY + GS * 1.25 + 22;
  const sx0 = chX(GX, GS, 9) - 14, ux = chX(GX, GS, 16), sx1 = chX(GX, GS, 28) + 14;
  const scC = (chX(GX, GS, 9) + chX(GX, GS, 15)) / 2, stC = (chX(GX, GS, 17) + chX(GX, GS, 28)) / 2;
  // List as a parameter
  const drop = S.on('27.84s') ? S.ease('27.84s', 18) : 0;
  const SL = {x: 1250, y: 760, w: 170, h: 70};
  return (
    <>
      <H color={M.kd}>In real languages</H>
      {cardO > 0 ? (
        <div style={{position: 'absolute', left: 120, top: 240, width: 760, height: 360, opacity: cardO, boxSizing: 'border-box', borderRadius: 18, background: C.panel, border: `2px solid ${C.line}`}}>
          <div style={{position: 'absolute', left: 26, top: 18, ...txt(24, 800, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>Haskell 98</div>
          <div style={{position: 'absolute', left: 26, top: 280, display: 'flex', alignItems: 'baseline', gap: 12, ...txt(26, 600, C.dim), fontStyle: 'italic', opacity: S.lin('5.68s', 12), whiteSpace: 'nowrap'}}>
            <Ex t="*" s={28} c={M.kd} /><span>is Haskell’s</span><Ex t="∗" s={28} />
          </div>
        </div>
      ) : null}
      {lines.map((l, i) => <Ex key={i} t={l.t} s={l.s} x={146} y={l.y} cols={hsCols(l.t)} o={S.lin(l.at, 12)} />)}
      {/* the graft: one type, from two lines */}
      <Ex t={LEN} s={GS} x={GX} y={GY} cols={cols} o={g} />
      {g > 0 ? (
        <Layer o={g}>
          <line x1={sx0} y1={stemY} x2={ux - 6} y2={stemY} stroke={gold > 0.5 ? rgba(M.poly, 0.85) : C.stem} strokeWidth={10} strokeLinecap="round" />
          <line x1={ux + 6} y1={stemY} x2={sx1} y2={stemY} stroke={teal > 0.5 ? rgba(M.tl, 0.85) : C.stem} strokeWidth={10} strokeLinecap="round" />
          <line x1={ux - 10} y1={stemY + 12} x2={ux + 10} y2={stemY - 12} stroke={C.text} strokeWidth={3} />
          {tape > 0 ? (
            <g opacity={tape}>
              <rect x={ux - 26} y={stemY - 16} width={52 * tape} height={32} rx={5} fill={rgba('#e9e4d8', 0.85)} />
              {[0, 1, 2, 3].map(i => <line key={i} x1={ux - 22 + i * 13} y1={stemY - 16} x2={ux - 30 + i * 13} y2={stemY + 16} stroke="#b8ad95" strokeWidth={3} opacity={tape} />)}
            </g>
          ) : null}
        </Layer>
      ) : null}
      <Cap x={scC} w={300} center y={GY - 52} at="15.24s" s={26} c={M.poly}>for every type α</Cap>
      <Cap x={scC} w={300} center y={GY - 92} at="20.24s" s={26} c={M.poly} wt={800} it={false}>from polymorphism</Cap>
      <Cap x={stC} w={360} center y={stemY + 22} at="16.64s" s={26} c={M.tl}>a list of α gives a number</Cap>
      <Cap x={stC} w={360} center y={stemY + 60} at="23.36s" s={26} c={M.tl} wt={800} it={false}>from type constructors</Cap>
      <Cap x={ux} w={420} center y={stemY + 112} at="23.36s" d={8} s={26} c={C.dim}>one type, from two lines</Cap>
      {/* List itself as a parameter */}
      <Pill x={1000} y={672} t="Haskell" c={C.text} s={26} o={S.lin('25.84s', 10)} />
      <Pill x={1160} y={672} t="Scala" c={C.text} s={26} o={S.lin('26.4s', 10)} />
      {S.on('27.84s') ? (
        <>
          <Ex t="f : ∗ → ∗" s={34} x={1000} y={SL.y + 12} o={S.lin('27.84s', 10)} />
          <div style={{position: 'absolute', left: SL.x, top: SL.y, width: SL.w, height: SL.h, boxSizing: 'border-box', borderRadius: 14, border: `3px dashed ${rgba(M.kd, 0.8)}`, opacity: S.lin('27.84s', 10)}} />
          <Drop t="List" x0={1560} y0={690} x1={SL.x + SL.w / 2} y1={SL.y + SL.h / 2 + 8} p={drop} s={32} />
          <Illus x={1460} y={SL.y + 80} t="for example" at="27.84s" />
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F34 Mini ID card
type Row = {k: string; v: React.ReactNode; at?: string};
export const F34: React.FC = () => {
  const S = useS();
  const rows: Row[] = [
    {k: 'Name', v: <Ex t="λω" s={32} c={M.tl} />, at: '1.04s'},
    {k: '', v: 'types that depend on types', at: '2.56s'},
    {k: 'Extended to', v: 'System Fω (Girard, 1972)'},
    {k: 'New', v: <span>type constructors · kinds · <Ex t="□" s={30} style={{display: 'inline-block'}} /></span>, at: '4.96s'},
    {k: 'Rules', v: 'seven, most on two floors', at: '8.72s'},
    {k: 'Kept', v: 'Subject Reduction, Church–Rosser, every computation ends', at: '12.48s'},
    {k: '', v: <span style={{color: M.app}}>types unique up to conversion</span>, at: '14.48s'},
  ];
  const LX = 820, LY = 290, LW = 900;
  let y = LY + 84;
  return (
    <>
      <H color={M.kd}>In short</H>
      {/* the herbarium sheet with a pressed sprig */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 1640, height: 760, borderRadius: 10, background: '#20242b', border: `2px solid ${C.line}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(1.8)', transformOrigin: '470px 880px'}}>
        <Sprig x={470} y={880} k={['s', 's']} sp={70} dh={80} c={M.kd} />
      </div>
      {[[470, 850, 0], [452, 700, 0], [488, 700, 0]].map(([x, yy, r], i) => (
        <div key={i} style={{position: 'absolute', left: x - (i ? 20 : 36), top: yy - 8, width: i ? 40 : 72, height: i ? 16 : 20, background: rgba('#e9e4d8', 0.5), transform: `rotate(${r}deg)`}} />
      ))}
      <Ex t="∗ → ∗" s={30} x={470 - exW('∗ → ∗', 30) / 2} y={930} />
      {/* the specimen label */}
      <div style={{position: 'absolute', left: LX, top: LY, width: LW, height: 600, borderRadius: 8, background: C.panel2, border: `2px solid ${rgba(M.kd, 0.6)}`, overflow: 'hidden'}}>
        <div style={{height: 56, background: M.kd, display: 'flex', alignItems: 'center', paddingLeft: 24, ...txt(26, 800, C.bg), letterSpacing: 3, textTransform: 'uppercase'}}>Specimen</div>
      </div>
      {rows.map((r, i) => {
        const o = r.at ? S.lin(r.at, 14) : 1;
        const ry = y;
        y += i === 0 ? 54 : r.k === 'Kept' ? 96 : 68;
        return (
          <div key={i} style={{position: 'absolute', left: LX + 28, top: ry, width: LW - 56, display: 'flex', gap: 20, alignItems: 'baseline', opacity: o, transform: `translateX(${(1 - o) * -8}px)`}}>
            <div style={{width: 190, flex: 'none', ...txt(26, 800, C.dim)}}>{r.k ? r.k + ':' : ''}</div>
            <div style={{...txt(30, 600, C.text)}}>{r.v}</div>
          </div>
        );
      })}
    </>
  );
};
