// Chapters 0–1: the refresher, two signatures one meaning, three structures, which sharing equations hold (zigzag, pause 7).
import React from 'react';
import {zigzag} from '@remotion/effects/zigzag';
import {C, FONT, MONO, H, In, rgba, useS, Ring, Svg, Arrow} from '../kit';
import {SmlListing, ModShape, Mark, Fx, Lab, Mono, Sml1, ez, colX, lineY, clamp01, paintSml} from '../motifs';
import {NameChip, chipW} from '../deco';
import {SIG_A, SIG_B, SHARING_LINE, STACK_D, USER1_D, USER2_D, plain} from '../code';
import {stackEx, twoSigs, glossEnv} from '../names';
import {Question, wordF} from './common';

// ================================================================ S0001 In one minute
const ROWS = [
  {cue: 'struct', kind: 'structure' as const, color: C.blue, word: 'structure', text: 'packages declarations'},
  {cue: 'sig', kind: 'signature' as const, color: C.gold, word: 'signature', text: 'specifies them: a structure’s type'},
  {cue: 'functor', kind: 'functor' as const, color: C.violet, word: 'functor', text: 'maps structures to structures'},
];
export const S0001: React.FC = () => {
  const S = useS();
  const same = S.on('same') ? ez(S, S.at('same'), 18) : 0;
  const SX = 480, SY = 690, SS = 46;               // the sharing line
  const eqCol = SHARING_LINE.indexOf('=');
  const eqX = SX + eqCol * SS * 0.6 + SS * 0.3;
  return (
    <>
      <H>In one minute</H>
      {ROWS.map((r, i) => (
        <In key={r.cue} at={r.cue} x={140} y={270 + i * 118} from="left">
          <div style={{opacity: 1 - 0.55 * same}}>
            <ModShape x={0} y={0} w={120} h={76} kind={r.kind} color={r.color} p={S.ease(r.cue, 20)} />
            <div style={{position: 'absolute', left: 170, top: 8, width: 1500, fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}>
              <span style={{fontFamily: MONO, color: r.color, fontWeight: 700}}>{r.word}</span>{'  '}<span style={{color: C.dim}}>{r.text}</span></div>
          </div>
        </In>
      ))}
      <In at="sharing" x={140} y={270 + 3 * 118} from="left">
        <div style={{opacity: 1 - 0.55 * same}}>
          <NameChip x={30} y={38} name="n1" s={26} />
          <div style={{position: 'absolute', left: 50, top: 14, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.slate}}>=</div>
          <NameChip x={100} y={38} name="n1" s={26} />
          <div style={{position: 'absolute', left: 170, top: 8, fontFamily: FONT, fontSize: 44, fontWeight: 600, whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: MONO, color: C.teal, fontWeight: 700}}>sharing</span>{'  '}<span style={{color: C.dim}}>demands that two be the same</span></div>
        </div>
      </In>
      {S.on('sharing') ? (
        <div style={{position: 'absolute', left: 0, top: 120 + same * 60, opacity: ez(S, S.at('sharing') + 20, 14)}}>
          <div style={{position: 'absolute', left: SX - 40, top: SY - 20, width: SHARING_LINE.length * SS * 0.6 + 80, height: SS * 1.42 + 40, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`}} />
          <Sml1 x={SX} y={SY} t={SHARING_LINE.slice(0, eqCol)} s={SS} />
          <Sml1 x={SX + (eqCol + 1) * SS * 0.6} y={SY} t={SHARING_LINE.slice(eqCol + 1)} s={SS} />
          <div style={{position: 'absolute', left: eqX - 40, top: SY - 6, width: 80, textAlign: 'center', fontFamily: MONO, fontSize: SS, fontWeight: 800, color: same > 0 ? C.amber : C.slate,
            transform: `scale(${1 + 1.6 * same})`, transformOrigin: '50% 60%'}}>=</div>
          <Lab x={eqX - 200} y={SY + SS * 1.42 + 50} w={400} center s={44} c={C.amber} o={same} italic>same how?</Lab>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0002 Two signatures, one meaning
const TS = twoSigs();
const GS = 26, GLH = GS * 1.42;
const tall = (i: number) => i === 3 || i === 4;
const lineTop = (y: number, i: number) => y + 2 + GS * 0.5 + [0, 1, 2, 3, 5, 7].map(v => v * GLH)[i];
const LCARD = {x: 50, y: 290, w: 960}, RCARD = {x: 1050, y: 290, w: 820};
/** Type tokens of a val line, with their columns, each glossed (Identifier.sym → string, Data.value → real). */
const glossToks = (ln: string) => {
  const c0 = ln.indexOf(':') + 2;
  const out: {t: string; col: number; g: string}[] = [];
  const re = /[A-Za-z][A-Za-z.]*|\*|->/g; let m: RegExpExecArray | null;
  const rest = ln.slice(c0);
  while ((m = re.exec(rest))) out.push({t: m[0], col: c0 + m.index, g: glossEnv[m[0]] ?? m[0]});
  return out;
};
const Gloss: React.FC<{code: string; card: {x: number; y: number}; o: number; hl?: boolean}> = ({code, card, o, hl}) => {
  const lines = code.split('\n');
  return (
    <>
      {[3, 4].map(i => glossToks(lines[i]).map((tk, q) => {
        const cx = colX(card.x, GS, tk.col + tk.t.length / 2);
        const changed = tk.g !== tk.t;
        return <div key={i + '-' + q} style={{position: 'absolute', left: cx - 120, top: lineTop(card.y, i) + GLH + 2, width: 240, textAlign: 'center', fontFamily: MONO, fontSize: 23, fontWeight: 700, fontStyle: 'italic',
          color: tk.t === '*' || tk.t === '->' ? C.dim : changed || hl ? C.teal : rgba(C.teal, 0.75), opacity: o}}>{tk.g}</div>;
      }))}
    </>
  );
};
export const S0002: React.FC = () => {
  const S = useS();
  const g = S.on('gloss') ? ez(S, S.at('gloss'), 16) : 0;
  const ex = S.on('expr') ? ez(S, S.at('expr'), 16) : 0;
  const many = S.on('many') ? ez(S, S.at('many'), 24) : 0;
  const pr = S.on('principal') ? ez(S, S.at('principal'), 12) : 0;
  const also = S.on('also') ? ez(S, S.at('also'), 14) : 0;
  const ls = (i: number) => (tall(i) ? {height: 2 * GLH} : undefined);
  const yG = lineTop(LCARD.y, 3) + GLH + 18;
  return (
    <>
      <H>Two signatures, one meaning</H>
      {/* the fan of other elaborations behind the right card */}
      {[3, 2, 1].map(k => (
        <div key={k} style={{position: 'absolute', left: RCARD.x, top: RCARD.y, width: RCARD.w, height: 312, borderRadius: 18, border: `2px solid ${rgba(C.slate, 0.35)}`, background: rgba(C.panel, 0.6),
          transform: `translate(${many * k * 26}px, ${-many * k * 22}px) rotate(${many * k * 2.2}deg)`, transformOrigin: '20% 100%', opacity: many * (0.55 - k * 0.12)}} />
      ))}
      <SmlListing x={LCARD.x} y={LCARD.y} w={LCARD.w} s={GS} code={SIG_A} lineStyle={ls} hl={[{at: 'two', a: 4, b: 5, c: C.amber, until: 'gloss'}]} />
      <SmlListing x={RCARD.x} y={RCARD.y} w={RCARD.w} s={GS} code={SIG_B} lineStyle={ls} />
      <Gloss code={SIG_A} card={LCARD} o={g} />
      <Gloss code={SIG_B} card={RCARD} o={g} />
      {g > 0 ? <Lab x={660} y={672} w={600} center s={32} c={C.teal} o={clamp01(g * 2 - 1)}>{TS.equal ? 'the gloss lines read the same' : ''}</Lab> : null}
      {g > 0 && TS.equal ? <Mark x={938} y={724} ok o={clamp01(g * 2 - 1)} /> : null}
      {/* signature expression, signature, elaboration */}
      {ex > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: ex}}>
          <Lab x={LCARD.x + 8} y={LCARD.y - 44} s={28} c={C.slate}>signature expression</Lab>
          <Lab x={LCARD.x + 350} y={LCARD.y + 326} s={28} c={C.teal}>↑ signature</Lab>
          <Svg><Arrow x1={LCARD.x + 70} y1={lineTop(LCARD.y, 3) + 30} x2={LCARD.x + 70} y2={yG + 8} at="expr" color={C.teal} w={4} /></Svg>
          <Lab x={LCARD.x + 88} y={lineTop(LCARD.y, 3) + 37} s={20} c={C.teal} italic weight={700}>elaboration</Lab>
        </div>
      ) : null}
      {pr > 0 ? <Lab x={RCARD.x + 8} y={RCARD.y - 44} s={28} c={C.gold} o={pr}>principal</Lab> : null}
      {also > 0 ? (
        <div style={{position: 'absolute', left: 120, top: 830, opacity: also, fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim, lineHeight: 1.6}}>
          <div><span style={{color: C.text}}>structure expression</span>  →  <span style={{color: C.blue}}>structure</span></div>
          <div><span style={{color: C.text}}>functor declaration</span>  →  <span style={{color: C.violet}}>functor signature</span></div>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0101 Three structures
const P_STACK = {x: 90, y: 250, w: 760}, P_U1 = {x: 90, y: 620, w: 760}, P_U2 = {x: 1010, y: 410, w: 800};
const PS = 28;
export const S0101: React.FC = () => {
  const S = useS();
  const own = S.on('own') ? ez(S, S.at('own'), 14) : 0;
  return (
    <>
      <H>Three structures</H>
      <In at="stack"><SmlListing x={P_STACK.x} y={P_STACK.y} w={P_STACK.w} s={PS} code={plain(STACK_D)} hl={[{at: 'own', a: 4, b: 4, c: C.gold}]} /></In>
      <In at="u1"><SmlListing x={P_U1.x} y={P_U1.y} w={P_U1.w} s={PS} code={plain(USER1_D)} hl={[{at: 'u1', a: 3, b: 3, c: C.teal, until: 'u2'}]} /></In>
      <In at="u2"><SmlListing x={P_U2.x} y={P_U2.y} w={P_U2.w} s={PS} code={plain(USER2_D)} hl={[{at: 'u2', a: 3, b: 3, c: C.teal, until: 'own'}, {at: 'own', a: 5, b: 5, c: C.gold}]} /></In>
      <Svg>
        <Arrow x1={P_U1.x + P_U1.w - 60} y1={lineY(P_U1.y, PS, 3)} x2={P_STACK.x + P_STACK.w + 10} y2={lineY(P_STACK.y, PS, 1)} bend={-90} at="u1" d={10} color={C.teal} />
        <Arrow x1={P_U2.x + 20} y1={lineY(P_U2.y, PS, 3)} x2={P_STACK.x + P_STACK.w + 12} y2={lineY(P_STACK.y, PS, 1) + 4} bend={60} at="u2" d={10} color={C.teal} />
      </Svg>
      {own > 0 ? <Lab x={P_U2.x + 20} y={P_U2.y + 6 * PS * 1.42 + PS + 30} s={30} c={C.gold} o={own}>the same spelling twice</Lab> : null}
    </>
  );
};

// ================================================================ S0102 Which sharing equations hold?
const SE = stackEx();
const EQS = [
  {t: 'StackUser1.Stack1 = StackUser2.Stack2', v: SE.eq.users12, cue: 'e1'},
  {t: 'elt = int', v: SE.eq.eltInt, cue: 'e2'},
  {t: 'Stack.stack = StackUser1.Stack1.stack', v: SE.eq.stackUser1, cue: 'e3'},
];
const QEQ = 'Stack.stack = StackUser2.stack';
const TYPE_NAMES: [string, number][] = (() => { let x = 0; return ['t1', 't2', 's1', 's2', 'unit', 'int', 'bool', '→'].map(n => { const w = chipW(n, 30); const c: [string, number] = [n, x + w / 2]; x += w + 14; return c; }); })();
const ES = 36;
/** The '=' of the question, drawn as two bars by zigzag (amplitude 0), which then buckle. */
const BuckleEq: React.FC<{x: number; y: number; amt: number; slash: number}> = ({x, y, amt, slash}) => {
  // two colours, no gap: a bar band, a background band, a bar band = the two strokes of '='
  const W = 28, T = 5, H = 3 * T;
  const bar = amt > 0.05 ? C.red : C.text;
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      <Fx x={0} y={-12} w={W} h={H + 24} effects={[zigzag({colors: [bar, C.bg], direction: 'horizontal', thickness: T, gap: 0, offset: 12, amplitude: 3.5 * amt, wavelength: 13, maskToSourceAlpha: true})]}>
        <div style={{position: 'absolute', left: 0, top: 12, width: W, height: H, background: '#fff'}} />
      </Fx>
      {slash > 0 ? <svg width={W} height={70} style={{position: 'absolute', left: 0, top: -24, overflow: 'visible'}}><line x1={W * 0.85} y1={4} x2={W * 0.85 - 24 * slash} y2={4 + 52 * slash} stroke={C.red} strokeWidth={6} strokeLinecap="round" /></svg> : null}
    </div>
  );
};
export const S0102: React.FC = () => {
  const S = useS();
  const id = 'S0102';
  const qO = S.on('q') ? ez(S, S.at('q'), 10) : 0;
  const fA = S.at('ans');
  const ansO = S.on('ans') ? ez(S, fA, 12) : 0;
  const buckle = S.on('ans') ? ez(S, fA + 6, 30) : 0;
  const slash = S.on('ans') ? ez(S, fA + 30, 12) : 0;
  const names = S.on('names') ? ez(S, S.at('names'), 14) : 0;
  const sem = S.on('sem') ? ez(S, S.at('sem'), 16) : 0;
  const top = 1 - names;                       // the equations make room for the names panel
  const eqCol = QEQ.indexOf('=');
  const QX = 140, QY = 600;
  return (
    <>
      <H>Which sharing equations hold?</H>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: (1 - 0.7 * qO * (1 - ansO)) * (0.25 + 0.75 * top)}}>
        {EQS.map((e, i) => (
          <In key={e.cue} at={e.cue} x={QX} y={270 + i * 84} from="left">
            <Sml1 x={0} y={0} t={e.t} s={ES} />
            <Mark x={e.t.length * ES * 0.6 + 40} y={2} ok={e.v} o={S.ease(e.cue, 10, 14)} />
          </In>
        ))}
      </div>
      {/* the question: only it shows in the countdown */}
      {S.on('q') && !S.on('ans') ? <Question x={QX - 20} y={QY - 70} w={1000} o={qO}>Is <span style={{fontFamily: MONO, fontSize: 32}}>{paintSml(QEQ)}</span>?</Question> : null}
      {S.on('ans') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: ansO * (0.3 + 0.7 * top)}}>
          <Sml1 x={QX} y={QY} t={QEQ.slice(0, eqCol)} s={ES} />
          <Sml1 x={QX + (eqCol + 1) * ES * 0.6} y={QY} t={QEQ.slice(eqCol + 1)} s={ES} />
          <BuckleEq x={QX + eqCol * ES * 0.6 - 3} y={QY + 19} amt={buckle} slash={slash} />
          <Mark x={QX + QEQ.length * ES * 0.6 + 40} y={QY + 2} ok={SE.eq.stackUser2} o={slash} />
          {S.on('e5') ? <div style={{position: 'absolute', left: QX, top: QY + 84, opacity: ez(S, S.at('e5'), 12)}}>
            <Sml1 x={0} y={0} t="StackUser1 = StackUser2" s={ES} style={{color: C.dim}} />
            <div style={{position: 'absolute', left: -8, top: ES * 0.72, width: 23 * ES * 0.6 + 16 * ez(S, S.at('e5') + 6, 12), height: 5, background: C.red, borderRadius: 3}} />
            <Mark x={23 * ES * 0.6 + 40} y={2} ok={SE.eq.usersSame} o={ez(S, S.at('e5') + 12, 10)} />
          </div> : null}
        </div>
      ) : null}
      <Ring x={1690} y={330} />
      {/* names: two kinds */}
      {names > 0 ? (
        <div style={{position: 'absolute', left: 1040, top: 250, width: 800, opacity: names}}>
          <Lab x={0} y={0} s={30} c={C.text}>structure names</Lab>
          {['n1', 'n2', 'm1', 'm2'].map((n, i) => <NameChip key={n} x={40 + i * 95} y={78} name={n} s={30} />)}
          <Lab x={4 * 95 + 10} y={60} s={30} c={C.dim}>…</Lab>
          <Lab x={0} y={140} s={30} c={C.text}>type names</Lab>
          {TYPE_NAMES.map(([n, x]) => <NameChip key={n} x={x} y={218} name={n} s={30} kind={n === '→' ? 'type' : undefined} />)}
          <Lab x={0} y={290} w={790} s={28} c={C.dim} weight={600}>same name ⇒ they share</Lab>
        </div>
      ) : null}
      {sem > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: sem}}>
          <Sml1 x={1060} y={650} t="string" s={36} />
          <Sml1 x={1060} y={760} t="Identifier.sym" s={36} />
          <Svg>
            <Arrow x1={1060 + 6 * 21.6 + 20} y1={676} x2={1580} y2={735} at="sem" d={6} color={C.teal} w={4} />
            <Arrow x1={1060 + 14 * 21.6 + 20} y1={786} x2={1580} y2={752} at="sem" d={12} color={C.teal} w={4} />
          </Svg>
          <NameChip x={1650} y={744} name="string" s={32} o={ez(S, S.at('sem') + 18, 10)} />
          <Lab x={1060} y={850} w={760} s={26} c={C.dim} weight={600}>two identifiers, one type name <Illus2 /></Lab>
        </div>
      ) : null}
    </>
  );
};
const Illus2: React.FC = () => <span style={{fontSize: 20, letterSpacing: 2, textTransform: 'uppercase', border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '2px 8px', marginLeft: 12}}>when sym is string</span>;
void wordF;
