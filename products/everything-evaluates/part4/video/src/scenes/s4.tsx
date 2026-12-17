// Scenes for section 4: Functions without names, and namespaces (S4-1 … S4-7)
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {LeanCard, Info, Nope} from '../lean';
import {Fx, Illus} from '../fx';
import {Glyphs, G, Sort, Stick, sortLayout, lineW, Press, Ladder, Cap, Lit, L, Mark, tok, txt, lerp, clamp01, bump, mix, useE} from '../motifs';

// ================================================================ S4-1 Functions without names
export const F24: React.FC = () => {
  const S = useS();
  const e = useE();
  const screws = e('2.56s', 20);
  const off = e('5.36s', 26);
  const blank = e('7.64s', 14);
  const sheet = e('13.60s', 18);
  const close = S.on('13.60s') ? bump(S.lin('13.60s', 22, 8)) : 0;
  const lam = e('21.28s', 14);
  const into = e('26.52s', 18);
  const fwd = e('29.28s', 12);
  return (
    <>
      <H color={C.blue} at="0.30s">Functions without names</H>
      {S.on('1.20s') ? (
        <Svg>
          <g opacity={S.lin('1.20s', 10)}>
            <Press x={80} y={300} k={1.1} name="add1" screws={screws} plateOff={off} blank="fun x => x + 1" blankO={blank} close={close} inV="7" inP={sheet} outV="8" outP={e('13.60s', 16, 22)} />
          </g>
        </Svg>
      ) : null}
      {S.on('1.20s') ? <Illus x={100} y={740} at="1.20s" /> : null}
      <LeanCard x={680} y={260} w={800} s={30} at="13.60s" lines={['#check fun x => x + 1', {t: '#check fun (x : Int) => x + 1', at: '15.84s'}, {t: '#check fun {α : Type} (x : α) => x', at: '19.28s'}]} />
      <Info x={680} y={450} w={800} s={30} at="13.60s" lines={['fun x => x + 1 : Nat → Nat', {t: 'fun x => x + 1 : Int → Int', at: '15.84s'}, {t: 'fun {α} x => x : {α : Type} → α → α', at: '19.28s'}]} />
      <In at="7.64s" x={680} y={270} w={800} from="fade" out="13.60s"><div style={{...txt(36, 600, C.dim), whiteSpace: 'normal'}}><span style={{fontFamily: MONO, color: C.violet}}>fun</span>, a parameter, <span style={{fontFamily: MONO, color: C.text}}>=&gt;</span>, and the body: a function as an expression</div></In>
      <In at="15.84s" x={1520} y={470} w={300} from="fade"><div style={{...txt(28, 600, C.dim), whiteSpace: 'normal'}}>types in parentheses, implicit ones in curly braces</div></In>
      {/* λ and fun */}
      {lam > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: lam}}>
          <div style={{position: 'absolute', left: 1000, top: 760, width: 420, height: 170, borderRadius: 12, background: rgba(C.orange, 0.12), border: `3px solid ${rgba(C.orange, 0.8)}`}}>
            <div style={{position: 'absolute', left: 14, top: 14, width: 250, height: 140, borderRadius: 8, background: rgba('#0b0c10', 0.5), border: `2px solid ${rgba(C.orange, 0.5)}`}} />
            <div style={{position: 'absolute', left: 280, top: 14, width: 126, height: 140, borderRadius: 8, background: rgba('#0b0c10', 0.5), border: `2px solid ${rgba(C.orange, 0.5)}`}} />
          </div>
          <Sort x={1030 + fwd * -250} y={780 + fwd * -10} w={196} h={100} ch="fun" pitch={60} fs={52} face={C.violet} glow={fwd} gc={C.violet} />
          <Sort x={lerp(700, 1305, into)} y={lerp(770, 785, into) - 60 * bump(into)} w={96} h={120} ch="λ" fs={70} face={C.blue} />
        </div>
      ) : null}
      {lam > 0 ? <Illus x={1440} y={770} at="21.28s" /> : null}
      <In at="21.28s" x={100} y={800} w={560} from="fade"><div style={{...txt(32, 600, C.dim), whiteSpace: 'normal'}}>lambda expressions, after the Greek letter <span style={{color: C.blue}}>λ</span></div></In>
      <Cap at="26.52s" x={1460} y={850} w={420} left c={C.text} s={30}>Lean accepts λ too</Cap>
      <Cap at="29.28s" x={1460} y={900} w={420} left c={C.violet} s={30}>but fun is usual</Cap>
    </>
  );
};

