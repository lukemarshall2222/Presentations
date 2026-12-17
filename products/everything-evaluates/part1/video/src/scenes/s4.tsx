// Scenes for section 4: Definitions and functions (S4-1 … S4-6)
import React from 'react';
import {skew} from '@remotion/effects/skew';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {paintLean} from '../lean';
import {Editor, Cap, Banner, Mono, Recipe, typed, lerp, clamp01, txt, Tick, Plate, Bowl, INK, mix, geo} from '../motifs';

const Tile: React.FC<{t: string; c?: string; s?: number}> = ({t, c = C.gold, s = 40}) => (
  <div style={{display: 'inline-block', ...txt(s, 800, c, true), border: `3px solid ${c}`, borderRadius: 12, padding: `2px ${s * 0.4}px`, background: mix(C.bg, c, 0.15)}}>{t}</div>
);

// ---------------------------------------------------------------- S4-1 · def, and colon-equals (a prep list, ticked top to bottom)
export const F22: React.FC = () => {
  const S = useS();
  const s = 44, EX = 120, EY = 240, W = 1430;
  const G = geo(EX, EY, s);
  const L3 = '#eval String.append hello (String.append " " lean)';
  const glow = S.on('7.92s') ? S.ease('7.92s', 10) : 0;
  const rule = S.on('26.08s') ? S.ease('26.08s', 18) : 0;
  // a name and its use light together (no threads across the code)
  const lit = (k: string, dim?: string) => (S.on(k) ? S.ease(k, 10) : 0) * (dim && S.on(dim) ? 1 - 0.45 * S.ease(dim, 12) : 1);
  const Box: React.FC<{row: number; a: number; n: number; o: number}> = ({row, a, n, o}) => o > 0 ? (
    <div style={{position: 'absolute', left: G.col(a) - 5, top: G.row(row) + 5, width: n * G.cw + 10, height: G.lh - 10, borderRadius: 8, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.16 * o), boxShadow: `0 0 ${16 * o}px ${rgba(C.gold, 0.55)}`, opacity: o}} />
  ) : null;
  const oH = lit('29.44s', '30.96s'), oL = lit('30.96s');
  const IW = 440, IX = EX + W - IW, IY = 620;
  return (
    <>
      <H color={C.violet}>def, and colon-equals</H>
      <Editor x={EX} y={EY} w={W} s={s} at="2.16s"
        lines={[typed(S, 'def hello := "Hello"', '3.20s') || ' ', {t: typed(S, 'def lean : String := "Lean"', '18.24s') || ' ', at: '18.24s'}, {t: typed(S, L3, '27.92s') || ' ', at: '27.92s'}]}
        marks={[{at: '19.84s', line: 2, a: 9, b: 17, c: C.teal}]} />
      {glow > 0 ? <div style={{position: 'absolute', left: G.col(10) - 5, top: G.row(0) + 5, width: 2 * G.cw + 10, height: G.lh - 10, borderRadius: 8, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.18 * glow), boxShadow: `0 0 ${16 * glow}px ${rgba(C.violet, 0.6)}`, opacity: glow}} /> : null}
      <Box row={0} a={4} n={5} o={oH} /><Box row={2} a={20} n={5} o={oH} />
      <Box row={1} a={4} n={4} o={oL} /><Box row={2} a={45} n={4} o={oL} />
      {/* the infoview, under the card */}
      <In at="32.16s" x={IX} y={IY} w={IW} from="up">
        <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 16, background: rgba(C.teal, 0.06), border: `2px solid ${rgba(C.teal, 0.7)}`, overflow: 'hidden'}}>
          <div style={{fontFamily: MONO, fontSize: s * 0.72, fontWeight: 700, color: C.teal, padding: `${s * 0.34}px ${s * 0.8}px`, borderBottom: `1px solid ${rgba(C.teal, 0.4)}`, background: rgba(C.teal, 0.08)}}>infoview</div>
          <div style={{padding: `${s * 0.4}px ${s * 0.8}px`, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text}}>{paintLean('"Hello Lean"', 'r')}</div>
        </div>
      </In>
      <In at="10.60s" x={EX} y={680} w={680} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 28, border: `2.5px solid ${C.violet}`, borderRadius: 16, background: rgba(C.violet, 0.1), padding: '22px 32px'}}>
          <span style={txt(64, 700, C.violet, true)}>:=</span><span style={txt(38, 600, C.text)}>make this name mean this</span>
        </div>
      </In>
      <In at="14.40s" x={EX} y={840} w={680} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 28, border: `2.5px solid ${C.slate}`, borderRadius: 16, background: rgba(C.slate, 0.08), padding: '22px 32px'}}>
          <span style={{...txt(64, 700, C.slate, true), width: 77, textAlign: 'center'}}>=</span><span style={txt(38, 600, C.slate)}>these two are equal</span>
        </div>
      </In>
      {/* s2: the prep list, ticked; a rule under the definitions, labelled outside the card */}
      <Tick x={EX - 50} y={G.row(0) + 10} at="23.12s" s={40} />
      <Tick x={EX - 50} y={G.row(1) + 10} at="23.12s" d={5} s={40} />
      {rule > 0 ? (
        <>
          <div style={{position: 'absolute', left: EX + 10, top: G.row(2) + 2, width: (W + 10) * rule, height: 3, background: C.green, borderRadius: 2}} />
          <div style={{position: 'absolute', left: EX + W + 30, top: G.row(2) - 14, width: 230, ...txt(28, 700, C.green), lineHeight: '34px', fontStyle: 'italic', opacity: S.lin(S.at('26.08s', 10), 10)}}>usable below this line</div>
        </>
      ) : null}
      {S.on('23.12s') ? <Illus x={EX} y={G.row(3) + s * 0.5 + 18} t="prep list" at="23.12s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2 · Functions use def too (a definition unfolding into a recipe card)
const Ghost: React.FC<{t: string; at: string; x0: number; y0: number; x1: number; y1: number; s?: number}> = ({t, at, x0, y0, x1, y1, s = 28}) => {
  const S = useS();
  if (!S.on(at) || S.f > S.at(at, 16)) return null;
  const p = S.ease(at, 15);
  return <div style={{position: 'absolute', left: lerp(x0, x1, p), top: lerp(y0, y1, p) - Math.sin(Math.PI * p) * 40, fontFamily: MONO, fontSize: s, whiteSpace: 'pre', color: C.text, opacity: 1 - 0.3 * p, background: rgba(C.gold, 0.18), border: `2px solid ${rgba(C.gold, 0.8)}`, borderRadius: 8, padding: '0 6px'}}>{paintLean(t, 'g')}</div>;
};
export const F23: React.FC = () => {
  const S = useS();
  const s = 26, EX = 100, EY = 230;
  const G = geo(EX, EY, s);
  const RX = 100, RY = 640;
  return (
    <>
      <H color={C.blue}>Functions use def too</H>
      <Editor x={EX} y={EY} w={1100} s={s} at="0.20s"
        lines={[typed(S, 'def add1 (n : Nat) : Nat := n + 1', '1.36s') || ' ', {t: typed(S, '#eval add1 7', '13.48s') || ' ', at: '13.48s'},
          {t: 'def maximum (n : Nat) (k : Nat) : Nat :=', at: '17.68s'}, {t: '  if n < k then k else n', at: '17.68s'},
          {t: 'def spaceBetween (before : String) (after : String) : String :=', at: '27.68s'}, {t: '  String.append before (String.append " " after)', at: '27.68s'}]}
        marks={[{at: '2.64s', line: 1, a: 9, b: 18, c: C.gold}, {at: '5.96s', line: 1, a: 19, b: 24, c: C.gold}, {at: '10.52s', line: 1, a: 28, b: 33, c: C.gold},
          {at: '17.68s', line: 3, a: 12, b: 21, c: C.gold}, {at: '17.68s', line: 3, a: 22, b: 31, c: C.gold}]}
        info={{w: 240, at: '15.28s', reps: [{line: 2, at: '15.28s', t: '8'}]}} />
      <Ghost t="(n : Nat)" at="2.64s" x0={G.col(9)} y0={G.row(0)} x1={RX + 140} y1={RY + 70} />
      <Ghost t=": Nat" at="5.96s" x0={G.col(19)} y0={G.row(0)} x1={RX + 140} y1={RY + 112} />
      <Ghost t="n + 1" at="10.52s" x0={G.col(28)} y0={G.row(0)} x1={RX + 140} y1={RY + 154} />
      <Recipe x={RX} y={RY} w={540} s={28} name="add1" nameAt="7.92s" at="2.64s"
        rows={[{k: 'needs', t: 'n : Nat', at: S.at('2.64s', 15)}, {k: 'makes', t: 'Nat', at: S.at('5.96s', 15)}, {k: 'method', t: 'n + 1', at: S.at('10.52s', 15)}]} />
      <Recipe x={680} y={RY} w={570} s={28} name="maximum" at="20.24s"
        rows={[{k: 'needs', t: 'n : Nat'}, {k: 'needs', t: 'k : Nat'}, {k: 'makes', t: 'Nat'}, {k: 'method', t: 'if n < k then k else n', at: '23.68s'}]} />
      <Recipe x={1290} y={RY} w={530} s={28} name="spaceBetween" at="29.28s"
        rows={[{k: 'needs', t: 'before : String'}, {k: 'needs', t: 'after : String'}, {k: 'makes', t: 'String', at: '31.48s'}]} />
      {S.on('2.64s') ? <Illus x={RX} y={RY - 46} at="2.64s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-3 · A call is substitution (the recipe annotated in pencil)
export const F24: React.FC = () => {
  const S = useS();
  const s = 44, X = 200, cw = 40 * 0.6;
  const MX = 1230, MY = 632; // the method line on the card
  const pen = (cols: number[], v: string, at: string) => cols.map((c, i) => S.on(at, i * 5) ? (
    <div key={v + c} style={{position: 'absolute', left: MX + c * cw - 6, top: MY - 30, ...txt(28, 700, C.gold, true), opacity: S.lin(at, 8, i * 5 + 4), transform: 'rotate(-6deg)'}}>{v}</div>
  ) : null);
  return (
    <>
      <H color={C.blue}>A call is substitution</H>
      <Mono x={140} y={240} s={24} t="def maximum (n : Nat) (k : Nat) : Nat := if n < k then k else n" at="3.36s" o={0.85} />
      <Mono x={X} y={330} s={s} t="maximum (5 + 8) (2 * 7)" at="4.48s" glow={[{a: 8, b: 15, at: '8.48s', until: '11.44s'}, {a: 16, b: 23, at: '8.48s', until: '12.44s'}]} sink={{a: 8, b: 23, at: '12.44s'}} />
      <Cap at="10.64s" x={X} y={405} s={28} c={C.gold}>strict: arguments first</Cap>
      <Mono x={X} y={460} s={s} t={S.on('12.44s') ? 'maximum 13 14' : 'maximum 13 (2 * 7)'} at="11.44s" arrow />
      {/* the recipe card, its method large, annotated in pencil */}
      <Recipe x={1200} y={330} w={620} s={30} name="maximum" at="s2" from="right" rows={[{k: 'needs', t: 'n : Nat'}, {k: 'needs', t: 'k : Nat'}, {k: 'makes', t: 'Nat'}]} />
      <In at="s2" d={6} x={1200} y={560} w={620} h={130} from="right">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 10, background: '#20232a', border: `2px solid ${rgba(INK, 0.55)}`, padding: '8px 18px', ...txt(20, 700, C.dim), letterSpacing: 1.5}}>METHOD</div>
      </In>
      <Mono x={MX} y={MY} s={40} t="if n < k then k else n" at="s2" d={6} from="right"
        strike={[{a: 3, b: 4, at: '17.44s', c: C.slate}, {a: 21, b: 22, at: S.at('17.44s', 5), c: C.slate}, {a: 7, b: 8, at: '19.20s', c: C.slate}, {a: 14, b: 15, at: S.at('19.20s', 5), c: C.slate}]} />
      {pen([3, 21], '13', '17.44s')}
      {pen([7, 14], '14', '19.20s')}
      {S.on('s2') ? <Illus x={1600} y={710} t="pencil" at="s2" /> : null}
      <Mono x={X} y={590} s={s} t="if 13 < 14 then 14 else 13" at="20.83s" arrow glow={[{a: 3, b: 10, at: '27.12s', until: '28.56s'}]} />
      {S.on('27.12s') ? <div style={{position: 'absolute', left: X + 3 * 26.4, top: 660, opacity: S.lin('27.12s', 8) * (S.on('28.56s') ? 1 - S.lin('28.56s', 10) : 1)}}><Tile t="true" c={C.teal} s={28} /></div> : null}
      <Mono x={X} y={720} s={s} t="14" at="28.56s" arrow c={C.gold} w8={700} />
      <Banner at="29.60s" y={880} c={C.green}>substitute, then evaluate</Banner>
    </>
  );
};

// ---------------------------------------------------------------- S4-4 · Function types (a pasta roller with its type on the side)
export const F25: React.FC = () => {
  const S = useS();
  const feed = S.on('10.80s') ? S.lin('10.80s', S.at('12.08s') - S.at('10.80s') + 10) : 0;
  const bri = S.on('6.16s') ? S.ease('6.16s', 12) : 0;
  const types = ['Nat → Bool', 'Nat → Nat', 'Nat → Nat → Nat'];
  const RX = 110, RY = 440;
  const sig = <span>{paintLean('add1 ', 'a')}<span style={{borderBottom: S.on('17.76s') ? `3px solid ${C.gold}` : '3px solid transparent'}}>{paintLean('(n : Nat)', 'b')}</span>{paintLean(' : Nat', 'c')}<span style={{fontFamily: FONT, fontSize: 22, color: C.dim, fontStyle: 'italic', marginLeft: 16}}>the signature</span></span>;
  const tys = <span>{paintLean('add1 : Nat → Nat', 'a')}<span style={{fontFamily: FONT, fontSize: 22, color: C.dim, fontStyle: 'italic', marginLeft: 16}}>the type itself</span></span>;
  return (
    <>
      <H color={C.teal}>Function types</H>
      {types.map((t, i) => (
        <In key={i} at="0.80s" d={i * 4} x={140 + [0, 330, 640][i]} y={250} from="up">
          <div style={{...txt(38, 700, C.teal, true), border: `2.5px solid ${rgba(C.teal, i === 1 ? 0.5 + 0.5 * bri : 0.5)}`, borderRadius: 12, padding: '4px 18px', background: rgba(C.teal, i === 1 ? 0.06 + 0.16 * bri : 0.06), boxShadow: i === 1 && bri > 0 ? `0 0 ${20 * bri}px ${rgba(C.teal, 0.5)}` : undefined}}>{t}</div>
        </In>
      ))}
      {/* the pasta roller */}
      {S.on('9.04s') ? (
        <>
          <In at="9.04s" x={0} y={0} from="fade">
            <Svg>
              <rect x={RX + 80} y={RY} width={420} height={260} rx={18} fill="#22252c" stroke={INK} strokeWidth={4} />
              <circle cx={RX + 290} cy={RY + 112} r={52} fill="#1b1e24" stroke={INK} strokeWidth={3} />
              <circle cx={RX + 290} cy={RY + 222} r={52} fill="#1b1e24" stroke={INK} strokeWidth={3} transform={`rotate(${S.f * 4} ${RX + 290} ${RY + 222})`} />
              <line x1={RX + 290} y1={RY + 112} x2={RX + 290 + 46 * Math.cos(S.f / 6)} y2={RY + 112 + 46 * Math.sin(S.f / 6)} stroke={rgba(INK, 0.6)} strokeWidth={3} />
              <line x1={RX + 500} y1={RY + 112} x2={RX + 580} y2={RY + 60} stroke={INK} strokeWidth={8} strokeLinecap="round" />
              <circle cx={RX + 580} cy={RY + 60} r={14} fill="#5b4a3a" stroke={INK} strokeWidth={3} />
            </Svg>
          </In>
          {feed > 0 && feed < 1 ? (
            <div style={{position: 'absolute', left: lerp(RX - 120, RX + 560, feed), top: RY + 148, width: 160, height: 34, background: rgba(C.gold, 0.35), border: `2.5px solid ${C.gold}`, borderRadius: 4, ...txt(26, 800, C.gold, true), textAlign: 'center', lineHeight: '30px'}}>{feed < 0.55 ? '7' : '8'}</div>
          ) : null}
          {S.on('10.80s') && !S.on('10.80s', 4) ? null : null}
          {S.on('12.08s', 10) ? <div style={{position: 'absolute', left: RX + 560, top: RY + 148, width: 160, height: 34, background: rgba(C.gold, 0.35), border: `2.5px solid ${C.gold}`, borderRadius: 4, ...txt(26, 800, C.gold, true), textAlign: 'center', lineHeight: '30px'}}>8</div> : null}
          <In at="9.04s" x={RX + 100} y={RY + 270} from="fade"><div style={txt(34, 700, C.text, true)}>{paintLean('add1 : Nat → Nat', 'r')}</div></In>
          <Illus x={RX + 80} y={RY - 50} at="9.04s" />
          {S.on('10.80s') ? <Illus x={RX + 290} y={RY - 50} t="for example" at="10.80s" /> : null}
        </>
      ) : null}
      <Editor x={860} y={420} w={390} s={32} at="13.28s"
        lines={['#check add1', {t: '#check (add1)', at: '19.92s'}, {t: '#check (maximum)', at: '24.80s'}]}
        marks={[{at: '19.92s', line: 2, a: 7, b: 8, c: C.gold}, {at: '19.92s', line: 2, a: 12, b: 13, c: C.gold}]}
        info={{w: 570, at: '16.60s', reps: [{line: 1, at: '16.60s', t: sig}, {line: 2, at: '21.76s', t: tys}, {line: 3, at: '27.60s', t: 'maximum : Nat → Nat → Nat'}]}} />
      {/* s4: the ASCII arrow */}
      <In at="32.52s" x={140} y={830} w={1100} h={150} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.5)}`, background: rgba(C.slate, 0.06)}} />
      </In>
      <In at="32.52s" x={180} y={838} from="pop"><div style={txt(100, 700, C.text, true)}>-</div></In>
      <In at="33.60s" x={240} y={838} from="pop"><div style={txt(100, 700, C.text, true)}>&gt;</div></In>
      <In at="35.16s" x={400} y={872} from="left"><div style={txt(48, 600, C.text, true)}>{paintLean('Nat -> Nat', 'x')}<span style={{color: C.dim}}>  =  </span>{paintLean('Nat → Nat', 'y')}</div></In>
    </>
  );
};

// ---------------------------------------------------------------- S4-5 · One argument at a time (a card that hands back a smaller card; skew: the arrows lean right)
export const F26: React.FC = () => {
  const S = useS();
  const down = S.on('12.32s') ? S.ease('12.32s', 18) : 0;
  const HX = 110, HY = 500, HW = 640;
  const a = S.at('34.64s'), b = S.at('37.92s');
  const fxOn = S.f >= a && S.f < b;
  const p = clamp01((S.f - a) / Math.max(1, b - a));
  const lean = Math.sin(Math.PI * p);
  const br = S.on('34.64s') ? S.ease('34.64s', 24) : 0;
  const LS = 76, lcw = LS * 0.6;
  const line = (
    <div style={{position: 'absolute', left: 100, top: 30, fontFamily: MONO, fontSize: LS, fontWeight: 600, whiteSpace: 'pre', height: LS * 1.3}}>
      <span style={{color: C.teal}}>Nat</span><span style={{color: C.text}}> → </span>
      <span style={{color: C.gold, opacity: br, display: 'inline-block', width: lcw * br, overflow: 'visible'}}>(</span>
      <span style={{color: C.teal}}>Nat</span><span style={{color: C.text}}> → </span><span style={{color: C.teal}}>Nat</span>
      <span style={{color: C.gold, opacity: br}}>)</span>
    </div>
  );
  return (
    <>
      <H color={C.blue}>One argument at a time</H>
      {/* the full card, sliding down into the holder */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: HY + 14, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${down * 300}px)`}}>
          <Recipe x={140} y={240} w={580} s={30} name="maximum" at="0.48s" edge="Nat → Nat → Nat"
            rows={[{k: 'needs', t: 'n : Nat', blank: true, fill: {t: '3', at: '10.72s'}, blink: '8.40s'}, {k: 'needs', t: 'k : Nat', blank: true, blink: '8.40s'}]} />
        </div>
      </div>
      {S.on('12.32s') ? (
        <>
          <Svg>
            <rect x={HX} y={HY} width={HW} height={70} rx={10} fill="#2a2620" stroke={INK} strokeWidth={3.5} opacity={S.lin('12.32s', 8)} />
            <line x1={HX + 20} y1={HY + 14} x2={HX + HW - 20} y2={HY + 14} stroke={rgba(INK, 0.5)} strokeWidth={2} opacity={S.lin('12.32s', 8)} />
          </Svg>
          <Illus x={HX} y={HY + 84} at="12.32s" />
        </>
      ) : null}
      <Recipe x={820} y={250} w={520} s={30} name="maximum 3" at={S.at('12.32s', 14)} from="left" edge="Nat → Nat"
        rows={[{k: 'needs', t: 'k : Nat', blank: true, fill: {t: '10', at: '17.60s'}, pulse: ['15.12s']}]} />
      {S.on('18.88s') ? (
        <>
          <div style={{position: 'absolute', left: 1400, top: 330 + 20 * (1 - S.ease('18.88s', 14)), opacity: S.lin('18.88s', 10)}}><Tile t="10" s={52} /></div>
          <Illus x={1400} y={280} t="for example" at="18.88s" />
        </>
      ) : null}
      <Editor x={100} y={620} w={570} s={30} at="21.28s"
        lines={['#check maximum 3', {t: '#check spaceBetween "Hello "', at: '25.60s'}]}
        info={{w: 760, at: '24.64s', reps: [{line: 1, at: '24.64s', t: 'maximum 3 : Nat → Nat'}, {line: 2, at: '29.36s', t: 'spaceBetween "Hello " : String → String'}]}} />
      {/* s4: the type, leaning right as its brackets fall on the right-hand pair */}
      {S.on('30.64s') ? (
        <In at="30.64s" x={0} y={0} from="fade">
          <Fx x={40} y={790} w={1180} h={190} effects={fxOn ? [skew({x: Math.max(-40, Math.min(40, -28 * lean)), y: 0, origin: [0.5, 0.45]})] : []}>
            {line}
          </Fx>
        </In>
      ) : null}
      <Cap at="39.84s" x={1260} y={806} s={56} c={C.blue} plain w8={800}>currying</Cap>
      <Cap at="41.60s" x={1260} y={890} s={32} c={C.dim}>after the logician Haskell Curry</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-6 · Your turn: one argument in (a table laid for three; pause beat 2)
