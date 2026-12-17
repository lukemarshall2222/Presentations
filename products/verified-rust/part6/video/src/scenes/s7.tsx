// Scenes for section 7: A protocol made of tokens: VerusSync
import React from 'react';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Illus} from '../fx';
import {Tx, KeyCard, MiniKey, Strongbox, Msg, ResLine, mono, txt, lerp, ip, along, clamp01, TEAL, GOLD, BLUE, LIL} from '../motifs';

// ---------------------------------------------------------------- F19 A protocol on paper
const FIELDS = ['fields {', '    #[sharding(variable)] pub counter: int,', '    #[sharding(variable)] pub inc_a: bool,', '    #[sharding(variable)] pub inc_b: bool,', '}'];
const INV = ['#[invariant]', 'pub fn main_inv(&self) -> bool {', '    self.counter == (if self.inc_a { 1 as int } else { 0 })', '                  + (if self.inc_b { 1 as int } else { 0 })', '}'];
const TR = ['transition!{', '    tr_inc_a() {', '        require(!pre.inc_a);', '        update counter = pre.counter + 1;', '        update inc_a = true;', '    }', '}'];
type SN = {id: string; x: number; y: number; t: string};
const ST: SN[] = [
  {id: 'a', x: 1060, y: 560, t: '(0, F, F)'}, {id: 'b', x: 1350, y: 410, t: '(1, T, F)'}, {id: 'c', x: 1350, y: 710, t: '(1, F, T)'}, {id: 'd', x: 1620, y: 560, t: '(2, T, T)'},
];
const STE: [string, string, string][] = [['a', 'b', 'tr_inc_a'], ['a', 'c', 'tr_inc_b'], ['b', 'd', 'tr_inc_b'], ['c', 'd', 'tr_inc_a']];
const nb = (id: string) => ST.find(n => n.id === id)!;
/** Animation S7-1: a faint tree of interleavings with one tested path; the state diagram drawn from the invariant
    and the transitions; without the guard, a bad edge to (2, T, F). */
