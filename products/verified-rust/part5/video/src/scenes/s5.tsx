// Scenes for section 5: A list from the root down
import React from 'react';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Illus} from '../fx';
import {Env, Msg, At, Cap, Pill, tx, mn, lerp} from '../motifs';

/** A list node in memory (top row): blue box. */
const MemNode: React.FC<{x: number; y: number; t: string; o?: number}> = ({x, y, t, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 220, height: 84, borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(30, C.text, 700), opacity: o}}>{t}</div>
);
/** A node of what is known: soft lilac clay (h = 0) hardening into grey stone (h = 1). */
const Clay: React.FC<{x: number; y: number; h: number; o?: number; shine?: number}> = ({x, y, h, o = 1, shine = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 240, height: 100, borderRadius: lerp(34, 10, h), opacity: o, overflow: 'hidden',
    border: `${lerp(2, 5, h)}px solid ${h < 0.5 ? rgba(C.violet, 0.8) : '#aab0bc'}`,
    background: h < 0.02 ? rgba(C.violet, 0.22) : `radial-gradient(circle at 20% 30%, rgba(255,255,255,${0.12 * h}) 0 6px, transparent 7px), radial-gradient(circle at 70% 70%, rgba(0,0,0,${0.25 * h}) 0 8px, transparent 9px), radial-gradient(circle at 45% 55%, rgba(255,255,255,${0.08 * h}) 0 4px, transparent 5px), ${h < 0.5 ? rgba(C.violet, 0.22) : '#5d636f'}`,
    boxShadow: shine ? `0 0 ${30 * shine}px ${rgba('#ffffff', 0.6 * shine)}` : undefined, transform: `scale(${lerp(1.06, 1, h)}, ${lerp(0.92, 1, h)})`}}>
    {h > 0.5 ? <div style={{position: 'absolute', left: 16, top: 12, width: 60, height: 2, background: 'rgba(255,255,255,0.35)', transform: 'rotate(-20deg)'}} /> : null}
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(30, h > 0.5 ? '#f3efe6' : C.violet, 700)}}>Cons(0, ·)</div>
  </div>
);

