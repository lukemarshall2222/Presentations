// Scenes for section 10: The price, and the wider world
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, H, Svg, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {Tm, Cap, Badge, Adapter, adW, Trouble, Crate, Wire, Mark, Lab, txt, lerp, tw, CW, MF} from '../motifs';

// ---------------------------------------------------------------- F38 Too weak
const Chain: React.FC<{n: number; x: number; y: number; s?: number; o?: number; gap?: number[]}> = ({n, x, y, s = 22, o = 1, gap = []}) => {
  const w = adW('α → α', s) - s * 0.5;
  let cx = x;
  const items: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    if (gap.includes(i)) cx += 30;
    items.push(<Adapter key={i} t="α → α" s={s} x={cx} y={y} />);
    cx += w;
  }
  return <div style={{opacity: o}}>{items}</div>;
};
export const F38: React.FC = () => {
  const S = useS();
  const one = S.on('3.8s') ? S.lin('3.8s', 10) : 0;
  const three = S.on('4.8s') ? S.ease('4.8s', 16) : 0;
  const all = S.on('6.0s') ? S.lin('6.0s', 12) : 0;
  const same = S.on('7.0s') ? S.sp('7.0s') : 0;
  const add = S.on('8.4s') ? S.ease('8.4s', 16) : 0;
  const mul = S.on('9.2s') ? S.ease('9.2s', 16) : 0;
  const X = 820, R0 = 290, RH = 70;
  return (
    <>
      <H color={C.red}>Too weak</H>
      {/* numerals as chained α → α adapters */}
      {one > 0 ? (
        <div style={{opacity: one}}>
          <Lab x={X - 120} y={R0 + 3 * RH - 14} s={26} keep c={C.paper}>3</Lab>
          <Chain n={three > 0.5 ? 3 : 1} x={X} y={R0 + 3 * RH} />
        </div>
      ) : null}
      {three > 0 ? <Tm t="λf : α → α. λx : α. f(f(fx))" s={28} x={X} y={R0 + 3 * RH + 40} o={three} /> : null}
      <Cap x={X + 560} y={R0 + 3 * RH + 40} at="4.8s" s={26} c={C.dim} out="6.0s">the numeral 3</Cap>
      {all > 0 ? [0, 1, 2].map(n => (
        <div key={n} style={{opacity: all}}>
          <Lab x={X - 120} y={R0 + n * RH - 14} s={26} keep c={C.paper}>{String(n)}</Lab>
          {n === 0 ? <Tm t="x" s={26} x={X} y={R0 + n * RH - 16} /> : <Chain n={n} x={X} y={R0 + n * RH} />}
        </div>
      )) : null}
      {same > 0 ? (
        <div style={{opacity: Math.min(1, same * 1.4)}}>
          <Svg><path d={`M${X + 500},${R0 - 20} L${X + 520},${R0 - 20} L${X + 520},${R0 + 3 * RH + 20} L${X + 500},${R0 + 3 * RH + 20}`} fill="none" stroke={C.lilac} strokeWidth={3} /></Svg>
          <Badge t="(α → α) → α → α" s={30} x={X + 550} y={R0 + 1.5 * RH} />
        </div>
      ) : null}
      {/* add and multiply */}
      {add > 0 ? (
        <div style={{opacity: add}}>
          <Lab x={X - 160} y={R0 + 5.2 * RH - 14} s={26} keep c={C.paper}>2 + 3</Lab>
          <Chain n={5} x={X} y={R0 + 5.2 * RH} gap={add < 1 ? [2] : []} />
          <Tm t="= 5" s={30} x={X + 5 * (adW('α → α', 22) - 11) + 20} y={R0 + 5.2 * RH - 18} />
        </div>
      ) : null}
      {mul > 0 ? (
        <div style={{opacity: mul}}>
          <Lab x={X - 160} y={R0 + 6.4 * RH - 14} s={26} keep c={C.paper}>2 × 3</Lab>
          <Chain n={6} x={X} y={R0 + 6.4 * RH} gap={[2, 4]} />
          <Tm t="= 6" s={30} x={X + 6 * (adW('α → α', 22) - 11) + 80} y={R0 + 6.4 * RH - 18} />
        </div>
      ) : null}
      {S.on('11.1s') ? (
        <div style={{position: 'absolute', left: X, top: R0 + 7.3 * RH, opacity: S.lin('11.1s', 10), display: 'flex', gap: 30, alignItems: 'center'}}>
          <span style={txt(28, 700, C.green)}>add ✓</span><span style={txt(28, 700, C.green)}>multiply ✓</span>
          <span style={{width: 160, height: 40, borderRadius: 8, border: `2px dashed ${C.dim}`}} />
          <span style={txt(26, 500, C.dim)}>only polynomial-like functions</span>
        </div>
      ) : null}
      <Trouble at="11.9s" strikes={[-20, -20, -20]} weak="15.8s" weakFull="18.3s" w={470} />
      <Illus x={1600} y={960} at="3.8s" />
    </>
  );
};

