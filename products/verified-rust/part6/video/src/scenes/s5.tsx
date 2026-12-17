// Scenes for section 5: Pointers: PPtr
import React from 'react';
import {C, M, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Illus} from '../fx';
import {Tx, KeyCard, KeyGlyph, MiniKey, CellBox, Msg, Question, codeY, codeX, mono, txt, lerp, ip, along, clamp01, TEAL, BLUE, GOLD} from '../motifs';

const Pill: React.FC<{x: number; y: number; t: string; o?: number; badge?: number}> = ({x, y, t, o = 1, badge = 0}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 10}}>
    <div style={{...mono(30, BLUE, 700), border: `3px solid ${BLUE}`, borderRadius: 999, padding: '4px 22px', background: rgba(BLUE, 0.14)}}>{t}</div>
    {badge > 0 ? <div style={{...txt(24, 800, C.bg), background: BLUE, borderRadius: 8, padding: '2px 10px', opacity: badge, transform: `scale(${0.6 + 0.4 * badge})`}}>Copy</div> : null}
  </div>
);

// ---------------------------------------------------------------- F13 The life of a heap cell
const LIFE = [
  'fn main() {',
  '    let (p, Tracked(mut perm)) = PPtr::<u64>::empty();',
  '    assert(perm.pptr() == p);',
  '    assert(perm.is_uninit());',
  '    p.write(Tracked(&mut perm), 17);',
  '    assert(perm.value() == 17);',
  '    let x = p.read(Tracked(&perm));',
  '    assert(x == 17);',
  '    let v = p.take(Tracked(&mut perm));',
  '    assert(perm.is_uninit());',
  '    p.free(Tracked(perm));',
  '}',
];
const LM = ['', 'e', 'p', 'p', 'e', 'p', 'e', 'p', 'e', 'p', 'e', ''];
/** A grip: what a call does with the token, drawn as a small icon and a label. */
const Grip: React.FC<{x: number; y: number; kind: 'look' | 'hold' | 'give'; t: string; o: number}> = ({x, y, kind, t, o}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', alignItems: 'center', gap: 12, padding: '8px 14px', borderRadius: 12, border: `2px solid ${rgba(TEAL, 0.6)}`, background: rgba(TEAL, 0.08)}}>
    <svg width={44} height={32} viewBox="0 0 44 32">
      {kind === 'look' ? <><path d="M2,16 Q22,0 42,16 Q22,32 2,16 Z" fill="none" stroke={TEAL} strokeWidth={3} /><circle cx={22} cy={16} r={6} fill={TEAL} /></> : null}
      {kind === 'hold' ? <><rect x={8} y={6} width={26} height={22} rx={8} fill={TEAL} /><path d="M34,10 h6 v12 h-6" fill="none" stroke={TEAL} strokeWidth={3} /></> : null}
      {kind === 'give' ? <><path d="M2,22 H26 L36,12" fill="none" stroke={TEAL} strokeWidth={3} /><path d="M30,8 L40,8 L40,18" fill="none" stroke={TEAL} strokeWidth={3} /></> : null}
    </svg>
    <span style={mono(24, C.text, 700)}>{t}</span>
  </div>
);
/** Animation S5-1: the PPtr pill gets a Copy badge; the key card with three grips; a playhead runs down the code
    with the card riding beside it, its face changing; two spliced lines, each refused by the card's face. */
