// What do means: do in an IO program; the four rules; a line that isn't unit; translating increment (pause).
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {LeanCard, leanGeom, LEAN, fixW} from '../lean';
import {TerminalCard} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {Mono, RuleLine, cardW, cardH, Band, NopeG, nopeGeom, Reply, Roll, lerp, smooth, cl01} from '../world';
import {Dial} from '../coupling';
import {RECAP_IO, INC_LET, INC_LET_BINDS_BODY, OOPS, OOPS_ERR, INCREMENT, INCREMENT_BINDS, INCREMENT_OUT, INC_LET_HEAD, RULE2, RULE2_TR, RULES_SHORT} from '../code';

const Panel: React.FC<{x: number; y: number; w: number; h: number; o?: number; dy?: number; sc?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, o = 1, dy = 0, sc = 1, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `translateY(${dy}px) scale(${sc})`, transformOrigin: '0 0', ...style}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}} />
    {children}
  </div>
);
const NumChip: React.FC<{x: number; y: number; n: number; c?: string}> = ({x, y, n, c = C.blue}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 50, height: 50, borderRadius: 25, background: rgba(c, 0.16), border: `2.5px solid ${c}`, color: c, fontFamily: MONO, fontWeight: 700, fontSize: 28, lineHeight: '45px', textAlign: 'center'}}>{n}</div>
);

