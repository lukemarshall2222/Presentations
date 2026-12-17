// Chapters 0–1: the intro (abacus rod) and the two Toolkit cards (clipboard checklist → R7; piano keys).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {Toolkit, Lab, Illus, ez, lerp, clamp01, typedN} from '../series';
import {Clip, R7_POS, Keys, Floor, VLine, Caret, MN, geo, kL, kR, kH, KeySpec} from '../motifs';
import {RUN_IN} from '../model';

const m = (t: string, c: string = C.gold) => <span style={{fontFamily: MONO, fontSize: '0.9em', color: c, padding: '0 0.08em'}}>{t}</span>;

// ================================================================ S0001 Intro: the abacus rod
const BEADS = ['Question', '4 s', 'Answer', 'In plain words'];
export const S0001: React.FC = () => {
  const S = useS();
  const t1 = 'Pause and Build', t2 = 'Smaller to the Left';
  const n1 = typedN(S, t1.length, S.at('title', 4), S.at('title', 30));
  const n2 = typedN(S, t2.length, S.at('title', 30), S.at('title', 54));
  const rodY = 690, rx0 = 160, rx1 = 1760, bw = 300, bh = 100;
  const frameO = 1 - 0.8 * S.lin('build', 20);
  const rodIn = ez(S, 'title', 24, 20);
  return (
    <>
      <div style={{position: 'absolute', left: 160, top: 210, fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, lineHeight: 1, whiteSpace: 'pre'}}>{t1.slice(0, n1)}</div>
      <div style={{position: 'absolute', left: 166, top: 360, fontFamily: FONT, fontSize: 64, fontWeight: 700, color: C.copper, whiteSpace: 'pre'}}>{t2.slice(0, n2)}</div>
      {/* the rod and its frame */}
      <div style={{position: 'absolute', left: rx0 - 24, top: rodY - 90, width: rx1 - rx0 + 48, height: 180, opacity: rodIn, color: C.text}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: lerp(2, 16, frameO), height: 180, borderRadius: 6, background: rgba(C.copper, 0.35 + 0.4 * frameO)}} />
        <div style={{position: 'absolute', right: 0, top: 0, width: lerp(2, 16, frameO), height: 180, borderRadius: 6, background: rgba(C.copper, 0.35 + 0.4 * frameO)}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 88, height: lerp(2, 6, frameO), borderRadius: 3, background: rgba(C.slate, 0.4 + 0.4 * frameO)}} />
      </div>
      {BEADS.map((b, j) => {
        const start = rx1 - (BEADS.length - j) * bw, end = rx0 + j * bw;
        const sp = S.on('left', j * 9) ? S.sp('left', j * 9, {damping: 13, stiffness: 190, mass: 0.6}) : 0;
        const x = lerp(start, end, sp);
        const ring = j === 1 && S.on('quiet');
        return (
          <div key={j} style={{position: 'absolute', left: x + 4, top: rodY - bh / 2, width: bw - 8, height: bh, opacity: rodIn, boxSizing: 'border-box', borderRadius: 50, background: `linear-gradient(180deg, ${rgba(C.copper, 0.42)}, ${rgba(C.copper, 0.2)})`, border: `3px solid ${C.copper}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, fontFamily: FONT, fontSize: 34, fontWeight: 700, color: C.text, boxShadow: '0 12px 30px rgba(0,0,0,0.4)'}}>
            {ring ? <svg width={34} height={34} style={{opacity: S.lin('quiet', 10)}}><circle cx={17} cy={17} r={13} fill="none" stroke={C.amber} strokeWidth={5} /></svg> : null}
            {b}
          </div>
        );
      })}
      <Illus x={rx0} y={rodY + 110} o={rodIn} />
    </>
  );
};

// ================================================================ S0101 Toolkit A: proving a loop
export const S0101: React.FC = () => {
  const S = useS();
  const show = S.on('three');
  const pin = ez(S, 'whole', 26, 6);
  const x = lerp(1080, R7_POS.x, pin), y = lerp(320, R7_POS.y, pin), s = lerp(1.3, 1, pin);
  const rows = [S.lin('start', 16), S.lin('keeps', 16), S.lin('gives', 16), S.lin('stop', 16)];
  const br = (k: string) => (S.on(k) ? ez(S, k, 16) : 0) * (1 - pin);
  // brackets in the clipboard's own coordinates: rows start at y 60, 40 px apart
  const rowTop = 60, rowH = 36;
  const Bracket: React.FC<{n: number; p: number; dx: number; label: string; c: string}> = ({n, p, dx, label, c}) => p <= 0 ? null : (
    <div style={{position: 'absolute', left: 324 + dx, top: rowTop, width: 120, height: n * rowH, opacity: p, color: C.text}}>
      <svg width={20} height={n * rowH} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={`M2,4 Q14,4 14,16 L14,${n * rowH - 16} Q14,${n * rowH - 4} 2,${n * rowH - 4}`} fill="none" stroke={c} strokeWidth={3} strokeDasharray={n * rowH * 1.2} strokeDashoffset={n * rowH * 1.2 * (1 - p)} />
      </svg>
      <div style={{position: 'absolute', left: 22, top: n * rowH / 2 - 15, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{label}</div>
    </div>
  );
  return (
    <>
      <Toolkit title="Proving a loop" w={950} s={28} rows={[
        {at: 'brace', k: <>{m('{P} S {Q}', C.teal)}:</>, t: <>if {m('P')} holds before {m('S')} runs, then {m('Q')} holds after, if {m('S')} finishes.</>},
        {at: 'stmt', k: 'Assignment, sequence:', t: <>check each statement in turn; each one's “after” is the next one's “before”.</>},
        {at: 'iff', k: 'if:', t: <>both branches must reach {m('Q')}, one knowing the test was true, the other that it was false.</>},
        {at: 'wh', k: <>while, with an invariant {m('I')}:</>, t: <><br />start: the code before the loop makes {m('I')} true;<br />every pass: {m('I')} and the guard before the body ⇒ {m('I')} after;<br />exit: {m('I')} and the guard false ⇒ the postcondition.</>},
        {at: 'stop', k: 'It stops:', t: <>a <b>variant</b>, an integer that is never negative while the loop runs and drops on every pass.</>},
        {at: 'whole', k: 'Total correctness:', t: <>all of these together.</>},
      ]} />
      {show ? <Clip x={x} y={y} s={s} rows={rows} o={S.lin('three', 10)}>
        <Bracket n={3} p={br('partial')} dx={6} label="partial" c={C.teal} />
        <Bracket n={4} p={br('total')} dx={112} label="total" c={C.gold} />
      </Clip> : null}
    </>
  );
};

// ================================================================ S0102 Toolkit B: the task
export const S0102: React.FC = () => {
  const S = useS();
  const G = geo(1040, 690, 48, 10, 32, 24);
  const n = 8;
  const neutral = S.on('swap') ? ez(S, 'swap', 20, 30) : 0;
  const tealP = (S.on('teal') ? ez(S, 'teal', 16) : 0) * (1 - neutral);
  const ambP = (S.on('amber') ? ez(S, 'amber', 16) : 0) * (1 - neutral);
  const greyP = (S.on('grey') ? ez(S, 'grey', 16) : 0) * (1 - neutral);
  const keys: KeySpec[] = RUN_IN.map((v, j) => ({
    v, pos: j, rise: S.on('given', j * 4) ? clamp01(S.sp('given', j * 4, {damping: 12, stiffness: 150})) : 0,
    t: j <= 1 ? tealP : 0, a: j >= 2 && j <= 4 ? ambP : 0, g: j >= 5 ? greyP : 0,
  }));
  const kNudge = S.on('look') ? Math.sin(Math.PI * S.lin('look', 26)) : 0;
  const caretO = (S.on('teal') ? S.lin('teal', 10) : 0) * (1 - neutral);
  const pulse = S.on('same') ? Math.sin(Math.PI * S.lin('same', 30)) : 0;
  const top = G.floor - kH(G, 9) - 18;
  return (
    <>
      <Toolkit title="The task" w={900} s={28} rows={[
        {at: 'given', k: 'Given:', t: <>a global integer array {m('A')}, indices {m('m')} and {m('n')}, a value {m('v')}. <b>Return:</b> an index {m('i')}.</>},
        {at: 'goal', k: 'Goal:', t: <>rearrange {m('A[m..n]')} so that all of {m('A[m..i]')} is {m('≤ v')} and all of {m('A[i+1..n]')} is {m('≥ v')}.</>},
        {at: 'told', k: 'Invariant to use:', t: <>{m('m ≤ i+1 ≤ k ≤ n+1')}; {m('A[m..i]', C.teal)} all {m('< v')}; {m('A[i+1..k−1]', C.amber)} all {m('≥ v')}; {m('A[m..n]')} holds the same values as at the start, maybe reordered.</>},
        {at: 'prog', k: 'Progress:', t: <>the unexamined part is {m('A[k..n]')}. Move {m('k')} up one; if {m('A[k] < v')}, first swap {m('A[k]')} with {m('A[i+1]')}.</>},
      ]} />
      <Floor G={G} n={n} o={S.lin('given', 10)} />
      <Keys G={G} keys={keys} />
      <MN G={G} n={n} y={top - 44} o={S.lin('mn', 10)} />
      <VLine G={G} n={n} v={4} p={S.on('v') ? ez(S, 'v', 18) : 0} />
      <Caret G={G} pos={1} which="i" o={caretO} />
      <Caret G={G} pos={5 + kNudge} which="k" o={(S.on('grey') ? S.lin('grey', 10) : 0) * (1 - neutral)} />
      {pulse > 0 ? <div style={{position: 'absolute', left: G.x0 - 16, top: top, width: kR(G, n) - G.x0 + 32, height: G.floor - top + 10, borderRadius: 14, border: `3px dashed ${rgba(C.text, 0.8)}`, opacity: pulse}} /> : null}
      <Lab x={G.x0} y={790} s={26} c={C.slate} o={caretO}>the invariant's shape</Lab>
      <Illus x={G.x0 + 264} y={794} o={caretO} />
      <Lab x={kL(G, 0)} y={790} s={26} c={C.dim} o={neutral}>the worked example</Lab>
      <Illus x={kL(G, 0) + 266} y={794} o={neutral} />
      <Clip />
    </>
  );
};