export const F27: React.FC = () => {
  const S = useS();
  const s = 32, cw = s * 0.6, X = 140, TY = 520;
  const plateX = [21, 30, 39].map(c => X + c * cw);
  const dishX = X + 48 * cw;
  const sk = S.on('4.24s') ? S.ease('4.24s', 22, 8) : 0;
  const seat = S.on('s2') ? S.ease('s2', 20) : 0;
  const glow2 = S.on('33.22s') ? 0.6 + 0.4 * Math.sin(S.lin('33.22s', 30) * Math.PI) : 0;
  const ans = S.on('30.42s');
  return (
    <>
      <H color={C.gold}>Your turn: one argument in</H>
      <Ring x={1760} y={190} />
      <Mono x={X} y={240} s={44} t="joinStringsWith" at="1.76s" />
      {S.on('4.24s') ? (
        <div style={{position: 'absolute', left: 760, top: 250, width: 800, height: 70, opacity: S.lin('4.24s', 10)}}>
          <div style={{position: 'absolute', left: lerp(0, 135, sk), top: Math.sin(Math.PI * sk) * -30}}><Tile t={'", "'} s={30} /></div>
          <div style={{position: 'absolute', left: lerp(120, 0, sk), top: 0}}><Tile t={'"one"'} s={30} c={C.text} /></div>
          <div style={{position: 'absolute', left: lerp(260, 255, sk), top: 0}}><Tile t={'"and another"'} s={30} c={C.text} /></div>
        </div>
      ) : null}
      {S.on('4.24s') ? <Illus x={760} y={204} at="4.24s" /> : null}
      <Mono x={X} y={340} s={s} t={'joinStringsWith ", " "one" "and another"'} at="7.76s" />
      <Mono x={X} y={400} s={s} t={'"one, and another"'} at="9.96s" arrow />
      <Mono x={X} y={TY} s={s} t="joinStringsWith : String → String → String → String" at="13.12s" strike={[{a: 18, b: 26, at: 's2'}]} />
      {S.on('13.12s') ? (
        <>
          <In at="13.12s" d={6} x={0} y={0} from="fade">
            <Svg>
              <rect x={X + 16 * cw} y={TY + 120} width={34 * cw} height={14} rx={4} fill="#2a2620" stroke={rgba(INK, 0.6)} strokeWidth={2.5} />
              {plateX.map((x, i) => <Plate key={i} cx={x + 2 * cw} cy={TY + 100} r={70} glow={i > 0 ? glow2 : 0} />)}
              <Bowl cx={dishX + 2 * cw} y={TY + 86} w={150} h={46} />
            </Svg>
          </In>
          {plateX.map((x, i) => <div key={i} style={{position: 'absolute', left: x + 2 * cw - 60, width: 120, top: TY + 146, textAlign: 'center', ...txt(22, 600, C.teal, true), opacity: S.lin('13.12s', 10, 6)}}>String</div>)}
          <div style={{position: 'absolute', left: dishX + 2 * cw - 70, width: 140, top: TY + 146, textAlign: 'center', ...txt(22, 600, C.teal, true), opacity: S.lin('13.12s', 10, 6)}}>String</div>
          <Illus x={X} y={TY + 110} at="13.12s" />
        </>
      ) : null}
      <Cap at="33.22s" x={plateX[1] - 40} y={TY + 186} w={400} center s={30} c={C.gold} plain w8={700}>two to go</Cap>
      <Cap at="18.08s" x={X} y={760} s={40} c={C.gold} plain w8={700}>What is the type of</Cap>
      <Mono x={X} y={820} s={44} t={ans ? 'joinStringsWith ": " : String → String → String' : 'joinStringsWith ": "'} at="20.40s" />
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: lerp(X + 16 * 26.4, plateX[0] + 2 * cw - 34, seat), top: lerp(826, TY + 72, seat), ...txt(32, 800, C.gold, true), opacity: Math.min(1, seat * 3)}}>": "</div>
      ) : null}
      <Tick x={X + 48 * 26.4 + 24} y={826} at="30.42s" s={48} />
    </>
  );
};
void Arrow;
