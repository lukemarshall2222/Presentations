// Scenes for section 7: pop_front (S7-1, S7-2, S7-3)
import React from 'react';
import {shatter} from '@remotion/effects/shatter';
import {C, FONT, MONO, rgba, useS, In, H, Chip, Ring} from '../kit';
import {CodeCard, Mark} from '../creusot';
import {Fx, Illus} from '../fx';
import {Hall, HG, doorCX, doorX, stdRooms, stdPosts, stdCards, KeyCard, Rules, Strip, QCard, Cap, Room, RackCard, txt, lerp, clamp01, bell, PLATES, PAPER} from '../motifs';

export const F22: React.FC = () => {
  const S = useS();
  const flip = S.ease('s2', 20);
  const hang = S.sp('4.56s');
  const HX = 1440, HY = 250;
  const lift = S.ease('14.56s', 16);
  return (
    <>
      <H color={C.violet}>pop_front: the contract</H>
      <CodeCard x={50} y={250} w={1290} s={24} gut lines={[
        {t: '#[ensures(match result {', m: 'k'},
        {t: '    None => (*self)@ == Seq::empty() && (^self)@ == Seq::empty(),', m: 'k'},
        {t: '    Some(x) => (*self)@.len() > 0 && x == (*self)@[0] && (^self)@ == (*self)@.tail()', m: 'k'},
        {t: '})]', m: 'k'},
      ]} hl={[{at: 's1', a: 2, b: 2, c: C.violet, until: 's2'}, {at: 's2', a: 3, b: 3, c: C.violet}]} />
      <div style={{position: 'absolute', left: 50, top: 428, ...txt(30, 600, C.dim)}}>returns <span style={{fontFamily: MONO, color: C.blue}}>Option&lt;T&gt;</span>: the list might be empty</div>
      {/* the hook and the door hanger */}
      <div style={{position: 'absolute', left: HX + 120, top: HY - 30, width: 40, height: 30, borderRadius: '0 0 20px 20px', border: `5px solid ${C.slate}`, borderTop: 'none'}} />
      {S.on('4.56s') ? (
        <div style={{position: 'absolute', left: HX, top: HY - 80 * (1 - hang), width: 280, height: 420, perspective: 1200, opacity: Math.min(1, hang * 1.5)}}>
          <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${flip * 180}deg)`}}>
            {[0, 1].map(side => (
              <div key={side} style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: side ? 'rotateY(180deg)' : undefined, borderRadius: 24, background: side ? '#2d3a33' : '#33303a', border: `4px solid ${side ? C.green : C.violet}`, boxSizing: 'border-box'}}>
                <div style={{position: 'absolute', left: 140 - 34, top: 28, width: 68, height: 68, borderRadius: 34, background: C.bg, border: `3px solid ${C.slate}`}} />
                <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', ...txt(28, 700, C.dim, true)}}>result</div>
                <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...txt(side ? 52 : 60, 800, side ? C.green : C.violet, true)}}>{side ? 'Some(x)' : 'None'}</div>
                {S.on('s1') ? <div style={{position: 'absolute', left: 20, right: 20, top: 300, textAlign: 'center', ...txt(24, 600, C.dim), whiteSpace: 'normal'}}>{side ? 'it had a head' : 'it was empty'}</div> : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
      <Illus x={HX} y={690} t="illustration" />
      {/* None: empty before and after */}
      <div style={{opacity: 1 - S.lin('s2', 10)}}>
        {S.on('8.56s') ? <Strip x={360} y={560} vals={[]} cell={84} label="(*self)@" op={S.lin('8.56s', 10)} /> : null}
        {S.on('10.16s') ? <Strip x={360} y={680} vals={[]} cell={84} label="(^self)@" op={S.lin('10.16s', 10)} /> : null}
      </div>
      {/* Some(x): the head and the tail */}
      {S.on('s2') ? (
        <div style={{opacity: S.lin('s2', 10, 8)}}>
          <Strip x={360} y={600} vals={['', '1', '4']} cell={90} label="(*self)@" />
          <div style={{position: 'absolute', left: 360, top: 600 - 100 * lift, width: 90, height: 90, boxSizing: 'border-box', border: `3px solid ${lift > 0.5 ? C.gold : C.violet}`, borderRadius: lift > 0.5 ? 10 : '10px 0 0 10px', background: rgba(C.violet, 0.2), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.text, true)}}>3</div>
          {S.on('14.56s') ? <div style={{position: 'absolute', left: 470, top: 516, opacity: lift, ...txt(32, 700, C.gold, true)}}>x</div> : null}
          {S.on('16.64s') ? <div style={{position: 'absolute', left: 660, top: 624, opacity: S.lin('16.64s', 10), ...txt(30, 700, C.violet, true)}}>(*self)@.tail() = [1, 4]</div> : null}
          {S.on('16.64s') ? <div style={{position: 'absolute', left: 660, top: 670, opacity: S.lin('16.64s', 10, 6), ...txt(26, 600, C.dim), fontStyle: 'italic'}}>the old sequence without its head</div> : null}
        </div>
      ) : null}
      {S.on('19.68s') ? <div style={{position: 'absolute', left: 120, top: 830, opacity: S.lin('19.68s', 10)}}><Chip color={C.violet} size={30}>logic: <span style={{fontFamily: MONO}}>tail</span></Chip></div> : null}
      {S.on('22.00s') ? (
        <div style={{position: 'absolute', left: 460, top: 830, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('22.00s', 10)}}>
          <div style={{position: 'relative'}}><Chip mono color={C.teal} size={30}>pop_front</Chip><div style={{position: 'absolute', left: -4, right: -4, top: '50%', height: 4, background: C.red}} /></div>
          <span style={{...txt(28, 600, C.dim), fontStyle: 'italic'}}>ghost: not in a contract</span>
        </div>
      ) : null}
    </>
  );
};

export const F23: React.FC = () => {
  const S = useS();
  const pos = {x: 1090, y: 300, k: 0.68};
  const pt = (lx: number, ly: number) => [pos.x + lx * pos.k, pos.y + ly * pos.k];
  const s = 22, lh = s * 1.45, CX = 40, CY = 220;
  const ly = (l: number) => CY + 2 + s * 0.5 + (l - 1) * lh;
  const pop = S.ease('4.24s', 18);
  // rack: card 0 slides out of the front, the others move up a slot
  const cards: RackCard[] = stdCards().map((c, i) => i === 0 ? {...c, op: 1 - pop, dx: -200 * pop, tether: 1 - pop} : {...c, slot: i - pop});
  const freed = S.ease('25.76s', 18);
  const open = S.ease('23.36s', 12);
  const rooms: Room[] = stdRooms().map((r, i) => i === 0 ? {...r, open, val: S.on('23.36s') ? undefined : '3', grey: freed, op: 1 - 0.85 * freed} : r);
  const rulesO = S.lin('9.0s', 10) * (1 - S.lin('s2', 10));
  // the call row
  const RX = 60, RYr = 700;
  const plateP = S.ease('17.16s', 18), cardP = S.ease('17.68s', 18);
  const [pX, pY] = pt(doorCX(0) - 72, HG.FY - HG.DH - 60);
  const plateX = lerp(pX, RX + 300, plateP), plateY = lerp(pY, RYr + 34, plateP);
  const cSrc = pt(doorCX(0) - HG.CW / 2 - 250, HG.RY);
  const cardX = lerp(cSrc[0], RX + 520, cardP), cardY = lerp(cSrc[1], RYr + 2, cardP);
  const tS = S.at('21.52s');
  const shT = (S.f - tS) / 30;
  const shatterOn = S.f >= tS && shT <= 1.6;
  const cardGone = shT > 1.6;
  const val = S.ease('23.36s', 26);
  const [vx0, vy0] = pt(doorCX(0) - 36, HG.FY - HG.DH + 56);
  const vx = lerp(vx0, CX + 300, val), vy = lerp(vy0, ly(11) - 10, val);
  return (
    <>
      <H color={C.blue}>pop_front: the body</H>
      <CodeCard x={CX} y={CY} w={1030} s={s} gut lines={[
        {t: 'pub fn pop_front(&mut self) -> Option<T> {', m: 'c'},
        {t: '    if self.first.is_null() {', m: 'c'},
        {t: '        return None;', m: 'c'},
        {t: '    }', m: 'c'},
        {t: '    let own = ghost! { self.seq.pop_front().unwrap() };', m: 'h'},
        {t: '    let link = unsafe { *Perm::to_box(self.first as *mut Link<T>, own) };', m: 'c'},
        {t: '    self.first = link.next;', m: 'c'},
        {t: '    if self.first.is_null() {', m: 'c'},
        {t: '        self.last = std::ptr::null_mut();', m: 'c'},
        {t: '    }', m: 'c'},
        {t: '    Some(link.value)', m: 'c'},
        {t: '}', m: 'c'},
      ]} hl={[{at: '4.24s', a: 5, b: 5, c: C.teal, until: 's2'}, {at: 's2', a: 6, b: 6, until: '23.36s'}, {at: '23.36s', a: 11, b: 11, c: C.green}]}
        marks={[{at: '14.96s', line: 6, a: 25, b: 37, c: C.gold}]} />
      {S.on('11.64s') ? <Mark x={CX + 2 + s * 1.1 + 56 * s * 0.6 + 8} y={ly(5) - 4} s={38} kind="ok" at="11.64s" /> : null}
      {S.on('13.36s') && !S.on('14.96s') ? <div style={{position: 'absolute', left: CX + 2 + s * 1.1 + 25 * s * 0.6, top: ly(6) - 34, opacity: 0.6 * S.lin('13.36s', 8), ...txt(24, 600, C.dim, true), textDecoration: 'line-through'}}>Box::from_raw</div> : null}
      <Hall pos={pos} rooms={rooms} posts={stdPosts({lit: S.on('8.12s') && !S.on('s2') ? 1 : 0})} rack={1} cards={cards} />
      {freed > 0.5 ? <div style={{position: 'absolute', left: pt(doorX(0), 0)[0] - 10, top: pt(0, HG.FY + 16)[1], opacity: (freed - 0.5) * 2, ...txt(26, 600, C.slate), fontStyle: 'italic'}}>freed</div> : null}
      {S.on('29.76s') ? <div style={{position: 'absolute', left: pos.x, top: 840, width: 780, opacity: S.lin('29.76s', 10), ...txt(28, 600, C.text), whiteSpace: 'normal'}}>no card anywhere names <span style={{fontFamily: MONO, color: C.slate}}>#212</span>: nothing can use it again</div> : null}
      <Illus x={1600} y={140} t="illustration" />
      {/* the popped card, held */}
      {S.on('4.24s') && !S.on('17.68s') ? <KeyCard x={cSrc[0]} y={cSrc[1]} w={HG.CW * pos.k} h={HG.CH * pos.k} c={{op: pop}} /> : null}
      {S.on('4.24s') && !S.on('17.68s') ? <div style={{position: 'absolute', left: cSrc[0] - 10, top: cSrc[1] + 86, opacity: pop, ...txt(26, 700, C.teal, true)}}>own</div> : null}
      {/* the house rules: not the empty case */}
      {rulesO > 0 ? <Rules x={60} y={650} w={700} s={24} op={rulesO} dim={S.on('10.00s') ? [1] : []} lit={[0, 1]} /> : null}
      {/* s2: the call row */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: RX, top: RYr, opacity: S.lin('s2', 10), ...txt(32, 700, C.gold, true)}}>
          <span>Perm::to_box(</span>
          <span style={{position: 'absolute', left: 460, top: 0}}>,</span>
          <span style={{position: 'absolute', left: 760, top: 0}}>)</span>
        </div>
      ) : null}
      {S.on('17.16s') ? <div style={{position: 'absolute', left: plateX, top: plateY, width: 144 * lerp(pos.k, 1, plateP), height: 50 * lerp(pos.k, 1, plateP), borderRadius: 10, background: rgba(C.blue, 0.2), border: `2.5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(lerp(23, 34, plateP), 700, cardGone ? C.slate : C.text, true)}}>#212</div> : null}
      {S.on('20.80s') && !cardGone ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <line x1={RX + 444} y1={RYr + 58} x2={lerp(RX + 444, RX + 660, S.ease('20.80s', 10))} y2={RYr + 24} stroke={C.gold} strokeWidth={3} opacity={1 - clamp01(shT * 3)} />
        </svg>
      ) : null}
      {S.on('17.68s') && !cardGone ? (
        <Fx x={cardX - 140} y={cardY - 40} w={500} h={340} effects={shatterOn ? [shatter({time: Math.max(0, shT), pattern: 'glass', repetitions: 9, gravity: 4, strength: 4, seed: 7})] : []}>
          <KeyCard x={140} y={40} w={lerp(HG.CW * pos.k, HG.CW, cardP)} h={lerp(HG.CH * pos.k, HG.CH, cardP)} c={{ward: cardP > 0.5 ? '#212' : undefined, fill: 0.25}} />
        </Fx>
      ) : null}
      {S.on('21.52s') ? <div style={{position: 'absolute', left: RX + 800, top: RYr + 4, opacity: S.lin('21.52s', 10), ...txt(30, 700, C.red)}}>consumed</div> : null}
      {/* the value carried out */}
      {S.on('23.36s') ? <div style={{position: 'absolute', left: vx, top: vy, width: 60, height: 54, borderRadius: 8, background: PAPER, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, '#23262d', true), boxShadow: '0 4px 10px rgba(0,0,0,0.5)'}}>3</div> : null}
    </>
  );
};