// ================================================================ S4-2 Patterns in fun, and def as fun
export const F25: React.FC = () => {
  const S = useS();
  const e = useE();
  const IX = 760, IY = 240, is = 32;
  const f0 = S.at('9.84s'), f1 = S.at('19.92s');
  const fxOn = S.f >= f0 && S.f <= f1;
  const lift = clamp01((S.f - S.at('11.44s')) / 62);
  const settle = e('19.52s', 10);
  const p = lift;
  const pts: [number, number][] = [[0, 0], [0.5, lerp(0.05, 0.5, p)], [1, lerp(0.16, 1, p)]];
  const arms = 1 - e('12.64s', 30);
  const succ = e('12.64s', 10, 24);
  return (
    <>
      <H color={C.blue} at="0.30s">Patterns in fun, and def as fun</H>
      <LeanCard x={100} y={250} w={580} s={is} at="1.04s" lines={['#check fun', '  | 0 => none', '  | n + 1 => some n']} hl={[{at: '5.20s', a: 3, b: 3, c: C.gold}]} />
      <In at="1.04s" x={100} y={440} w={600} from="fade" out="s1"><div style={{...txt(30, 600, C.dim), whiteSpace: 'normal'}}>the predecessor of a number, if there is one</div></In>
      {S.on('9.84s') ? (
        <Fx x={IX - 20} y={IY - 20} w={1100} h={330} effects={fxOn && settle < 1 ? [curves({points: pts, channel: 'rgb', interpolation: 'smooth', amount: 1})] : []} style={{opacity: S.lin('9.84s', 8)}}>
          <div style={{position: 'absolute', left: 20, top: 20, width: 1020}}>
            <div style={{boxSizing: 'border-box', width: '100%', borderRadius: 14, background: rgba(C.teal, 0.07), border: `2px solid ${rgba(C.teal, 0.8)}`, padding: '13px 22px 16px'}}>
              <div style={{fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.teal, marginBottom: 6}}>Lean says</div>
              {['fun x =>', '  match x with', '  | 0 => none', '  | n.succ => some n : Nat → Option Nat'].map((l, i) => (
                <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: is, lineHeight: 1.45, whiteSpace: 'pre', color: C.text}}>
                  <span style={{opacity: i >= 2 && fxOn ? lerp(1, 0.12, arms) : 1}}><L t={l} s={is} /></span>
                </div>
              ))}
            </div>
          </div>
        </Fx>
      ) : null}
      {succ > 0 ? <div style={{position: 'absolute', left: IX + 22 + 2 + 4 * is * 0.6 - 4, top: IY + 13 + 23 * 1.2 + 6 + 3 * is * 1.45 + 2, width: 6 * is * 0.6 + 8, height: is * 1.45 - 2, borderRadius: 6, border: `3px solid ${C.gold}`, opacity: succ}} /> : null}
      <In at="12.64s" x={100} y={440} w={600} from="fade"><div style={{...txt(30, 600, C.dim), whiteSpace: 'normal'}}><span style={{fontFamily: MONO, color: C.text}}>n + 1</span> comes back as <span style={{fontFamily: MONO, color: C.gold}}>n.succ</span>, inside a <span style={{fontFamily: MONO, color: C.violet}}>match</span></div></In>
      <Cap at="19.52s" x={IX} y={IY + 330} w={1000} left c={C.teal} s={36}>shorthand expands into simpler forms</Cap>
      <LeanCard x={100} y={680} w={760} s={is} at="24.08s" lines={['def double : Nat → Nat := fun', {t: '  | 0 => 0', at: '27.76s'}, {t: '  | k + 1 => double k + 2', at: '27.76s'}, {t: '#eval double 21', at: '29.12s'}]} />
      <Info x={900} y={680} w={260} s={is} at="30.16s" lines={['42']} />
      <In at="24.08s" x={1200} y={700} w={620} from="fade"><div style={{...txt(30, 600, C.dim), whiteSpace: 'normal'}}>any <span style={{fontFamily: MONO, color: C.violet}}>def</span> can be a name for a <span style={{fontFamily: MONO, color: C.violet}}>fun</span></div></In>
    </>
  );
};