// ---------------------------------------------------------------- F14 The list grows downward
/** S5-1: memory on top, what is known about list's final value below: one clay node per lap, setting into stone. */
export const F14: React.FC = () => {
  const S = useS();
  const laps = S.on('29.7s') ? 2 : S.on('12.9s') ? 1 : 0;
  const curAt = S.on('29.7s', 10) ? 2 : S.on('14.9s') ? 1 : 0;
  const curMove = S.on('29.7s', 10) ? S.ease('29.7s', 14, 10) : S.on('14.9s') ? S.ease('14.9s', 14) : 1;
  const curX = lerp(200 + Math.max(0, curAt - 1) * 300, 200 + curAt * 300, curMove) + 110;
  const TY = 320, BY = 680;
  const h1 = S.ease('25.5s', 20), h2 = S.ease('31.2s', 20);
  const n1 = S.ease('24.1s', 16), n2 = S.ease('29.7s', 16);
  const shine = S.on('36.0s') ? Math.sin(Math.min(1, (S.f - S.at('36.0s')) / 18) * Math.PI) : 0;
  const envX = 200 + (S.on('29.7s') ? 2 : S.on('24.1s') ? 1 : 0) * 300 - (S.on('29.7s') ? (1 - n2) * 300 : S.on('24.1s') ? (1 - n1) * 300 : 0) + 40;
  return (
    <>
      <H color={C.violet}>The list grows downward</H>
      <CodeCard at="12.9s" x={1140} y={250} w={680} s={22} gut lines={[
        {t: '*cur = List::Cons(0, Box::new(List::Nil));', m: 'e'},
        {t: 'cur = &mut *b;', m: 'e', at: '14.9s'},
      ]} />
      <At at="6.6s" x={100} y={TY - 50}><div style={tx(26, 700, C.dim)}>memory</div></At>
      {S.on('6.6s') ? (
        <div style={{opacity: S.lin('6.6s', 10)}}>
          {Array.from({length: laps}, (_, i) => <MemNode key={i} x={200 + i * 300} y={TY} t="Cons(0, ·)" o={i === laps - 1 ? S.lin(i === 0 ? '12.9s' : '29.7s', 10) : 1} />)}
          <MemNode x={200 + laps * 300} y={TY} t="Nil" />
          <div style={{position: 'absolute', left: 100, top: TY + 20, ...mn(28, C.text, 700)}}>list</div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {Array.from({length: laps}, (_, i) => <line key={i} x1={420 + i * 300} y1={TY + 42} x2={496 + i * 300} y2={TY + 42} stroke={C.blue} strokeWidth={5} />)}
          </svg>
        </div>
      ) : null}
      {S.on('8.3s') ? (
        <>
          <div style={{position: 'absolute', left: curX - 40, top: TY + 170, opacity: S.lin('8.3s', 10)}}><Pill c={C.gold} s={28} mono>cur</Pill></div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('8.3s', 10)}}>
            <line x1={curX} y1={TY + 168} x2={curX} y2={TY + 104} stroke={C.gold} strokeWidth={5} />
            <polygon points={`${curX},${TY + 90} ${curX - 12},${TY + 110} ${curX + 12},${TY + 110}`} fill={C.gold} />
          </svg>
        </>
      ) : null}
      <At at="s1" x={100} y={BY - 70}><div style={tx(26, 700, C.dim)}>what is known about list's final value</div></At>
      {S.on('24.1s') ? <Clay x={200} y={BY} h={h1} o={n1} shine={shine} /> : null}
      {S.on('29.7s') ? <Clay x={500} y={BY} h={h2} o={n2} shine={shine} /> : null}
      {S.on('22.5s') ? <div style={{opacity: S.lin('22.5s', 10)}}><Env x={envX} y={BY + 4} w={150} label="final(cur)" /></div> : null}
      <At at="25.5s" x={1200} y={BY + 20}><div style={mn(28, C.violet, 600)}>{S.on('31.2s') ? 'Cons(0, Cons(0, final(cur)))' : 'Cons(0, final(cur))'}</div></At>
      <At at="6.6s" x={100} y={985}><Illus x={0} y={0} /></At>
      <Cap at="36.0s" y={900} c={C.gold} s={30}>every lap sets one more node in stone</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F15 The invariant, and the exit
