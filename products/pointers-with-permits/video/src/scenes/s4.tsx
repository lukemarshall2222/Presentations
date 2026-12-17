// Scenes for section 4: The type invariant (S4-1, S4-2, S4-3)
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {C, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {CodeCard, CHL} from '../creusot';
import {Fx, Illus} from '../fx';
import {Hall, HG, doorCX, doorX, stdRooms, stdPosts, stdCards, KeyCard, Rules, Ring2, Cap, txt, lerp, clamp01, bell, PLATES, RackCard} from '../motifs';

export const INV_TOP = [
  'impl<T> Invariant for List<T> {',
  '  #[logic(inline)]',
  '  fn invariant(self) -> bool {',
  '    pearlite! {',
  '      (*self.seq == Seq::empty() &&',
  '       self.first.is_null_logic() &&',
  '       self.last.is_null_logic())',
  '      ||',
];
export const INV_BOT = [
  '      (self.seq.len() > 0 &&',
  '       self.first == *self.seq[0].ward() &&',
  '       self.last  == *self.seq[self.seq.len() - 1].ward() &&',
  '       (forall<i> 0 <= i && i < self.seq.len() - 1 ==>',
  '           self.seq[i].val().next == *self.seq[i+1].ward()) &&',
  '       self.seq[self.seq.len() - 1].val().next.is_null_logic())',
  '    }',
  '  }',
  '}',
];
const IS = 22, ILH = IS * 1.45;
export const IX = 40, IY = 214, IW = 905;
const topH = INV_TOP.length * ILH + IS + 4;
/** The invariant in two cards (top: the empty case and `||`; bottom: the non-empty case). */
const Inv: React.FC<{part?: number; hlT?: CHL[]; hlB?: CHL[]; dimT?: number; dimB?: number}> = ({part = 0, hlT = [], hlB = [], dimT = 0, dimB = 0}) => (
  <>
    <div style={{opacity: 1 - 0.55 * dimT}}>
      <CodeCard x={IX} y={IY} w={IW} s={IS} gut lines={INV_TOP.map((t, i) => ({t, m: i === 1 || i === 2 ? 'k' : 'k'}))} hl={hlT} />
    </div>
    <div style={{opacity: 1 - 0.55 * dimB}}>
      <CodeCard x={IX} y={IY + topH + 8 + 16 * part} w={IW} s={IS} gut lines={INV_BOT.map(t => ({t, m: 'k' as const}))} hl={hlB} />
    </div>
  </>
);
const colX = (c: number) => IX + 2 + IS * 1.1 + c * IS * 0.6;
const botY = (l: number, part = 1) => IY + topH + 8 + 16 * part + 2 + IS * 0.5 + (l - 1) * ILH;
const topY = (l: number) => IY + 2 + IS * 0.5 + (l - 1) * ILH;

export const F10: React.FC = () => {
  const S = useS();
  const pos = {x: 830, y: 224, k: 0.8};
  const sw = S.ease('3.20s', 20) * (1 - S.ease('9.36s', 20));
  const slack = S.on('34.48s') && S.f < S.at('37.16s') + 18;
  const cards: RackCard[] = stdCards().map((c, i) => ({
    ...c, slot: i === 0 ? lerp(0, 2, sw) : i === 2 ? lerp(2, 0, sw) : 1,
    lit: i === 2 && S.on('4.80s') && !S.on('9.36s') ? 1 : 0,
    door: slack ? (i === 1 ? 2 : i === 2 ? 1 : i) : i,
  }));
  const posts = stdPosts({lit: S.on('4.80s') && !S.on('9.36s') ? 1 : 0});
  const cardOut = S.lin('16.32s', 12);
  const glow = S.on('26.68s') ? C.green : S.on('22.64s') ? C.gold : undefined;
  const TL = {x: 280, y: 900, w: 1360};
  const tl = S.ease('s2', 18);
  return (
    <>
      <H color={C.violet}>A type invariant</H>
      <Hall pos={pos} rooms={stdRooms()} posts={posts} rack={1} cards={cards}>
        {S.on('6.56s') && !S.on('9.36s') ? <div style={{position: 'absolute', left: 140, top: 300, transform: `scale(${S.sp('6.56s')})`, ...txt(84, 900, C.red)}}>?</div> : null}
      </Hall>
      <Illus x={1600} y={140} t="illustration" />
      {S.on('3.20s') && !S.on('9.36s') ? <div style={{position: 'absolute', left: 100, top: 300, width: 640, opacity: S.lin('3.20s', 10) * (1 - S.lin('9.36s', 8)), ...txt(34, 600, C.text), whiteSpace: 'normal'}}>swap two permits, and nothing in the types objects</div> : null}
      {/* s1: the impl card, then the house rules */}
      <div style={{opacity: 1 - cardOut}}>
        <CodeCard x={80} y={300} w={700} s={26} gut at="s1" lines={[
          {t: 'impl<T> Invariant for List<T> {', m: 'k'}, {t: '    fn invariant(self) -> bool { … }', m: 'k'}, {t: '}', m: 'k'},
        ]} />
      </div>
      {S.on('16.32s') ? <Rules x={80} y={lerp(300, 290, cardOut)} w={690} op={cardOut} glow={glow} glowA={glow ? 1 : 0} /> : null}
      {S.on('16.32s') ? <div style={{position: 'absolute', left: 80, top: 690, width: 690, opacity: S.lin('16.32s', 12, 8), ...txt(28, 500, C.dim), fontStyle: 'italic', whiteSpace: 'normal'}}>what every well-formed list looks like</div> : null}
      {/* s2: the stay, audited at each end */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: tl}}>
          <div style={{position: 'absolute', left: TL.x, top: TL.y, width: TL.w * tl, height: 6, borderRadius: 3, background: C.line}} />
          <div style={{position: 'absolute', left: TL.x + TL.w / 2 - 150, top: TL.y + 18, width: 300, textAlign: 'center', ...txt(28, 600, C.dim)}}>inside the method</div>
          {/* entry */}
          <div style={{position: 'absolute', left: TL.x - 12, top: TL.y - 30, width: 24, height: 66, borderRadius: 6, background: S.on('22.64s') ? C.gold : C.line}} />
          {S.on('22.64s') ? <div style={{position: 'absolute', left: TL.x - 160, top: TL.y + 44, opacity: S.lin('22.64s', 10), ...txt(30, 700, C.gold)}}>assumed on entry</div> : null}
          {/* exit */}
          <div style={{position: 'absolute', left: TL.x + TL.w - 12, top: TL.y - 30, width: 24, height: 66, borderRadius: 6, background: S.on('26.68s') ? C.green : C.line}} />
          {S.on('26.68s') ? <div style={{position: 'absolute', left: TL.x + TL.w - 140, top: TL.y + 44, opacity: S.lin('26.68s', 10), ...txt(30, 700, C.green)}}>proved on exit</div> : null}
          {S.on('28.48s') ? <div style={{position: 'absolute', left: TL.x - 40, top: TL.y - 82, opacity: S.lin('28.48s', 10), ...txt(32, 700, C.violet, true)}}>*self</div> : null}
          {S.on('28.48s') ? <div style={{position: 'absolute', left: TL.x + TL.w - 40, top: TL.y - 82, opacity: S.lin('28.48s', 10, 6), ...txt(32, 700, C.violet, true)}}>^self</div> : null}
          {S.on('34.48s') ? (
            <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
              <path d={`M${TL.x + 420},${TL.y + 3} Q${TL.x + 560},${TL.y - 60} ${TL.x + 680},${TL.y + 3} T${TL.x + 940},${TL.y + 3}`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="10 8" opacity={S.lin('34.48s', 10)} />
            </svg>
          ) : null}
          {S.on('37.16s') ? <div style={{position: 'absolute', left: TL.x + 470, top: TL.y - 104, opacity: S.lin('37.16s', 8), ...txt(30, 700, C.red), fontStyle: 'italic'}}>may be broken here</div> : null}
        </div>
      ) : null}
    </>
  );
};