// ---------------------------------------------------------------- F39 Buying power back
/** Y with its type subscript σ. */
const Y: React.FC<{s: number}> = ({s}) => (
  <span style={{fontFamily: MF, fontSize: s, color: C.paper}}>Y<span style={{fontSize: s * 0.6, color: C.lilac, fontStyle: 'normal', verticalAlign: -s * 0.2}}>σ</span></span>
);
const Row: React.FC<{parts: (string | 'Y')[]; s: number; ty?: boolean[]}> = ({parts, s}) => (
  <span style={{display: 'inline-flex', alignItems: 'baseline', whiteSpace: 'pre'}}>
    {parts.map((p, i) => p === 'Y' ? <Y key={i} s={s} /> : <Tm key={i} t={p} s={s} ty={p.startsWith(' :')} />)}
  </span>
);
export const F39: React.FC = () => {
  const S = useS();
  const pay1 = S.on('6.7s') ? S.ease('6.7s', 16) : 0;
  const pay2 = S.on('7.7s') ? S.ease('7.7s', 16) : 0;
  const spin = S.on('11.6s') ? S.f - S.at('11.6s') : 0;
  const pile = S.on('11.6s') ? S.lin('11.6s', 120) : 0;
  const tt = spin / 30;
  const count = S.on('11.6s') ? 1 + Math.floor(tt * 2 + tt * tt * 3) : 0;
  const reelA = (S.on('6.7s') ? S.ease('6.7s', 16) * 120 : 0) + (S.on('7.7s') ? S.ease('7.7s', 16) * 120 : 0) + spin * 30;
  const EY = 690;
  const val = S.on('19.7s') ? S.ease('19.7s', 24) : 0;
  const nm = S.on('23.4s') ? S.ease('23.4s', 24) : 0;
  return (
    <>
      <H color={C.green}>Buying power back</H>
      {S.on('2.7s') ? <div style={{position: 'absolute', left: 130, top: 260, padding: '10px 26px', borderRadius: 14, border: `3px solid ${C.green}`, background: rgba(C.green, 0.12), ...txt(40, 800, C.green), opacity: S.lin('2.7s', 10)}}>PCF</div> : null}
      {S.on('4.7s') ? <div style={{position: 'absolute', left: 330, top: 268, opacity: S.lin('4.7s', 10)}}><Row parts={['Y', ' : (σ → σ) → σ']} s={40} /></div> : null}
      <Cap x={330} y={330} at="5.5s" s={28} c={C.dim}>for every type σ</Cap>
      {/* a cable reel: Y unfolds itself on demand */}
      {S.on('6.7s') ? (
        <div style={{opacity: S.lin('6.7s', 10)}}>
          <Svg>
            <g transform={`translate(240, 520) rotate(${reelA})`}>
              <circle r={80} fill={C.panel2} stroke={C.slate} strokeWidth={6} />
              <circle r={20} fill={C.slate} />
              {[0, 60, 120, 180, 240, 300].map(a => <line key={a} x1={0} y1={0} x2={70 * Math.cos(a * Math.PI / 180)} y2={70 * Math.sin(a * Math.PI / 180)} stroke={C.slate} strokeWidth={4} />)}
            </g>
            <path d={`M320,520 L${360 + 860 * Math.max(pay1 * 0.45, pay2)},520`} stroke={C.paper} strokeWidth={5} />
            {pile > 0 ? Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={1300 + (i % 3) * 30} cy={600 - i * 6 * pile} rx={90} ry={16} fill="none" stroke={C.paper} strokeWidth={4} opacity={pile > i / 10 ? 1 : 0} />) : null}
          </Svg>
          <div style={{position: 'absolute', left: 200, top: 610}}><Row parts={['Y', 'f']} s={34} /></div>
          {pay1 > 0 ? <div style={{position: 'absolute', left: 380, top: 450, opacity: pay1}}><Row parts={['→ f(', 'Y', 'f)']} s={34} /></div> : null}
          {pay2 > 0 ? <div style={{position: 'absolute', left: 760, top: 450, opacity: pay2}}><Row parts={['→ f(f(', 'Y', 'f))']} s={34} /></div> : null}
        </div>
      ) : null}
      <Cap x={1000} y={270} at="9.1s" s={30} c={C.green} wt={700}>Turing-complete again</Cap>
      {S.on('11.6s') ? (
        <div style={{position: 'absolute', left: 1000, top: 330, display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin('11.6s', 8)}}>
          <span style={txt(26, 600, C.dim)}>steps</span>
          <span style={{...txt(40, 800, C.red, true), minWidth: 120, textAlign: 'right', padding: '0 14px', borderRadius: 10, border: `2.5px solid ${C.red}`, background: rgba(C.red, 0.12)}}>{count}</span>
          <span style={txt(26, 600, C.red)}>non-termination is back</span>
        </div>
      ) : null}
      <Cap x={1000} y={400} at="15.8s" s={28} c={C.text}>a classic model of functional programming</Cap>
      {/* call by value, call by name */}
      {S.on('eval') ? (
        <div style={{opacity: S.lin('eval', 10)}}>
          <Svg><line x1={100} y1={EY - 40} x2={1820} y2={EY - 40} stroke={C.line} strokeWidth={2} /></Svg>
          <Tm t="(λx : nat. x + x)" s={34} x={130} y={EY} />
          <Crate x={130 + tw('(λx : nat. x + x)', 34) + 10} y={EY - 20} w={200} h={90} label={val > 0.4 && nm === 0 ? '5' : '2 + 3'} s={30} />
          <Illus x={130} y={EY + 90} t="for example" />
          <Lab x={950} y={EY - 20} s={24} c={C.paper} o={val}>by value</Lab>
          {val > 0.7 ? <Tm t="→ (λx : nat. x + x)5 → 5 + 5" s={30} x={950} y={EY + 20} o={(val - 0.7) / 0.3} /> : null}
          <Lab x={950} y={EY + 110} s={24} c={C.paper} o={nm}>by name</Lab>
          {S.on('25.0s') ? <Tm t="→ (2 + 3) + (2 + 3)" s={30} x={950} y={EY + 150} o={S.lin('25.0s', 10)} /> : null}
        </div>
      ) : null}
      <Cap x={130} y={EY + 150} at="19.7s" s={26} c={C.dim}>by value: open the crate and compute first</Cap>
      <Cap x={130} y={EY + 200} at="23.4s" s={26} c={C.dim}>by name: ship it still wrapped</Cap>
      <Illus x={1600} y={960} at="6.7s" />
    </>
  );
};

