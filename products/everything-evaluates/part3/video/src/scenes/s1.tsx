// Scenes for section 1: A quick refresher (S1-1, S1-2)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg} from '../kit';
import {LeanCard, paintLean} from '../lean';
import {lerp, clamp01, txt, Cap, Cont, Beads, useP, lean} from '../motifs';

// ---------------------------------------------------------------- S1-1
export const F03: React.FC = () => {
  const {S, e, l} = useP();
  const CX = 100, CY = 290, CW = 940, CS = 34;
  const lift = e('19.52s', 10);
  const body = e('20.80s', 22);
  const ride = e('21.44s', 14);
  const eight = e('23.84s', 16);
  const LX = 140, LY = 460, LS = 52, RH = 104;
  const row = (i: number) => LY + i * RH;
  // maximum cards
  const MX = 1090, MY = 470, MS = 34, mcw = MS * 0.6;
  const three = e('33.44s', 16);
  const rest = e('34.88s', 24);
  const pulse = S.on('35.92s') ? Math.sin(Math.PI * clamp01((S.f - S.at('35.92s')) / 18)) : 0;
  return (
    <>
      <H color={C.blue} at="1.16s">A quick refresher</H>
      <LeanCard x={CX} y={CY} w={CW} s={CS} at="6.32s" lines={[{t: 'def add1 (n : Nat) : Nat := n + 1', at: '11.12s'}]} />
      {/* the ladder */}
      {S.on('18.48s') ? (
        <div style={{position: 'absolute', left: LX, top: row(0) - lift * 10, opacity: S.lin('18.48s', 10), padding: '2px 14px', borderRadius: 10, border: `3px solid ${rgba(C.gold, lift)}`, background: rgba(C.gold, 0.1 * lift), ...txt(LS, 600, C.text, true)}}>
          {paintLean('add1 7', 'a')}
        </div>
      ) : null}
      {body > 0 ? (
        <>
          {/* the body drops from the definition into the gap */}
          <div style={{position: 'absolute', left: lerp(CX + 2 + CS * 0.8 + 28 * CS * 0.6 - 2 * lerp(CS, LS, body) * 0.6 * body, LX + 17, body), top: lerp(CY + 2 + CS * 0.5, row(1), body), ...txt(lerp(CS, LS, body), 600, C.text, true)}}>
            <span style={{color: C.dim, opacity: clamp01((body - 0.8) * 5)}}>⇒ </span>
            {ride < 1 ? <span style={{color: C.text, opacity: 1 - ride}}>n</span> : <span style={{color: C.gold}}>7</span>}
            <span style={{color: C.text}}> + </span><span style={{color: C.gold}}>1</span>
          </div>
          {ride > 0 && ride < 1 ? <div style={{position: 'absolute', left: lerp(LX + 17 + 5 * LS * 0.6, LX + 17 + 2 * LS * 0.6, ride), top: lerp(row(0), row(1), ride), ...txt(LS, 700, C.gold, true)}}>7</div> : null}
        </>
      ) : null}
      {eight > 0 ? (
        <div style={{position: 'absolute', left: LX + 17, top: row(2), opacity: eight, transform: `scale(${0.7 + 0.3 * eight})`, transformOrigin: 'left center', ...txt(LS, 700, C.gold, true)}}>
          <span style={{color: C.dim}}>⇒ </span>8
        </div>
      ) : null}
      {/* types */}
      <In at="27.68s" x={MX} y={300} w={720} from="left">
        <div style={{...txt(MS, 700, C.teal, true), padding: '10px 22px', borderRadius: 14, border: `2.5px solid ${rgba(C.teal, 0.8)}`, background: rgba(C.teal, 0.1), display: 'inline-block'}}>{paintLean('add1 : Nat → Nat', 't')}</div>
      </In>
      {S.on('32.32s') ? (
        <div style={{position: 'absolute', left: MX, top: MY, opacity: S.lin('32.32s', 10), padding: '12px 22px', borderRadius: 14, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.12), ...txt(MS, 700, C.text, true)}}>
          <span style={{color: C.blue}}>maximum</span> : <span style={{color: three > 0 ? C.gold : C.teal, background: rgba(C.gold, 0.25 * three), borderRadius: 6}}>Nat</span>
          <span style={{opacity: 1 - 0.55 * rest}}>{paintLean(' → Nat → Nat', 'm')}</span>
        </div>
      ) : null}
      {three > 0 ? <div style={{position: 'absolute', left: MX + 22 + 10 * mcw + 6, top: MY + 80 + (1 - three) * 40, opacity: three, ...txt(MS + 4, 800, C.gold, true)}}>3</div> : null}
      {rest > 0 ? (
        <div style={{position: 'absolute', left: lerp(MX + 22 + 14 * mcw, MX, rest), top: lerp(MY + 12, MY + 190, rest), padding: `${12 * rest}px ${22 * rest}px`, borderRadius: 14, border: `2.5px solid ${rgba(C.blue, rest)}`, background: rgba(C.blue, 0.12 * rest), ...txt(MS, 700, C.text, true)}}>
          <span style={{opacity: rest}}><span style={{color: C.blue}}>maximum</span> <span style={{color: C.gold}}>3</span> : </span>
          <span style={{color: C.teal, display: 'inline-block', transform: `scale(${1 + 0.25 * pulse})`, textShadow: pulse > 0 ? `0 0 ${18 * pulse}px ${C.teal}` : undefined}}>Nat</span>{paintLean(' → Nat', 'r')}
        </div>
      ) : null}
      <Cap at="35.92s" x={MX} w={720} y={MY + 300} left s={30} c={C.dim}>waiting for the second number</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-2
export const F04: React.FC = () => {
  const {S, e, l} = useP();
  const CX = 100, CY = 280, CW = 820;
  // the bead-string for 3 and its trip down the arms
  const BX = 1120;
  const drop1 = e('30.96s', 20), drop2 = e('30.96s', 22, 26);
  const by = lerp(lerp(470, 510, drop1), 680, drop2);
  const fall = e('34.64s', 22);
  const bk = e('34.64s', 14, 10);
  const beadO = (k: string) => (S.on(k) ? S.ease(k, 10) : 0);
  const rowA = S.on('29.52s') ? S.ease('29.52s', 14) : 0;
  const dimA = e('30.96s', 10, 14);
  const rowB = S.on('29.52s') ? S.ease('29.52s', 14, 6) : 0;
  const litB = e('30.96s', 10, 40);
  const armRow = (y: number, t: string, o: number, dim: number, lit: number) => (
    o > 0 ? <div style={{position: 'absolute', left: CX, top: y, width: 860, height: 120, opacity: o * (1 - 0.6 * dim), borderRadius: 14, boxSizing: 'border-box', border: `2.5px solid ${lit ? C.green : C.line}`, background: lit ? rgba(C.green, 0.08) : '#111318', display: 'flex', alignItems: 'center', paddingLeft: 30, ...txt(38, 600, C.text, true)}}>{paintLean(t, y)}</div> : null
  );
  return (
    <>
      <H color={C.violet} at="1.04s">Data from constructors</H>
      <LeanCard x={CX} y={CY} w={CW} s={32} at="2.24s" out="14.68s" lines={['structure Point where', '  x : Float', '  y : Float']} />
      <LeanCard x={CX} y={CY} w={CW} s={32} at="14.68s" d={6} out="s2" lines={['inductive Nat where', '  | zero : Nat', '  | succ (n : Nat) : Nat']} />
      <LeanCard x={CX} y={CY} w={CW} s={32} at="29.52s" lines={['def pred (n : Nat) : Nat :=', '  match n with']} />
      {armRow(450, '| Nat.zero => Nat.zero', rowA, dimA, 0)}
      {armRow(620, '| Nat.succ k => k', rowB, 0, litB)}
      {/* the Point container */}
      {S.on('8.80s') ? (
        <Cont x={1060} y={330} w={720} h={210} stencil="Point.mk" stencilS={28} doorW={170} o={S.lin('8.80s', 12) * (1 - S.lin('14.68s', 10))}
          slots={[{label: 'x', cargo: S.on('13.12s') ? '1.5' : undefined, o: S.lin('13.12s', 10)}, {label: 'y', cargo: S.on('13.12s', 4) ? '2.8' : undefined, o: S.lin('13.12s', 10, 4)}]} slotS={44} />
      ) : null}
      {/* constructors: a cap and a bead */}
      <Svg>
        {S.on('19.36s') ? (
          <g opacity={1 - S.lin('s2', 10)}>
            <Beads x={1180} y={310} beads={[]} cap={{label: 'zero', o: S.lin('19.36s', 10)}} cordO={0} />
            <Beads x={1460} y={310} beads={[{label: 'succ', o: S.lin('20.08s', 10)}]} cordO={0} />
          </g>
        ) : null}
        {S.on('25.28s') ? (
          <Beads x={BX} y={by} beads={[
            {label: 'succ', o: beadO('25.28s') * (1 - fall), dy: fall * 200, dx: -fall * 40},
            {label: 'succ', o: beadO('25.60s')},
            {label: 'succ', o: beadO('25.92s')},
          ]} cap={{label: 'zero', o: beadO('25.28s')}} />
        ) : null}
        {bk > 0 ? (
          <g opacity={bk}>
            <path d={`M${BX + 58},${by + 52} L${BX + 58},${by + 70} L${BX + 412},${by + 70} L${BX + 412},${by + 52}`} fill="none" stroke={C.green} strokeWidth={5} />
          </g>
        ) : null}
      </Svg>
      {bk > 0 ? <div style={{position: 'absolute', left: BX + 222, top: by + 76, opacity: bk, ...txt(38, 800, C.green, true)}}>k</div> : null}
      <Cap at="26.88s" out="s2" x={1000} w={820} y={540} s={32} c={C.text} italic={false}>{lean('succ (succ (succ zero))')}</Cap>
      <In at="35.44s" x={1120} y={850} w={600} from="up"><div style={txt(44, 700, C.text, true)}>{paintLean('pred 3', 'p')}<span style={{color: C.dim}}>  ⇒  </span><span style={{color: C.gold}}>2</span></div></In>
    </>
  );
};