// ================================================================ S4-3 The centred dot
export const F26: React.FC = () => {
  const S = useS();
  const e = useE();
  const s = 96, cw = s * 0.6, X = 500, Y = 330;
  const head = [0, 1, 2, 4, 6, 7]; // f u n x = >
  const body = [9, 11, 13];
  const out = e('17.68s', 20);
  const dot = e('13.44s', 12);
  const lp = e('18.56s', 12), rp = e('21.12s', 12);
  const g: G[] = [
    {t: 'fun', a: [0, 0], dx: -420 * out, o: 1 - out},
    {t: 'x', a: [0, 4], dx: -420 * out, o: 1 - out},
    {t: '=>', a: [0, 6], dx: -420 * out, o: 1 - out},
    {t: 'x', a: [0, 9], o: 1 - dot},
    {t: '·', a: [0, 9], o: dot, dy: -80 * (1 - dot), c: C.gold},
    {t: '+ 1', a: [0, 11]},
    {t: '(', a: [0, 8], o: lp, dy: -50 * (1 - lp)},
    {t: ')', a: [0, 14], o: rp, dy: -50 * (1 - rp)},
  ];
  return (
    <>
      <H color={C.blue} at="0.30s">The centred dot</H>
      <In at="2.88s" x={0} y={0} from="up"><Glyphs x={X} y={Y} s={s} g={g} /></In>
      {head.map((c, i) => S.on('6.72s', i * 5) ? <div key={i} style={{position: 'absolute', left: X + c * cw, width: cw, top: Y + s * 1.5, textAlign: 'center', opacity: S.lin('6.72s', 6, i * 5) * (1 - out), ...txt(40, 800, C.slate, true)}}>{i + 1}</div> : null)}
      {body.map((c, i) => S.on('9.92s', i * 5) ? <div key={i} style={{position: 'absolute', left: X + c * cw, width: cw, top: Y + s * 1.5, textAlign: 'center', opacity: S.lin('9.92s', 6, i * 5) * (1 - e('s1', 10)), ...txt(40, 800, C.gold, true)}}>{i + 1}</div> : null)}
      <In at="9.92s" x={100} y={Y + 230} w={1720} from="fade" out="s1"><div style={{...txt(36, 600, C.dim), textAlign: 'center'}}>six characters to introduce the function; a body of three</div></In>
      <In at="13.44s" x={100} y={Y + 230} w={1720} from="fade" out="21.12s"><div style={{...txt(36, 600, C.dim), textAlign: 'center'}}>a centred dot stands for the parameter; the parentheses mark the body</div></In>
      <Cap at="22.40s" y={Y + 230} c={C.green} s={42}>the same function</Cap>
      <LeanCard x={100} y={720} w={760} s={34} at="29.04s" lines={['#eval (fun x => x + x) 5', {t: '#eval (· * 2) 5', at: '31.68s'}]} />
      <Info x={920} y={700} w={260} s={34} at="29.92s" lines={['10', {t: '10', at: '33.44s'}]} />
    </>
  );
};