export const F13: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 24;
  const ins = S.on('34.2s') && !S.on('39.8s');
  const insB = S.on('39.8s');
  const lines = [
    ...LIFE.slice(0, 2).map((t, i) => ({t, m: LM[i]})),
    {t: '    let x = p.read(Tracked(&perm));', m: 'e', at: '34.2s', out: '39.8s', c: M.bad},
    ...LIFE.slice(2, 6).map((t, i) => ({t, m: LM[i + 2]})),
    {t: '    p.free(Tracked(perm));', m: 'e', at: '39.8s', c: M.bad},
    ...LIFE.slice(6).map((t, i) => ({t, m: LM[i + 6]})),
  ] as any[];
  // the y of a base line (1-based in LIFE), given which spliced line is showing
  const ly = (i: number) => codeY(Y, s, i + (ins && i > 2 ? 1 : 0) + (insB && i > 6 ? 1 : 0));
  // the playhead
  const steps: [string, number][] = [['21.3s', 1.4], ['23.1s', 2], ['25.0s', 5], ['26.7s', 7], ['29.0s', 9], ['31.5s', 11], ['33.3s', 12]];
  let row = 1.4;
  steps.forEach(([k, r], i) => { if (S.on(k)) { const prev = i ? steps[i - 1][1] : r; row = lerp(prev, r, S.ease(k, 14)); } });
  let phY = codeY(Y, s, row) + (row > 2 && ins ? 0 : 0);
  if (S.on('s2')) phY = codeY(Y, s, S.on('34.2s') ? 3 : 2);
  if (S.on('s3')) phY = codeY(Y, s, 7);
  const face = !S.on('23.1s') ? 'Uninit or Init(v)' : !S.on('25.0s') ? 'Uninit' : !S.on('29.0s') ? 'Init(17)' : 'Uninit';
  const riding = S.on('s1') && !S.on('31.5s');
  const handIn = S.on('31.5s') && !S.on('s2') ? S.ease('31.5s', 16) : 0;
  const cardHome = !S.on('s1');
  const flash = S.on('38.7s') && !S.on('s3') ? (Math.floor((S.f - S.at('38.7s')) / 5) % 2 ? 1 : 0.4) : 0;
  const takeOut = S.on('44.2s') ? S.ease('44.2s', 18) : 0;
  let card: React.ReactNode = null;
  if (cardHome) card = <KeyCard x={980} y={390} w={560} type="PointsTo<u64>" sub="pptr() == p" holds="Uninit or Init(v)" o={S.lin('8.6s', 10)} />;
  else if (riding || handIn < 1) card = <KeyCard x={lerp(920, codeX(X, s, 20), handIn)} y={phY - 60} w={470} sc={1 - 0.6 * handIn} o={1 - handIn} type="PointsTo<u64>" holds={face} />;
  if (S.on('s2') && !S.on('s3')) card = <KeyCard x={920} y={phY - 60} w={470} type="PointsTo<u64>" holds="Uninit" c={flash ? M.bad : TEAL} glow={flash} o={S.lin('34.2s', 10)} />;
  if (S.on('s3')) card = (
    <>
      <div style={{position: 'absolute', left: 975, top: phY - 40, width: 14, height: 80, borderRadius: 7, background: '#0b0c10', border: `3px solid ${BLUE}`}} />
      <KeyCard x={lerp(1010, 960, takeOut)} y={phY - 60} w={400} sc={1 - 0.5 * takeOut} o={S.lin('s3', 10) * (1 - 0.8 * Math.max(0, takeOut - 0.5) * 2)} type="PointsTo<u64>" holds={takeOut > 0 ? 'Uninit' : 'Init(17)'} />
      {takeOut < 1 ? <Tx x={lerp(1240, 1400, takeOut)} y={lerp(phY - 120, phY - 200, takeOut)} s={44} mn w={700} c={GOLD}>17</Tx> : null}
    </>
  );
  return (
    <>
      <H color={BLUE}>The life of a heap cell</H>
      <CodeCard x={X} y={Y} w={850} s={s} gut lines={lines} />
      <Pill x={980} y={270} t="p: PPtr<u64>" o={S.lin('1.6s', 10) * (S.on('s1') ? 1 - S.lin('s1', 10) : 1)} badge={S.ease('7.4s', 10)} />
      {card}
      {!S.on('s1') ? <>
        <Grip x={980} y={580} kind="look" t="&perm · read" o={S.lin('16.6s', 10)} />
        <Grip x={980} y={660} kind="hold" t="&mut perm · write" o={S.lin('18.6s', 10)} />
        <Grip x={980} y={740} kind="give" t="perm · free" o={S.lin('20.1s', 10)} />
      </> : null}
      {/* the playhead */}
      {S.on('s1') ? <Svg><polygon points={`${X - 40},${phY - 14} ${X - 14},${phY} ${X - 40},${phY + 14}`} fill={GOLD} opacity={S.lin('s1', 8)} /></Svg> : null}
      {S.on('33.3s') && !S.on('s2') ? <Tx x={940} y={ly(12) - 20} s={26} c={C.dim}>the token is gone</Tx> : null}
      <Msg x={100} y={760} at="36.3s" out="s3" t="precondition not satisfied" />
      {S.on('36.3s') && !S.on('s3') ? <Tx x={100} y={820} s={26} c={C.dim}>read needs Init; the token says Uninit</Tx> : null}
      <Msg x={100} y={760} at="42.6s" t="precondition not satisfied" />
      {S.on('42.6s') ? <Tx x={100} y={820} s={26} c={C.dim}>free needs Uninit; the token still holds 17</Tx> : null}
      <In at="46.2s" x={100} y={900} w={1400}><Tx x={0} y={0} s={30} w={600} width={1400}>or <span style={mono(30, GOLD, 700)}>into_inner</span>: take and free in one</Tx></In>
      <Illus x={1600} y={960} at="s1" />
    </>
  );
};