export const F24: React.FC = () => {
  const S = useS();
  const pos = {x: 1000, y: 380, k: 0.95};
  const without = S.ease('18.97s', 14);
  const lot = S.ease('21.12s', 14);
  const r1 = S.ease('2.36s', 10);
  const r2 = S.ease('4.88s', 10) * (1 - S.ease('18.97s', 12));
  const rooms: Room[] = [{plate: '#212', val: '3', sign: null, dashed: lot > 0.5, op: 1 - 0.5 * lot, grey: lot}];
  const fail = S.on('23.96s');
  return (
    <>
      <QCard at={0} w={1340}>If <span style={{fontFamily: MONO, color: C.blue}}>first</span> is now null, <span style={{fontFamily: MONO, color: C.blue}}>last</span> is set to null as well. Why does the proof need that line?</QCard>
      <div style={{opacity: 1 - 0.65 * without}}>
        <CodeCard x={100} y={340} w={780} s={30} gut lines={[
          {t: 'if self.first.is_null() {', m: 'c'}, {t: '    self.last = std::ptr::null_mut();', m: 'c'}, {t: '}', m: 'c'},
        ]} hl={[{at: 0, a: 1, b: 3}]} />
      </div>
      {S.on('7.60s') ? <div style={{position: 'absolute', left: 900, top: 360, transform: `scale(${S.ease('7.60s', 10)})`, ...txt(90, 900, C.gold)}}>?</div> : null}
      <Hall pos={pos} rooms={rooms} posts={stdPosts({retract: r1, tx: null}, {retract: r2, tx: doorCX(0)})} wallX={doorCX(1) - 17} floorW={doorCX(1) + 20} rack={1} slots={1}
        cards={[{slot: 0, ward: '#212', door: 0, tether: 1, op: 1 - S.ease('13.80s', 12)}]} />
      {lot > 0.5 ? <div style={{position: 'absolute', left: pos.x + (doorX(0) + 6) * pos.k, top: pos.y + (HG.FY - HG.DH + 80) * pos.k, opacity: S.lin('22.20s', 10), ...txt(32, 800, C.red), fontStyle: 'italic'}}>freed</div> : null}
      <Illus x={pos.x} y={940} t="illustration" />
      <Ring x={1760} y={160} />
      {/* s1: the empty case */}
      {S.on('16.88s') ? (
        <CodeCard x={100} y={620} w={780} s={28} gut at="16.88s" lines={[
          {t: '(*self.seq == Seq::empty() &&', m: 'k'},
          {t: ' self.first.is_null_logic() &&', m: 'k', c: C.gold},
          {t: ' self.last.is_null_logic())', m: 'k', c: fail ? C.red : C.gold},
        ]} />
      ) : null}
      {S.on('16.88s') ? <div style={{position: 'absolute', left: 100, top: 570, opacity: S.lin('16.88s', 10), ...txt(28, 700, C.violet)}}>the invariant's empty case</div> : null}
      {S.on('13.80s') ? <div style={{position: 'absolute', left: pos.x, top: pos.y + 660 * pos.k - 10, opacity: S.lin('13.80s', 10), ...txt(28, 600, C.dim), fontStyle: 'italic'}}>the list just became empty</div> : null}
      {fail ? <div style={{position: 'absolute', left: 100, top: 800, opacity: S.lin('23.96s', 10), ...txt(32, 700, C.red)}}>without the line, the invariant fails at the end</div> : null}
    </>
  );
};