// ================================================================ S4-4 Which parentheses, which dot?
export const F27: React.FC = () => {
  const S = useS();
  const e = useE();
  const s = 64, cw = s * 0.6;
  const X = 100, Y1 = 300, Y2 = 470;
  const run1 = e('6.16s', 22), run2 = e('16.56s', 20);
  const bor1 = e('9.84s', 10), bor2 = e('18.48s', 10);
  const pulse = S.on('6.16s') ? bump(S.lin('6.16s', 14)) : 0;
  const light = (y: number, dc: number, l: number, r: number, p: number, o: number) => {
    const cx = X + (dc + 0.5) * cw;
    return o > 0 ? <div style={{position: 'absolute', left: lerp(cx, X + (l + 0.5) * cw, p), top: y + s * 1.32, width: Math.max(1, (lerp(cx, X + (r + 0.5) * cw, p)) - lerp(cx, X + (l + 0.5) * cw, p)), height: 6, borderRadius: 3, background: C.blue, boxShadow: `0 0 16px ${C.blue}`, opacity: o}} /> : null;
  };
  const box = (y: number, a: number, b: number, p: number) => p > 0 ? <div style={{position: 'absolute', left: X + a * cw - 8, top: y - 2, width: (b - a) * cw + 16, height: s * 1.45 + 4, borderRadius: 12, border: `4px solid ${C.blue}`, background: rgba(C.blue, 0.08), opacity: p}} /> : null;
  const rungs = [
    {t: L({t: '(· , ·) 1 2', s: 44}), at: '25.44s'},
    {t: L({t: '(1, ·) 2', s: 44}), at: '28.32s'},
    {t: L({t: '(1, 2)', s: 44}), at: '29.92s'},
  ];
  return (
    <>
      <H color={C.blue} at="0.30s">Which parentheses, which dot?</H>
      <In at="2.00s" x={100} y={220} w={1720} from="fade"><div style={txt(34, 600, C.dim)}>the dot makes a function of the <span style={{color: C.blue}}>nearest parentheses</span> around it</div></In>
      {light(Y1, 1, 0, 9, run1, S.on('6.16s') ? 1 - 0.7 * bor1 : 0)}
      {box(Y1, 0, 10, bor1)}
      <In at="4.96s" x={X} y={Y1} from="up"><L t="(· + 5, 3)" s={s} style={{textShadow: pulse > 0 ? `0 0 ${20 * pulse}px ${C.gold}` : undefined}} /></In>
      <Info x={820} y={Y1 - 6} w={1000} s={30} at="13.52s" lines={['fun x => (x + 5, 3) : Nat → Nat × Nat']} />
      <Cap at="13.52s" x={820} y={Y1 + 100} w={1000} left c={C.text} s={30}>a function returning a pair</Cap>
      {light(Y2, 2, 1, 7, run2, S.on('16.56s') ? 1 - 0.7 * bor2 : 0)}
      {box(Y2, 1, 8, bor2)}
      <In at="15.52s" x={X} y={Y2} from="up"><L t="((· + 5), 3)" s={s} /></In>
      <Info x={820} y={Y2 - 6} w={1000} s={30} at="18.48s" lines={['(fun x => x + 5, 3) : (Nat → Nat) × Nat']} />
      <Cap at="20.72s" x={820} y={Y2 + 100} w={1000} left c={C.text} s={30}>a pair holding a function</Cap>
      <Ladder x={X - 40} y={660} s={44} gap={1.5} rungs={rungs} />
      <Cap at="32.72s" x={820} y={740} w={900} left c={C.gold} s={36}>dots fill left to right</Cap>
    </>
  );
};