// ---------------------------------------------------------------- F14 Your turn: a copy of the pointer
const COPYC = [
  'fn main() {',
  '    let (p, Tracked(perm)) = PPtr::<u64>::new(5);',
  '    let p2 = p;                       // the pointer is Copy',
  '    let v = p.into_inner(Tracked(perm));',
  '    let w = p2.read(Tracked(&perm));',
  '}',
];
const Cheque: React.FC<{x: number; y: number; t: string; o?: number; rot?: number; c?: string}> = ({x, y, t, o = 1, rot = 0, c = BLUE}) => o <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: 380, height: 150, opacity: o, transform: `rotate(${rot}deg)`, borderRadius: 10, background: '#e9e2d0', border: `4px solid ${c}`, boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>
    <div style={{position: 'absolute', left: 18, top: 12, ...txt(24, 700, '#5a5040')}}>pay from account</div>
    <div style={{position: 'absolute', left: 18, top: 46, ...mono(34, '#22252c', 700)}}>0x2a40</div>
    <div style={{position: 'absolute', right: 18, top: 40, ...mono(48, c, 700)}}>{t}</div>
    <div style={{position: 'absolute', left: 18, right: 18, bottom: 22, height: 2, background: '#9a8f78'}} />
  </div>
);
/** Animation S5-2: the pointer as a cheque, copied to the same account; one signature card on file; the card
    goes with the first cheque, and the copy comes back unpaid. */
export const F14: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 24;
  const ly = (i: number) => codeY(Y, s, i);
  const copy = S.ease('6.6s', 20);
  const present = S.ease('12.1s', 22);
  const reads = S.ease('14.4s', 22);
  const arc = S.ease('29.2s', 24);
  const back = S.ease('31.8s', 24);
  const sig = along([[1200, 700], [lerp(1200, 1010, present), lerp(700, 560, present)]], 1);
  const sigArc = along([[1010, 560], [960, 420], [codeX(X, s, 33), ly(4)]], arc);
  const sp = arc > 0 ? sigArc : sig;
  return (
    <>
      <H color={BLUE}>Your turn: a copy of the pointer</H>
      <CodeCard x={X} y={Y} w={910} s={s} gut lines={COPYC.map((t, i) => ({t, m: i === 0 || i === 5 ? '' : 'e'}))}
        hl={[{at: '6.6s', a: 3, b: 3, until: '12.1s'}, {at: '12.1s', a: 4, b: 4, until: '14.4s'}, {at: '14.4s', a: 5, b: 5, until: 's1'}]} />
      {/* the cheques */}
      <Cheque x={lerp(1040, 1050, present)} y={lerp(360, 440, present)} t="p" o={S.lin('1.5s', 10)} />
      {S.on('6.6s') ? <Cheque x={lerp(1060, 1420, copy) + lerp(0, -330, reads) + lerp(0, 340, back)} y={lerp(380, 380, copy) + lerp(0, 120, reads)} t="p2" o={copy * (1 - 0.5 * back)} rot={lerp(0, 4, copy)} c={back > 0.5 ? M.bad : BLUE} /> : null}
      {back > 0.6 ? <Tx x={1440} y={680} s={26} w={700} c={M.bad} o={ip(back, [0.6, 1], [0, 1])}>returned: no signature on file</Tx> : null}
      {S.on('10.4s') && arc < 1 ? <KeyCard x={sp[0]} y={sp[1]} w={420} sc={1 - 0.6 * arc} o={S.lin('10.4s', 10) * (1 - arc)} name="perm" sub="signature card on file" /> : null}
      {/* the count */}
      {S.on('8.3s') ? <Tx x={1000} y={830} s={30} mn w={700} o={S.lin('8.3s', 10)}>cheques: 2</Tx> : null}
      {S.on('10.4s') ? <Tx x={1340} y={830} s={30} mn w={700} c={arc >= 1 ? M.bad : TEAL} o={S.lin('10.4s', 10)}>signature cards: {arc >= 1 ? 0 : 1}</Tx> : null}
      <Illus x={1600} y={900} at="1.5s" />
      <Question at="s1" y={870} w={860}><span style={mono(30, BLUE, 700)}>p2</span> is a copy of <span style={mono(30, BLUE, 700)}>p</span>. Free through <span style={mono(30, BLUE, 700)}>p</span>, read through <span style={mono(30, BLUE, 700)}>p2</span>. Does Verus accept it?</Question>
      <Ring x={1760} y={160} />
      <Msg x={100} y={520} at="s2" w={930} s={22} kind="error[E0382]" t="borrow of moved value: `perm`" sub={[' 4 |     let v = p.into_inner(Tracked(perm));', '   |' + ' '.repeat(34) + '---- value moved here', ' 5 |     let w = p2.read(Tracked(&perm));', '   |' + ' '.repeat(29) + '^^^^^ value borrowed here after move']} />
    </>
  );
};

