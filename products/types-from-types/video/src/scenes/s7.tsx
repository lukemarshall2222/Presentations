// Scenes for section 7: Forming types, on two floors
import React from 'react';
import {C, M, H, In, rgba, useS} from '../kit';
import {Ex, Badge, Cap, Layer, Rule, ruleGeo, Dial, Sprout, Flags, FRow, MiniMach, Shelf, lerp, clamp01, exW, txt, CW} from '../motifs';

// ---------------------------------------------------------------- F21 (form)
const FORM_P = ['Γ ⊢ A : s', 'Γ ⊢ B : s'], FORM_C = 'Γ ⊢ A → B : s';
const Pattern: React.FC<{x: number; y: number; o: number; labs?: [string, string]; c: string; lo?: number}> = ({x, y, o, labs, c, lo = 0}) => o > 0 ? (
  <>
    <Layer o={o}>
      <Sprout x={x} y={y} h={80} g={1} c={c} leaves={3} />
      <Sprout x={x + 280} y={y} h={80} g={1} c={c} leaves={3} />
      <path d={`M${x + 20},${y - 60} Q${x + 140},${y - 130} ${x + 250},${y - 60}`} fill="none" stroke="#a98a5f" strokeWidth={5} />
      <path d={`M${x + 232},${y - 76} L${x + 254},${y - 58} L${x + 226},${y - 52}`} fill="none" stroke="#a98a5f" strokeWidth={5} strokeLinejoin="round" />
    </Layer>
    {labs ? labs.map((l, i) => <Ex key={i} t={l} s={24} c={C.dim} x={x - 24 + i * 280} y={y + 8} o={o * lo} />) : null}
  </>
) : null;
export const F21: React.FC = () => {
  const S = useS();
  const RX = 120, RY = 250, RW = 640, RS = 32;
  const g = ruleGeo(RX, RY, RW, FORM_P, FORM_C, RS);
  const merge = S.ease('8.4s', 18);
  const dial = S.on('kind') ? S.ease('18s', 8) : S.on('type') ? 0 : 0.5;
  const TX = 880, TW = 900, UY = 300, LY = 640, TH = 250;
  const lift = S.ease('18s', 24);
  return (
    <>
      <H color={M.ty}>(form)</H>
      <Rule x={RX} y={RY} w={RW} name="form" c={M.ty} prem={FORM_P} concl={FORM_C} hideC={S.on('8.4s', 16) ? [] : [12]} s={RS} o={S.lin('4.24s', 12)} dial={dial} />
      {S.on('8.4s') && !S.on('8.4s', 16) ? [0, 1].map(i => (
        <Ex key={i} t="s" s={RS} x={lerp(g.px(i, 8), g.cx(12), merge) - RS * CW / 2} y={lerp(g.pTop, g.cTop, merge)} c={M.kd} style={{textShadow: `0 0 10px ${rgba(M.kd, 0.8)}`}} />
      )) : null}
      <Cap x={RX} y={RY + 210} at="8.4s" d={10} s={26}>if A and B both have sort s, so does A → B</Cap>
      {/* two terraces */}
      {[{y: UY, n: 'kinds', c: M.kd}, {y: LY, n: 'types', c: M.ty}].map((t, i) => (
        <div key={i} style={{position: 'absolute', left: TX, top: t.y, width: TW, height: TH, opacity: S.lin('type', 12), borderRadius: 14, background: `linear-gradient(180deg, transparent 0, transparent 70%, ${C.soil} 70%)`, borderBottom: `10px solid #4a443c`}}>
          <div style={{position: 'absolute', right: 16, top: 10, ...txt(24, 800, t.c), letterSpacing: 2, textTransform: 'uppercase'}}>{t.n}</div>
        </div>
      ))}
      <Pattern x={TX + 120} y={LY + 200} o={S.lin('10.96s', 12)} c={M.ty} labs={['(6)', '(7)']} lo={S.lin('15.92s', 10)} />
      <In at="13.6s" x={TX + 470} y={LY + 70}><Ex t="(8)" s={24} c={C.dim} /><Ex t="α : ∗, β : ∗ ⊢ α → β : ∗" s={26} /></In>
      {S.on('18s') ? <Pattern x={TX + 120} y={lerp(LY + 200, UY + 200, lift)} o={1} c={M.kd} labs={['(5)', '(5)']} lo={S.lin('20.64s', 10)} /> : null}
      <In at="20.64s" x={TX + 470} y={UY + 70}><Ex t="(9)" s={24} c={C.dim} /><Ex t="α : ∗ ⊢ ∗ → ∗ : □" s={26} /></In>
      {S.on('26.32s') ? (
        <>
          <Layer o={S.lin('26.32s', 10)}><path d={`M${TX - 20},${UY + 20} H${TX - 40} V${LY + TH - 20} H${TX - 20}`} fill="none" stroke={C.text} strokeWidth={4} /></Layer>
          <Cap x={TX - 250} y={UY + 270} at="26.32s" s={30} c={C.text} wt={700}>same move</Cap>
        </>
      ) : null}
      <Cap x={TX + 380} y={UY + TH + 22} at="27.84s" s={26} c={C.dim}>↕ one floor</Cap>
      <Cap x={RX} y={RY + 400} at="22.96s" s={28} c={C.text} wt={700}>one rule, for arrow types and arrow kinds</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F22 (appl) and (abst), on two floors
const ABS_P = ['Γ, x : A ⊢ M : B', 'Γ ⊢ A → B : s'], ABS_C = 'Γ ⊢ λx : A. M : A → B';
export const F22: React.FC = () => {
  const S = useS();
  const AX = 680, AY = 240, AW = 1140, AS = 30;
  const g = ruleGeo(AX, AY, AW, ABS_P, ABS_C, AS);
  const trace = S.ease('6s', 20);
  const colO = S.on('missing') ? 1 - S.lin('missing', 12) : 1;
  const walk = S.on('27.76s') ? clamp01(S.lin('27.76s', 90)) : 0;
  const gather = S.ease('32s', 20);
  return (
    <>
      <H color={M.lam}>(appl) and (abst), on two floors</H>
      <Rule x={100} y={AY} w={540} name="appl" c={M.app} prem={['Γ ⊢ M : A → B', 'Γ ⊢ N : A']} concl="Γ ⊢ M N : B" s={26} o={S.lin(0, 12)} />
      <In at="1.44s" x={430} y={AY + 16}><div style={{padding: '2px 12px', borderRadius: 8, border: `2px solid ${M.app}`, ...txt(22, 700, M.app)}}>unchanged</div></In>
      <Rule x={AX} y={AY} w={AW} name="abst" c={M.lam} prem={ABS_P} concl={ABS_C} s={AS} o={S.lin('abst', 12)} pOp={[1, S.ease('3.68s', 14)]} dial={S.on('9.36s') ? 0.5 : null} dialO={S.lin('9.36s', 10)} />
      {trace > 0 ? (
        <>
          {[{x: g.cx(15) - AS * CW / 2, y: g.cTop}, {x: g.px(1, 4) - AS * CW / 2, y: g.pTop}].map((b, i) => (
            <div key={i} style={{position: 'absolute', left: b.x - 6, top: b.y - 2, width: 5 * AS * CW + 12, height: AS * 1.3, borderRadius: 8, border: `2.5px solid ${M.ty}`, background: rgba(M.ty, 0.12), opacity: trace}} />
          ))}
          <Layer><line x1={g.cx(17)} y1={g.cTop - 2} x2={g.px(1, 6)} y2={g.pTop + AS * 1.28} stroke={M.ty} strokeWidth={3} opacity={trace} /></Layer>
        </>
      ) : null}
      <Cap x={AX + 30} y={AY + 230} at="6s" d={10} s={24} c={M.ty}>the function type it hands out must be well formed</Cap>
      {/* two floors */}
      {colO > 0 ? (
        <div style={{opacity: colO}}>
          {[{x: 100, v: 0, at: '13.92s', k: 'terms (s ≡ ∗)'}, {x: 980, v: 1, at: '18.24s', k: 'constructors (s ≡ □)'}].map((c, i) => (
            <div key={i} style={{opacity: S.lin('floors', 12)}}>
              <div style={{position: 'absolute', left: c.x, top: 560, width: 840, height: 400, borderRadius: 18, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.6)}} />
              <Dial x={c.x + 70} y={640} r={28} v={c.v} />
              <div style={{position: 'absolute', left: c.x + 140, top: 600, ...txt(28, 700, c.v ? M.kd : M.tm)}}>{c.k}</div>
            </div>
          ))}
          <In at="13.92s" x={160} y={720}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><Ex t="M" s={40} /><Badge t=": (α → β) → γ" s={34} /></div></In>
          <Cap x={160} y={800} at="13.92s" d={8} s={24}>ordinary functions on terms</Cap>
          <In at="18.24s" x={1040} y={720}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><Ex t="F" s={40} c={M.ty} /><Badge t=": (∗ → ∗) → ∗" s={34} c={M.kd} /></div></In>
          <MiniMach x={1050} y={820} s={1.3} o={S.lin('22.88s', 10)} />
          <In at="22.88s" x={1160} y={850}><Ex t="λα : ∗ → ∗. α γ" s={30} /></In>
        </div>
      ) : null}
      {/* walled gardens with no gate */}
      {S.on('missing') ? (
        <div style={{opacity: S.lin('missing', 12, 8)}}>
          {[{y: 520, n: 'type floor', c: M.ty}, {y: 760, n: 'term floor', c: M.tm}].map((w, i) => (
            <div key={i} style={{position: 'absolute', left: 420, top: w.y, width: 1080, height: 190, borderRadius: 8, background: rgba('#2f3a2a', 0.6), border: `12px solid #6b6257`, boxSizing: 'border-box'}}>
              <div style={{position: 'absolute', left: -380, top: 60, width: 340, textAlign: 'right', ...txt(28, 700, w.c)}}>{w.n}</div>
            </div>
          ))}
          {/* a term walks the wall, looking for a gate */}
          {walk > 0 ? (() => {
            const per = 2 * (1080 + 190);
            let d = walk * per * 0.9;
            let x = 420, y = 760;
            if (d < 1080) { x += d; } else if (d < 1270) { x += 1080; y += d - 1080; } else if (d < 2350) { x += 1080 - (d - 1270); y += 190; } else { y += 190 - (d - 2350); }
            return <div style={{position: 'absolute', left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: 22, background: rgba(M.tm, 0.3), border: `2px solid ${M.tm}`, display: 'flex', justifyContent: 'center', alignItems: 'center'}}><Ex t="t" s={26} /></div>;
          })() : null}
          <Cap x={560} y={966} at="27.76s" d={20} s={26} c={M.bad}>no gate: no term takes a type</Cap>
          {[0, 1, 2].map(i => <MiniMach key={i} x={lerp(500 + i * 360, 780 + i * 150, gather)} y={570} s={1.2} o={S.lin('missing', 12, 8)} />)}
          <Cap x={1190} y={590} at="32s" s={26} c={M.ty}>functions on types: the type floor only</Cap>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F23 Typing a type computation
export const F23: React.FC = () => {
  const S = useS();
  const lit = (k: string | number) => S.lin(k, 10);
  const rows: FRow[] = [
    {f: true, t: 'β : ∗', d: 0, o: lit('9.52s')},
    {n: '10', t: '∗ : □', r: 'weak', d: 1, o: lit('9.52s')},
    {f: true, t: 'α : ∗', d: 1, o: lit('9.52s')},
    {n: '11', t: 'α : ∗', r: 'var', d: 2, o: lit('9.52s')},
    {n: '12', t: 'α → α : ∗', r: 'form', d: 2, o: lit('13.68s')},
    {n: '13', t: '∗ → ∗ : □', r: 'form', d: 2, o: lit('16s')},
    {n: '14', t: 'λα : ∗. α → α : ∗ → ∗', r: 'abst on (12), (13)', d: 1, o: lit('18.96s')},
    {n: '15', t: 'β : ∗', r: 'var', d: 1, o: lit('22.96s')},
    {n: '16', t: '(λα : ∗. α → α) β : ∗', r: 'appl on (14), (15)', d: 1, o: lit('25.2s')},
    {n: '17', t: 'β → β : ∗', r: 'form on (15), (15)', d: 1, o: lit('31.92s')},
  ];
  const RX = 1000, RY = 640, RS = 36;
  const R = '(λα : ∗. α → α) β  →β  β → β';
  const lx = RX + exW('(λα : ∗. α → α) β', RS) / 2, rx = RX + exW(R, RS) - exW('β → β', RS) / 2, mx = RX + exW('(λα : ∗. α → α) β  →', RS);
  const slide = S.ease('34.4s', 24);
  const gotStar = S.on('25.2s');
  return (
    <>
      <H color={M.ty}>Typing a type computation</H>
      <Flags x={80} y={250} rows={rows} s={26} lh={52} rx={640} />
      <Dial x={560} y={250 + 5 * 52 + 20} r={18} v={1} o={lit('16s')} />
      {/* the goal */}
      <Shelf x={RX} y={240} items={[{t: 'β : ∗'}]} s={30} o={lit('1.04s')} />
      <In at="1.04s" x={RX} y={350}><Ex t="(λα : ∗. α → α) β" s={44} /></In>
      {S.on('8.16s') ? (
        <div style={{position: 'absolute', left: RX + exW('(λα : ∗. α → α) β', 44) / 2 - 40, top: 430, opacity: lit('8.16s')}}>
          <Badge t={gotStar ? ': ∗' : ': ?'} s={34} c={M.kd} fill={gotStar ? 0.25 : 0.1} dash={!gotStar} />
        </div>
      ) : null}
      {/* the reduction, both sides with their kind */}
      <In at="30.4s" x={RX} y={RY}><Ex t={R} s={RS} /></In>
      {S.on('31.92s') ? [lx, rx].map((x, i) => {
        const cx = lerp(x, mx, slide);
        return <div key={i} style={{position: 'absolute', left: cx - 30, top: RY + 64, opacity: lit('31.92s')}}><Badge t="∗" s={34} c={M.kd} fill={0.25} /></div>;
      }) : null}
      <Cap x={RX} y={RY + 140} at="35.76s" s={30} c={M.kd} wt={700}>Subject Reduction, one floor up</Cap>
    </>
  );
};