// ================================================================ S4-5 Namespaces
const Drawer: React.FC<{x: number; y: number; w: number; name: string; open: number; items: {t: string; o?: number; c?: string}[]; o?: number; glow?: number}> = ({x, y, w, name, open, items, o = 1, glow = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
    {open > 0 ? (
      <div style={{position: 'absolute', left: 10, top: 86, width: w - 20, height: 190 * open, overflow: 'hidden', borderRadius: '0 0 10px 10px', background: rgba(C.orange, 0.1), border: `2px solid ${rgba(C.orange, 0.6)}`, borderTop: 'none'}}>
        <div style={{padding: '12px 10px', display: 'flex', flexWrap: 'wrap', gap: 10}}>
          {items.map((it, i) => <span key={i} style={{padding: '4px 12px', borderRadius: 8, background: '#262b35', border: `2px solid ${it.c || C.slate}`, opacity: it.o ?? 1, ...txt(24, 700, it.c ? it.c : C.text, true)}}>{it.t}</span>)}
        </div>
      </div>
    ) : null}
    <div style={{position: 'relative', height: 86, borderRadius: 10, background: `linear-gradient(180deg, ${rgba(C.orange, 0.28)}, ${rgba(C.orange, 0.14)})`, border: `3px solid ${rgba(C.orange, 0.85)}`, boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>
      <div style={{position: 'absolute', left: '50%', top: 12, transform: 'translateX(-50%)', padding: '3px 14px', borderRadius: 6, background: '#2a2530', border: '3px solid #c9a96a', boxShadow: glow > 0 ? `0 0 ${20 * glow}px ${rgba(C.teal, 0.8)}` : undefined, ...txt(28, 700, C.teal, true)}}>{name}</div>
      <div style={{position: 'absolute', left: '50%', bottom: 6, width: 40, height: 8, marginLeft: -20, borderRadius: 4, background: '#c9a96a'}} />
    </div>
  </div>
);
export const F28: React.FC = () => {
  const S = useS();
  const e = useE();
  const DX = [100, 530, 960, 1390], DY = 230, DW = 400;
  const cab = e('1.92s', 16);
  const out1 = e('37.12s', 18) * (1 - e('39.44s', 16, 10));
  const out2 = e('42.16s', 18);
  const out = Math.max(out1, out2);
  const full = S.on('32.48s');
  const nsItems = [{t: full ? 'NewNamespace.triple' : 'triple', o: e('27.52s', 10, 8), c: C.green}, {t: full ? 'NewNamespace.quadruple' : 'quadruple', o: e('28.16s', 10), c: C.green}];
  const BX = 1300, BY = 700;
  return (
    <>
      <H color={C.blue} at="0.30s">Namespaces</H>
      {cab > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: cab}}>
          <div style={{position: 'absolute', left: 80, top: DY - 18, width: 1760, height: 124, borderRadius: 14, background: rgba(C.orange, 0.06), border: `3px solid ${rgba(C.orange, 0.5)}`}} />
          <Drawer x={DX[0]} y={DY} w={DW} name="List" open={e('4.72s', 14)} items={[{t: 'map', c: S.on('9.28s') ? C.gold : undefined}, {t: 'length'}, {t: 'head?'}]} />
          <Drawer x={DX[1]} y={DY} w={DW} name="Array" open={e('6.32s', 14)} items={[{t: 'map', c: S.on('9.28s') ? C.gold : undefined}, {t: 'push'}]} />
          <Drawer x={DX[2]} y={DY} w={DW} name="Nat" open={e('13.36s', 14)} glow={S.on('17.12s') ? bump(S.lin('17.12s', 40)) * 1 + (S.on('17.12s', 20) ? 0.4 : 0) : 0} items={[{t: 'double', o: e('13.36s', 12, 10), c: C.green}]} />
          {S.on('27.52s') ? <Drawer x={DX[3]} y={DY + 150 * out} w={DW} name="NewNamespace" open={e('27.52s', 14, 4)} items={nsItems} o={S.lin('27.52s', 10) * (1 - Math.min(1, out * 2))} /> : null}
          {S.on('27.52s') && out > 0 ? <div style={{position: 'absolute', left: DX[3], top: DY, width: DW, height: 86, borderRadius: 10, background: '#0b0c10', border: `2px dashed ${rgba(C.orange, 0.6)}`, opacity: out}} /> : null}
        </div>
      ) : null}
      {S.on('1.92s') ? <Illus x={100} y={DY + 300} at="1.92s" t="type cabinet: illustration" /> : null}
      <In at="9.28s" x={100} y={DY + 350} w={1000} from="fade" out="s1"><div style={txt(34, 600, C.dim)}><span style={{fontFamily: MONO, color: C.text}}>List.map</span> and <span style={{fontFamily: MONO, color: C.text}}>Array.map</span>: different names, no clash</div></In>
      {/* s1: Nat.double */}
      <LeanCard x={100} y={640} w={820} s={30} at="13.36s" out="s2" lines={['def Nat.double (x : Nat) : Nat := x + x', {t: '#eval (4 : Nat).double', at: '20.32s'}]} />
      <Info x={960} y={630} w={200} s={30} at="21.92s" out="s2" lines={['8']} />
      <In at="17.12s" x={100} y={800} w={1200} from="fade" out="s2"><div style={txt(32, 600, C.dim)}><span style={{fontFamily: MONO, color: C.teal}}>Nat</span> is also a type: call it with a dot from any <span style={{fontFamily: MONO, color: C.teal}}>Nat</span></div></In>
      {/* s2: namespace … end */}
      <LeanCard x={100} y={640} w={880} s={28} at="25.04s" out="s3" lines={['namespace NewNamespace', 'def triple (x : Nat) : Nat := 3 * x', 'def quadruple (x : Nat) : Nat := 2 * x + 2 * x', 'end NewNamespace']} />
      {/* s3: open … in, and open */}
      <LeanCard x={100} y={600} w={640} s={30} at="37.12s" lines={['open NewNamespace in', '#check quadruple']} />
      <Info x={100} y={740} w={820} s={28} at="39.44s" lines={['NewNamespace.quadruple (x : Nat) : Nat']} />
      <LeanCard x={100} y={880} w={640} s={30} at="42.16s" lines={['open NewNamespace']} />
      {/* the bench */}
      {S.on('37.12s') ? <div style={{position: 'absolute', left: BX - 40, top: BY + 210, width: 560, height: 16, borderRadius: 6, background: rgba(C.orange, 0.5), opacity: S.lin('37.12s', 8)}} /> : null}
      {out > 0 ? (
        <div style={{position: 'absolute', left: lerp(DX[3], BX, out), top: lerp(DY, BY - 20, out), opacity: Math.min(1, out * 3)}}>
          <Drawer x={0} y={0} w={DW + 40} name="NewNamespace" open={1} items={[{t: 'triple', c: C.green}, {t: 'quadruple', c: C.green}]} />
        </div>
      ) : null}
      <Cap at="39.44s" x={1000} y={600} w={820} left c={C.dim} s={30} out="42.16s">open … in: for one command</Cap>
      <Cap at="42.16s" x={1000} y={600} w={820} left c={C.green} s={32}>open without in: for the rest of the file</Cap>
    </>
  );
};

