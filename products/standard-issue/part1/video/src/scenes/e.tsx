// Chapters 5 and 6: Patterns (S0501–S0505) and Close (S0601).
import React from 'react';
import {speckle} from '@remotion/effects/speckle';
import {C, FONT, MONO, In, H, rgba, useS, Ring, interpolate, CL} from '../kit';
import {
  Session, ex, Exchange, exReplyAt, TypeChip, Tower, Plate, PlateD, towerLayout, VTree, PTree, treeOf, patTree, layoutTree, TPos,
  Question, Fx, Mono, Cap, wordAt, clamp01, lerp, ERRC, TYC, VALC, CONC, val0, Ex,
} from '../motifs';

type SS = ReturnType<typeof useS>;
const valueAt = (S: SS, e: Ex, at: string | number, line = 0, d = 0) => exReplyAt(S, {e, at, d}) + 14 + line * 10;
const platesOf = (e: Ex, S: SS, at: string | number, d = 0, over: Record<string, string> = {}, ids: Record<string, string> = {}): PlateD[] =>
  e.lines.flatMap((l, i) => l.k === 'val' && l.name ? [{id: ids[l.name] ?? l.name, name: l.name, value: l.value, type: l.type, at: valueAt(S, e, at, i, d), over: over[l.name]}] : []);
/** The engine value bound to a name after running phrases (for drawing constructor trees). */
const valueOf = (src: string) => { const s = new Session(); s.run(`val it_ = ${src};`); return s.d.get('it_')!; };
/** Re-keys the subtree of a layout under `root` so it can be drawn on its own, shifted by (dx, dy). */
const subLayout = (L: Record<string, TPos>, root: string, dx = 0, dy = 0) => Object.fromEntries(Object.entries(L).filter(([p]) => p === root || p.startsWith(root + '.')).map(([p, v]) => ['r' + p.slice(root.length), {...v, x: v.x + dx, y: v.y + dy}]));
const inSub = (p: string, root: string) => p === root || p.startsWith(root + '.');
const drop2 = (S: SS, hover: string | number, seat: string | number, hd = 0, sd = 0) => 0.3 * S.ease(hover, 14, hd) + 0.7 * S.ease(seat, 22, sd);