// ---------------------------------------------------------------- F40 Curry-style in your compiler
export const F40: React.FC = () => {
  const S = useS();
  const BX = 960, BY = 520; // the badge
  const into = S.on('5.9s') ? S.ease('5.9s', 18) : 0;
  const outp = S.on('6.8s') ? S.ease('6.8s', 18) : 0;
  // the field of instances spreads out from the badge on "every", gone by about 14.5 s
  const spread = S.on('11.1s') ? S.ease('11.1s', 40) : 0;
  const gone = S.on('13.9s') ? S.lin('13.9s', 18) : 0;
  const field = spread * (1 - gone);
  const top = 1 - (S.on('algo') ? S.lin('algo', 12) : 0);
  const inst = [
    {t: 'nat → nat', x: BX - 520, y: BY + 150},
    {t: 'bool → bool', x: BX + 360, y: BY + 150},
    {t: '(β → γ) → β → γ', x: BX - 160, y: BY + 260},
  ];
  return (
    <>
      <H color={C.slate}>Curry-style in your compiler</H>
      {field > 0.001 ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={[dotGrid({dotSize: 10, gridSize: 44})]}>
          <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at ${BX + 60}px ${BY + 20}px, ${rgba(C.lilac, 0.95)} 0px, ${rgba(C.lilac, 0.5)} ${300 + 900 * spread}px, transparent ${400 + 1200 * spread}px)`, opacity: 0.7 * field}} />
        </Fx>
      ) : null}
      <div style={{opacity: top}}>
        {S.on('1.6s') ? <Tm t="λx. x" s={50} x={lerp(300, 820, into)} y={300} o={S.lin('1.6s', 10) * (1 - into)} /> : null}
        <div style={{position: 'absolute', left: 860, top: 270, width: 300, height: 130, borderRadius: 16, border: `3px solid ${C.slate}`, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.slate), opacity: S.on('5.9s') ? S.lin('5.9s', 10) : 0}}>compiler</div>
        {outp > 0 ? <Tm t="λx : α. x" s={50} x={lerp(1180, 1280, outp)} y={300} o={outp} /> : null}
        {S.on('8.4s') ? <Badge t="α → α" s={44} x={BX} y={BY + 20} anchor="c" o={S.lin('8.4s', 10)} /> : null}
        <Cap x={BX} w={500} center y={BY + 80} at="9.6s" s={32} c={C.lilac} wt={700}>principal type</Cap>
        {S.on('13.1s') ? (
          <div style={{opacity: S.lin('13.1s', 10)}}>
            <Svg>{inst.map(i => <line key={i.t} x1={BX} y1={BY + 50} x2={i.x + 100} y2={i.y} stroke={rgba(C.lilac, 0.7)} strokeWidth={2} />)}</Svg>
            {inst.map(i => <div key={i.t} style={{position: 'absolute', left: i.x, top: i.y, padding: '4px 12px', borderRadius: 10, background: C.bg, border: `2px solid ${C.lilac}`}}><Tm t={i.t} s={30} ty /></div>)}
            <Cap x={BX + 360} y={BY + 230} at="13.1s" s={26} c={C.dim}>substitute for α</Cap>
            <Illus x={BX + 360} y={BY + 280} t="for example" />
          </div>
        ) : null}
      </div>
      {/* the patch panel, again */}
      {S.on('14.9s') ? (
        <div style={{position: 'absolute', left: 600, top: 320, width: 720, height: 180, borderRadius: 16, background: C.panel, border: `2px solid ${C.line}`, opacity: S.lin('14.9s', 10)}}>
          {['A', 'B', 'C', 'D', 'E', 'F'].map((j, i) => (
            <div key={j} style={{position: 'absolute', left: 50 + i * 110 - 28, top: 30, width: 56, height: 56, borderRadius: 12, border: `3px solid ${j === 'A' || j === 'D' || j === 'F' ? C.amber : C.lilac}`, background: rgba(C.lilac, 0.15)}}>
              <div style={{position: 'absolute', top: 60, width: 56, textAlign: 'center', ...txt(28, 700, C.lilac, true), fontStyle: 'italic'}}>{j}</div>
            </div>
          ))}
          <svg width={720} height={180} style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M50,90 Q215,170 380,90" fill="none" stroke={C.amber} strokeWidth={5} />
            <path d="M50,90 Q325,200 600,90" fill="none" stroke={C.amber} strokeWidth={5} />
          </svg>
        </div>
      ) : null}
      <Cap x={960} w={900} center y={530} at="18.2s" s={30} c={C.text}>solving equations between types</Cap>
      {[{t: 'Hindley 1969', at: '20.9s'}, {t: 'Curry 1969', at: '21.5s'}, {t: 'Milner 1978', at: '22.2s'}].map((n, i) => S.on(n.at) ? (
        <div key={n.t} style={{position: 'absolute', left: 560 + i * 280, top: 660, padding: '10px 22px', borderRadius: 12, border: `2.5px solid ${C.paper}`, background: C.panel2, ...txt(30, 700, C.text), opacity: S.lin(n.at, 8), transform: `translateY(${(1 - S.ease(n.at, 12)) * 30}px)`}}>{n.t}</div>
      ) : null)}
    </>
  );
};

// ---------------------------------------------------------------- F41 Where it came from
export const F41: React.FC = () => {
  const S = useS();
  const LY = 560;
  const draw = S.lin('1.0s', 600);
  const plate = S.on('25.5s') ? S.ease('25.5s', 18) : 0;
  const marks = [
    {x: 220, at: '2.0s', up: true, t: 'early 1900s: Russell, the ramified theory of types', sub: {at: '6.3s', t: 'for the foundations of mathematics'}},
    {x: 680, at: '9.1s', up: false, t: '1940: Church, the simply typed λ-calculus'},
    {x: 1140, at: '16.8s', up: true, t: '1940s: Turing, the first normalisation result'},
    {x: 1560, at: '19.8s', up: false, t: '1967: Sanchis; Tait: strong normalisation'},
  ];
  const rivet = (i: number) => S.on('25.5s', 14 + i * 4) ? S.sp('25.5s', 14 + i * 4, {damping: 8}) : 0;
  const rows: [string, string][] = [
    ['Name', 'λ→'], ['Introduced', 'Church, 1940'], ['Ancestor', "Russell's theory of types"],
    ['Key facts', 'unique types; types kept by computation; every computation ends'], ['Weakness', "can't express most computable functions"],
  ];
  return (
    <>
      <H color={C.paper}>Where it came from</H>
      <Svg><line x1={140} y1={LY} x2={140 + 1640 * draw} y2={LY} stroke={C.paper} strokeWidth={4} /></Svg>
      {marks.map(m => S.on(m.at) ? (
        <div key={m.x} style={{opacity: S.lin(m.at, 10) * (1 - plate)}}>
          <div style={{position: 'absolute', left: m.x - 9, top: LY - 9, width: 18, height: 18, borderRadius: 9, background: C.paper}} />
          <div style={{position: 'absolute', left: m.x - 20, top: m.up ? LY - 150 : LY + 40, width: 400, ...txt(28, 600, C.text)}}>{m.t}</div>
          {m.sub && S.on(m.sub.at) ? <div style={{position: 'absolute', left: m.x - 20, top: LY - 64, width: 400, ...txt(24, 500, C.dim), opacity: S.lin(m.sub.at, 10)}}>{m.sub.t}</div> : null}
        </div>
      ) : null)}
      {S.on('13.2s') ? <Badge t="σ → τ" s={26} x={680 - 50} y={LY - 50} o={S.lin('13.2s', 10) * (1 - plate)} /> : null}
      {/* a riveted data plate */}
      {plate > 0 ? (
        <div style={{position: 'absolute', left: lerp(1920, 330, plate), top: 270, width: 1260, height: 480, borderRadius: 20, background: 'linear-gradient(160deg, #3d434e, #2a2f38 60%, #353b45)', border: '3px solid #59606d', boxShadow: '0 24px 60px rgba(0,0,0,0.6)'}}>
          {[[24, 24], [1212, 24], [24, 432], [1212, 432]].map(([x, y], i) => (
            <div key={i} style={{position: 'absolute', left: x, top: y, width: 24, height: 24, borderRadius: 12, background: 'radial-gradient(circle at 35% 35%, #c9ced6, #6b7280)', transform: `scale(${rivet(i)})`}} />
          ))}
          <div style={{position: 'absolute', left: 70, top: 50, ...txt(26, 800, C.dim), letterSpacing: 3, textTransform: 'uppercase'}}>data plate</div>
          {rows.map(([k, v], i) => (
            <div key={k} style={{position: 'absolute', left: 70, top: 110 + i * 64, display: 'flex', gap: 24, alignItems: 'baseline'}}>
              <span style={{...txt(28, 700, C.dim), width: 190}}>{k}</span>
              <span style={txt(30, 600, C.text)}>{v === 'λ→' ? <Tm t="λ→" s={32} w={700} /> : v}</span>
            </div>
          ))}
        </div>
      ) : null}
      {[{t: 'Hindley (1997): the logic side', at: '27.6s', x: 480}, {t: 'Pierce (2002): the programming side', at: '29.7s', x: 1000}].map(tg => S.on(tg.at) ? (
        <div key={tg.t} style={{position: 'absolute', left: tg.x, top: 750, opacity: S.lin(tg.at, 8), transformOrigin: '30px 0', transform: `rotate(${(1 - S.sp(tg.at, 0, {damping: 7})) * 12}deg)`}}>
          <div style={{width: 3, height: 40, background: C.slate, marginLeft: 30}} />
          <div style={{padding: '8px 18px', borderRadius: 10, background: C.panel2, border: `2.5px solid ${C.slate}`, ...txt(28, 600, C.text)}}>{tg.t}</div>
        </div>
      ) : null)}
      <Illus x={1600} y={960} at="25.5s" />
    </>
  );
};
void CW; void Wire; void Mark;
