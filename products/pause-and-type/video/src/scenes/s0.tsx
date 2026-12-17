// Scenes for section 0: Intro
import React from 'react';
import {flannel} from '@remotion/effects/flannel';
import {C, FONT, MONO, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus} from '../fx';
import {At, Term, Deriv, DRow, Rule, Town, Pin, Path, MiniRing, Mark, Cap, Legend, Badge, txt, lerp, col, lineX, tw, qp, useFade, mo} from '../motifs';

// ---------------------------------------------------------------- the route (S0-1, called back in S10-1)
export const WP = Array.from({length: 9}, (_, i) => [200 + i * 190, 760 + 46 * Math.sin(i * 1.1)] as [number, number]);
export const trailD = () => {
  let d = `M${WP[0][0] - 90},${WP[0][1] + 30}`;
  WP.forEach(([x, y], i) => {
    const [px, py] = i === 0 ? [WP[0][0] - 90, WP[0][1] + 30] : WP[i - 1];
    d += ` C${px + 70},${py} ${x - 70},${y} ${x},${y}`;
  });
  return d + ` L${WP[8][0] + 80},${WP[8][1] - 20}`;
};
/** The dotted route with nine numbered waypoints. */
export const Route: React.FC<{at: number | string; o?: number; tick?: (i: number) => number}> = ({at, o = 1, tick}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Svg>
        <Path d={trailD()} at={at} dur={30} c={rgba(C.slate, 0.8)} w={6} dash="2 16" len={2200} />
        {WP.map(([x, y], i) => {
          const p = S.on(at, 6 + i * 3) ? S.sp(at, 6 + i * 3, {damping: 12, stiffness: 180}) : 0;
          return p > 0 ? (
            <g key={i} transform={`translate(${x},${y}) scale(${p})`}>
              <circle r={26} fill={C.panel2} stroke={C.amber} strokeWidth={4} />
              <text y={10} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>{i + 1}</text>
            </g>
          ) : null;
        })}
      </Svg>
      {tick ? WP.map(([x, y], i) => {
        const t = tick(i);
        return t > 0 ? (
          <div key={i} style={{position: 'absolute', left: x - 30, top: y - 96, width: 60, height: 50, borderRadius: 10, border: `3px solid ${C.green}`, background: rgba(C.green, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, t * 1.5), transform: `scale(${0.6 + 0.4 * t})`}}>
            <Mark ok s={34} p={t} />
          </div>
        ) : null;
      }) : null}
    </div>
  );
};