/** S5-2: the invariant rows are three beams under the postcondition's plate; drop one and the plate falls. */
export const F15: React.FC = () => {
  const S = useS();
  const out3 = S.ease('24.0s', 10) * (1 - S.ease('26.6s', 10));
  const out2 = S.ease('27.0s', 10) * (1 - S.ease('35.6s', 14));
  const drop = Math.max(S.ease('24.3s', 14) * (1 - S.ease('26.6s', 10)), S.ease('27.3s', 14) * (1 - S.ease('35.6s', 14)));
  const tilt = S.on('27.0s') ? -1 : 1;
  const BX = [1180, 1440, 1700], BTOP = 420, BBOT = 720;
  const lit = [S.on('2.1s'), S.on('4.2s'), S.on('s1')];
  const envOpen = S.on('35.6s') ? 1 : S.on('30.6s') ? S.ease('30.6s', 16) : S.on('s3') ? 0 : S.ease('18.0s', 16);
  const envVal = S.on('30.6s') && !S.on('35.6s') ? '?' : 'Nil';
  const locked = S.on('22.6s') && !S.on('s3');
  return (
    <>
      <H color={C.violet}>The invariant, and the exit</H>
      <CodeCard x={100} y={250} w={985} s={22} gut lines={[
        {t: 'fn build_zero_list(len: u64) -> (list: List)', m: 'e'},
        {t: '    ensures list == append_zeros(len as nat, List::Nil),', m: 's'},
        {t: '{', m: 'e'},
        {t: '    let mut list = List::Nil;', m: 'e'},
        {t: '    let mut cur = &mut list;', m: 'e'},
        {t: '    let mut i = 0;', m: 'e'},
        {t: '    while i < len', m: 'e'},
        {t: '        invariant', m: 's'},
        {t: '            0 <= i <= len,', m: 's'},
        {t: '            *cur == List::Nil,', m: 's', dim: '27.0s'},
        {t: '            after_borrow(list) == append_zeros(i as nat, *final(cur)),', m: 's', dim: '24.0s'},
        {t: '        decreases len - i', m: 's'},
        {t: '    { … }', m: 'e'},
        {t: '    return list;', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '2.1s', a: 9, b: 9}, {at: '4.2s', a: 10, b: 10}, {at: 's1', a: 11, b: 11}, {at: '22.6s', a: 2, b: 2, c: C.green}, {at: 's3', a: 11, b: 11, c: C.red}, {at: 's4', a: 10, b: 10, c: C.red}, {at: '35.6s', a: 9, b: 11, c: C.gold}]} />
      {/* the plate and the beams */}
      <div style={{position: 'absolute', left: 1110, top: BTOP - 90, width: 700, height: 80, borderRadius: 10, background: C.panel2, border: `3px solid ${locked ? C.green : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(24, C.text, 600),
        transformOrigin: tilt > 0 ? '10% 100%' : '90% 100%', transform: `translateY(${drop * 170}px) rotate(${tilt * drop * 9}deg)`}}>list == append_zeros(len as nat, List::Nil)</div>
      <div style={{position: 'absolute', left: 1110, top: BTOP - 130, ...tx(24, 700, C.dim)}}>postcondition</div>
      <Mark x={1820} y={BTOP - 82} s={50} at="22.6s" out="s3" />
      {BX.map((x, i) => {
        const o = i === 2 ? out3 : i === 1 ? out2 : 0;
        const glow = i === 2 && S.on('s1') && !S.on('s3') ? 1 : i === 1 && S.on('20.7s') && !S.on('s3') ? 1 : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x - 35 + o * 260, top: BTOP, width: 70, height: BBOT - BTOP, opacity: 1 - 0.7 * o, borderRadius: 6,
            background: `repeating-linear-gradient(180deg, ${lit[i] ? '#7a6248' : '#4a4038'} 0 18px, ${lit[i] ? '#8b7055' : '#544840'} 18px 36px)`,
            border: `3px solid ${glow ? C.gold : lit[i] ? '#b0916c' : '#6b5d50'}`, boxShadow: glow ? `0 0 26px ${rgba(C.gold, 0.7)}` : undefined}}>
            <div style={{position: 'absolute', left: -40, width: 150, top: BBOT - BTOP + 14, textAlign: 'center', ...tx(26, 700, lit[i] ? C.text : C.dim)}}>row {i + 1}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 1100, top: BBOT, width: 720, height: 8, background: '#4a4038', borderRadius: 4}} />
      <At at="2.1s" x={1560} y={60}><Illus x={0} y={0} /></At>
      <Msg at="26.1s" out="s4" x={1110} y={810} w={700} s={22} lines={['error: postcondition not satisfied']} />
      <Msg at="28.4s" out="35.6s" x={1110} y={810} w={700} s={22} lines={['error: postcondition not satisfied']} />
      {/* the callback: what is known about list's final value */}
      {S.on('s1') ? (
        <div style={{opacity: S.lin('s1', 12)}}>
          {[0, 1].map(i => (
            <div key={i} style={{position: 'absolute', left: 100 + i * 220, top: 850, width: 200, height: 80, borderRadius: 10, border: '4px solid #aab0bc', background: '#5d636f', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(26, '#f3efe6', 700)}}>Cons(0, ·)</div>
          ))}
          <Env x={560} y={848} w={130} open={envOpen} val={envVal} valC={envVal === '?' ? C.red : C.gold} />
          <div style={{position: 'absolute', left: 710, top: 870, ...mn(24, C.violet, 700)}}>final(cur)</div>
          <At at="13.0s" x={880} y={870}><div style={mn(24, C.gold, 600)}>= append_zeros(i as nat, *final(cur))</div></At>
        </div>
      ) : null}
      <Cap at="35.6s" y={970} c={C.gold} s={28} x={880} w={940}>describe the final value before you know it</Cap>
    </>
  );
};