// ------------------------------------------------------------------ S0101 Do, as you've seen it
const C1 = {x: 100, y: 290, s: 36};
export const S0101: React.FC = () => {
  const S = useS();
  const L = RECAP_IO.split('\n');
  const W = cardW(L, C1.s), g = leanGeom(C1.x, C1.y, C1.s);
  // type the program on, line by line
  const tot = L.reduce((a, l) => a + l.length, 0);
  let left = Math.floor(tot * S.lin('prog', 50, 4));
  const shown = L.map(l => { const n = Math.max(0, Math.min(l.length, left)); left -= l.length; return l.slice(0, n); });
  // the cursor steps down lines 2..6, one per beat
  const step = (i: number) => S.at('order', 4 + i * 13);
  const cur = S.on('order', 4) ? Math.min(4, Math.floor((S.f - S.at('order', 4)) / 13)) : -1;
  const curO = S.on('order', 4) ? 1 - S.lin('arrow', 10, -6) : 0;
  const lit = (k: string, c: string, lines: number[]) => lines.map(n => <Band key={k + n} x={C1.x + 2} w={W - 4} top={g.line(n)} h={g.lh} c={c} p={S.ease(k, 10)} />);
  const TX = 1060, TY = 290;
  const legend = [
    {k: 'arrow', c: C.violet, t: <>{fixW('let … ←')}  runs an action and names its result</>},
    {k: 'coleq', c: C.gold, t: <>{'let … :='}  names a value, runs nothing</>},
    {k: 'own', c: C.blue, t: <>a line on its own  runs an action for its effect</>},
  ];
  const actO = S.ease('action', 12) * (1 - S.lin('arrow', 10, -4));
  return (<>
    <H at="prog">Do, as you've seen it</H>
    <LeanCard x={C1.x} y={C1.y} s={C1.s} w={W} lines={shown} at="prog" />
    {cur >= 0 && curO > 0 ? <div style={{position: 'absolute', left: C1.x - 34, top: g.mid(cur + 2) - 14, width: 0, height: 0, borderTop: '14px solid transparent', borderBottom: '14px solid transparent', borderLeft: `22px solid ${C.gold}`, opacity: curO, transform: `translateY(${(1 - smooth((S.f - step(cur)) / 6)) * -g.lh * (cur > 0 ? 1 : 0)}px)`}} /> : null}
    {cur >= 0 && curO > 0 ? <Band x={C1.x + 2} w={W - 4} top={g.line(cur + 2)} h={g.lh} c={C.gold} p={0.6 * curO} /> : null}
    {lit('arrow', C.violet, [2, 4])}{lit('coleq', C.gold, [5])}{lit('own', C.blue, [3, 6])}
    {/* an IO action: a description */}
    {actO > 0 ? <div style={{position: 'absolute', left: g.col(11), top: g.under(1), width: 7 * g.cw, height: 4, background: C.teal, opacity: actO}} /> : null}
    <Lab x={C1.x} y={700} s={32} c={C.teal} o={actO}>an I-O action: a description of something to do</Lab>
    {legend.map((l, i) => <Lab key={l.k} x={C1.x} y={700 + i * 56} s={32} c={l.c} o={S.ease(l.k, 12)} mono={false} style={{transform: `translateX(${(1 - S.ease(l.k, 14)) * -20}px)`}}>
      <span style={{display: 'inline-block', width: 14, height: 14, borderRadius: 7, background: l.c, marginRight: 14}} />{l.t}</Lab>)}
    <TerminalCard x={TX} y={TY} w={760} s={32} at="rts" cmd="lean --run recap_io.lean" lines={[
      {t: 'Your name?', at: step(1) + 3}, {t: 'Ada', at: step(2) + 6, c: C.blue}, {t: 'On your marks, Ada', at: step(4) + 3}]} />
    <Lab x={TX} y={TY + 310} s={30} c={C.dim} o={S.ease('rts', 12, 8)}>the run-time system carries it out</Lab>
    <Lab x={TX} y={TY + 356} s={24} c={C.dim} o={S.ease('order', 12, 20)} wt={600}>typed in: Ada</Lab>
    {S.on('any') ? <div style={{position: 'absolute', left: g.col(23) - 6, top: g.line(1) - 64, opacity: S.ease('any', 12), transform: `translateY(${(1 - S.sp('any')) * 16}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.teal, background: rgba(C.teal, 0.12), border: `2px solid ${C.teal}`, borderRadius: 12, padding: '4px 14px'}}>works in any monad</div>
      <div style={{position: 'absolute', left: 30, top: 44, width: 3, height: 18, background: C.teal}} />
    </div> : null}
    <Illus x={C1.x + W - 160} y={C1.y + cardH(6, C1.s) + 12} t="for example" o={S.ease('prog', 10, 30) * (1 - S.lin('action', 8))} />
  </>);
};

// ------------------------------------------------------------------ S0102 The first two rules
const P2 = {x: 100, y: 420, w: 1720, h: 430};
const R2 = {bx: 230, by: 530, s: 38};
export const S0102: React.FC = () => {
  const S = useS();
  const s = R2.s, lh = s * 1.45, cw = s * 0.6;
  const one = S.sp('one'), doGone = S.ease('just', 16);
  const two = S.sp('two');
  // shadowsHighlights over the whole panel: its shadows lift, and the translation drawn dark in them shows through;
  // then the real text settles exactly on it and the shadows go back down
  const a0 = S.at('action');
  const lift = interpolate(S.f, [a0, a0 + 30, a0 + 40, a0 + 56], [0, 1, 1, 0], CL);
  const real = interpolate(S.f, [a0 + 26, a0 + 40], [0, 1], CL);
  const sh = S.ease('rest', 18);
  const TXx = 1040, TXy = R2.by;
  // the translation as printed, its body lines first set flush left (they shift right on "rest")
  const tr = RULE2_TR.split('\n').map((t, i) => (i ? t.slice(2) : t));
  const block = RULE2.split('\n');
  const nameP = S.ease('name', 12);
  const inO = Math.min(1, two * 1.5);
  return (<>
    <H at="rules" sub="do is a shorthand: it translates into bind">The four rules: one and two</H>
    {S.on('one') ? <Panel x={100} y={290} w={1720} h={110} o={Math.min(1, one * 1.5)} dy={(1 - one) * 30}>
      <NumChip x={30} y={30} n={1} />
      <div style={{position: 'absolute', left: 130, top: 20, height: 70, lineHeight: '70px', fontFamily: MONO, fontSize: 44, whiteSpace: 'pre'}}>
        <span style={{color: LEAN.kw, opacity: 1 - doGone}}>do </span><span style={{color: C.text}}>E</span>
      </div>
      <div style={{position: 'absolute', left: 330, top: 20, height: 70, lineHeight: '70px', fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim, opacity: doGone}}>is just <span style={{fontFamily: MONO, color: C.text}}>E</span>: a single expression is that expression</div>
    </Panel> : null}
    {S.on('two') ? <Fx x={P2.x} y={P2.y} w={P2.w} h={P2.h} effects={[shadowsHighlights({shadows: lift * 0.95, highlights: 0})]}>
      <div style={{position: 'absolute', inset: 0, opacity: inO, transform: `translateY(${(1 - two) * 30}px)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: '#111318', border: `2px solid ${C.line}`, boxSizing: 'border-box'}} />
        <NumChip x={30} y={30} n={2} />
        <div style={{position: 'absolute', left: R2.bx - P2.x - 20, top: R2.by - P2.y, width: (block[0].length + 1) * cw + 40, height: lh, background: rgba(C.violet, 0.16 * S.ease('two', 10, 6)), borderLeft: `5px solid ${rgba(C.violet, S.ease('two', 10, 6))}`}} />
        {block.map((t, i) => <RuleLine key={i} x={R2.bx - P2.x} y={R2.by - P2.y + i * lh} s={s} t={t} />)}
        {S.f < a0 + 56 ? tr.map((t, i) => <div key={i} style={{position: 'absolute', left: TXx - P2.x, top: TXy - P2.y + i * lh, height: lh, lineHeight: `${lh}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: '#30353f'}}>{fixW(t)}</div>) : null}
      </div>
    </Fx> : null}
    <Lab x={790} y={R2.by + 4} s={32} c={C.dim} wt={600} o={S.ease('action', 12, 30)}>is</Lab>
    {real > 0 ? tr.map((t, i) => <RuleLine key={i} x={TXx + (i > 0 ? sh * 2 * cw : 0)} y={TXy + i * lh} s={s} t={t} o={real} />) : null}
    {/* the same name, x, on both sides */}
    {nameP > 0 ? <Svg>
      <rect x={R2.bx + 7 * cw - 6} y={R2.by + 4} width={cw + 12} height={lh - 8} rx={10} fill="none" stroke={C.violet} strokeWidth={3.5} opacity={nameP} />
      <rect x={TXx + 11 * cw - 6} y={TXy + 4} width={cw + 12} height={lh - 8} rx={10} fill="none" stroke={C.violet} strokeWidth={3.5} opacity={nameP} />
      <path d={`M${R2.bx + 7.5 * cw},${R2.by + 2} C${R2.bx + 7.5 * cw + 120},${R2.by - 60} ${TXx + 11.5 * cw - 160},${TXy - 60} ${TXx + 11.5 * cw},${TXy + 2}`} fill="none" stroke={C.violet} strokeWidth={3} strokeDasharray="1600" strokeDashoffset={1600 * (1 - nameP)} />
    </Svg> : null}
    <Lab x={(R2.bx + TXx) / 2 + 60} y={R2.by - 76} s={26} c={C.violet} o={nameP}>the very same name</Lab>
    {/* the rest of the block, inside the function, still a do */}
    {sh > 0 ? <Svg>
      <path d={`M${TXx - 18},${TXy + lh + 6} L${TXx - 30},${TXy + lh + 6} L${TXx - 30},${TXy + 4 * lh - 6} L${TXx - 18},${TXy + 4 * lh - 6}`} fill="none" stroke={C.blue} strokeWidth={3} opacity={sh} />
    </Svg> : null}
    <Lab x={TXx + 2 * cw} y={TXy + 4 * lh + 14} s={26} c={C.blue} o={sh}>the rest, inside the function: still a do</Lab>
  </>);
};

// ------------------------------------------------------------------ S0103 The other two rules
const RS = 34;
const RULES = RULES_SHORT.split('\n').map(r => { const [a, b] = r.split('|'); return {a, b: b.split(';')}; });
const DoTag: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, height: s * 1.45, lineHeight: `${s * 1.45}px`, fontFamily: MONO, fontSize: s, color: LEAN.kw, opacity: o, whiteSpace: 'pre'}}>do</div>
);
export const S0103: React.FC = () => {
  const S = useS();
  const s = RS, lh = s * 1.45, cw = s * 0.6;
  const p3 = S.sp('three'), p4 = S.sp('four');
  const col = S.ease('again', 22);               // panels give way to the column of four rules
  const m3 = S.ease('bindu', 16);                 // do hops down, E₁ moves to the front
  const typed = S.on('bindu', 10) ? Math.floor(14 * S.lin('bindu', 16, 10)) : 0;
  const m4 = S.ease('notact', 18);
  // rule 3 panel
  const P3 = {x: 100, y: 300, w: 1720, h: 300}, B3 = {x: 230, y: 330};
  const P4 = {x: 100, y: 630, w: 1720, h: 300}, B4 = {x: 230, y: 660};
  const panelO = 1 - col;
  // the unit result dropping into ()
  const u0 = S.at('unit');
  const du = interpolate(S.f, [u0, u0 + 22], [0, 1], CL);
  const fit = interpolate(S.f, [u0 + 20, u0 + 24, u0 + 34], [0, 1, 0], CL);
  const ux0 = B3.x + 0.5 * cw, uy0 = B3.y - 40, ux1 = B3.x + 12 * cw, uy1 = B3.y + lh / 2;
  const ux = lerp(ux0, ux1, du), uy = lerp(uy0, uy1, du) - Math.sin(du * Math.PI) * 90;
  // the column of four rules
  const CX = 100, CW = 720, RH = 168, CY = 238;
  // the five-line block translating line by line
  const K = {x: 980, y: 300, s: 32};
  const kl = INC_LET.split('\n');
  const head = INC_LET_HEAD;                      // 'def incrementLet : State Nat Nat :='
  const bind = INC_LET_BINDS_BODY.split('\n');    // the four translated lines
  const kg = leanGeom(K.x, K.y, K.s);
  const KW = cardW(kl, K.s);
  const st = (k: number) => S.at('again', 14 + k * 18);
  const done = (k: number) => S.ease(st(k), 12);
  const rule = [2, 4, 3, 1];
  // the do marker hops down the left margin to the first line still inside it
  const hop = [0, 1, 2, 3].reduce((a, k) => a + done(k), 0);
  const tagY = lerp(kg.line(1), kg.line(2), cl01(S.ease('again', 12, 2))) + Math.min(3, hop) * kg.lh;
  const tagX = lerp(kg.col(36), K.x - 70, cl01(S.ease('again', 12, 2)));
  const tagO = 1 - done(3);
  return (<>
    <H at="three">The four rules: three and four</H>
    {/* rule 3 */}
    {S.on('three') && panelO > 0 ? <Panel x={P3.x} y={P3.y} w={P3.w} h={P3.h} o={Math.min(1, p3 * 1.5) * panelO} dy={(1 - p3) * 30}><NumChip x={30} y={30} n={3} /></Panel> : null}
    {S.on('three') && panelO > 0 ? <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, p3 * 1.5) * panelO}}>
      <DoTag x={B3.x} y={B3.y + m3 * lh} s={s} />
      <RuleLine x={B3.x + lerp(3, 0, m3) * cw} y={B3.y} s={s} t={'E₁' + ' >>= fun () =>'.slice(0, typed)} />
      {['Stmt', '…', 'Eₙ'].map((t, i) => <RuleLine key={i} x={B3.x + 3 * cw + m3 * 0} y={B3.y + (i + 1) * lh} s={s} t={t} />)}
      <Lab x={1060} y={B3.y + 14} s={30} c={C.dim} wt={600} o={S.ease('three', 12, 10)}>a line on its own: an action that returns unit</Lab>
      {S.on('unit') ? <Svg>
        <rect x={B3.x + 11 * cw - 4} y={B3.y + 6} width={2 * cw + 8} height={lh - 12} rx={8} fill={rgba(C.gold, 0.1 + 0.25 * fit)} stroke={C.gold} strokeWidth={3} opacity={S.ease('unit', 8)} />
        {du < 1 ? <g transform={`translate(${ux},${uy})`}><rect x={-26} y={-20} width={52} height={40} rx={10} fill={rgba(C.gold, 0.2)} stroke={C.gold} strokeWidth={2.5} /><text x={0} y={10} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={28} textAnchor="middle">()</text></g> : null}
      </Svg> : null}
      <Lab x={1060} y={B3.y + 70} s={26} c={C.gold} o={S.ease('unit', 12, 20)}>unit, the empty brackets, drops into the function</Lab>
    </div> : null}
    {/* rule 4 */}
    {S.on('four') && panelO > 0 ? <Panel x={P4.x} y={P4.y} w={P4.w} h={P4.h} o={Math.min(1, p4 * 1.5) * panelO} dy={(1 - p4) * 30}><NumChip x={30} y={30} n={4} /></Panel> : null}
    {S.on('four') && panelO > 0 ? <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, p4 * 1.5) * panelO}}>
      <DoTag x={B4.x} y={B4.y + m4 * lh} s={s} />
      <RuleLine x={B4.x + lerp(3, 0, m4) * cw} y={B4.y - Math.sin(m4 * Math.PI) * 26} s={s} t="let x := E₁" />
      {['Stmt', '…', 'Eₙ'].map((t, i) => <RuleLine key={i} x={B4.x + 3 * cw} y={B4.y + (i + 1) * lh} s={s} t={t} />)}
      <Lab x={1060} y={B4.y + 14} s={30} c={C.dim} wt={600} o={S.ease('notact', 12, 10)}>not an action: an ordinary let, outside the do</Lab>
    </div> : null}
    {/* the four rules in a column */}
    {col > 0 ? RULES.map((r, i) => {
      const p = S.ease('again', 16, i * 4);
      const y = CY + i * (RH + 12);
      return (
        <Panel key={i} x={CX} y={y} w={CW} h={RH} o={p} dy={(1 - p) * 20}>
          <NumChip x={20} y={18} n={i + 1} />
          <RuleLine x={96} y={16} s={28} t={r.a} />
          <Lab x={96} y={64 + 6} s={24} c={C.dim} wt={600}>is</Lab>
          {r.b.map((b, j) => <RuleLine key={j} x={140} y={62 + j * 42} s={28} t={b} />)}
        </Panel>
      );
    }) : null}
    {col > 0 ? <Illus x={CX} y={CY + 4 * (RH + 12) + 2} t="illustration" o={col} /> : null}
    {/* incrementLet, one rule per line */}
    {S.on('again') ? <>
      <LeanCard x={K.x} y={K.y} s={K.s} w={KW} at="again" d={4} lines={[head, ...[0, 1, 2, 3].map(k => ' ')]} />
      {[0, 1, 2, 3].map(k => {
        const p = done(k);
        const before = kl[k + 1], after = bind[k];
        return <React.Fragment key={k}>
          {p < 1 ? <Mono x={kg.col(0)} y={kg.line(k + 2) - p * 16} s={K.s} t={before} o={(1 - p) * S.ease('again', 12, 4)} /> : null}
          {p > 0 ? <Mono x={kg.col(0)} y={kg.line(k + 2) + (1 - p) * 16} s={K.s} t={after} o={p} /> : null}
          {p > 0 ? <div style={{position: 'absolute', left: K.x + KW + 18, top: kg.line(k + 2) + 6, opacity: p, transform: `scale(${0.6 + 0.4 * S.sp(st(k))})`}}>
            <div style={{width: 40, height: 40, borderRadius: 20, background: rgba(C.blue, 0.16), border: `2px solid ${C.blue}`, color: C.blue, fontFamily: MONO, fontWeight: 700, fontSize: 24, lineHeight: '36px', textAlign: 'center'}}>{rule[k]}</div>
          </div> : null}
        </React.Fragment>;
      })}
      {tagO > 0 ? <div style={{position: 'absolute', left: tagX, top: tagY, opacity: tagO * S.ease('again', 10, 4)}}>
        <div style={{height: kg.lh, lineHeight: `${kg.lh}px`, fontFamily: MONO, fontSize: K.s, color: LEAN.kw, padding: '0 8px', borderRadius: 10, background: rgba(C.violet, S.on('again', 6) ? 0.14 : 0), border: `2px solid ${rgba(C.violet, S.on('again', 6) ? 0.8 : 0)}`}}>do</div>
      </div> : null}
      <Lab x={K.x} y={K.y + cardH(5, K.s) + 20} s={28} c={C.dim} o={S.ease('binds', 14)}>rule by rule: binds and functions, and no do left</Lab>
      <Illus x={K.x + KW - 160} y={K.y - 44} t="for example" o={S.ease('again', 10, 4)} />
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0104 A line that isn't unit
const C4 = {x: 100, y: 300, s: 34};
export const S0104: React.FC = () => {
  const S = useS();
  const L = OOPS.split('\n');
  const W = cardW(L, C4.s), g = leanGeom(C4.x, C4.y, C4.s);
  const pen = S.ease('fn', 16);
  const PX = C4.x + W + 70, PY = g.line(2);
  const ps = 34, pcw = ps * 0.6;
  // a gold 5 handed out by get, which won't fit the () of fun ()
  const n0 = S.at('num');
  const fly = interpolate(S.f, [n0 + 6, n0 + 30], [0, 1], {...CL, easing: (t: number) => 1 - (1 - t) ** 2});
  const bounce = interpolate(S.f, [n0 + 30, n0 + 36, n0 + 44, n0 + 52], [0, 1, 0.4, 0.55], CL);
  const sx = g.col(2) + 1.5 * g.cw, sy = g.line(2) - 30;
  const tx = PX + 13 * pcw, ty = PY + ps * 0.72;
  const cx = lerp(sx, tx, fly) - bounce * 70, cy = lerp(sy, ty - 52, fly) - Math.sin(fly * Math.PI) * 110 - bounce * 40;
  const rose = S.ease('num', 10, 36);
  const N = nopeGeom(C4.x, 580, 28);
  return (<>
    <H at="rule">A line that isn't unit</H>
    <LeanCard x={C4.x} y={C4.y} s={C4.s} w={W} lines={L} at="rule" hl={[{at: 'line', a: 2, b: 2, c: C.blue, until: 'num'}]}
      marks={[{at: 'fail', line: 2, a: 2, b: 5, wave: true}]} />
    <Band x={C4.x + 2} w={W - 4} top={g.line(2)} h={g.lh} c={C.red} p={rose} />
    <Illus x={C4.x} y={C4.y + cardH(3, C4.s) + 12} t="for example" o={S.ease('rule', 10, 12)} />
    {/* the rule-3 translation pencilled beside get */}
    {pen > 0 ? <>
      <div style={{position: 'absolute', left: PX, top: PY, height: ps * 1.45, lineHeight: `${ps * 1.45}px`, fontFamily: MONO, fontSize: ps, fontStyle: 'italic', color: rgba(C.slate, 0.85), whiteSpace: 'pre', opacity: pen, clipPath: `inset(0 ${100 - pen * 100}% 0 0)`}}>{'get >>= fun () =>'}</div>
      <Svg><path d={`M${PX - 50},${PY + 30} L${PX - 14},${PY + 30}`} stroke={rgba(C.slate, 0.7)} strokeWidth={3} strokeDasharray="6 6" opacity={pen} /></Svg>
      <Lab x={PX} y={PY + 62} s={26} c={C.slate} o={pen}>rule 3: the function matches only unit</Lab>
    </> : null}
    {S.on('num') ? <Svg>
      <rect x={PX + 11 * pcw - 4} y={PY + 6} width={2 * pcw + 8} height={ps * 1.45 - 12} rx={8} fill="none" stroke={rose > 0.5 ? C.red : C.gold} strokeWidth={3} opacity={S.ease('num', 8)} />
      <g transform={`translate(${cx},${cy})`} opacity={S.ease('num', 6)}>
        <rect x={-30} y={-26} width={60} height={52} rx={12} fill={rgba(C.gold, 0.22)} stroke={C.gold} strokeWidth={3} />
        <text x={0} y={13} fill={C.gold} fontFamily={MONO} fontWeight={700} fontSize={36} textAnchor="middle">5</text>
      </g>
    </Svg> : null}
    <Lab x={PX + 14 * pcw + 40} y={PY - 50} s={22} c={C.dim} o={S.ease('num', 10)} wt={600}>for example</Lab>
    <Lab x={PX} y={PY + 104} s={26} c={C.red} o={rose}>a number doesn't fit ()</Lab>
    <NopeG x={C4.x} y={580} w={760} s={28} msg={OOPS_ERR.split('\n')} at="lean" />
    {S.on('lean') ? <div style={{position: 'absolute', left: N.col(2), top: N.under(6), width: 14 * 0.6 * 28 * S.ease('lean', 12, 14), height: 4, background: C.gold}} /> : null}
    <Lab x={900} y={N.line(6) - 4} s={28} c={C.text} o={S.ease('lean', 12, 20)} wt={600}>{'expected: a State that returns unit'}</Lab>
  </>);
};

// ------------------------------------------------------------------ S0105 Translate it (pause)
const C5 = {x: 100, y: 300, s: 32};
export const S0105: React.FC = () => {
  const S = useS();
  const dim = useGapDim(), after = useAfterGap();
  const D = INCREMENT.split('\n'), B = INCREMENT_BINDS.split('\n');
  const W = cardW(B, C5.s), g = leanGeom(C5.x, C5.y, C5.s);
  const r1 = S.ease('l1', 16), r2 = S.ease('l2', 16), r3 = S.on('l3') ? interpolate(S.f, [S.at('l3'), S.at('l3', 8), S.at('l3', 20)], [0, 1, 0], CL) : 0;
  const both = S.ease('both', 22);
  const bx = lerp(C5.x, 980, both);
  const bg = leanGeom(bx, C5.y, C5.s);
  const lines: [string, string, number][] = [[D[0], B[0], r1], [D[1], B[1], r1], [D[2], B[2], r2], [D[3], B[3], 0]];
  const d0 = S.at('both');
  const roll = interpolate(S.f, [d0 + 24, d0 + 44], [0, 1], CL);
  const hand = interpolate(S.f, [d0 + 44, d0 + 62], [0, 1], CL);
  const OUT = INCREMENT_OUT.split('\n');
  const dials = [{x: 270, c: 'do'}, {x: 1150, c: 'binds'}];
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}><H at="inc">Translate it</H></div>
    <Ring x={1720} y={250} />
    {/* the card that rewrites in place */}
    <LeanCard x={bx} y={C5.y} s={C5.s} w={W} lines={lines.map(() => ' ')} at="inc" />
    {lines.map(([a, b, p], i) => <React.Fragment key={i}>
      {p < 1 ? <Mono x={bg.col(0)} y={bg.line(i + 1) - p * 18} s={C5.s} t={a} o={1 - p} /> : null}
      {p > 0 ? <Mono x={bg.col(0)} y={bg.line(i + 1) + (1 - p) * 18} s={C5.s} t={b} o={p} /> : null}
    </React.Fragment>)}
    {r3 > 0 ? <Band x={bx + 2} w={W - 4} top={bg.line(4)} h={bg.lh} c={C.green} p={r3} /> : null}
    {/* the do version comes back beside it */}
    {both > 0 ? <LeanCard x={C5.x} y={C5.y} s={C5.s} w={W} lines={D} at="both" d={10} /> : null}
    <Question at="q" y={700}>Here's <span style={{fontFamily: MONO, color: C.blue}}>increment</span> in do. What is it with bind written out?</Question>
    {/* two dials, 5 to 6, each handing back 5 */}
    {S.on('both', 14) ? <>
      {dials.map((d, i) => <div key={i} style={{position: 'absolute', inset: 0, opacity: S.ease('both', 12, 14)}}><Dial x={d.x} y={790} r={86} v={<Roll from={5} to={6} p={roll} fs={70} />} lit={roll > 0 && roll < 1 ? 1 : 0} /></div>)}
      {dials.map((d, i) => <Lab key={'c' + i} x={d.x - 100} w={200} center y={890} s={24} c={C.dim} o={S.ease('both', 12, 14)}>the counter</Lab>)}
      {dials.map((d, i) => {
        const hx = lerp(d.x, d.x + 190, hand), hy = lerp(790, 760, hand) - Math.sin(hand * Math.PI) * 70;
        return hand > 0 && hand < 1 ? <div key={i} style={{position: 'absolute', left: hx - 28, top: hy - 26, width: 56, height: 52, borderRadius: 12, background: rgba(C.gold, 0.22), border: `3px solid ${C.gold}`, color: C.gold, fontFamily: MONO, fontWeight: 700, fontSize: 34, lineHeight: '46px', textAlign: 'center'}}>5</div> : null;
      })}
      {dials.map((d, i) => <Reply key={'r' + i} x={d.x + 150} y={724} s={30} lines={[OUT[i]]} at="both" d={62} />)}
      {dials.map((d, i) => <Lab key={'l' + i} x={d.x + 150} y={856} s={24} c={C.dim} o={S.ease('both', 12, 66)}>new counter 6, handed back 5</Lab>)}
      <Illus x={1660} y={954} t="illustration" o={S.ease('both', 12, 14)} />
    </> : null}
    <Illus x={bx + W - 160} y={C5.y + cardH(4, C5.s) + 12} t="for example" o={S.ease('inc', 10, 10) * (1 - both)} />
  </>);
};