export const F11: React.FC = () => {
  const S = useS();
  const pos = {x: 965, y: 300, k: 0.76};
  const part = S.ease('3.84s', 14);
  const out = (i: number) => 1 - S.ease('5.84s', 8, i * 6);
  const back = (i: number) => S.ease('20.40s', 8, i * 6);
  const light = (i: number) => clamp01(out(i) + back(i));
  const cardsOut = S.ease('7.24s', 12) * (1 - S.ease('20.40s', 14, 12));
  const r1 = S.ease('9.44s', 10) * (1 - S.ease('20.40s', 10, 4)), r2 = S.ease('10.12s', 10) * (1 - S.ease('20.40s', 10, 4));
  const rooms = stdRooms().map((r, i) => ({...r, light: light(i)}));
  const cards = stdCards({op: 1 - cardsOut, tether: 1});
  const chipUp = S.ease('15.56s', 20);
  return (
    <>
      <H color={C.violet}>The empty case</H>
      <Inv part={part}
        hlT={[{at: '3.84s', a: 8, b: 8, c: C.violet, until: '7.24s'}, {at: '7.24s', a: 5, b: 5, c: C.gold, until: '9.44s'}, {at: '9.44s', a: 6, b: 6, c: C.gold, until: '10.12s'}, {at: '10.12s', a: 7, b: 7, c: C.gold, until: 's2'}]}
        dimT={S.lin('s2', 10)} dimB={S.on('s2') ? 0 : 0.3} />
      {S.on('2.24s') ? <div style={{position: 'absolute', left: IX + 30, top: IY + topH + 2 + 8 * part, width: (IW - 60) * S.ease('2.24s', 14), height: 3, background: C.violet}} /> : null}
      {/* the bracket round the second half */}
      {S.on('17.36s') ? <div style={{position: 'absolute', left: IX - 18, top: botY(1) - 4, width: 14, height: 6 * ILH + 8, borderLeft: `5px solid ${C.gold}`, borderTop: `5px solid ${C.gold}`, borderBottom: `5px solid ${C.gold}`, opacity: S.lin('17.36s', 10)}} /> : null}
      <Hall pos={pos} rooms={rooms} posts={stdPosts({retract: r1}, {retract: r2})} rack={1} cards={cards} />
      <Illus x={1600} y={140} t="illustration" />
      {/* is_null vs is_null_logic */}
      {S.on('11.92s') ? (
        <div style={{position: 'absolute', left: 1000, top: 880, display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin('11.92s', 10)}}>
          <Chip mono color={C.blue} size={30}>is_null()</Chip><span style={{...txt(28, 600, C.dim), fontStyle: 'italic'}}>run time</span>
        </div>
      ) : null}
      {S.on('12.48s') ? (
        <div style={{position: 'absolute', left: lerp(1420, IX + 520, chipUp), top: lerp(880, topY(6) + 4, chipUp), opacity: S.lin('12.48s', 10), display: 'flex', alignItems: 'center', gap: 12}}>
          <Chip mono color={C.violet} size={lerp(30, 24, chipUp)}>is_null_logic()</Chip>
          <span style={{...txt(lerp(28, 24, chipUp), 600, C.violet), fontStyle: 'italic'}}>for specs</span>
        </div>
      ) : null}
    </>
  );
};

