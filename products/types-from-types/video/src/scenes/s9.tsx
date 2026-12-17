// Scenes for section 9: The conversion rule
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {zigzag} from '@remotion/effects/zigzag';
import {C, M, H, In, rgba, useS} from '../kit';
import {Fx} from '../fx';
import {Ex, Badge, Cap, Layer, Rule, ruleGeo, Shelf, Tree, Machine, machGeo, Drop, chX, lerp, clamp01, exW, txt, CW} from '../motifs';

/** A frost overlay: pale blue glaze with a few crystals. */
const Frost: React.FC<{x: number; y: number; w: number; h: number; o: number}> = ({x, y, w, h, o}) => o > 0 ? (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, borderRadius: 12, background: 'linear-gradient(135deg, rgba(210,230,255,0.38), rgba(170,200,240,0.18))', border: '2px solid rgba(220,235,255,0.7)', overflow: 'hidden'}}>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: Math.round(w / 60)}).map((_, i) => {
        const cx = 30 + i * 60, cy = (i * 37) % (h - 20) + 10;
        return <g key={i} stroke="rgba(235,245,255,0.75)" strokeWidth={1.6}>{[0, 60, 120].map(a => <line key={a} x1={cx - 9 * Math.cos(a * Math.PI / 180)} y1={cy - 9 * Math.sin(a * Math.PI / 180)} x2={cx + 9 * Math.cos(a * Math.PI / 180)} y2={cy + 9 * Math.sin(a * Math.PI / 180)} />)}</g>;
      })}
    </svg>
  </div>
) : null;

