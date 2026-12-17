// Scenes for section 8: push_front (S8-1, S8-2)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Chip, Ring} from '../kit';
import {CodeCard} from '../creusot';
import {Illus} from '../fx';
import {Hall, HG, doorCX, doorX, stdPosts, KeyCard, Rules, Strip, QCard, Room, RackCard, Post, txt, lerp, clamp01, bell, PLATES, VALS} from '../motifs';

/** The list after push_front's allocation: a new room #407 at the head, the old rooms one door along. */
const frontRooms = (slide: number, newOp: number, sign: string | null, extra: Partial<Room>[] = []): Room[] => [
  {plate: '#407', val: 'v', sign, op: newOp, x: doorX(0), ...(extra[0] || {})},
  ...PLATES.map((p, i) => ({plate: p, val: VALS[i], sign: i < 2 ? PLATES[i + 1] : 'null', x: doorX(i) + HG.G * slide, ...(extra[i + 1] || {})})),
];

export const F25: React.FC = () => {
  const S = useS();
  const pos = {x: 300, y: 545, k: 0.72};
  const slide = S.ease('7.80s', 22);
  const newOp = S.ease('7.80s', 14, 14);
  const repoint = S.ease('15.52s', 16);
  const rooms = frontRooms(slide, newOp, S.on('9.76s') ? '#212' : null, [{signLit: S.on('9.76s') && !S.on('11.12s') ? 1 : 0}]);
  const posts: Post[] = [
    ...stdPosts({tx: lerp(doorCX(0) + HG.G * slide, doorCX(0), repoint), lit: S.on('15.52s') && !S.on('17.44s') ? 1 : 0}, {tx: doorCX(2) + HG.G * slide}),
    {label: 'last', px: 118, by: 345, tx: doorCX(0), dashed: true, op: S.lin('17.44s', 10), draw: S.ease('17.44s', 16)},
  ];
  const fileP = S.ease('22.16s', 16), move = S.ease('20.48s', 18);
  const cards: RackCard[] = [
    ...PLATES.map((p, i) => ({slot: i, ward: p, door: i + 1, tether: 0})),
  ];
  const slotX = (i: number) => doorCX(0) + i * HG.G;
  return (
    <>
      <H color={C.blue}>push_front: same recipe</H>
      <CodeCard x={60} y={226} w={1040} s={22} gut lines={[
        {t: '#[ensures((^self)@ == (*self)@.cons(value))]', m: 'k'},
        {t: 'pub fn push_front(&mut self, value: T) {', m: 'c'},
        {t: '    let (link_ptr, link_own) = Perm::new(Link { value, next: self.first });', m: 'c'},
        {t: '    self.first = link_ptr;', m: 'c'},
        {t: '    if self.last.is_null() {', m: 'c'},
        {t: '        self.last = link_ptr;', m: 'c'},
        {t: '    }', m: 'c'},
        {t: '    ghost! { self.seq.push_front(link_own.into_inner()) };', m: 'h'},
        {t: '}', m: 'c'},
      ]} hl={[{at: 's1', a: 1, b: 1, c: C.violet, until: 's2'}, {at: 's2', a: 3, b: 3, until: '15.52s'}, {at: '15.52s', a: 4, b: 7, until: '20.48s'}, {at: '20.48s', a: 8, b: 8, c: C.teal}]}
        marks={[{at: '6.16s', line: 1, a: 30, b: 42, c: C.violet}, {at: '11.12s', line: 3, a: 31, b: 40, c: C.gold}]} />
      {S.on('4.08s') ? (
        <div style={{position: 'absolute', left: 1250, top: 250, opacity: S.lin('4.08s', 10)}}>
          <Strip x={110 * S.ease('5.04s', 12)} y={0} vals={['3', '1', '4']} cell={84} s={34} />
          {S.on('5.04s') ? <div style={{position: 'absolute', left: 0, top: -100 * (1 - S.ease('5.04s', 12)), width: 113, height: 84, boxSizing: 'border-box', border: `3px solid ${C.violet}`, borderRadius: '10px 0 0 10px', background: rgba(C.violet, 0.3), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 700, C.text, true)}}>value</div> : null}
          <div style={{position: 'absolute', left: 0, top: 100, opacity: S.lin('5.04s', 10), ...txt(26, 600, C.dim), fontStyle: 'italic'}}>value at the front: <span style={{fontFamily: MONO, color: C.violet, fontStyle: 'normal'}}>cons</span></div>
        </div>
      ) : null}
      {S.on('13.04s') ? <div style={{position: 'absolute', left: 1130, top: 440, opacity: S.lin('13.04s', 10)}}><Chip mono color={C.gold} size={26}>Perm::new(…) = Perm::from_box(Box::new(…))</Chip></div> : null}
      <Hall pos={pos} rooms={rooms} posts={posts} wallX={doorCX(3) + HG.G * slide - 17} floorW={doorCX(4) + 20} rack={1} slots={3 + clamp01(move * 2)} slotX={(i) => i < 3 ? slotX(i + slide) : slotX(0)} cards={cards}
        slotLabels={[0, 1, 2, 3].map(i => i < 3 ? `seq[${fileP > 0.5 ? i + 1 : i}]` : 'seq[0]')}>
        {S.on('17.44s') ? <div style={{position: 'absolute', left: -20, top: 400, opacity: S.lin('17.44s', 10, 6), ...txt(30, 600, C.dim), fontStyle: 'italic'}}>if the list was empty</div> : null}
        {S.on('20.48s') ? <KeyCard x={lerp(doorCX(0) - HG.CW / 2 + 40, slotX(0) - HG.CW / 2, fileP)} y={lerp(HG.FY - 140, HG.RY, fileP) + (1 - move) * 0} c={{ward: '#407', op: move}} /> : null}
      </Hall>
      <Illus x={1600} y={140} t="illustration" />
    </>
  );
};