export const F12: React.FC = () => {
  const S = useS();
  const RYF = 600;
  const pos = {x: 965, y: 230, k: 0.73};
  const lift = S.ease('18.72s', 16) * (1 - S.ease('30.88s', 16));
  const shiftP = S.ease('24.80s', 18);
  const shift = shiftP * HG.G * (1 - S.ease('30.88s', 16));
  const fxOn = S.on('24.80s') && S.f < S.at('24.80s') + 20;
  const nextLit = S.on('19.76s');
  const pulse = (k: string) => S.on(k) ? bell((S.f - S.at(k)) / 18) : 0;
  const rooms = stdRooms().map(r => ({...r, signLit: pulse('34.08s'), glow: pulse('35.24s') > 0.02 ? C.gold : undefined, glowA: pulse('35.24s')}));
  const slotLit = [0, 1, 2].map(() => pulse('36.16s'));
  const cards = stdCards({tether: 1}).map((c, i) => ({...c, lit: (i === 0 && S.on('5.40s') && !S.on('s2')) || (i === 2 && S.on('13.44s') && !S.on('s3')) ? 1 : 0}));
  const posts = stdPosts({lit: S.on('5.40s') && !S.on('s2') ? 1 : 0}, {lit: S.on('13.44s') && !S.on('s3') ? 1 : 0});
  const thread = (k: string, out: string, px: number, py: number, slot: number) => {
    const p = S.ease(k, 16) * (1 - S.lin(out, 10));
    if (p <= 0) return null;
    const x2 = doorCX(slot), y2 = RYF + 4;
    return <path d={`M${px},${py} Q${px - 20},${(py + y2) / 2 + 60} ${lerp(px, x2, p)},${lerp(py, y2, p)}`} fill="none" stroke={C.blue} strokeWidth={5} strokeDasharray="12 8" />;
  };
  const allLit = S.on('30.88s');
  const hlB: CHL[] = allLit ? [{at: '30.88s', a: 2, b: 6, c: C.gold}] : [
    {at: 's1', a: 2, b: 2}, {at: 's2', a: 3, b: 3}, {at: 's3', a: 4, b: 5}, {at: 's4', a: 6, b: 6},
  ];
  const copyRow = (
    <div style={{position: 'relative', width: 4 * HG.G, height: 150}}>
      <div style={{position: 'absolute', left: 6, top: 0, ...txt(26, 700, C.teal, true)}}>val().next</div>
      {PLATES.map((_, i) => (
        <KeyCard key={i} x={10 + i * HG.G} y={34} w={HG.CW} h={HG.CH} c={{winT: <span style={{color: nextLit ? C.gold : C.text}}>{i < 2 ? PLATES[i + 1] : 'null'}</span>, win: 1, op: 0.7, fill: 0.1}} />
      ))}
    </div>
  );
  const rowX = doorCX(0) - HG.CW / 2 - 10, rowY = RYF - 186;
  const ticks = S.on('25.12s');
  return (
    <>
      <H color={C.violet}>The non-empty case</H>
      <Inv part={1} dimT={0.8} hlB={hlB} />
      {/* the star */}
      <Ring2 x={colX(21) - 2} y={botY(2) + 2} w={IS * 0.6 + 4} h={ILH - 6} p={S.ease('6.40s', 10) * (1 - S.lin('s2', 8))} c={C.gold} r={8} />
      <Hall pos={pos} ry={RYF} rooms={rooms} posts={posts} rack={1} cards={cards} slotLit={slotLit}>
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={HG.W} height={900}>
          {thread('5.40s', 's3', 55, 246, 0)}
          {thread('13.44s', 's3', 173, 316, 2)}
        </svg>
        {/* the ward as a tag on a string, and the * pulling the number off */}
        {S.on('8.48s') && !S.on('s2') ? (
          <div style={{position: 'absolute', left: doorCX(0) + 40, top: RYF - 150, opacity: S.lin('8.48s', 10) * (1 - S.lin('s2', 8))}}>
            <div style={{position: 'absolute', left: 30, top: 70, width: 3, height: 80, background: C.teal}} />
            <div style={{padding: '6px 14px', borderRadius: 10, border: `3px solid ${C.teal}`, background: '#1b2a2a', ...txt(30, 700, C.teal, true)}}>&amp;<span style={{opacity: 1 - S.ease('10.88s', 12)}}>#212</span></div>
            {S.on('10.88s') ? <div style={{position: 'absolute', left: 40 + 120 * S.ease('10.88s', 16), top: -40 * S.ease('10.88s', 16), ...txt(34, 800, C.blue, true)}}>#212</div> : null}
            <div style={{position: 'absolute', left: -150, top: 10, ...txt(26, 600, C.dim), fontStyle: 'italic'}}>a reference</div>
          </div>
        ) : null}
        {/* len */}
        {S.on('15.28s') && !S.on('s3') ? (
          <div style={{position: 'absolute', left: lerp(500, doorCX(2) - 120, S.ease('15.52s', 16)), top: lerp(RYF + 180, RYF + 168, S.ease('15.52s', 16)), opacity: S.lin('15.28s', 8) * (1 - S.lin('s3', 8)), ...txt(34, 700, C.violet, true)}}>{S.on('15.52s') ? 'len - 1 = 2' : 'len = 3'}</div>
        ) : null}
        {/* the copy of the row, shifted by one slot */}
        {lift > 0 ? (
          <div style={{position: 'absolute', left: rowX, top: rowY + 50 * (1 - lift), opacity: lift}}>
            <Fx w={4 * HG.G} h={150} effects={fxOn ? [xyTranslate({x: shift})] : []} style={{transform: fxOn ? undefined : `translateX(${shift}px)`}}>{copyRow}</Fx>
          </div>
        ) : null}
        {ticks && lift > 0.5 ? [0, 1].map(i => (
          <div key={i} style={{position: 'absolute', left: doorCX(i + 1) - 24, top: RYF - 40, width: 48, height: 48, borderRadius: 24, background: rgba(C.green, 0.25), border: `3px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('25.12s', 6, i * 6) * lift, ...txt(30, 900, C.green)}}>✓</div>
        )) : null}
        {S.on('27.52s') && lift > 0.5 ? <div style={{position: 'absolute', left: doorCX(3) - 24, top: RYF - 40, width: 48, height: 48, borderRadius: 24, background: rgba(C.slate, 0.25), border: `3px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('27.52s', 8) * lift, ...txt(30, 900, C.slate)}}>↑</div> : null}
      </Hall>
      <Illus x={1600} y={140} t="illustration" />
      <Cap at="30.88s" x={IX} w={IW} y={890} left s={32} c={C.text}>these pointers, these links, in this order</Cap>
    </>
  );
};