export const F19: React.FC = () => {
  const S = useS();
  const intro = 1 - S.lin('s1', 12);
  const tree = S.ease('7.4s', 24);
  const lit = (k: number) => S.on('20.0s', k * 8);
  const flashE = (i: number) => S.on('32.6s', i * 6) && !S.on('32.6s', i * 6 + 6);
  const bad = S.ease('34.7s', 20, 10);
  const failX = S.on('36.7s');
  const pulse = S.on('40.4s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('40.4s')) / 2.4) : 0;
  const NW = 210, NH = 66;
  const nodeEl = (n: SN, col: string, o: number, mark?: 'ok' | 'bad' | null) => (
    <div key={n.id} style={{position: 'absolute', left: n.x - NW / 2, top: n.y - NH / 2, width: NW, height: NH, opacity: o, borderRadius: 14, border: `3px solid ${col}`, background: rgba(col, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, C.text, 700)}}>
      {n.t}
      {mark ? <div style={{position: 'absolute', right: -16, top: -16}}><svg width={34} height={34}><circle cx={17} cy={17} r={15} fill={C.bg} stroke={mark === 'ok' ? M.ok : M.bad} strokeWidth={3} /><path d={mark === 'ok' ? 'M9,17 L15,23 L25,11' : 'M11,11 L23,23 M23,11 L11,23'} stroke={mark === 'ok' ? M.ok : M.bad} strokeWidth={3.5} fill="none" strokeLinecap="round" /></svg></div> : null}
    </div>
  );
  // interleavings: A1 = thread A's add, B1 = thread B's add, then the assert
  const TN: [number, number][] = [[1100, 300], [1300, 230], [1300, 370], [1500, 200], [1500, 260], [1500, 340], [1500, 400]];
  return (
    <>
      <H color={LIL}>A protocol on paper</H>
      {/* the plain-Rust test */}
      {intro > 0 ? (
        <div style={{opacity: intro}}>
          {['thread A', 'thread B'].map((t, i) => (
            <div key={t} style={{position: 'absolute', left: 120 + i * 400, top: 300, width: 340, height: 180, borderRadius: 16, border: `2px dashed ${C.slate}`}}>
              <div style={{position: 'absolute', left: 18, top: 12, ...txt(26, 700, C.dim)}}>{t}</div>
              <div style={{position: 'absolute', left: 18, top: 80, ...mono(26, BLUE, 700)}}>fetch_add(1)</div>
            </div>
          ))}
          <Tx x={120} y={520} s={28} mn w={700}>assert!(val == 2);</Tx>
          <Mark x={460} y={510} kind="ok" at="8.2s" s={44} label="passes" />
          {tree > 0 ? (
            <>
              <Svg>
                {[[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].map(([a, b], i) => {
                  const on = (a === 0 && b === 1) || (a === 1 && b === 3);
                  const tested = S.on('9.7s') ? (on ? 1 : 0.25) : 0.55;
                  return <line key={i} x1={TN[a][0]} y1={TN[a][1]} x2={lerp(TN[a][0], TN[b][0], tree)} y2={lerp(TN[a][1], TN[b][1], tree)} stroke={on && S.on('8.0s') ? GOLD : C.slate} strokeWidth={on && S.on('8.0s') ? 5 : 3} opacity={tested} />;
                })}
                {TN.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={C.slate} opacity={tree} />)}
              </Svg>
              <Tx x={1540} y={210} s={24} c={C.dim} o={tree}>…every interleaving</Tx>
              <Tx x={1080} y={450} s={28} w={700} c={GOLD} o={S.lin('9.7s', 10)}>one run, not every run</Tx>
              <Illus x={1080} y={510} />
            </>
          ) : null}
        </div>
      ) : null}
      {/* the protocol written down */}
      <CodeCard x={100} y={250} w={820} s={22} at="17.4s" gut lines={FIELDS.map((t, i) => ({t, m: i === 0 || i === 4 ? '' : 's'}))} hl={[{at: '17.4s', a: 2, b: 2, c: LIL, until: '18.2s'}, {at: '18.2s', a: 3, b: 4, c: LIL, until: '20.0s'}]} />
      <CodeCard x={100} y={460} w={820} s={22} at="20.0s" gut lines={INV.map((t, i) => ({t, m: i === 0 || i === 4 ? '' : 's'}))} />
      <CodeCard x={100} y={670} w={820} s={22} at="27.8s" gut lines={TR.map((t, i) => ({t, m: i === 0 || i === 6 ? '' : 's'}))} hl={[{at: '27.8s', a: 3, b: 5, c: GOLD, until: '34.7s'}]}
        marks={[{at: '34.7s', line: 3, a: 8, b: 28, c: M.bad}]} />
      {/* the state diagram */}
      {S.on('15.0s') ? (
        <div style={{opacity: S.lin('15.0s', 12)}}>
          <Svg>
            {STE.map(([a, b, t], i) => {
              const A = nb(a), B = nb(b);
              const isA = t === 'tr_inc_a';
              const hot = (isA && S.on('27.8s') && !S.on('32.6s')) || flashE(i);
              return <Arrow key={i} x1={A.x + (B.x > A.x ? NW / 2 : 0)} y1={A.y} x2={B.x - (B.x > A.x ? NW / 2 + 4 : 0)} y2={B.y + (B.y > A.y ? -NH / 2 : B.y < A.y ? NH / 2 : 0)} at="15.0s" d={i * 4} color={hot ? GOLD : C.slate} w={4} />;
            })}
            {bad > 0 ? <Arrow x1={nb('b').x + NW / 2} y1={nb('b').y - 10} x2={1620 - NW / 2 - 4} y2={290} at="34.7s" d={10} color={M.bad} w={4 + 3 * pulse} /> : null}
          </Svg>
          {STE.map(([a, b, t], i) => {
            const A = nb(a), B = nb(b);
            return <Tx key={i} x={(A.x + B.x) / 2 - 64 + (b === 'd' ? 20 : -20)} y={(A.y + B.y) / 2 + (B.y < A.y ? -48 : 10)} s={22} mn w={700} c={t === 'tr_inc_a' && S.on('27.8s') && !S.on('32.6s') ? GOLD : C.dim} o={S.lin('15.0s', 10, 8)}>{t}</Tx>;
          })}
          {ST.map((n, k) => nodeEl(n, BLUE, 1, lit(k) ? 'ok' : null))}
          {bad > 0 ? nodeEl({id: 'e', x: 1620, y: 290, t: '(2, T, F)'}, failX ? M.bad : BLUE, bad, failX ? 'bad' : S.on('35.6s') ? 'ok' : null) : null}
          {bad > 0 ? <Tx x={1440} y={210} s={22} mn w={700} c={M.bad} o={bad}>tr_inc_a again</Tx> : null}
          <Illus x={1060} y={830} />
        </div>
      ) : null}
      {S.on('20.0s') && !S.on('34.7s') ? <Tx x={1000} y={880} s={26} c={C.dim} width={820}>the counter equals the number of flags that are set</Tx> : null}
      <ResLine x={1000} y={930} at="32.6s" v={6} e={0} />
      {failX ? <Tx x={1650} y={330} s={24} w={700} c={M.bad}>2 ≠ one flag set</Tx> : null}
      {S.on('36.7s') ? <div style={{position: 'absolute', left: 1000, top: 860, width: 820, height: 120, background: C.bg}} /> : null}
      <Msg x={1000} y={870} at="36.7s" s={22} w={820} t="could not show invariant `main_inv` on the `post` state" sub={['  at #[inductive(tr_inc_a)]']} />
      <ResLine x={1000} y={960} at="37.4s" v={5} e={1} s={22} />
    </>
  );
};

// ---------------------------------------------------------------- F20 The protocol, handed out as keys
const AWG = [
  'atomic_with_ghost!(&globals.atomic => fetch_add(1);',
  '    ghost c => {',
  '        …',
  '        globals.instance.borrow().tr_inc_a(&mut c, &mut token);',
  '    }',
  ');',
];
/** A key card that turns over (a CSS 3D card flip) from front to back as p goes 0 → 1. */
const FlipCard: React.FC<{x: number; y: number; name: string; a: string; b: string; p: number}> = ({x, y, name, a, b, p}) => {
  const face = (v: string, back: boolean) => (
    <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: back ? 'rotateY(180deg)' : undefined}}>
      <KeyCard x={0} y={0} w={300} name={name} holds={v} />
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300, height: 110, perspective: 900}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${180 * p}deg)`}}>{face(a, false)}{face(b, true)}</div>
    </div>
  );
};
/** Animation S7-2: the tuple issued as three key cards from a card slot; the counter goes into the gold box,
    the flags into their lanes; real and ghost steps riveted; a flag flips; a three-keyhole door opens on all
    three, and stays shut without them. */
export const F20: React.FC = () => {
  const S = useS();
  const issue = (i: number) => S.ease('1.1s', 18, i * 14);
  const lift = S.ease('6.2s', 14);
  const toBox = S.ease('9.1s', 22), toLanes = S.ease('11.4s', 22);
  const flipA = S.ease('20.2s', 20), flipB = S.ease('22.6s', 20, 24);
  const cnt = S.on('22.6s', 34) ? 2 : S.on('22.6s') ? 1 : 0;
  const join = S.ease('24.1s', 20), back = S.ease('25.7s', 22);
  const turn = S.ease('26.6s', 20, 26);
  const leave = S.on('s3');
  const doorOpen = !leave && S.on('26.6s', 46) ? S.ease('26.6s', 18, 46) : 0;
  const slot: [number, number] = [880, 236];
  const issued: [number, number][] = [[500, 280], [830, 280], [1160, 280]];
  const boxIn: [number, number] = [860, 600], laneA: [number, number] = [160, 560], laneB: [number, number] = [1460, 560];
  const door: [number, number][] = [[810, 300], [960, 300], [1110, 300]];
  const pos = (i: number): [number, number] => {
    let p = along([slot, issued[i]], issue(i));
    p = [p[0], p[1] - 20 * lift];
    if (i === 0) p = along([p, boxIn], toBox);
    if (i === 1) p = along([p, laneA], toLanes);
    if (i === 2) p = along([p, laneB], toLanes);
    if (!leave && back > 0) p = along([p, [door[i][0] - 150 + 60, door[i][1] + 30]], back);
    return p;
  };
  const vals = [String(cnt), flipA > 0.5 ? 'true' : 'false', flipB > 0.5 ? 'true' : 'false'];
  const laneO = 1 - (leave ? 0 : join);
  return (
    <>
      <H color={LIL}>The protocol, handed out as keys</H>
      {/* lanes */}
      <div style={{opacity: Math.max(laneO, leave ? 1 : 0)}}>
        {[['thread A', 120], ['thread B', 1420]].map(([t, x]) => (
          <div key={t as string} style={{position: 'absolute', left: (x as number) + (leave ? 0 : join * (960 - (x as number) - 190)), top: 500, width: 380, height: 270, borderRadius: 18, border: `2px dashed ${C.slate}`, opacity: S.lin('9.0s', 10)}}>
            <div style={{position: 'absolute', left: 16, top: -36, ...txt(26, 700, C.dim)}}>{t}</div>
          </div>
        ))}
      </div>
      {/* the card slot */}
      <div style={{position: 'absolute', left: slot[0] - 20, top: slot[1], width: 200, height: 16, borderRadius: 8, background: '#0b0c10', border: `3px solid ${C.slate}`, opacity: 1 - S.lin('s1', 10)}} />
      <Tx x={slot[0] - 260} y={slot[1] - 14} s={26} mn w={700} c={C.dim} o={1 - S.lin('s1', 10)}>initialize()</Tx>
      {/* the gold box for the counter */}
      {S.on('8.0s') ? <div style={{opacity: S.lin('8.0s', 10) * (leave ? 1 : 1 - S.lin('24.1s', 10))}}><Strongbox x={820} y={560} w={300} h={170} edge={GOLD} open={1} rule="the atomic's invariant" ruleS={24} /></div> : null}
      {/* riveted steps */}
      {[0, 1].map(i => S.on('17.3s', i * 34) && !S.on('24.1s') ? (
        <div key={i} style={{position: 'absolute', left: [150, 1450][i], top: 680, opacity: S.lin('17.3s', 10, i * 34)}}>
          <div style={{width: 340, padding: '4px 12px', borderRadius: '10px 10px 0 0', background: rgba(BLUE, 0.3), border: `2px solid ${BLUE}`, ...mono(24, C.text, 700)}}>fetch_add(1)</div>
          <div style={{width: 340, padding: '4px 12px', borderRadius: '0 0 10px 10px', background: rgba(TEAL, 0.3), border: `2px solid ${TEAL}`, borderTop: 'none', ...mono(24, C.text, 700)}}>{i ? 'tr_inc_b' : 'tr_inc_a'}</div>
          {[30, 330].map(x => <div key={x} style={{position: 'absolute', left: x, top: 34, width: 12, height: 12, borderRadius: 6, background: '#d9dde4', boxShadow: '0 0 0 2px #555'}} />)}
        </div>
      ) : null)}
      {/* the three-keyhole door */}
      {S.on('26.6s') ? (
        <div style={{position: 'absolute', left: 760, top: 270, width: 400, height: 200, opacity: S.lin('26.6s', 10)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: doorOpen > 0.5 ? '#101217' : 'linear-gradient(180deg, #6f7787, #3b414d)', border: `5px solid ${S.on('35.6s') ? C.text : '#8d95a6'}`, boxShadow: S.on('35.6s') ? `0 0 26px ${rgba(C.text, 0.5)}` : undefined}} />
          {doorOpen > 0.5 ? <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(40, M.ok, 700)}}>(2, T, T)</div> : (
            [0, 1, 2].map(k => <svg key={k} width={40} height={60} style={{position: 'absolute', left: 60 + k * 130, top: 70, transform: `rotate(${(leave ? 0 : turn) * 90}deg)`}}><circle cx={20} cy={18} r={14} fill="#0b0c10" /><path d="M12,24 L28,24 L24,56 L16,56 Z" fill="#0b0c10" /></svg>)
          )}
        </div>
      ) : null}
      {/* the cards */}
      {[0, 1, 2].map(i => {
        if (!S.on('1.1s', i * 14)) return null;
        const [x, y] = pos(i);
        const inDoor = !leave && back >= 1;
        if (inDoor && doorOpen > 0.5) return null;
        if (i === 0 && toBox >= 1 && !(back > 0 && !leave)) return <MiniKey key={i} x={866} y={622} t={`counter: ${cnt}`} />;
        if (i === 1 && flipA > 0 && flipA < 1) return <FlipCard key={i} x={x} y={y} name="inc_a" a="false" b="true" p={flipA} />;
        if (i === 2 && flipB > 0 && flipB < 1) return <FlipCard key={i} x={x} y={y} name="inc_b" a="false" b="true" p={flipB} />;
        return <KeyCard key={i} x={x} y={y} w={300} name={['counter', 'inc_a', 'inc_b'][i]} holds={vals[i]} sc={inDoor ? 0.6 : 1} />;
      })}
      <Illus x={1600} y={250} at="1.1s" />
      {/* code */}
      <CodeCard x={100} y={790} w={900} s={22} at="s1" gut lines={AWG.map((t, i) => ({t, m: i === 0 || i === 5 ? 'e' : 'p'}))} />
      {S.on('30.5s') && !leave ? <><Tx x={1100} y={820} s={30} mn w={700}>assert(x == 2);</Tx><Mark x={1420} y={812} kind="ok" at="30.5s" s={44} /></> : null}
      {leave ? <Tx x={1100} y={820} s={30} mn w={700}>assert(x == 2);</Tx> : null}
      <Msg x={1100} y={880} at="33.3s" t="assertion failed" />
      <In at="35.6s" x={1100} y={950} w={720}><Tx x={0} y={0} s={28} w={700} c={GOLD} width={720}>The tokens carry the fact.</Tx></In>
    </>
  );
};