export const F26: React.FC = () => {
  const S = useS();
  const pos = {x: 140, y: 470, k: 0.68};
  const slotX = (i: number) => doorCX(0) + i * HG.G;
  const signLit = S.on('25.86s') && !S.on('26.74s') ? 1 : 0;
  const rooms = frontRooms(1, 1, S.on('2.96s') ? '#212' : null, [{signLit: (S.on('2.96s') && !S.on('5.20s')) || signLit ? 1 : 0}, {plateLit: (S.on('26.74s') && !S.on('28.50s')) || (S.on('14.14s') && !S.on('15.89s')) ? 1 : 0, glow: S.on('14.14s') && !S.on('15.89s') ? C.gold : undefined, glowA: 0.6}]);
  const roll = S.ease('31.26s', 14);
  const cardLit = S.on('21.62s') && !S.on('24.10s') ? 1 : S.on('28.50s') && !S.on('31.26s') ? 1 : 0;
  const cards: RackCard[] = PLATES.map((p, i) => ({slot: i, ward: p, door: i + 1, tether: 1, lit: i === 0 ? cardLit : 0}));
  const labels = [1, 2, 3].map(i => (
    <span key={i} style={{display: 'inline-block', height: 36, overflow: 'hidden', verticalAlign: 'top'}}>
      <span style={{display: 'block', transform: `translateY(${-36 * roll}px)`}}><span style={{display: 'block', height: 36}}>seq[{i - 1}]</span><span style={{display: 'block', height: 36, color: C.gold}}>seq[{i}]</span></span>
    </span>
  ));
  const reach = S.ease('19.06s', 16);
  const [pxc, pyc] = [pos.x + doorCX(1) * pos.k, pos.y + (HG.FY - HG.DH - 60) * pos.k];
  return (
    <>
      <QCard at={0} w={1340}><span style={{fontFamily: MONO, color: C.blue}}>push_front</span> reads <span style={{fontFamily: MONO, color: C.blue}}>self.first</span> and stores it in the new link, but never asks <span style={{fontFamily: MONO, color: C.teal}}>seq</span> for a permission. Why is that allowed?</QCard>
      <CodeCard x={100} y={340} w={1280} s={26} gut lines={[{t: 'let (link_ptr, link_own) = Perm::new(Link { value, next: self.first });', m: 'c'}]} marks={[{at: '1.28s', line: 1, a: 59, b: 69, c: C.blue}]} />
      <Hall pos={pos} rooms={rooms} posts={stdPosts({tx: doorCX(0)}, {tx: doorCX(3)})} wallX={doorCX(4) - 17} floorW={doorCX(4) + 20} rack={1} slots={3} slotX={i => slotX(i + 1)} cards={cards}
        slotLabels={labels} slotLit={[0, 0, 0].map(() => S.on('5.20s') && !S.on('s1') ? 1 : 0)}>
        {S.on('31.26s') ? <KeyCard x={slotX(0) - HG.CW / 2} y={HG.RY} c={{ward: '#407', op: roll * 0.8}} /> : null}
      </Hall>
      {S.on('8.48s') ? <div style={{position: 'absolute', left: 1070, top: 760, transform: `scale(${S.ease('8.48s', 10)})`, ...txt(84, 900, C.gold)}}>?</div> : null}
      <Illus x={1000} y={960} t="illustration" />
      <Ring x={1760} y={160} />
      {/* s1: a room number on a message slip */}
      {reach > 0 && !S.on('24.10s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <line x1={pxc} y1={pyc - 130} x2={pxc} y2={lerp(pyc - 130, pyc - 16, reach)} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
          {reach > 0.9 ? <polygon points={`${pxc - 12},${pyc - 30} ${pxc + 12},${pyc - 30} ${pxc},${pyc - 8}`} fill={C.blue} /> : null}
        </svg>
      ) : null}
      {reach > 0 && !S.on('24.10s') ? <div style={{position: 'absolute', left: pxc + 20, top: pyc - 120, opacity: reach, ...txt(26, 700, C.blue)}}>read / write</div> : null}
      {S.on('15.89s') ? (
        <div style={{position: 'absolute', left: 1420, top: 470, opacity: 1 - S.lin('24.10s', 10)}}>
          {[0, 1, 2].map(i => {
            const p = S.ease('15.89s', 10, i * 10);
            const st = S.ease('17.78s', 14);
            return p > 0 ? (
              <div key={i} style={{position: 'absolute', left: lerp(i * 40, i * 10, st), top: lerp(i * 80, i * 14, st), width: 300, height: 120, borderRadius: 8, background: '#efe6cf', border: '2px solid #b9ab8a', opacity: p, transform: `rotate(${(i - 1) * 3}deg)`, boxShadow: '0 6px 16px rgba(0,0,0,0.4)'}}>
                <div style={{position: 'absolute', left: 14, top: 8, ...txt(22, 700, '#6b5f45'), letterSpacing: 2, textTransform: 'uppercase'}}>message</div>
                <div style={{position: 'absolute', left: 14, top: 44, ...txt(40, 700, '#2a2d35', true)}}>#212</div>
              </div>
            ) : null;
          })}
          {S.on('17.78s') ? <div style={{position: 'absolute', left: 0, top: 170, width: 420, opacity: S.lin('17.78s', 10), ...txt(28, 600, C.text), whiteSpace: 'normal'}}>copying a pointer: no key needed</div> : null}
        </div>
      ) : null}
      {S.on('21.62s') ? <div style={{position: 'absolute', left: 1420, top: 700, width: 420, opacity: S.lin('21.62s', 10) * (1 - S.lin('24.10s', 10)), ...txt(28, 600, C.teal), whiteSpace: 'normal'}}>only going through the door needs the permission</div> : null}
      {S.on('24.10s') ? <Rules x={1400} y={520} w={480} s={23} op={S.lin('24.10s', 10)} lit={[0, 0, 0, 1]} /> : null}
    </>
  );
};