// ---------------------------------------------------------------- F01 How this works
export const F01: React.FC = () => {
  const S = useS();
  const title = 'Pause and Type';
  const n = Math.round(title.length * S.lin(0, 18, 3));
  // the push-in on waypoint 1, then the four-stop itinerary
  const push = S.on('strip') ? S.ease('strip', 20) : 0;
  const [wx, wy] = WP[0];
  const stops = [
    {x: 100, t: 'Question', c: C.slate, at: '5.8s'},
    {x: 540, t: '4 s', c: C.amber, at: '6.9s'},
    {x: 980, t: 'Answer', c: C.green, at: '12.4s'},
    {x: 1420, t: 'In plain words', c: C.green, at: '12.4s', d: 4},
  ];
  const SY = 560, SW = 360, SH = 130;
  const quiet = S.on('7.7s') ? S.ease('7.7s', 14) : 0;
  const walk = S.on('12.4s') ? S.ease('12.4s', 26, 4) : 0;
  const mx = lerp(stops[0].x + SW / 2, stops[3].x + SW / 2, walk);
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', ...txt(110, 800, C.text)}}>
        {title.slice(0, n)}<span style={{opacity: 0}}>{title.slice(n)}</span>
      </div>
      <At x={0} y={300} at={6} w={1920}><div style={{textAlign: 'center', ...txt(36, 600, C.dim)}}>Nine problems on the simply typed lambda calculus</div></At>
      {/* the route of nine waypoints, pushed in on waypoint 1 */}
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 2.2 * push})`, transformOrigin: `${wx}px ${wy}px`, opacity: 1 - push}}>
        <Route at="0.5s" />
      </div>
      <Illus x={1600} y={900} at="0.5s" />
      {/* the itinerary */}
      {push > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: push, transform: `scale(${0.5 + 0.5 * push})`, transformOrigin: `${wx}px ${wy}px`}}>
          <Svg>
            {[0, 1, 2].map(k => {
              const x1 = stops[k].x + SW, x2 = stops[k + 1].x, y = SY + SH / 2;
              const plain = k === 1 ? quiet : 0;
              return (
                <g key={k}>
                  <line x1={x1} y1={y} x2={x2} y2={y} stroke={rgba(C.slate, 0.8)} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" opacity={1 - plain} />
                  <line x1={x1} y1={y} x2={x1 + (x2 - x1) * plain} y2={y} stroke={rgba(C.grey, 0.55)} strokeWidth={22} strokeLinecap="round" />
                </g>
              );
            })}
            {walk > 0 ? <circle cx={mx} cy={SY + SH + 40} r={14} fill={C.amber} /> : null}
          </Svg>
          {quiet > 0 ? <div style={{position: 'absolute', left: stops[1].x + SW - 20, width: stops[2].x - stops[1].x - SW + 40, top: SY + SH / 2 + 22, textAlign: 'center', opacity: quiet, ...txt(26, 700, C.grey)}}>silence</div> : null}
          {stops.map((st, i) => (
            <At key={i} x={st.x} y={SY} w={SW} h={SH} at={st.at} d={st.d || 0} dy={24}>
              <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 20, background: rgba(st.c, 0.1), border: `3px solid ${rgba(st.c, 0.85)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
                <span style={txt(26, 800, C.dim, true)}>{i + 1}</span>
                {i === 3 ? <div style={{width: 40, height: 28, borderRadius: 6, background: C.panel2, borderLeft: `8px solid ${C.green}`}} /> : null}
                <span style={txt(i === 3 ? 32 : 40, 800, st.c)}>{st.t}</span>
              </div>
            </At>
          ))}
          {S.on('6.9s') ? <MiniRing x={stops[1].x + 280} y={SY + SH / 2} r={36} start="ring" per={7} n={4} o={S.lin('6.9s', 10)} /> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F02 The toolkit, part 1
const RowLab: React.FC<{y: number; t: string; c: string; at: string}> = ({y, t, c, at}) => (
  <At x={130} y={y} at={at} dx={-20} dy={0}><span style={{...txt(26, 800, c, true), padding: '4px 12px', borderRadius: 8, background: rgba(c, 0.12), border: `2px solid ${rgba(c, 0.6)}`}}>{t}</span></At>
);
export const F02: React.FC = () => {
  const S = useS();
  const s1 = 44, cw1 = s1 * 0.6;
  // row 1: grouping brackets
  const ty = 'α → β → γ', ap = 'x y z';
  const TX = 380, AX = 1060, R1 = 282;
  const br = S.on('5.1s') ? S.ease('5.1s', 18) : 0;
  const bl = S.on('7.3s') ? S.ease('7.3s', 18) : 0;
  const tyIn = Math.round(ty.length * S.lin('3.0s', 14));
  // row 2: the judgement
  const R2 = 420, j = 'Γ ⊢ M : σ', s2 = 44, cw2 = s2 * 0.6;
  const und = (c0: number, c1: number, at: string, c: string, word: string) => S.on(at) ? (
    <div key={word} style={{position: 'absolute', left: TX + c0 * cw2, top: R2 + s2 * 1.3 + 4, width: (c1 - c0) * cw2, opacity: S.lin(at, 8)}}>
      <div style={{height: 5, borderRadius: 3, background: c, width: `${S.ease(at, 10) * 100}%`}} />
      <div style={{...txt(24, 700, c), textAlign: 'center', marginTop: 4, marginLeft: -40, marginRight: -40}}>{word}</div>
    </div>
  ) : null;
  // rows 3-5: the rules
  const R3 = 560, R4 = 680, R5 = 830, rs = 30, rcw = rs * 0.6;
  const shelfX = 1180;
  const varLift = S.on('16.5s') ? S.ease('16.5s', 30, 6) : 0;
  const varConcl = 'Γ ⊢ x : σ';
  const vcx = TX + col(varConcl, 'x') * rcw;
  const fit = S.on('21.4s') ? S.ease('21.4s', 16) : 0, used = S.on('22.5s') ? S.ease('22.5s', 12) : 0;
  const prem5 = 'Γ, x : σ ⊢ M : τ', concl5 = 'Γ ⊢ λx : σ. M : σ → τ';
  const P5X = TX + 120, C5X = TX + 60, P5Y = R5, C5Y = R5 + 62;
  const mv = S.on('24.4s') ? S.ease('24.4s', 30) : 0;
  const tagX = lerp(P5X + col(prem5, 'x') * rcw, C5X + col(concl5, 'x') * rcw, mv), tagY = lerp(P5Y, C5Y, mv);
  const hidePrem = (i: number) => S.on('24.4s') && i >= col(prem5, 'x') && i < col(prem5, 'x') + 5;
  const hideConcl = (i: number) => i >= col(concl5, 'x') && i < col(concl5, 'x') + 5 && mv < 1;
  const inBinder = (i: number) => i >= col(concl5, 'x') && i < col(concl5, 'x') + 5;
  return (
    <>
      <H color={C.lilac}>The toolkit, part 1</H>
      <At x={100} y={258} w={1720} h={742} at="r1" dy={30}>
        <div style={{width: '100%', height: '100%', borderRadius: 22, background: rgba(C.panel, 0.85), border: `2px solid ${C.line}`}} />
      </At>
      {/* row 1 */}
      <RowLab y={R1 + 10} t="types" c={C.lilac} at="r1" />
      {S.on('3.0s') ? (
        <div style={{position: 'absolute', left: TX, top: R1}}>
          <Term t={ty} s={s1} c={C.lilac} paint={i => i >= tyIn ? {opacity: 0} : undefined} />
        </div>
      ) : null}
      {br > 0 ? (
        <>
          <div style={{position: 'absolute', left: lerp(1900, TX + 3.2 * cw1, br), top: R1, ...txt(s1, 700, C.lilac, true), lineHeight: `${s1 * 1.3}px`}}>(</div>
          <div style={{position: 'absolute', left: lerp(1940, TX + 9 * cw1, br), top: R1, ...txt(s1, 700, C.lilac, true), lineHeight: `${s1 * 1.3}px`}}>)</div>
          <Cap x={TX} y={R1 + 64} at="5.1s" c={C.lilac} s={26}>arrows group to the right</Cap>
        </>
      ) : null}
      {S.on('5.6s') ? <div style={{position: 'absolute', left: AX, top: R1}}><Term t={ap} s={s1} c={C.grey} /></div> : null}
      {bl > 0 ? (
        <>
          <div style={{position: 'absolute', left: lerp(-60, AX - 0.8 * cw1, bl), top: R1, ...txt(s1, 700, C.grey, true), lineHeight: `${s1 * 1.3}px`}}>(</div>
          <div style={{position: 'absolute', left: lerp(-20, AX + 3.2 * cw1, bl), top: R1, ...txt(s1, 700, C.grey, true), lineHeight: `${s1 * 1.3}px`}}>)</div>
          <Cap x={AX} y={R1 + 64} at="7.3s" c={C.grey} s={26}>application groups to the left</Cap>
        </>
      ) : null}
      {/* row 2 */}
      <RowLab y={R2 + 10} t="judgement" c={C.slate} at="r2" />
      <At x={TX} y={R2} at="r2"><Term t={j} s={s2} paint={i => i === 0 ? C.slate : i >= 8 ? C.lilac : undefined} /></At>
      {und(0, 1, '9.8s', C.slate, 'context')}
      {und(4, 5, '10.7s', C.text, 'term')}
      {und(8, 9, '11.4s', C.lilac, 'type')}
      <Cap x={AX} y={R2 + 12} at="r2" s={28} c={C.dim}>in context {mo('Γ', C.slate)}, {mo('M')} has type {mo('σ', C.lilac)}</Cap>
      {/* row 3: (var) */}
      {[['(var)', C.grey, R3], ['(appl)', C.amber, R4], ['(abst)', C.blue, R5]].map(([t, c, y], k) => (
        <At key={k} x={120} y={(y as number) - 8} at="13.1s" d={k * 4} w={1680} h={k === 0 ? 100 : k === 1 ? 136 : 162} dy={10}>
          <div style={{width: '100%', height: '100%', borderRadius: 14, border: `2px solid ${rgba(c as string, 0.35)}`, background: rgba(c as string, 0.05)}} />
          <span style={{position: 'absolute', left: 10, top: 18, ...txt(26, 800, c as string, true)}}>{t}</span>
        </At>
      ))}
      {S.on('16.5s') ? (
        <>
          <div style={{position: 'absolute', left: TX, top: R3 + 8, opacity: S.lin('16.5s', 10)}}>
            <Term t={varConcl} s={rs} paint={i => i >= 4 && varLift < 1 ? {opacity: 0} : i >= 4 ? C.slate : undefined} />
          </div>
          <Cap x={TX + 300} y={R3 + 12} at="16.5s" mono s={26} c={C.dim}>if x : σ ∈ Γ</Cap>
          <div style={{position: 'absolute', left: shelfX, top: R3 + 6, display: 'flex', gap: 10, alignItems: 'center', opacity: S.lin('16.5s', 10)}}>
            <span style={txt(28, 700, C.slate, true)}>Γ</span>
            {['y : τ', 'x : σ', 'z : ρ'].map(t => <span key={t} style={{...txt(26, 600, C.text, true), padding: '2px 12px', borderRadius: 8, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.12)}}>{t}</span>)}
          </div>
          {varLift < 1 ? <div style={{position: 'absolute', left: lerp(shelfX + 151, vcx - 14, varLift), top: lerp(R3 + 6, R3 + 6, varLift) - 26 * Math.sin(varLift * Math.PI), ...txt(26, 600, C.text, true), padding: '2px 12px', borderRadius: 8, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.25)}}>x : σ</div> : null}
        </>
      ) : null}
      {/* row 4: (appl) */}
      <Rule x={TX} y={R4} w={720} at="r4" c={C.amber} s={rs} prem={['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ']} concl="Γ ⊢ M N : τ" />
      {S.on('r4') ? (
        <div style={{position: 'absolute', left: 1240, top: R4 + 10, opacity: S.lin('r4', 10)}}>
          <div style={{display: 'flex', gap: 0, alignItems: 'center'}}>
            <span style={{...txt(26, 600, C.dim), marginRight: 14}}>M</span>
            <span style={{opacity: 1 - 0.75 * used, textDecoration: used > 0.5 ? 'line-through' : undefined}}><Badge t="σ →" s={28} /></span>
            <span style={{marginLeft: 6, transform: `scale(${1 + 0.15 * used})`, display: 'inline-block'}}><Badge t="τ" s={28} kind={used > 0.5 ? 'ok' : 'ty'} /></span>
          </div>
          {fit > 0 ? (
            <div style={{position: 'absolute', left: lerp(160, 44, fit), top: lerp(60, 52, fit), opacity: (1 - 0.7 * used), display: 'flex', alignItems: 'center', gap: 10}}>
              <Badge t="σ" s={28} /><span style={txt(24, 600, C.dim)}>N</span>
            </div>
          ) : null}
        </div>
      ) : null}
      {/* row 5: (abst) */}
      {S.on('r5') ? (
        <div style={{opacity: S.lin('r5', 10)}}>
          <div style={{position: 'absolute', left: P5X, top: P5Y}}><Term t={prem5} s={rs} paint={i => hidePrem(i) ? {opacity: 0} : undefined} /></div>
          {hidePrem(col(prem5, 'x')) && mv > 0.2 ? <div style={{position: 'absolute', left: P5X + col(prem5, 'x') * rcw - 4, top: P5Y + 4, width: 5 * rcw + 8, height: rs * 1.2, border: `2px dashed ${rgba(C.slate, 0.6)}`, borderRadius: 8}} /> : null}
          <div style={{position: 'absolute', left: TX, top: P5Y + rs * 1.4 + 2, width: 720, height: 4, background: C.blue, borderRadius: 2}} />
          <div style={{position: 'absolute', left: C5X, top: C5Y}}><Term t={concl5} s={rs} paint={i => hideConcl(i) ? {opacity: 0} : inBinder(i) ? C.blue : undefined} /></div>
        </div>
      ) : null}
      {S.on('24.4s') && mv < 1 ? <div style={{position: 'absolute', left: tagX - 6, top: tagY + 1, padding: '0 6px', borderRadius: 8, border: `2px solid ${mv < 1 ? C.slate : C.blue}`, background: rgba(mv < 1 ? C.slate : C.blue, 0.2), ...txt(rs, 600, C.text, true), lineHeight: `${rs * 1.2}px`}}>x : σ</div> : null}
      {S.on('27.4s') ? (
        <div style={{position: 'absolute', left: C5X + col(concl5, 'σ', 1) * rcw - 10, top: C5Y + 46, opacity: S.lin('27.4s', 8), transform: `scale(${0.7 + 0.3 * S.ease('27.4s', 10)})`}}><Badge t="σ → τ" s={26} /></div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F03 The toolkit, part 2
export const F03: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const X = 150, Y = 300, LH = 62, s = 30, IND = 56;
  const open = (S.on('10.2s') ? S.ease('10.2s', 14) : 0) * (1 - (S.on('13.4s') ? S.ease('13.4s', 14) : 0));
  const shift = [0, 0, -LH * (1 - open), -LH * (1 - open), -LH * (1 - open)];
  const rows: DRow[] = [
    {k: 'f', d: 0, t: 'y : α → β', at: '6.6s'},
    {k: 'f', d: 1, t: 'z : α', at: '6.6s', c: C.blue, close: '7.7s'},
    {k: 'l', d: 2, t: 'z : α', at: '10.2s', j: '(var)', ghost: true, out: '13.4s'},
    {k: 'l', d: 2, n: '(1)', t: 'yz : β', at: '7.7s', j: '(appl)'},
    {k: 'l', d: 1, n: '(2)', t: 'λz : α. yz : α → β', at: '7.7s', j: '(abst)'},
  ];
  const tops = rows.map((_, i) => Y + i * LH + shift[i]);
  const lineY = (i: number) => tops[i] + LH / 2;
  const poleX = (d: number) => X + d * IND + 5;
  // the weave: poles are warp, lines are weft; a patch only where a pole crosses a line in its scope
  const weave = S.on('8.5s') ? S.ease('8.5s', 8) * (S.on('9.0s') ? 1 - S.ease('9.0s', 30) : 1) : 0;
  const cross = [[0, 3], [0, 4], [1, 3]];
  const l2x = lineX(X, 1, IND, s, '(2)');
  // legal and inhabited
  const legal = S.on('17.3s') ? S.ease('17.3s', 16) : 0;
  const RX = 1060, RY = 430;
  // induction miniature
  const IX = 1080, IY = 650, IW = 360;
  const chk = S.on('28.2s') ? S.ease('28.2s', 10) : 0;
  const slide = S.on('29.8s') ? S.ease('29.8s', 14) : 0;
  const shrink = S.on('30.3s') ? S.ease('30.3s', 12) : 0;
  return (
    <>
      <H color={C.slate}>The toolkit, part 2</H>
      <div style={{opacity: 1 - 0.55 * shrink}}>
        <Cap x={X} y={250} at="flags" c={C.slate} s={28} w={800}>flag format</Cap>
        <Deriv x={X} y={Y} rows={rows} lh={LH} s={s} ind={IND} jx={680} shift={shift} />
        {S.on('10.2s') && !S.on('13.4s', 14) ? <Cap x={680 + 130} y={tops[2] + 14} at="10.2s" out="13.4s" c={C.dim} s={24}>shortened: left out</Cap> : null}
        {/* the weave */}
        {weave > 0 ? (
          <Fx x={0} y={0} w={1060} h={720} effects={weave > 0.02 ? [flannel({amount: 1, size: 22, softness: 0.25, baseColor: '#b39dff', stripeColor: '#5b6477'})] : []}>
            <div style={{position: 'absolute', inset: 0, opacity: weave}}>
              {[3, 4].map(i => <div key={'w' + i} style={{position: 'absolute', left: X - 10, top: lineY(i) - 5, width: (i === 3 ? lineX(X, 2, IND, s, '(1)') : l2x) - X - 70, height: 10, background: '#cfc6ff', borderRadius: 4}} />)}
              {[0, 1].map(d => <div key={'p' + d} style={{position: 'absolute', left: poleX(d) - 5, top: tops[d] + 8, width: 10, height: (d === 0 ? tops[4] + LH : tops[3] + LH) - tops[d] - 12, background: '#cfc6ff', borderRadius: 4}} />)}
              {cross.map(([d, i], k) => <div key={k} style={{position: 'absolute', left: poleX(d) - 22, top: lineY(i) - 22, width: 44, height: 44, background: '#e6defc', borderRadius: 6}} />)}
            </div>
          </Fx>
        ) : null}
        {weave > 0.3 ? (
          <>
            <div style={{position: 'absolute', left: poleX(1) - 20, top: lineY(4) - 20, width: 40, height: 40, border: `3px dashed ${C.red}`, borderRadius: 6, opacity: weave}} />
            <div style={{position: 'absolute', left: 680, top: lineY(4) + 30, opacity: weave, ...txt(26, 700, C.red)}}>z may not be used here</div>
          </>
        ) : null}
        {/* legal */}
        {legal > 0 ? (
          <>
            <div style={{position: 'absolute', left: l2x - 8, top: tops[4] + 4, width: tw('λz : α. yz', s) + 16, height: LH - 8, border: `3px solid ${C.green}`, borderRadius: 10, opacity: legal}} />
            <div style={{position: 'absolute', left: l2x, top: tops[4] + LH + 4, opacity: legal, ...txt(28, 800, C.green)}}>legal</div>
          </>
        ) : null}
        {/* inhabited: the road from α to β with a house on it */}
        {S.on('19.6s') ? (
          <>
            <Svg>
              <Town x={RX + 40} y={RY} a="α" o={S.lin('19.6s', 10)} />
              <Town x={RX + 420} y={RY} a="β" o={S.lin('19.6s', 10)} />
              <Path d={`M${RX + 80},${RY} L${RX + 370},${RY}`} at="19.6s" dur={14} c={C.lilac} w={6} len={300} />
              {S.on('19.6s', 14) ? (
                <g transform={`translate(${RX + 230},${RY - 10 - 30 * (1 - S.ease('19.6s', 10, 14))})`} opacity={S.lin('19.6s', 8, 14)}>
                  <polygon points="-22,0 22,0 22,-26 0,-44 -22,-26" fill={rgba(C.green, 0.3)} stroke={C.green} strokeWidth={4} strokeLinejoin="round" />
                </g>
              ) : null}
            </Svg>
            <Cap x={RX - 10} y={RY + 50} at="19.6s" d={14} s={26} c={C.green} w={700}>inhabited by <span style={{fontFamily: MONO}}>λz : α. yz</span></Cap>
            <Illus x={RX} y={RY - 110} at="19.6s" />
          </>
        ) : null}
        {/* induction on a derivation, in miniature */}
        {S.on('ind') ? (
          <>
            <Cap x={IX} y={IY - 60} at="ind" s={28} c={C.text} w={800}>induction on a derivation</Cap>
            <Rule x={IX} y={IY} w={IW} at="ind" barAt="24.5s" c={C.green} s={26} prem={[<span style={txt(26, 600, C.text)}>premiss</span>, <span style={txt(26, 600, C.text)}>premiss</span>]} concl={<span style={txt(26, 600, C.text)}>conclusion</span>} gap={70} />
            {chk > 0 ? [IX + 70, IX + 240].map((x, k) => (
              <div key={k} style={{position: 'absolute', left: k === 0 ? lerp(x, IX + 155, slide) : lerp(x, IX + 155, slide), top: lerp(IY - 50, IY + 96, slide), opacity: k === 1 ? chk * (1 - slide) : chk}}><Mark ok s={40} p={chk} /></div>
            )) : null}
            {S.on('24.5s') ? <div style={{position: 'absolute', left: IX, top: IY + 30, width: IW, height: 10, background: rgba(C.green, 0.4 * (1 - S.lin('24.5s', 30, 10))), filter: 'blur(0px)', borderRadius: 5}} /> : null}
          </>
        ) : null}
      </div>
      {/* the toolkit shrinks into the legend */}
      {shrink > 0 ? (
        <>
          <div style={{position: 'absolute', left: lerp(110, 1552, shrink), top: lerp(250, 664, shrink), width: lerp(1700, 270, shrink), height: lerp(740, 336, shrink), border: `3px solid ${rgba(C.slate, 0.8 * (1 - shrink) + 0.2)}`, borderRadius: 18}} />
          <Legend at="30.3s" />
        </>
      ) : null}
    </>
  );
};