// ---------------------------------------------------------------- S0501 Taking values apart
const s0501 = new Session();
const P1 = {x: ex(s0501, 'val x = (17, true);'), lr: ex(s0501, 'val (left, right) = x;')};
const T1 = treeOf(valueOf('(17, true)'));
const PT1 = patTree('(left, right)');
export const S0501: React.FC = () => {
  const S = useS();
  const L = layoutTree(T1, 400, 520, 400, 240);
  const seatAt = S.at('walk', 40);
  const drop = drop2(S, 'pattern', seatAt);
  const fill = S.lin(seatAt + 22, 10);
  const plates = [...platesOf(P1.x, S, 'pair'), ...platesOf(P1.lr, S, seatAt + 10)];
  return (
    <>
      <H>Taking values apart</H>
      <Exchange x={110} y={250} e={P1.x} at="pair" s={32} />
      <VTree t={T1} x={400} y={520} lay={L} at="pair" d={0} s={42} />
      {drop > 0 ? <Cap x={L.r.x - 330} y={L.r.y - 40 - (1 - drop) * 150} s={30} c={CONC} wt={800} o={Math.min(1, drop * 4) * (1 - S.lin(seatAt, 10))}>pattern (left, right)</Cap> : null}
      <PTree p={PT1} lay={L} drop={drop} fill={fill} s={42} />
      <Exchange x={110} y={850} e={P1.lr} at={seatAt} d={-30} reply={seatAt + 10} s={32} />
      <Tower plates={plates} at="pair" base={900} label="bindings" />
      {S.on('pattern', 20) ? <Cap x={110} y={790} w={760} s={26} o={S.lin('pattern', 10, 20) * (1 - S.lin('walk', 10))}>its variables are about to be bound</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0502 Matching can fail
const s0502 = new Session();
const P2 = {x: ex(s0502, 'val x = (false, 17);'), ok: ex(s0502, 'val (false, w) = x;'), bad: ex(s0502, 'val (true, w) = x;'),
  l: ex(s0502, 'val l = ["Lo", "and", "behold"];'), fixed: ex(s0502, 'val [x1, x2, x3] = l;'), ht: ex(s0502, 'val hd :: tl = l;')};
const T2 = treeOf(valueOf('(false, 17)'));
const TL3 = treeOf(valueOf('["Lo", "and", "behold"]'));
const TLV = val0(P2.ht, 1).value; // ["and","behold"]
export const S0502: React.FC = () => {
  const S = useS();
  const L = layoutTree(T2, 270, 690, 300, 170);
  const okSeat = S.at('match', 24);
  const dOk = drop2(S, 'match', okSeat) * (1 - S.lin('fail', 8));
  const failSeat = S.at('fail', 24);
  const dBad = S.on('fail') ? drop2(S, 'fail', failSeat) : 0;
  const lift = S.ease(failSeat + 30, 18);
  const badP = interpolate(S.f, [failSeat + 18, failSeat + 24], [0, 1], CL);
  const okLock = S.lin(okSeat + 20, 8) * (1 - S.lin('fail', 8));
  const LL = layoutTree(TL3, 1080, 700, 190, 80);
  const htSeat = S.at('headtail', 60);
  const dHt = drop2(S, 'headtail', htSeat);
  const tlLift = S.ease(htSeat + 40, 22);
  if (P2.bad.lines[0].k !== 'raise') throw new Error('S0502: (true, w) should fail');
  return (
    <>
      <H>Matching can fail</H>
      <Exchange x={110} y={250} e={P2.x} at="lock" s={28} />
      <Exchange x={110} y={350} e={P2.ok} at="match" reply={okSeat + 14} s={28} />
      <Exchange x={110} y={450} e={P2.bad} at="fail" reply={failSeat + 18} s={28} />
      <VTree t={T2} x={270} y={690} lay={L} at="lock" d={10} s={34} style={p => (p === 'r.0' && badP > 0 && lift < 1 ? {glow: badP, c: ERRC} : undefined)} />
      <PTree p={patTree('(false, w)')} lay={L} drop={dOk} fill={S.lin(okSeat + 20, 8)} s={34} />
      {okLock > 0 ? <div style={{position: 'absolute', left: L['r.0'].x + 54, top: L['r.0'].y - 70, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.green, opacity: okLock}}>✓</div> : null}
      <PTree p={patTree('(true, w)')} lay={L} drop={dBad} lift={lift} bad={['r.0']} badP={badP} s={34} />
      {/* lists */}
      <Exchange x={1000} y={250} e={P2.l} at="lists" s={26} />
      <Exchange x={1000} y={334} e={P2.fixed} at="lists" d={40} s={26} />
      <Exchange x={1000} y={490} e={P2.ht} at={htSeat - 40} reply={htSeat + 30} s={26} />
      <VTree t={TL3} x={1080} y={700} lay={LL} at="lists" d={10} s={26} style={p => (inSub(p, 'r.1') && tlLift > 0 ? {dy: -tlLift * 40, dx: tlLift * 60, glow: tlLift * 0.6} : undefined)} />
      {S.on('headtail') ? <PTree p={patTree('hd :: tl')} lay={LL} drop={dHt} fill={S.lin(htSeat + 20, 8)} s={26} hide={p => p === 'r.1' && tlLift > 0.05} /> : null}
      {tlLift > 0 ? <Mono x={LL['r.1'].x + 70 + 60} y={LL['r.1'].y - 100} s={28} c={VALC} o={tlLift}>tl = {TLV}</Mono> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0503 A bracket too many (pause 3)
const Q3 = 'val [hd, tl] = ["Lo", "and", "behold"]';
const E_q3 = ex(new Session(), Q3 + ';');
export const S0503: React.FC = () => {
  const S = useS();
  const A = S.at('answer');
  const L = layoutTree(TL3, 700, 560, 200, 95);
  const unfold = S.ease(A + 10, 20);
  const seat = A + 70;
  const drop = S.f >= A + 40 ? drop2(S, A + 40, seat) : 0;
  const badP = interpolate(S.f, [seat + 22, seat + 28], [0, 1], CL);
  if (E_q3.lines[0].k !== 'raise') throw new Error('S0503: should fail');
  return (
    <>
      <H>A bracket too many</H>
      <In at="question" x={0} y={0} from="fade">
        <Question x={110} y={250} w={1300}>
          <div style={{fontFamily: MONO, fontSize: 42, fontWeight: 700, color: C.text, whiteSpace: 'pre'}}>{Q3}</div>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 8}}>what happens?</div>
        </Question>
      </In>
      <Ring x={1660} y={340} />
      {S.on('answer') ? (
        <div style={{opacity: S.lin('answer', 8)}}>
          <Mono x={110} y={470} s={40} c={CONC}>{unfold < 0.5 ? '[hd, tl]' : 'hd :: tl :: nil'}</Mono>
          <Cap x={110} y={530} w={420} s={26} o={unfold}>exactly two elements</Cap>
          <VTree t={TL3} x={700} y={560} lay={L} at={A} s={30} style={p => (p === 'r.1.1' && badP > 0 ? {glow: badP, c: ERRC} : undefined)} />
          <PTree p={patTree('[hd, tl]')} lay={L} drop={drop} fill={S.lin(seat + 10, 8)} bad={['r.1.1']} badP={badP} s={30} />
          {S.f >= seat + 28 ? <Mono x={110} y={900} s={40} c={ERRC} o={S.lin(seat + 28, 8)} style={{fontWeight: 800}}>{E_q3.lines[0].k === 'raise' ? E_q3.lines[0].text : ''}</Mono> : null}
          {S.f >= seat + 28 ? <Cap x={L['r.1.1'].x + 70} y={L['r.1.1'].y - 20} w={360} s={26} c={ERRC} wt={700} o={S.lin(seat + 28, 8)}>nil meets a third ::</Cap> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0504 Wildcards and records
const s0504 = new Session();
const P4 = {
  l: ex(s0504, 'val l = ["Lo", "and", "behold"];'), r: ex(s0504, 'val r = {name="Foo", used=true};'),
  wild: ex(s0504, 'val hd :: _ = l;'), rec: ex(s0504, 'val {used=u, ...} = r;'), sel: ex(s0504, '#name r;'),
  bad: ex(s0504, 'fn x => #name x;'), two: ex(s0504, '#2 (1, "a");'),
};
export const S0504: React.FC = () => {
  const S = useS();
  const L = layoutTree(TL3, 200, 420, 150, 74);
  const wSeat = S.at('wild', 50);
  const dW = drop2(S, 'wild', wSeat);
  const scatter = S.ease(wSeat + 26, 28);
  const SUB = subLayout(L, 'r.1');
  const xs = Object.values(SUB).map(v => v.x), ys = Object.values(SUB).map(v => v.y);
  const bx = Math.min(...xs) - 90, by = Math.min(...ys) - 50, bw = Math.max(...xs) - Math.min(...xs) + 180, bh = Math.max(...ys) - Math.min(...ys) + 100;
  const SUBREL = subLayout(L, 'r.1', -bx, -by);
  // the record card
  const CX = 760, CY = 300;
  const rSeat = S.at('recwild', 50);
  const dR = 0.3 * S.ease('recwild', 14) + 0.7 * S.ease(rSeat, 20);
  const sel = S.ease('select', 26, 10);
  const rej = S.ease('rejected', 22, 10);
  const plates: PlateD[] = [
    ...platesOf(P4.wild, S, wSeat), ...platesOf(P4.rec, S, rSeat),
  ];
  if (P4.bad.lines[0].k !== 'tyerr') throw new Error('S0504: fn x => #name x should be rejected');
  return (
    <>
      <H>Wildcards and records</H>
      {/* hd :: _ */}
      <VTree t={TL3} x={200} y={420} lay={L} at="wild" s={24} style={p => (inSub(p, 'r.1') && S.f >= wSeat + 26 ? {hide: true} : undefined)} />
      {S.f >= wSeat + 26 && scatter < 1 ? (
        <Fx x={bx} y={by} w={bw} h={bh} effects={[speckle({density: 0.05 + 0.9 * scatter, size: 4 + 22 * scatter, randomness: 1})]}>
          <div style={{position: 'absolute', inset: 0, opacity: 1 - scatter * 0.8, transform: `translate(${scatter * 40}px, ${scatter * -20}px)`}}>
            <VTree t={TL3} x={0} y={0} lay={SUBREL} at="wild" s={24} />
          </div>
        </Fx>
      ) : null}
      <PTree p={patTree('hd :: _')} lay={L} drop={dW} fill={S.lin(wSeat + 10, 8)} s={24} hide={p => p === 'r.1' && S.f >= wSeat + 26} />
      {S.f >= wSeat + 40 ? <Cap x={140} y={680} w={520} s={24} o={S.lin(wSeat + 40, 8)}>matched by _, bound to nothing</Cap> : null}
      {/* the record, the record wildcard and the selector */}
      <In at="recwild" x={CX} y={CY} from="fade">
        <div style={{position: 'absolute', left: 0, top: -40, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.dim}}>r</div>
        {[['name', '"Foo"'], ['used', 'true']].map(([k, v], i) => (
          <div key={k} style={{position: 'absolute', left: 0, top: i * 70, width: 420, height: 60, boxSizing: 'border-box', borderRadius: 10, background: rgba(C.panel2, 0.95), border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: MONO, fontSize: 30, whiteSpace: 'pre'}}>
            <span style={{color: CONC, fontWeight: 700}}>{k}</span><span style={{color: C.dim}}> = </span><span style={{color: VALC, fontWeight: 700, opacity: k === 'name' ? 1 - (sel > 0 && sel < 1 ? 1 : sel >= 1 ? 1 : 0) * 0.7 : 1}}>{v}</span>
          </div>
        ))}
        {/* {used=u, ...}: the ... covers the rest as one grey bar; u is a hole over used's value */}
        {dR > 0 ? (
          <div style={{position: 'absolute', left: 0, top: (1 - dR) * -120, opacity: Math.min(1, dR * 1.5) * (1 - S.lin('select', 10))}}>
            <div style={{position: 'absolute', left: -8, top: -6, width: 436, height: 72, borderRadius: 12, background: rgba(C.slate, 0.55), border: `3px dashed ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.text}}>...</div>
            <div style={{position: 'absolute', left: 160, top: 64, width: 120, height: 62, borderRadius: 12, border: `3px dashed ${CONC}`, background: rgba(CONC, 0.15)}}>
              <div style={{position: 'absolute', right: -40, top: 12, fontFamily: MONO, fontSize: 28, color: CONC, fontWeight: 700}}>u</div>
            </div>
          </div>
        ) : null}
      </In>
      {/* #name reaches in and lifts "Foo" out */}
      {S.on('select') ? (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M ${CX + 520} ${CY - 60} Q ${CX + 470} ${CY - 70} ${lerp(CX + 470, CX + 220, Math.min(1, sel * 2))} ${lerp(CY - 60, CY + 30, Math.min(1, sel * 2))}`} fill="none" stroke={CONC} strokeWidth={5} strokeLinecap="round" opacity={1 - rej} />
          </svg>
          <Mono x={CX + 520} y={CY - 90} s={30} c={CONC} o={1 - rej}>#name</Mono>
          <Mono x={lerp(CX + 160, CX + 300, sel)} y={lerp(CY + 10, CY - 100, Math.max(0, sel * 2 - 1))} s={34} c={VALC} o={sel > 0.5 ? 1 : 0} style={{fontWeight: 800}}>"Foo"</Mono>
        </>
      ) : null}
      {/* fn x => #name x: reaching for a card that isn't there */}
      {S.on('rejected') ? (
        <div style={{opacity: S.lin('rejected', 10)}}>
          <div style={{position: 'absolute', left: CX, top: CY + 190, width: 420, height: 120, borderRadius: 14, border: `3px dashed ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, color: C.dim}}>{'{ ?, ... }'}</div>
          <Mono x={CX} y={CY + 150} s={26} c={C.dim}>x : a record type nobody fixed</Mono>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M ${CX + 520} ${CY + 250} L ${lerp(CX + 520, CX + 440, rej)} ${CY + 250}`} fill="none" stroke={ERRC} strokeWidth={5} strokeLinecap="round" strokeDasharray="10 8" />
          </svg>
          <Mono x={CX + 530} y={CY + 230} s={30} c={ERRC}>#name</Mono>
        </div>
      ) : null}
      <Exchange x={110} y={740} e={P4.wild} at="wild" d={20} reply={wSeat + 10} s={26} />
      <Exchange x={110} y={830} e={P4.rec} at="recwild" d={20} reply={rSeat + 10} s={26} />
      <Exchange x={760} y={740} e={P4.sel} at="select" d={30} s={26} />
      <Exchange x={760} y={830} e={P4.bad} at="rejected" d={20} s={26} />
      <Exchange x={760} y={920} e={P4.two} at={wordAt('S0504', 'tuples')} s={26} />
      <Tower plates={plates} at={0} base={900} label="bindings" />
    </>
  );
};

// ---------------------------------------------------------------- S0505 Nested and layered patterns
const s0505 = new Session();
const P5 = {x: ex(s0505, 'val x = (("foo", true), 17);'), nest: ex(s0505, 'val ((ll, lr), r) = x;'), lay: ex(s0505, 'val (l as (ll, lr), r) = x;')};
const T5 = treeOf(valueOf('(("foo", true), 17)'));
const ROUND = [
  {word: 'record', v: '{a=1, b=0, c=true}', p: '{b=x, ...}', cells: ['a=1', 'b=0', 'c=true'], zero: 1},
  {word: 'five', v: '[~2, ~1, 0, 1, 2]', p: '[_, _, x, _, _]', cells: ['~2', '~1', '0', '1', '2'], zero: 2},
  {word: 'pairs', v: '[(1,2), (0,1)]', p: '[_, (x,_)]', cells: ['(1,2)', '(0,1)'], zero: 1},
].map(r => {
  const e = ex(new Session(), `val ${r.p} = ${r.v};`);
  if (val0(e).value !== '0') throw new Error('S0505: round binds ' + val0(e).value);
  return {...r, e};
});
const LIN = ex(new Session(), 'val (x, x) = (1, 1);');
export const S0505: React.FC = () => {
  const S = useS();
  const L = layoutTree(T5, 220, 330, 210, 140);
  const nSeat = S.at('nested', 50);
  const dN = drop2(S, 'nested', nSeat) * (1 - S.lin('layered', 8));
  const lSeat = S.at('layered', 50);
  const dL = S.on('layered') ? drop2(S, 'layered', lSeat) : 0;
  const clamp = S.ease(lSeat + 6, 16);
  const plates: PlateD[] = [
    ...platesOf(P5.nest, S, nSeat),
    ...platesOf(P5.lay, S, lSeat, 0, {ll: 'll', lr: 'lr', r: 'r'}, {ll: 'll2', lr: 'lr2', r: 'r2'}),
  ];
  const lin = S.lin('linear', 10);
  if (LIN.lines[0].k !== 'tyerr') throw new Error('S0505: (x, x) should be rejected');
  return (
    <>
      <H>Nested and layered patterns</H>
      <VTree t={T5} x={220} y={330} lay={L} at="nested" s={30} />
      <PTree p={patTree('((ll, lr), r)')} lay={L} drop={dN} fill={S.lin(nSeat + 10, 8)} s={30} />
      <PTree p={patTree('(l as (ll, lr), r)')} lay={L} drop={dL} fill={S.lin(lSeat + 10, 8)} s={30} hide={p => p === 'r.0' && false} />
      {clamp > 0 ? (
        <div style={{position: 'absolute', left: L['r.0.0'].x - 80, top: L['r.0'].y - 50, width: L['r.0.1'].x - L['r.0.0'].x + 160, height: L['r.0.0'].y - L['r.0'].y + 100, border: `4px solid ${CONC}`, borderRadius: 26, opacity: clamp * (1 - S.lin('round', 10)), transform: `scale(${1.15 - 0.15 * clamp})`}}>
          <div style={{position: 'absolute', left: -48, top: -14, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: CONC}}>l</div>
        </div>
      ) : null}
      <Exchange x={760} y={260} e={P5.x} at="nested" d={-200} typed s={26} />
      <Exchange x={760} y={350} e={P5.nest} at="nested" d={20} reply={nSeat + 10} s={26} />
      <Exchange x={760} y={490} e={P5.lay} at="layered" d={20} reply={lSeat + 10} s={26} />
      <Tower plates={plates} at={0} base={975} label="bindings" />
      {/* the quick round: x lands on the 0 */}
      {ROUND.map((r, k) => {
        const t = wordAt('S0505', r.word);
        if (!S.on('round')) return null;
        const X = 110 + [0, 420, 830][k];
        const hit = S.f >= t ? S.ease(t, 14) : 0;
        const flash = S.f >= t + 14 ? interpolate(S.f, [t + 14, t + 20, t + 34], [0, 1, 0.4], CL) : 0;
        const cw = r.cells.length > 3 ? 64 : r.cells.length === 3 ? 120 : 140;
        return (
          <div key={k} style={{position: 'absolute', left: X, top: 760, opacity: S.lin('round', 10, k * 6)}}>
            <Mono x={0} y={0} s={28} c={CONC} o={S.f >= t ? 1 : 0.3}>{r.p}</Mono>
            {r.cells.map((c, i) => (
              <div key={i} style={{position: 'absolute', left: i * (cw + 6), top: 50, width: cw, height: 54, boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${i === r.zero ? rgba(VALC, 0.4 + 0.6 * flash) : C.line}`, background: rgba(VALC, i === r.zero ? 0.08 + 0.35 * flash : 0.04), boxShadow: i === r.zero && flash ? `0 0 ${26 * flash}px ${rgba(VALC, 0.9)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: VALC}}>{c}</div>
            ))}
            <Mono x={0} y={114} s={24} c={C.dim}>{r.v}</Mono>
            {hit > 0 ? <div style={{position: 'absolute', left: r.zero * (cw + 6) + cw / 2 - 18, top: lerp(-10, 30, hit), width: 36, height: 34, borderRadius: 10, background: CONC, color: C.bg, fontFamily: MONO, fontSize: 26, fontWeight: 800, textAlign: 'center', lineHeight: '34px'}}>x</div> : null}
          </div>
        );
      })}
      {lin > 0 ? (
        <div style={{position: 'absolute', left: 110, top: 940, opacity: lin, display: 'flex', alignItems: 'baseline', gap: 26}}>
          <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: CONC, whiteSpace: 'pre'}}>(x, <span style={{position: 'relative'}}>x<span style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 5, background: ERRC, transform: `scaleX(${S.ease('linear', 12, 10)})`, transformOrigin: 'left'}} /></span>)</span>
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: ERRC}}>a variable occurs at most once: rejected</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0601 Build up, take apart
const s0601 = new Session();
const C1 = {v: ex(s0601, '"Lo" :: "and" :: "behold" :: nil;'), ht: ex(s0601, 'val hd :: tl = it;')};
const BUILD = ['r', 'r.0', 'r.1', 'r.1.0', 'r.1.1', 'r.1.1.0', 'r.1.1.1'];
export const S0601: React.FC = () => {
  const S = useS();
  const L = layoutTree(TL3, 380, 300, 210, 120);
  const seat = S.at('apart', 34);
  const dP = drop2(S, 'apart', seat);
  const lift = S.ease(seat + 26, 24);
  const plates = platesOf(C1.ht, S, seat + 30);
  const T = val0(C1.v).type;
  return (
    <>
      <H>Build up, take apart</H>
      <VTree t={TL3} x={380} y={300} lay={L} appear={p => S.at('build', BUILD.indexOf(p) * 10)} s={30} style={p => (inSub(p, 'r.1') && lift > 0 ? {dx: lift * 120, dy: lift * 60} : p === 'r.0' && lift > 0 ? {dx: -lift * 60} : undefined)} />
      <PTree p={patTree('hd :: tl')} lay={L} drop={dP} fill={S.lin(seat + 10, 8)} s={30} hide={p => lift > 0.05} />
      {/* the type was there before anything ran */}
      <div style={{position: 'absolute', left: 380, top: 790, display: 'flex', alignItems: 'center', gap: 18}}>
        <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim}}>the whole value :</span>
        <TypeChip t={T} s={36} />
      </div>
      <Tower plates={plates} at={0} base={900} label="bindings" />
    </>
  );
};