// ================================================================ S4-6 Angle brackets
export const F29: React.FC = () => {
  const S = useS();
  const e = useE();
  const ov = e('13.20s', 18);
  const named = e('29.92s', 12);
  const d1 = e('31.84s', 12), d2 = e('32.80s', 12);
  const p2 = e('s2', 10);
  return (
    <>
      <H color={C.violet} at="0.30s">Angle brackets</H>
      <In at="4.32s" x={120} y={260} from="up"><L t="⟨1, 2⟩" s={96} /></In>
      <In at="7.84s" x={120} y={420} from="fade">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '12px 22px', borderRadius: 14, border: `3px dashed ${rgba(C.violet, 0.6)}`, opacity: 0.5 + 0.5 * named}}>
          <span style={{...txt(36, 700, C.violet, true), opacity: named, width: named * 180, overflow: 'hidden', display: 'inline-block'}}>Point.mk</span>
          {[d1, d2].map((d, i) => <span key={i} style={{width: 64, height: 64, borderRadius: 8, border: `2.5px solid ${rgba(C.violet, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 700, C.gold, true)}}><span style={{opacity: d, transform: `translateY(${(1 - d) * -40}px)`}}>{i + 1}</span></span>)}
        </div>
      </In>
      <In at="7.84s" x={120} y={530} w={600} from="fade" out="s2"><div style={txt(28, 600, C.dim)}>values in order, passed to the constructor</div></In>
      <In at="10.64s" x={620} y={260} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}><L t="<1, 2>" s={96} c={C.slate} style={{color: C.slate}} /><Mark ok={false} s={56} /></div>
      </In>
      {/* two look-alike sorts, laid over each other */}
      {S.on('13.20s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('13.20s', 8)}}>
          <Sort x={lerp(1180, 1360, ov)} y={250} w={140} h={180} ch="⟨" fs={120} face={C.violet} edge={C.violet} fill="rgba(179,157,255,0.10)" />
          <Sort x={lerp(1560, 1384, ov)} y={262} w={140} h={180} ch="<" fs={120} face={C.slate} edge={C.gold} fill="rgba(255,191,94,0.06)" dash />
          <div style={{position: 'absolute', left: 1250, top: 470, width: 400, display: 'flex', justifyContent: 'space-between', ...txt(30, 700, C.text, true)}}>
            <span style={{color: C.violet}}>U+27E8</span><span style={{color: C.gold}}>U+003C</span>
          </div>
          <Illus x={1300} y={200} />
        </div>
      ) : null}
      <In at="14.96s" x={1150} y={540} w={680} from="fade"><div style={{...txt(32, 700, C.text), textAlign: 'center'}}>type <span style={{fontFamily: MONO, color: C.gold}}>\&lt;</span> and <span style={{fontFamily: MONO, color: C.gold}}>\&gt;</span></div></In>
      {/* s1 */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - p2}}>
        <LeanCard x={120} y={640} w={500} s={34} at="21.44s" lines={['#eval ⟨1, 2⟩']} />
        <Nope x={120} y={760} w={1340} s={26} at="25.68s" msg={['Invalid `⟨...⟩` notation: The expected type of this term could not be determined']} plain={<span>which structure? Lean can't tell</span>} plainAt="28.12s" />
      </div>
      <LeanCard x={120} y={640} w={700} s={34} at="29.92s" lines={['#eval (⟨1, 2⟩ : Point)']} />
      <Info x={120} y={760} w={780} s={34} at="31.12s" lines={['{ x := 1.000000, y := 2.000000 }']} />
    </>
  );
};

// ================================================================ S4-7 String interpolation
export const F30: React.FC = () => {
  const S = useS();
  const e = useE();
  const CH = 'three fives is '.split('');
  const SW = 54, SH = 76, X = 100, Y = 430;
  const sl = sortLayout(CH, X + 20, SW, 5);
  const slotX = sl[sl.length - 1].x + SW + 10, slotW = 120;
  const cast = e('13.92s', 14);
  const tryP = S.on('19.44s') ? S.lin('19.44s', 40) : 0;
  const tryY = Y + SH + 30 - 100 * bump(tryP * 1.5) * (tryP < 0.66 ? 1 : 0);
  const book = e('26.88s', 18);
  const tabs = [{t: 'Nat', k: '30.40s'}, {t: 'String', k: '31.04s'}, {t: 'Float', k: '31.52s'}];
  const riff = S.on('32.88s') ? S.lin('32.88s', 30) : 0;
  return (
    <>
      <H color={C.blue} at="0.30s">String interpolation</H>
      <LeanCard x={100} y={240} w={1000} s={28} at="3.76s" lines={['#eval s!"three fives is {NewNamespace.triple 5}"', {t: '#check s!"three fives is {NewNamespace.triple}"', at: '18.32s'}]} />
      <Info x={1150} y={232} w={600} s={30} at="13.92s" lines={['"three fives is 15"']} />
      <In at="3.76s" x={1150} y={360} w={680} from="fade" out="s2"><div style={{...txt(28, 600, C.dim), whiteSpace: 'normal'}}>each <span style={{fontFamily: MONO, color: C.text}}>{'{…}'}</span> is replaced by its value, much like f-strings in Python</div></In>
      {S.on('6.96s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('6.96s', 10)}}>
          <Stick x={X} y={Y - 4} w={slotX + slotW + 30 - X} h={SH + 22} />
          {CH.map((c, i) => <Sort key={i} x={sl[i].x} y={Y} w={SW} h={SH} ch={c} />)}
          <div style={{position: 'absolute', left: slotX, top: Y, width: slotW, height: SH, borderRadius: 8, border: `3px dashed ${C.gold}`, background: rgba(C.gold, 0.06)}} />
          <Illus x={X} y={Y + SH + 40} />
        </div>
      ) : null}
      <In at="8.80s" x={slotX - 260} y={Y + SH + 40} w={700} from="down" out="s2"><div style={{...txt(30, 700, C.text, true), textAlign: 'right', width: 640}}><L t="NewNamespace.triple 5" s={30} /> ⇒ <span style={{color: C.gold, fontFamily: MONO}}>15</span></div></In>
      {cast > 0 && !S.on('s2') ? <Sort x={slotX + 6} y={lerp(Y + SH + 40, Y, cast) - 40 * bump(cast)} w={slotW - 12} h={SH} ch="15" fs={40} face={C.gold} glow={cast} gc={C.gold} /> : null}
      {S.on('s2') ? <div style={{position: 'absolute', left: slotX + 6, top: Y, width: slotW - 12, height: SH, borderRadius: 7, border: `2.5px solid ${C.slate}`, background: '#262b35', opacity: 1 - S.lin('s2', 8), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, 700, C.gold, true)}}>15</div> : null}
      {tryP > 0 ? (
        <div style={{position: 'absolute', left: slotX - 60, top: tryY, width: 240, height: 76, borderRadius: 10, background: rgba(C.blue, 0.25), border: `3px solid ${tryP > 0.6 ? C.red : C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.blue, true)}}>Nat → Nat</div>
      ) : null}
      <Nope x={100} y={630} w={1060} s={26} at="21.68s" msg={['failed to synthesize instance of type class ToString (Nat → Nat)']} />
      {/* the specimen book */}
      {book > 0 ? (
        <div style={{position: 'absolute', left: 1260, top: 480, width: 560, height: 420, opacity: book}}>
          <div style={{...txt(30, 700, C.text), marginBottom: 12}}>how to turn a type into text</div>
          <div style={{position: 'relative', height: 360, borderRadius: 12, background: rgba(C.text, 0.08), border: `2px solid ${rgba(C.text, 0.4)}`, transformOrigin: 'left center', transform: `perspective(900px) rotateY(${(1 - book) * -60}deg)`}}>
            {[...tabs.map(t => ({...t, fn: false})), {t: 'Nat → Nat', k: '32.88s', fn: true}].map((t, i) => {
              const on = S.on(t.k);
              return (
                <div key={i} style={{position: 'absolute', left: 24, right: 24, top: 20 + i * 82, height: 66, display: 'flex', alignItems: 'center', gap: 16, borderBottom: `1.5px solid ${rgba(C.text, 0.2)}`, opacity: t.fn ? (on ? 1 : 0) : 1}}>
                  <span style={{padding: '4px 14px', borderRadius: 6, background: rgba(t.fn ? C.blue : C.teal, 0.15), border: `2px solid ${t.fn ? C.blue : C.teal}`, ...txt(28, 700, t.fn ? C.blue : C.teal, true)}}>{t.t}</span>
                  {t.fn ? (riff >= 1 ? <><span style={txt(26, 600, C.dim)}>no page</span><div style={{marginLeft: 'auto'}}><Mark ok={false} s={46} /></div></> : <span style={{...txt(26, 600, C.dim), opacity: 0.6}}>{'…'.repeat(1 + Math.floor(riff * 6) % 3)}</span>)
                    : on ? <div style={{marginLeft: 'auto'}}><Mark s={46} /></div> : null}
                </div>
              );
            })}
            {riff > 0 && riff < 1 ? [0, 1, 2].map(j => <div key={j} style={{position: 'absolute', right: 10 + j * 6, top: 10, bottom: 10, width: 20, borderRadius: 4, background: rgba(C.text, 0.15), transform: `rotateY(${((riff * 3 + j / 3) % 1) * 160}deg)`, transformOrigin: 'left center'}} />) : null}
          </div>
        </div>
      ) : null}
      {book > 0 ? <Illus x={1260} y={920} at="26.88s" t="specimen book: illustration" /> : null}
      <In at="38.40s" x={100} y={950} w={1100} from="up"><div style={{textAlign: 'center', padding: '10px 0', borderRadius: 12, background: rgba(C.blue, 0.12), border: `2px solid ${rgba(C.blue, 0.6)}`, ...txt(32, 700, C.text)}}>the same reason <span style={{fontFamily: MONO, color: C.blue}}>#eval</span> can't show you a function</div></In>
    </>
  );
};