// ---------------------------------------------------------------- F15 Two arrows, one key
/** Animation S5-3: bug names slide in from the left and re-type as Verus messages as they cross a divider. */
const Retype: React.FC<{y: number; at: string; cross: string; from: string; to: string; toC?: string}> = ({y, at, cross, from, to, toC = M.bad}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const slide = S.ease(at, 22);
  const cr = S.lin(cross, Math.max(12, to.length * 0.9));
  const fx = lerp(-200, 400, slide);
  return (
    <>
      <div style={{position: 'absolute', left: fx, top: y, ...txt(34, 700, C.text), opacity: 1 - 0.55 * cr, whiteSpace: 'nowrap'}}>{from}</div>
      {cr > 0 ? <div style={{position: 'absolute', left: 900, top: y + 4, ...mono(28, toC, 700)}}>{to.slice(0, Math.round(to.length * cr))}</div> : null}
    </>
  );
};
export const F15: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={BLUE}>Two arrows, one key</H>
      {/* corner picture: two arrows, one key */}
      <div style={{position: 'absolute', left: 1080, top: 120}}>
        <Svg style={{left: -1080, top: -120}}>
          <Arrow x1={1150} y1={190} x2={1330} y2={225} at={0} color={BLUE} w={4} />
          <Arrow x1={1150} y1={300} x2={1330} y2={262} at={0} color={BLUE} w={4} />
        </Svg>
        <Tx x={0} y={60} s={26} mn w={700} c={BLUE}>p</Tx>
        <Tx x={0} y={168} s={26} mn w={700} c={BLUE}>p2</Tx>
        <CellBox x={258} y={84} w={110} h={80} v="5" vs={34} />
        <MiniKey x={400} y={96} />
      </div>
      <Tx x={100} y={260} s={32} w={700} width={900}>Copying the pointer copies the address, not the key.</Tx>
      {/* the divider */}
      {S.on('s1') ? (
        <>
          <div style={{position: 'absolute', left: 860, top: 430, width: 4, height: lerp(0, 430, S.ease('s1', 20)), background: C.slate}} />
          <Tx x={880} y={380} s={26} w={700} c={C.dim} o={S.lin('s1', 12)}>what Verus says</Tx>
          <Tx x={100} y={380} s={26} w={700} c={C.dim} o={S.lin('s1', 12)}>the classic bug</Tx>
        </>
      ) : null}
      <Retype y={460} at="10.6s" cross="12.1s" from="use after free" to="error[E0382]: borrow of moved value" />
      {S.on('13.0s') ? <div style={{position: 'absolute', left: 900, top: 510, ...mono(22, C.dim, 500), opacity: S.lin('13.0s', 10), lineHeight: 1.45}}>{'let v = p.into_inner(Tracked(perm));\nlet y = p.read(Tracked(&perm));'}</div> : null}
      <Retype y={630} at="14.2s" cross="15.4s" from="double free" to="error[E0382]: use of moved value" />
      {S.on('17.2s') ? <Tx x={900} y={680} s={26} c={C.dim} o={S.lin('17.2s', 10)}>the first free took the token</Tx> : null}
      <Retype y={770} at="19.3s" cross="21.5s" from="wrong pointer's permission" to="error: precondition not satisfied" />
      <In at="24.2s" x={100} y={900} w={1720} from="fade"><Tx x={0} y={0} s={26} c={C.dim} width={1720}>For general <span style={mono(26, C.dim, 700)}>*mut T</span> and <span style={mono(26, C.dim, 700)}>*const T</span>, <span style={mono(26, C.dim, 700)}>vstd::raw_ptr</span> uses the same idea, with more detail about how real pointers work.</Tx></In>
      <Illus x={1600} y={340} />
    </>
  );
};
