// Scenes for section 8: Thinning: two cases
import React from 'react';
import {levels} from '@remotion/effects/levels';
import {C, Svg, Ring, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {At, PTag, QCard, QStrip, Legend, Ans, Banner, Term, Cap, Mark, txt, lerp, mo} from '../motifs';

export const P8Strip = () => (
  <QStrip><span>Thinning: if</span>{mo('Γ′ ⊆ Γ″')}<span>and</span>{mo('Γ′ ⊢ M : σ')}<span>, then</span>{mo('Γ″ ⊢ M : σ')}<span>.  Do the</span>{mo('(var)', C.grey)}<span>and</span>{mo('(appl)', C.amber)}<span>cases.</span></QStrip>
);
const Tag: React.FC<{t: string; c?: string; bright?: boolean; style?: React.CSSProperties}> = ({t, c = C.slate, bright, style}) => (
  <span style={{...txt(26, 600, bright ? C.text : C.slate, true), padding: '4px 14px', borderRadius: 10, border: `2.5px solid ${bright ? C.text : c}`, background: rgba(c, bright ? 0.2 : 0.1), display: 'inline-block', ...style}}>{t}</span>
);

// ---------------------------------------------------------------- F23 Q: Thinning, two cases
export const F23: React.FC = () => {
  const S = useS();
  const ext = S.on('6.96s') ? S.ease('6.96s', 18) : 0;
  const cards = [
    {n: '(var)', c: C.grey, todo: '13.68s'},
    {n: '(appl)', c: C.amber, todo: '15.44s'},
    {n: '(abst)', c: C.blue, done: '12.28s'},
  ];
  return (
    <>
      <PTag k={8} title="Thinning, two cases" />
      <QCard y={200} h={680} />
      <At x={140} y={226} at="1.6s">
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={txt(32, 800, C.text)}>Thinning.</span>
          <span style={txt(30, 600, C.text)}>If {mo('Γ′ ⊆ Γ″')} and {mo('Γ′ ⊢ M : σ')}, then {mo('Γ″ ⊢ M : σ')}.</span>
        </div>
        <div style={{...txt(26, 500, C.dim), marginTop: 8, whiteSpace: 'normal', width: 1340}}>Adding declarations to a context never breaks a judgement. ({mo('Γ′ ⊆ Γ″', C.dim)}: a subcontext, every declaration of {mo('Γ′', C.dim)} in {mo('Γ″', C.dim)}, same order.)</div>
      </At>
      {S.on('5.56s') ? (
        <div style={{position: 'absolute', left: 160, top: 390, opacity: S.lin('5.56s', 10), display: 'flex', alignItems: 'center', gap: 22}}>
          <span style={txt(30, 700, C.text, true)}>M : σ</span>
          <span style={txt(24, 600, C.dim)}>in</span>
          <span style={{...txt(30, 800, C.slate, true), minWidth: 40}}>{ext > 0.5 ? 'Γ″' : 'Γ′'}</span>
          <div style={{display: 'flex', gap: 10, padding: '8px 12px', borderRadius: 12, border: `2px solid ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.06)}}>
            <Tag t="x : σ" /><Tag t="y : τ" />
            {ext > 0 ? <><Tag t="u : ρ" style={{opacity: ext, transform: `translateX(${(1 - ext) * -40}px)`}} /><Tag t="v : δ" style={{opacity: ext, transform: `translateX(${(1 - ext) * -80}px)`}} /></> : null}
          </div>
          {ext > 0.9 ? <span style={{...txt(24, 700, C.green), opacity: S.lin('6.96s', 8, 18)}}>still {mo('M : σ', C.green)}</span> : null}
        </div>
      ) : null}
      {S.on('9.36s') ? <Cap x={160} y={482} at="9.36s" s={26} c={C.text} w={700}>by induction on the derivation: the last rule used is one of</Cap> : null}
      {cards.map((cd, k) => {
        if (!S.on('9.36s', k * 4)) return null;
        const p = S.ease('9.36s', 14, k * 4);
        const flip = cd.done && S.on(cd.done) ? S.ease(cd.done, 16) : 0;
        const back = flip > 0.5;
        const todo = cd.todo && S.on(cd.todo) ? S.lin(cd.todo, 8) : 0;
        return (
          <div key={k} style={{position: 'absolute', left: 160 + k * 380, top: 540 + (1 - p) * 60, width: 340, height: 250, opacity: p, perspective: 1000}}>
            <div style={{width: '100%', height: '100%', transform: `rotateY(${flip * 180}deg)`, transformStyle: 'preserve-3d', position: 'relative'}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: back ? C.panel : rgba(cd.c, 0.12), border: `3px ${todo ? 'dashed' : 'solid'} ${todo ? C.amber : cd.c}`, transform: back ? 'rotateY(180deg)' : undefined, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
                {back ? (
                  <><Mark ok s={44} /><span style={txt(26, 700, C.dim)}>done for you</span><span style={txt(24, 600, C.dim, true)}>(abst)</span></>
                ) : (
                  <><span style={txt(40, 800, cd.c, true)}>{cd.n}</span><span style={txt(24, 600, C.dim)}>case</span>{todo ? <span style={{...txt(26, 800, C.amber), opacity: todo}}>to do</span> : null}</>
                )}
              </div>
            </div>
          </div>
        );
      })}
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F24 W: the (var) case
export const F24: React.FC = () => {
  const S = useS();
  const un2 = S.on('7.2s') ? S.ease('7.2s', 18) : 0, un3 = S.on('7.2s') ? S.ease('7.2s', 18, 14) : 0;
  const PW = 250, PH = 340, MX = 700, MY = 300;
  const pinPulse = S.on('9.76s') ? Math.sin(Math.min(1, S.lin('9.76s', 16)) * Math.PI) : 0;
  const big = un2 > 0.5;
  const panel = (k: number, inner: React.ReactNode) => (
    <div style={{position: 'absolute', inset: 0, borderRadius: 6, background: k === 0 ? '#2b2f37' : '#262a31', border: `2px solid ${rgba(C.slate, 0.6)}`, backfaceVisibility: 'hidden', boxSizing: 'border-box'}}>
      <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
        {[60, 140, 220, 300].map(y => <path key={y} d={`M0,${y} Q${PW / 2},${y - 18 + k * 6} ${PW},${y}`} stroke={rgba(C.slate, 0.18)} strokeWidth={2} fill="none" />)}
      </svg>
      {inner}
    </div>
  );
  return (
    <>
      <P8Strip />
      <Legend glow={[['var', '1.84s']]} />
      {/* the (var) card */}
      <At x={100} y={290} w={540} h={400} at="1.84s" dy={30}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: rgba(C.grey, 0.08), border: `3px solid ${C.grey}`}} />
        <div style={{position: 'absolute', left: 24, top: 16, ...txt(34, 800, C.grey, true)}}>(var)</div>
        <div style={{position: 'absolute', left: 60, right: 60, top: 110, height: 70, borderRadius: 10, border: S.on('15.68s') ? `2.5px dotted ${C.dim}` : 'none', opacity: S.on('15.68s') ? S.lin('15.68s', 10) : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 600, C.dim)}}>no premisses</div>
        <div style={{position: 'absolute', left: 40, right: 40, top: 196, height: 4, background: C.grey, borderRadius: 2}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 216, display: 'flex', justifyContent: 'center'}}><Term t="Γ′ ⊢ x : σ" s={34} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', ...txt(26, 600, C.dim)}}>because {mo('x : σ ∈ Γ′', C.text)}</div>
      </At>
      {/* the folded map */}
      {S.on('small') ? (
        <div style={{position: 'absolute', left: MX, top: MY, width: PW, height: PH, opacity: S.lin('small', 10), perspective: 1600}}>
          {panel(0, (
            <>
              <div style={{position: 'absolute', left: 20, top: 40}}><Tag t="y : τ" /></div>
              {S.on('4.64s') ? (
                <div style={{position: 'absolute', left: 30, top: 170, opacity: S.lin('4.64s', 8), transform: `scale(${1 + 0.15 * pinPulse})`, transformOrigin: 'left center'}}>
                  <svg width={40} height={50} style={{verticalAlign: 'middle'}}><path d="M20,48 C14,34 4,28 4,18 A16,16 0 1 1 36,18 C36,28 26,34 20,48 Z" fill={C.amber} /><circle cx={20} cy={18} r={6} fill={C.bg} /></svg>
                  <span style={{...txt(28, 700, C.text, true), marginLeft: 8}}>x : σ</span>
                </div>
              ) : null}
            </>
          ))}
          <div style={{position: 'absolute', left: PW, top: 0, width: PW, height: PH, transformOrigin: 'left center', transform: `rotateY(${-180 * (1 - un2)}deg)`, transformStyle: 'preserve-3d', opacity: un2 > 0 ? 1 : 0}}>
            {panel(1, <><div style={{position: 'absolute', left: 20, top: 100}}><Tag t="u : ρ" /></div><div style={{position: 'absolute', left: 14, top: 290, ...txt(24, 700, C.dim)}}>added</div></>)}
            <div style={{position: 'absolute', left: PW, top: 0, width: PW, height: PH, transformOrigin: 'left center', transform: `rotateY(${-180 * (1 - un3)}deg)`, opacity: un3 > 0 ? 1 : 0}}>
              {panel(2, <><div style={{position: 'absolute', left: 20, top: 220}}><Tag t="v : δ" /></div><div style={{position: 'absolute', left: 14, top: 290, ...txt(24, 700, C.dim)}}>added</div></>)}
            </div>
          </div>
        </div>
      ) : null}
      {S.on('5.76s') ? <div style={{position: 'absolute', left: MX, top: MY - 50, opacity: S.lin('5.76s', 8), ...txt(30, 800, C.slate, true)}}>{big ? 'Γ″' : 'Γ′'}<span style={{...txt(24, 600, C.dim), marginLeft: 14}}>{big ? 'the big context' : 'the small context'}</span></div> : null}
      {S.on('9.76s') ? <Cap x={MX} y={MY + PH + 16} at="9.76s" s={26} c={C.text}>{mo('x : σ')} is still there, same place</Cap> : null}
      <Illus x={MX + 3 * PW - 170} y={MY - 50} at="small" />
      <Ans x={MX} y={720} at="12.16s" s={32}>Γ″ ⊢ x : σ</Ans>
      <Cap x={MX} y={810} at="18.32s" s={28} c={C.dim} w={700}>no premisses, no induction hypothesis</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F25 W: the (appl) case
export const F25: React.FC = () => {
  const S = useS();
  const G = S.on('8.72s') ? '″' : '′';
  const p1 = `Γ${G} ⊢ M : σ → τ`, p2 = `Γ${G} ⊢ N : σ`;
  const lit = S.on('4.24s') ? S.lin('4.24s', 8) : 0;
  const ck = S.on('6.32s') ? S.ease('6.32s', 10) : 0;
  const bar = S.on('10.08s') ? S.ease('10.08s', 16) : 0;
  const prem = (t: string, x: number) => (
    <div style={{position: 'absolute', left: x, top: 380, padding: '4px 10px', borderRadius: 10, background: rgba(C.amber, 0.14 * lit), border: `2px solid ${rgba(C.amber, 0.7 * lit)}`}}>
      <Term t={t} s={30} paint={i => i === 1 && S.on('8.72s') ? {color: C.green} : undefined} />
      {ck > 0 ? <div style={{position: 'absolute', left: '50%', top: -50, transform: 'translateX(-50%)'}}><Mark ok s={40} p={ck} /></div> : null}
    </div>
  );
  // the full big context, for the levels effect
  const bp = (S.on('24.08s') ? 0.5 * S.ease('24.08s', 20) : 0) * (S.on('28.24s') ? 1 - S.ease('28.24s', 26) : 1);
  const shelf: [string, boolean][] = [['w : α', false], ['y : σ → τ', true], ['u : ρ', false], ['z : σ', true], ['v : δ', false], ['k : β → β', false]];
  return (
    <>
      <P8Strip />
      <Legend glow={[['appl', '2.0s', 'ih'], ['induction', '6.32s', 'appl'], ['appl', 'appl', 'abst'], ['abst', 'abst', 't']]} />
      <At x={100} y={280} w={860} h={330} at="2.0s" dy={30}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: rgba(C.amber, 0.06), border: `3px solid ${C.amber}`}} />
        <div style={{position: 'absolute', left: 24, top: 16, ...txt(34, 800, C.amber, true)}}>(appl)</div>
      </At>
      {S.on('2.0s') ? (
        <div style={{opacity: S.lin('2.0s', 10)}}>
          {prem(p1, 150)}{prem(p2, 600)}
          <div style={{position: 'absolute', left: 140, top: 452, width: 760 * bar, height: 4, background: C.amber, borderRadius: 2}} />
        </div>
      ) : null}
      <Cap x={330} y={340} at="6.32s" s={24} c={C.green} w={700}>induction hypothesis</Cap>
      <Ans x={330} y={476} at="11.96s" s={30}>Γ″ ⊢ M N : τ</Ans>
      {/* the lambda case, done */}
      <At x={1000} y={280} w={500} h={110} at="14.32s" dy={20}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: rgba(C.blue, 0.1), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px'}}>
          <span style={txt(30, 800, C.blue, true)}>(abst)</span><Mark ok s={34} /><span style={txt(24, 600, C.dim)}>done</span>
        </div>
      </At>
      {S.on('16.32s') ? [['Γ′', 420], ['Γ″', 500]].map(([g, y], k) => {
        const p = S.ease('16.32s', 16, k * 3);
        return (
          <div key={k} style={{position: 'absolute', left: 1000, top: y as number, display: 'flex', alignItems: 'center', gap: 10, opacity: S.lin('16.32s', 8)}}>
            <span style={txt(30, 700, C.slate, true)}>{g},</span>
            <span style={{transform: `translateY(${(1 - p) * -60}px)`, opacity: p, display: 'inline-block'}}><Tag t="x : ρ" c={C.blue} /></span>
          </div>
        );
      }) : null}
      <Cap x={1000} y={590} at="20.08s" s={26} c={C.text} w={600}>
        <div style={{width: 520, whiteSpace: 'normal'}}>so the hypothesis must hold for every bigger context</div>
      </Cap>
      {/* the big context, extra declarations crushed into shadow */}
      {S.on('t') ? (
        <>
          <div style={{position: 'absolute', left: 100, top: 704, opacity: S.lin('t', 10), ...txt(30, 800, C.slate, true)}}>Γ″</div>
          <Fx x={160} y={690} w={1360} h={80} style={{opacity: S.lin('t', 10)}} effects={bp > 0.005 ? [levels({blackPoint: bp, whitePoint: 1, gamma: 1})] : []}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#1d2026', border: `2px solid ${rgba(C.slate, 0.5)}`}} />
            <div style={{position: 'absolute', left: 16, top: 12, display: 'flex', gap: 14}}>
              {shelf.map(([t, b]) => <Tag key={t} t={t} bright={b} />)}
            </div>
          </Fx>
          <Cap x={160} y={784} at="24.08s" s={24} c={C.text} w={700}>the rules look up only these two</Cap>
          <Cap x={700} y={784} at="26.4s" s={24} c={C.dim} w={600}>the extra ones are still there</Cap>
          <Illus x={1340} y={790} at="t" t="for example" />
        </>
      ) : null}
      <Banner>The rules only look things up in the context, so extra declarations never get in the way.</Banner>
    </>
  );
};