// ---------------------------------------------------------------- F26 The surprise
export const F26: React.FC = () => {
  const S = useS();
  const JX = 120, JY = 430, JS = 44;
  const J = 'Γ ⊢ x : (λα : ∗. α → α) β';
  const tyX = JX + 8 * JS * CW, tyW = exW('(λα : ∗. α → α) β', JS);
  const snowOn = S.on('18.92s') && !S.on('25.2s');
  const snowT = S.on('18.92s') ? (S.f - S.at('18.92s')) / 30 : 0;
  const snowO = S.lin('18.92s', 10) * (1 - S.lin('24.56s', 18));
  const frost = S.ease('18.92s', 40);
  const pull = S.on('22.32s') ? Math.sin(clamp01(S.lin('22.32s', 30)) * Math.PI * 3) * (1 - S.lin('22.32s', 30)) : 0;
  const bad = S.on('22.32s');
  return (
    <>
      <H color={M.tl}>The surprise</H>
      <Shelf x={JX} y={240} items={[{t: 'β : ∗', o: S.lin('2.68s', 10)}, {t: 'x : (λα : ∗. α → α) β', o: S.lin('4.8s', 10)}]} s={30} />
      <In at="9.68s" x={JX} y={JY}><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Ex t={J} s={JS} /><span style={txt(30, 700, M.ok)}>(var) ✓</span></div></In>
      <Frost x={tyX - 10} y={JY - 6} w={tyW + 20} h={JS * 1.4} o={frost} />
      {snowOn ? (
        <Fx x={80} y={300} w={1300} h={320} style={{opacity: snowO}} effects={[snowFall({time: snowT, flakes: 12000, size: 7, speed: 120, wind: 10, color: '#eef5ff', opacity: 1, seed: 5} as any)]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      {/* the computation the rules cannot use */}
      {S.on('13.2s') ? (
        <>
          <Layer><path d={`M${tyX + tyW / 2 + pull * 14},${JY + JS * 1.3} L${tyX + tyW / 2 + pull * 14},${JY + 120}`} stroke={M.tl} strokeWidth={4} opacity={S.lin('13.2s', 10)} />
            <path d={`M${tyX + tyW / 2 - 10 + pull * 14},${JY + 106} L${tyX + tyW / 2 + pull * 14},${JY + 122} L${tyX + tyW / 2 + 10 + pull * 14},${JY + 106}`} fill="none" stroke={M.tl} strokeWidth={4} opacity={S.lin('13.2s', 10)} /></Layer>
          <Ex t="→β" s={30} x={tyX + tyW / 2 + 16} y={JY + 64} o={S.lin('13.2s', 10)} />
          <Ex t="β → β" s={JS} x={tyX + tyW / 2 - exW('β → β', JS) / 2} y={JY + 130} o={S.lin('13.2s', 10, 6)} />
        </>
      ) : null}
      {S.on('15.52s') ? (
        <div style={{position: 'absolute', left: JX, top: 780, opacity: S.lin('15.52s', 10), display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{padding: '4px 14px', borderRadius: 12, border: `3px ${bad ? 'solid' : 'dashed'} ${bad ? M.bad : rgba(C.text, 0.6)}`, background: bad ? rgba(M.bad, 0.12) : undefined}}><Ex t="Γ ⊢ x : β → β" s={JS} /></div>
          {bad ? <span style={{...txt(30, 700, M.bad), opacity: S.lin('22.32s', 10)}}>not derivable</span> : <span style={txt(28, 600, C.dim)}><i>wanted</i></span>}
        </div>
      ) : null}
      <Cap x={JX} y={880} at="21.28s" s={28} c={C.text}>no rule ever changes a type by computing it</Cap>
      <Cap x={tyX + tyW / 2 + 120} y={JY + 136} at="24.56s" s={26} c={M.tl}>plain to see</Cap>
      <Cap x={tyX + tyW / 2 + 120} y={JY + 176} at="28.88s" s={26} c={M.bad}>the rules can’t</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F27 (conv)
const CONV_P = ['Γ ⊢ A : B', 'Γ ⊢ B′ : s'], CONV_C = 'Γ ⊢ A : B′';
export const F27: React.FC = () => {
  const S = useS();
  const RX = 120, RY = 240, RW = 760, RS = 34;
  const g = ruleGeo(RX, RY, RW, CONV_P, CONV_C, RS);
  const sideY = g.cTop - 4;
  const ok = S.on('16.72s');
  const turn = S.ease('22.16s', 22);
  const split = S.ease('27.2s', 18);
  const TX = 780, TY = 800;
  return (
    <>
      <H color={M.tl}>(conv)</H>
      <Rule x={RX} y={RY} w={RW} name="conv" c={M.tl} prem={CONV_P} concl={CONV_C} side="if B =β B′" s={RS} o={S.lin('1.68s', 12)} dial={0.5} lit={S.on('5.36s') ? [1] : []} />
      {S.on('10s') ? <div style={{position: 'absolute', left: RX + RW - 24 - exW('if B =β B′', RS * 0.8) - 8, top: sideY + 2, width: exW('if B =β B′', RS * 0.8) + 16, height: RS * 1.15, borderRadius: 8, border: `2.5px solid ${M.tl}`, opacity: S.lin('10s', 10)}} /> : null}
      {/* the instance */}
      <Tree cx={1380} y={450} s={24} node={{t: 'Γ ⊢ x : β → β', r: 'conv', c: ok ? M.ok : M.bad, o: S.lin('instance', 12), k: [{t: 'Γ ⊢ x : (λα : ∗. α → α) β', r: 'var'}, {t: 'Γ ⊢ β → β : ∗'}]}} />
      {S.on('instance') ? (
        <>
          <Ex t="(18)" s={22} c={C.dim} x={990} y={400} o={S.lin('instance', 12)} />
          <Ex t="(19)" s={22} c={C.dim} x={1716} y={400} o={S.lin('instance', 12)} />
          <Ex t="(20)" s={22} c={C.dim} x={1220} y={452} o={S.lin('instance', 12)} />
          <Frost x={1380 - exW('Γ ⊢ x : β → β', 24) / 2 - 14} y={442} w={exW('Γ ⊢ x : β → β', 24) + 28} h={42} o={1 - S.lin('16.72s', 24)} />
        </>
      ) : null}
      <Cap x={1240} y={500} at="16.72s" s={26} c={M.ok}>at last</Cap>
      {/* a two-sided plant tag */}
      <Shelf x={120} y={620} items={[{t: 'α : ∗'}, {t: 'x : α'}]} s={28} o={S.lin('back', 12)} />
      <In at="back" x={120} y={760}><Ex t="λy : α. x" s={44} /></In>
      {S.on('18.48s') ? (
        <>
          <Layer o={S.lin('18.48s', 10)}><path d={`M${120 + exW('λy : α. x', 44) + 10},${790} Q${(TX + 500) / 2},${720} ${TX},${TY + 10}`} fill="none" stroke={C.stem} strokeWidth={2.5} /></Layer>
          {split <= 0 ? (
            <div style={{position: 'absolute', left: TX, top: TY - 20, perspective: 900, opacity: S.lin('18.48s', 10)}}>
              <div style={{transform: `rotateY(${turn * 180}deg)`, transformStyle: 'preserve-3d', position: 'relative', width: 440, height: 90}}>
                {[{t: 'α → α', r: 0}, {t: '(λβ : ∗. β → β) α', r: 180}].map((f, i) => (
                  <div key={i} style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: `rotateY(${f.r}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px 40px 40px 10px', background: '#e8e1cf', border: '3px solid #b9ab88'}}>
                    <div style={{position: 'absolute', left: 14, top: 36, width: 14, height: 14, borderRadius: 7, background: C.bg}} />
                    <Ex t={f.t} s={34} c="#3a2f80" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{position: 'absolute', left: TX - 60, top: TY - 20, perspective: 900, display: 'flex', alignItems: 'center', gap: 20}}>
              {[{t: 'α → α', r: -32}, {t: '(λβ : ∗. β → β) α', r: 32}].map((f, i) => (
                <React.Fragment key={i}>
                  {i === 1 ? <Ex t="=β" s={40} o={split} /> : null}
                  <div style={{transform: `rotateY(${f.r * split}deg)`, padding: '18px 30px', borderRadius: '10px 40px 40px 10px', background: '#e8e1cf', border: '3px solid #b9ab88'}}><Ex t={f.t} s={i ? 30 : 34} c="#3a2f80" /></div>
                </React.Fragment>
              ))}
            </div>
          )}
        </>
      ) : null}
      <Cap x={TX} y={TY + 100} at="18.48s" s={24}>front</Cap>
      <Cap x={TX + 120} y={TY + 100} at="22.16s" d={12} s={24}>back: the unreduced form</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F28 Why check B′?
export const F28: React.FC = () => {
  const S = useS();
  const pulse = (k: string, n = 1) => S.on(k) ? Math.abs(Math.sin(clamp01(S.lin(k, 30)) * Math.PI * n)) : 0;
  const EQX = 100, EQY = 480, ES = 40;
  const ms = ['M', 'N', 't', 'f x'];
  const cyc = S.on('13.36s') && !S.on('16.56s') ? ms[Math.floor((S.f - S.at('13.36s')) / 10) % ms.length] : S.on('16.56s') ? 'y' : 'M';
  const EQ = `β → γ =β (λα : ∗. β → γ) ${cyc}`;
  const probe = S.ease('15.52s', 24);
  const mg = machGeo(1180, 560, 420);
  const buckle = S.on('21s') && !S.on('23s');
  const bk = buckle ? Math.sin(clamp01(S.lin('21s', 60)) * Math.PI) : 0;
  const insist = S.on('26.16s');
  return (
    <>
      <H color={M.tl}>Why check B′?</H>
      <Rule x={100} y={240} w={700} name="conv" c={M.tl} prem={CONV_P} concl={CONV_C} side="if B =β B′" s={30} glow={0} lit={pulse('1.12s', 2) > 0.3 || insist ? [1] : []} litC={insist ? M.bad : M.tl} />
      <In at="5.4s" x={860} y={290}><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Ex t="B =β B′" s={40} /><span style={txt(30, 700, C.dim)}><i>why check?</i></span></div></In>
      {/* junk that computes to a good type */}
      <In at="8.96s" x={EQX} y={EQY}><Ex t={EQ} s={ES} /></In>
      {probe > 0 && !S.on('16.56s') ? (
        <>
          <Layer>
            {(() => {
              const x1 = chX(EQX, ES, 10), x2 = lerp(chX(EQX, ES, 17), chX(EQX, ES, 21), probe), base = EQY + ES * 1.25;
              return <path d={`M${x1},${base} C${x1},${base + 40} ${x2},${base + 40} ${x2},${base}`} fill="none" stroke={M.tl} strokeWidth={3} strokeDasharray="6 6" />;
            })()}
          </Layer>
          <Cap x={chX(EQX, ES, 14)} y={EQY + 80} at="15.52s" d={16} s={26} c={M.tl}>α unused</Cap>
        </>
      ) : null}
      <Shelf x={1200} y={400} items={[{t: 'y : β'}]} s={28} o={S.lin('16.56s', 12)} label="context: y is a term" />
      {/* the machine buckles on a term */}
      {S.on('19.12s') ? (
        <Fx x={1100} y={500} w={720} h={330} effects={buckle ? [zigzag({colors: ['#ff6b6b', '#1a1216', '#b39dff', '#1a1216'], thickness: 10, gap: 0, amplitude: 18 * bk + 4, wavelength: 60, angle: 0, offset: S.f * 3, maskToSourceAlpha: true} as any)] : []}>
          <div style={{position: 'absolute', left: 0, top: 0, transform: buckle ? `skewX(${Math.sin(S.f / 2) * 6 * bk}deg)` : undefined}}>
            <div style={{position: 'absolute', left: -1100, top: -500}}>
              <Machine x={1180} y={560} w={420} label="λα : ∗. β → γ" ls={30} hop="∗" out="∗" red={S.on('21.76s') ? S.lin('21.76s', 10) : 0} o={S.lin('19.12s', 12)} style={{background: 'transparent'}} />
            </div>
          </div>
        </Fx>
      ) : null}
      {S.on('19.12s') && !S.on('19.12s', 18) ? <Drop t="y" x0={1300} y0={470} x1={mg.hx} y1={mg.hy + 30} p={S.ease('19.12s', 18)} s={32} c={M.tm} sink /> : null}
      <Cap x={1180} y={860} at="21.76s" s={28} c={M.bad} wt={700}>junk: wants a type, gets a term</Cap>
      <In at="23.08s" x={EQX} y={660}><Ex t="(λα : ∗. β → γ) y  →β  β → γ" s={36} /></In>
      <Cap x={EQX} y={716} at="23.08s" d={8} s={26} c={M.tl}>a perfectly good type</Cap>
      {insist ? <div style={{position: 'absolute', left: 100 + 700 - 70, top: 290, opacity: S.lin('26.16s', 10), ...txt(40, 800, M.bad)}}>✗</div> : null}
      <Cap x={100} y={600} at="26.16s" s={24} c={M.bad}>(λα : ∗. β → γ) y can’t pass Γ ⊢ B′ : s</Cap>
      {S.on('30.16s') ? (
        <div style={{position: 'absolute', left: 100, top: 800, opacity: S.lin('30.16s', 12), display: 'flex', alignItems: 'center', gap: 20}}>
          <Ex t="x : β → β" s={30} /><Ex t="(conv)" s={24} c={M.tl} />
          <span style={{opacity: 0.35, textDecoration: 'line-through', color: C.dim}}><Ex t="Γ ⊢ β → β : ∗" s={26} style={{display: 'inline-block'}} /></span>
        </div>
      ) : null}
      <Cap x={100} y={850} at="30.16s" d={8} s={26}>skipped when B′ is obviously fine</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F29 Three panels
export const F29: React.FC = () => {
  const S = useS();
  const PY = 260, PW = 540, PH = 430, xs = [100, 690, 1280];
  const nest = S.ease('17.12s', 24);
  const sw = S.on('20.8s') ? Math.sin(clamp01(S.lin('20.8s', 36)) * Math.PI) : 0;
  const alone = S.on('26.16s') ? Math.sin(clamp01(S.lin('26.16s', 30)) * Math.PI) : 0;
  const panel = (i: number, at: string, title: string, sub: string, body: React.ReactNode, dash = false, glow = 0) => S.on(at) ? (
    <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, boxSizing: 'border-box', borderRadius: 18, border: `3px ${dash ? 'dashed' : 'solid'} ${[M.tm, M.ty, M.tl][i]}`, background: rgba(C.panel, 0.85), padding: '18px 22px', opacity: S.lin(at, 12), boxShadow: glow ? `0 0 ${40 * glow}px ${rgba(M.ok, 0.6 * glow)}` : undefined}}>
      <div style={txt(30, 800, [M.tm, M.ty, M.tl][i])}>{title}</div>
      <div style={{...txt(24, 600, C.dim), fontStyle: 'italic'}}>{sub}</div>
      {body}
    </div>
  ) : null;
  const red1 = S.ease('5.76s', 14), red2 = S.ease('10.88s', 14);
  return (
    <>
      <H color={M.tl}>Three ideas, side by side</H>
      {xs.map((x, i) => <div key={i} style={{position: 'absolute', left: x, top: PY, width: PW, height: PH, borderRadius: 18, border: `2px dashed ${rgba(C.text, 0.3)}`, opacity: S.lin('1.84s', 10, i * 3)}} />)}
      <div style={{position: 'absolute', left: xs[0], top: PY}}>
        {panel(0, '4.88s', 'Subject Reduction', 'a theorem', (
          <div style={{marginTop: 50}}>
            <div style={{display: 'flex', alignItems: 'center'}}>
              <Ex t="Γ ⊢ " s={40} />
              <div style={{position: 'relative', width: 2 * 40 * CW}}><Ex t={red1 > 0.5 ? 'A′' : 'A'} s={40} c={red1 > 0 && red1 < 1 ? M.tl : undefined} /></div>
              <Ex t=" : B" s={40} cols={{3: S.on('7.44s') ? M.ok : C.text}} />
            </div>
            <Cap x={0} y={220} at="7.44s" s={24} c={M.ok} w={500}>the type stays</Cap>
            <div style={{position: 'absolute', left: 22, bottom: 24}}><Ex t="A →β A′ ⇒ Γ ⊢ A′ : B" s={24} /></div>
          </div>
        ), false, alone)}
      </div>
      {/* panel 2, which later nests inside panel 3 */}
      <div style={{position: 'absolute', left: lerp(xs[1], xs[2] + 270, nest), top: lerp(PY, PY + 200, nest), transform: `scale(${lerp(1, 0.45, nest)})`, transformOrigin: '0 0'}}>
        {panel(1, 'typered', 'Type Reduction', S.on('14.56s') ? 'needs a new rule' : 'compute the type', (
          <div style={{marginTop: 50}}>
            <div style={{display: 'flex', alignItems: 'center'}}>
              <Ex t="Γ ⊢ A : " s={40} cols={{4: S.on('12.56s') ? M.ok : C.text}} />
              <div style={{position: 'relative'}}><Ex t={red2 > 0.5 ? 'B′' : 'B'} s={40} c={red2 > 0 && red2 < 1 ? M.tl : undefined} /></div>
            </div>
            <div style={{position: 'absolute', left: 22, bottom: 24}}><Ex t="B →β B′ ⇒ Γ ⊢ A : B′" s={24} /></div>
          </div>
        ), S.on('14.56s'))}
      </div>
      <div style={{position: 'absolute', left: xs[2], top: PY}}>
        {panel(2, 'conv', 'Conversion', 'the rule', (
          <div style={{marginTop: 30}}>
            <div style={{display: 'flex', alignItems: 'center'}}>
              <Ex t="Γ ⊢ A : " s={40} />
              <Ex t={sw > 0.5 ? 'B′' : 'B'} s={40} c={sw > 0 ? M.tl : undefined} />
            </div>
            <div style={{marginTop: 10, padding: '2px 8px', display: 'inline-block', borderRadius: 8, background: S.on('22s') ? rgba(M.tl, 0.2) : undefined, border: S.on('22s') ? `2px solid ${M.tl}` : '2px solid transparent'}}><Ex t="Γ ⊢ B′ : s" s={28} /></div>
            <div style={{marginTop: 6}}><Ex t="B =β B′" s={28} /></div>
          </div>
        ))}
      </div>
      {S.on('17.12s') ? <Cap x={xs[2] + 20} y={PY + PH + 10} at="17.12s" d={10} s={24}>Type Reduction: a special case of conversion</Cap> : null}
      <Rule x={xs[2]} y={PY + PH + 60} w={PW} name="conv" c={M.tl} prem={CONV_P} concl={CONV_C} side="if B =β B′" s={26} o={S.lin('29.28s', 10)} />
      <Cap x={xs[0]} y={PY + PH + 20} at="26.16s" s={28} c={M.ok} wt={700}>needed no new rule</Cap>
      <Cap x={xs[1]} y={PY + PH + 20} at="29.28s" s={28} c={M.tl} wt={700}>computing the type did</Cap>
    </>
  );
};
