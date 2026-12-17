// Scenes for section 6: push_back (S6-1 … S6-7)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Chip, Ring} from '../kit';
import {CodeCard, Mark} from '../creusot';
import {Illus} from '../fx';
import {Hall, HG, doorCX, doorX, stdRooms, stdPosts, stdCards, KeyCard, Rules, Strip, Ring2, ZBadge, Tracker, QCard, QEq, Cap, Room, RackCard, txt, mo, lerp, clamp01, bell, PLATES, VALS, PAPER} from '../motifs';

// ---------------------------------------------------------------- S6-1
export const F15: React.FC = () => {
  const S = useS();
  const CX = 180, CY = 250, FS = 40, cw = FS * 0.6;
  const line = '#[ensures((^self)@ == (*self)@.snoc(value))]';
  const col = (c: number) => CX + 30 + c * cw;
  const hat = S.on('7.36s'), star = S.on('10.88s');
  const drop = S.ease('12.64s', 14), settle = S.ease('13.60s', 16);
  const SX = 560, SY1 = 420, SY2 = 560, CELL = 104;
  // snoc → cons
  const lift = S.ease('16.16s', 16);
  const hop = S.ease('18.32s', 30);
  const letters = 'snoc'.split('');
  const LX = 420, LY = 790, LW = 84;
  return (
    <>
      <H color={C.violet}>push_back: the contract</H>
      <In at={0} d={4} x={CX} y={CY} w={1560}>
        <div style={{position: 'relative', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, padding: '18px 30px', boxShadow: '0 18px 44px rgba(0,0,0,0.5)', ...txt(FS, 700, C.violet, true)}}>
          <span>{line}</span>
        </div>
      </In>
      {hat ? <Ring2 x={col(10)} y={CY + 18} w={cw * 8} h={FS * 1.3} p={S.ease('7.36s', 10)} c={C.gold} /> : null}
      {star ? <Ring2 x={col(22)} y={CY + 18} w={cw * 8} h={FS * 1.3} p={S.ease('10.88s', 10)} c={C.gold} /> : null}
      {S.on('16.16s') ? <div style={{position: 'absolute', left: col(31), top: CY + 18, width: cw * 4, height: FS * 1.3, background: '#111318', opacity: 0.65 * lift * (1 - S.ease('20.56s', 12))}} /> : null}
      {/* before / after */}
      {S.on('3.76s') ? <Strip x={SX} y={SY1} vals={['3', '1', '4']} cell={CELL} label="(*self)@" op={S.lin('3.76s', 10)} lit={star && !S.on('12.64s') ? 1 : 0} /> : null}
      {S.on('4.56s') ? <Strip x={SX} y={SY2} vals={settle >= 1 ? ['3', '1', '4', 'value'] : []} cell={CELL} s={settle >= 1 ? 30 : 36} label="(^self)@" op={S.lin('4.56s', 10)} lit={hat && !S.on('10.88s') ? 1 : 0} /> : null}
      {S.on('12.64s') && settle < 1 ? (
        <div style={{position: 'absolute', left: 0, top: lerp(SY1, SY2, settle), opacity: 0.9}}>
          <Strip x={SX} y={0} vals={['3', '1', '4']} cell={CELL} />
          <div style={{position: 'absolute', left: SX + 3 * (CELL - 3) - 3, top: -120 * (1 - drop), width: CELL, height: CELL, boxSizing: 'border-box', border: `3px solid ${C.violet}`, borderRadius: '0 10px 10px 0', background: rgba(C.violet, 0.3), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: drop, ...txt(30, 700, C.text, true)}}>value</div>
        </div>
      ) : null}
      {S.on('13.60s') ? <div style={{position: 'absolute', left: SX + 4 * CELL + 40, top: SY2 + 30, opacity: S.lin('13.60s', 10, 6), ...txt(30, 600, C.dim), fontStyle: 'italic'}}>value added at the back</div> : null}
      {/* s2: snoc spelled backwards */}
      {S.on('16.16s') ? (
        <div style={{position: 'absolute', left: 0, top: 0}}>
          {letters.map((ch, i) => {
            const j = 3 - i;
            const x0 = lerp(col(31 + i), LX + i * LW, lift), y0 = lerp(CY + 18, LY, lift);
            const x = lerp(x0, LX + j * LW, hop);
            const y = y0 - Math.sin(Math.PI * hop) * (60 + 40 * Math.abs(i - j));
            const sz = lerp(FS, 100, lift);
            return <div key={i} style={{position: 'absolute', left: x, top: y, ...txt(sz, 800, S.on('18.32s') && hop > 0.95 ? C.violet : C.gold, true)}}>{ch}</div>;
          })}
          <div style={{position: 'absolute', left: LX, top: LY + 130, opacity: lift, ...txt(28, 600, C.dim), fontStyle: 'italic'}}>{hop > 0.95 ? 'cons, spelled backwards' : 'snoc: add at the back'}</div>
          {S.on('20.56s') ? (
            <div style={{position: 'absolute', left: 1080, top: LY + 10}}>
              <Strip x={110} y={0} vals={['3', '1']} cell={88} />
              <div style={{position: 'absolute', left: 25, top: -110 * (1 - S.ease('20.56s', 12)), width: 88, height: 88, boxSizing: 'border-box', border: `3px solid ${C.violet}`, borderRadius: '10px 0 0 10px', background: rgba(C.violet, 0.3), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('20.56s', 6), ...txt(36, 700, C.text, true)}}>x</div>
              <div style={{position: 'absolute', left: 340, top: 24, ...txt(28, 600, C.dim), fontStyle: 'italic'}}>cons: add at the front</div>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2
export const F16: React.FC = () => {
  const S = useS();
  const L = {x: 100, w: 800}, R = {x: 1020, w: 800};
  const chipAt = (k: string, x: number, y: number, c: string, t: string, mono = true) => S.on(k) ? (
    <div style={{position: 'absolute', left: x, top: y, transform: `scale(${S.sp(k)})`, transformOrigin: 'left center'}}><Chip mono={mono} color={c} size={30}>{t}</Chip></div>
  ) : null;
  const intoFrame = S.ease('14.64s', 18);
  const reject = S.ease('24.56s', 14);
  const bounce = S.ease('26.64s', 18);
  const keep = S.ease('32.08s', 14);
  const FR = {x: L.x, y: 560, w: L.w, h: 170};
  return (
    <>
      <H color={C.violet}>Logic, or ghost?</H>
      {/* left column: logic */}
      {S.on('s1') ? (
        <>
          <div style={{position: 'absolute', left: L.x, top: 220, width: L.w, opacity: S.lin('s1', 10), borderBottom: `4px solid ${C.violet}`, paddingBottom: 6, ...txt(40, 800, C.violet)}}>logic <span style={{...txt(28, 600, C.dim)}}>describes a sequence</span></div>
          {[['7.84s', 'snoc', 0], ['8.60s', 'cons', 1], ['9.04s', 'tail', 2]].map(([k, t, i]) => {
            const p = intoFrame;
            const x = lerp(L.x + (i as number) * 180, FR.x + 290 + (i as number) * 150, p), y = lerp(300, FR.y + 70, p);
            return <React.Fragment key={t as string}>{chipAt(k as string, x, y, C.violet, t as string)}</React.Fragment>;
          })}
          {S.on('12.48s') ? (
            <div style={{opacity: S.lin('12.48s', 10)}}>
              <Strip x={L.x} y={400} vals={['3', '1']} cell={76} s={32} />
              <div style={{position: 'absolute', left: L.x + 170, top: 418, ...txt(30, 700, C.violet, true)}}>.snoc(4) →</div>
              <Strip x={L.x + 400} y={400} vals={['3', '1', '4']} cell={76} s={32} op={S.lin('12.48s', 10, 8)} />
              <div style={{position: 'absolute', left: L.x, top: 488, ...txt(24, 600, C.dim), fontStyle: 'italic'}}>a new sequence; the old one untouched</div>
            </div>
          ) : null}
          {S.on('14.64s') ? (
            <div style={{position: 'absolute', left: FR.x, top: FR.y, width: FR.w, height: FR.h, borderRadius: 14, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.06), opacity: S.lin('14.64s', 10)}}>
              <div style={{position: 'absolute', left: 16, top: 10, ...txt(28, 700, C.violet, true)}}>#[ensures(…)]</div>
            </div>
          ) : null}
        </>
      ) : null}
      {/* the rejected push_back, then snoc */}
      {S.on('24.56s') ? (
        <div style={{position: 'absolute', left: lerp(FR.x + 20, FR.x + 20, bounce), top: lerp(lerp(470, FR.y + 120, reject), 760, bounce), opacity: S.lin('24.56s', 8)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{...txt(28, 700, bounce > 0.5 ? C.red : C.text, true), textDecoration: bounce > 0.9 ? 'line-through' : undefined}}>(*self)@.push_back(value)</span>
            {bounce > 0.5 ? <span style={{...txt(40, 900, C.red), opacity: (bounce - 0.5) * 2}}>✗</span> : null}
          </div>
          {S.on('29.52s') ? <div style={{marginTop: 8, opacity: S.lin('29.52s', 10), ...txt(26, 600, C.dim)}}>a ghost method: takes <span style={{fontFamily: MONO, color: C.gold, background: rgba(C.gold, 0.2), padding: '0 6px', borderRadius: 6}}>&amp;mut self</span></div> : null}
        </div>
      ) : null}
      {S.on('32.08s') ? <div style={{position: 'absolute', left: FR.x + 20, top: lerp(FR.y + 40, FR.y + 120, keep), opacity: keep, ...txt(28, 700, C.green, true)}}>(*self)@.snoc(value)</div> : null}
      {/* right column: ghost */}
      {S.on('s2') ? (
        <>
          <div style={{position: 'absolute', left: R.x, top: 220, width: R.w, opacity: S.lin('s2', 10), borderBottom: `4px dashed ${C.teal}`, paddingBottom: 6, ...txt(40, 800, C.teal)}}>ghost <span style={{...txt(28, 600, C.dim)}}>changes it in place</span></div>
          {chipAt('18.16s', R.x, 300, C.teal, 'push_back')}
          {chipAt('19.00s', R.x + 230, 300, C.teal, 'pop_front')}
          {chipAt('19.76s', R.x + 460, 300, C.teal, 'get_mut')}
          {S.on('22.16s') ? <Strip x={R.x} y={400} vals={S.f >= S.at('22.16s') + 8 ? ['3', '1', '4'] : ['3', '1']} cell={76} s={32} c={C.teal} dashed op={S.lin('22.16s', 6)} /> : null}
          {S.on('22.16s') ? <div style={{position: 'absolute', left: R.x, top: 488, opacity: S.lin('22.16s', 10, 8), ...txt(24, 600, C.dim), fontStyle: 'italic'}}>the same sequence, one cell longer: no second strip</div> : null}
        </>
      ) : null}
      {S.on('34.80s') ? (
        <div style={{position: 'absolute', left: R.x, top: 640}}>
          <div style={{display: 'flex', gap: 16}}>
            {[['34.80s', 'len()'], ['36.48s', 'get_mut()'], ['37.32s', 'push_back()']].map(([k, t]) => S.on(k) ? <div key={t} style={{transform: `scale(${S.sp(k)})`}}><Chip mono solid color={C.teal} size={30}>{t}</Chip></div> : <div key={t} />)}
          </div>
          {S.on('38.56s') ? <div style={{marginTop: 18, opacity: S.lin('38.56s', 10), ...txt(32, 600, C.text), fontStyle: 'italic'}}>plain names, no suffix</div> : null}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- the welcome envelope (S6-3)
const Envelope: React.FC<{x: number; y: number; p: number; plate?: number; card?: number; ghost?: number; label?: string; empty?: boolean; ward?: boolean; win?: number}> = ({x, y, p, plate = 0, card = 0, ghost = 0, label, empty, ward, win = 0}) => p <= 0 ? null : (
  <div style={{position: 'absolute', left: x, top: y, width: 760, height: 240, opacity: Math.min(1, p * 2)}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#2a2620', border: `3px solid #8a7a66`}} />
    {/* flap */}
    <div style={{position: 'absolute', left: 0, top: 0, width: 760, height: 70, transformOrigin: 'top', transform: `perspective(800px) rotateX(${p * 170}deg)`, background: '#3a332b', borderRadius: '14px 14px 0 0', border: '3px solid #8a7a66', boxSizing: 'border-box', opacity: 1 - p * 0.7}} />
    {label ? <div style={{position: 'absolute', left: 16, top: -40, ...txt(26, 600, C.dim), fontStyle: 'italic'}}>{label}</div> : null}
    {/* plate holder */}
    <div style={{position: 'absolute', left: 30, top: 60, width: 220, height: 120, borderRadius: 10, border: `2px solid #6b5d4f`}} />
    {plate > 0 ? <div style={{position: 'absolute', left: 68, top: 96 - 20 * (1 - plate), width: 144, height: 50, borderRadius: 10, background: rgba(C.blue, 0.2), border: `2.5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: plate, ...txt(34, 700, C.text, true)}}>#407</div> : null}
    {/* key pocket */}
    <div style={{position: 'absolute', left: 290, top: 40, width: 280, height: 150, borderRadius: 12, border: `3px ${ghost > 0.5 ? 'dashed' : 'solid'} ${ghost > 0.5 ? C.teal : '#6b5d4f'}`}} />
    <div style={{position: 'absolute', left: 296, top: 198, ...txt(24, 600, empty ? C.dim : C.teal)}}>{empty ? 'no key' : 'key pocket'}</div>
    {card > 0 ? <KeyCard x={322 + 240 * (1 - card)} y={58} c={{ward: ward ? '#407' : undefined, op: card, win}} /> : null}
  </div>
);

export const F17: React.FC = () => {
  const S = useS();
  const strike = S.ease('s1', 12);
  const pos = {x: 90, y: 600, k: 0.62};
  const built = S.ease('24.40s', 14);
  const rooms: Room[] = [...stdRooms(), {plate: '#407', val: 'v', sign: 'null', op: built}];
  rooms[2] = {...rooms[2], sign: built > 0.5 ? '#407' : 'null'};
  return (
    <>
      <H color={C.teal}>push_back, change 1: allocate with a permit</H>
      {S.on('1.40s') ? <Tracker x={100} y={226} cur={S.on('6.24s') ? 0 : -1} op={S.lin('1.40s', 10)} /> : null}
      <CodeCard x={100} y={320} w={860} s={28} gut at="7.52s" lines={[
        {t: 'let link_ptr = Box::into_raw(link);', m: 'c', dim: 's1'},
      ]} />
      {strike > 0 ? <div style={{position: 'absolute', left: 140, top: 359, width: 620 * strike, height: 4, background: C.red}} /> : null}
      <CodeCard x={100} y={420} w={860} s={28} gut at="s1" lines={[
        {t: 'let (link_ptr, link_own) = Perm::from_box(link);', m: 'c'},
      ]} />
      <Envelope x={1040} y={300} p={S.ease('7.52s', 18)} plate={S.ease('10.96s', 12)} label="Box::into_raw" empty={S.on('10.96s')} />
      <Envelope x={1040} y={620} p={S.ease('13.64s', 18)} plate={S.ease('15.60s', 12)} card={S.ease('16.88s', 16)} ghost={S.on('17.76s') ? 1 : 0} label="Perm::from_box" ward={S.on('20.80s')} win={S.ease('22.96s', 10)} />
      {S.on('20.80s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <line x1={1040 + 212} y1={620 + 121} x2={lerp(1252, 1362, S.ease('20.80s', 12))} y2={620 + 90} stroke={C.gold} strokeWidth={3} />
        </svg>
      ) : null}
      {S.on('22.96s') ? <div style={{position: 'absolute', left: 1080, top: 880, opacity: S.lin('22.96s', 10), ...txt(28, 700, C.text, true)}}><span style={{color: C.teal}}>val:</span> Link {'{'} value, next: null {'}'}</div> : null}
      {S.on('s1') ? <div style={{position: 'absolute', left: 100, top: 500, width: 860, opacity: S.lin('s1', 10, 10), ...txt(28, 500, C.dim), whiteSpace: 'normal'}}>the same pointer at run time, plus the new link's permission as a ghost value</div> : null}
      {/* the corridor, with #407 at its end */}
      <Hall pos={pos} rooms={rooms} wallX={doorCX(4) - 17} floorW={doorCX(4) + 20} />
      <Illus x={100} y={1000 - 40} t="illustration" at={0} />
      {S.on('10.96s') ? <Illus x={1600} y={140} t="illustration" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-4
export const F18: React.FC = () => {
  const S = useS();
  const pos = {x: 880, y: 250, k: 0.76};
  const CXc = 80, CYc = 300, s = 24, lh = s * 1.45;
  const lineY = (l: number) => CYc + 2 + s * 0.5 + (l - 1) * lh;
  const colX = (c: number) => CXc + 2 + s * 1.1 + c * s * 0.6;
  const half = S.ease('22.32s', 16);
  const marker = S.on('20.32s') ? 2 : 3;
  const cards: RackCard[] = stdCards().map((c, i) => ({...c, dx: i === 2 ? 130 * half : 0, lit: i === 2 && S.on('22.32s') ? 1 : 0}));
  const rooms = stdRooms().map((r, i) => i === 2 ? {...r, glow: S.on('5.76s') ? C.gold : undefined, glowA: 0.7, signLit: S.on('7.36s') && !S.on('s1') ? 1 : 0} : r);
  const zb = S.sp('29.44s');
  const PC = {x: 900, y: 800};
  const plateIn = S.ease('32.80s', 16), faceIn = S.ease('34.48s', 16);
  const q = S.on('36.00s');
  return (
    <>
      <H color={C.teal}>push_back, change 2: borrow through the permit</H>
      <Tracker x={100} y={226} cur={1} done={1} />
      <div style={{position: 'absolute', left: 520, top: 228, opacity: 0.5, ...txt(22, 600, C.dim, true), textDecoration: 'line-through'}}>unsafe {'{'} &amp;mut *(self.last as *mut Link&lt;T&gt;) {'}'}</div>
      <CodeCard x={CXc} y={CYc} w={760} s={s} gut at="s1" lines={[
        {t: 'let link_last = unsafe {', m: 'c'},
        {t: '    Perm::as_mut(', m: 'c', at: 's1'},
        {t: '        self.last as *mut Link<T>,', m: 'c', at: S.at('s1') + 4},
        {t: '        ghost! {', m: 'h', at: S.at('s1') + 8},
        {t: '            let off = self.seq.len() - 1int;', m: 'h', at: S.at('s1') + 12},
        {t: '            self.seq.get_mut(off).unwrap()', m: 'h', at: S.at('s1') + 16},
        {t: '        },', m: 'h', at: S.at('s1') + 20},
        {t: '    )', m: 'c', at: S.at('s1') + 24},
        {t: '};', m: 'c', at: S.at('s1') + 28},
      ]} hl={[{at: '12.16s', a: 3, b: 3, c: C.blue, until: '13.68s'}, {at: '13.68s', a: 4, b: 7, c: C.teal, until: '24.08s'}, {at: '24.08s', a: 5, b: 5, c: C.violet, until: 's2'}]} />
      {S.on('16.80s') ? <div style={{position: 'absolute', left: CXc + 20, top: lineY(4) - 4, width: 720, height: 4 * lh + 8, border: `3px dashed ${C.teal}`, borderRadius: 10, opacity: S.lin('16.80s', 10)}} /> : null}
      <Ring2 x={colX(38) - 2} y={lineY(5) + 2} w={4 * s * 0.6 + 4} h={lh - 6} p={S.ease('24.08s', 12)} c={C.violet} r={8} />
      <ZBadge x={colX(38) + 4} y={lineY(5) - 30} p={S.sp('26.72s')} s={32} />
      <Hall pos={pos} rooms={rooms} posts={stdPosts()} rack={1} cards={cards}
        slotLabels={[0, 1, 2].map(i => <span key={i}>seq[{i}]{zb > 0.05 ? <span style={{display: 'inline-block', marginLeft: 6, transform: `scale(${zb})`, color: C.violet}}>ℤ</span> : null}</span>)}>
        {/* the taut line from the half-out card to its slot */}
        {half > 0 ? <div style={{position: 'absolute', left: doorCX(2) + HG.CW / 2 - 4, top: HG.RY + HG.CH / 2 - 2, width: 130 * half + 8, height: 4, background: C.teal}} /> : null}
        {S.on('19.32s') ? <div style={{position: 'absolute', left: 20, top: HG.RY + 30, opacity: S.lin('19.32s', 10), ...txt(34, 700, C.violet, true)}}>{S.on('20.32s') ? 'len - 1' : 'len = 3'}</div> : null}
        {S.on('20.32s') ? <div style={{position: 'absolute', left: doorCX(marker) - 16, top: HG.RY - 44, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `24px solid ${C.gold}`}} /> : null}
      </Hall>
      {S.on('22.32s') ? <div style={{position: 'absolute', left: pos.x + (doorCX(2) + 20) * pos.k, top: pos.y + (HG.RY + 190) * pos.k, opacity: S.lin('22.32s', 10), ...txt(26, 600, C.teal), fontStyle: 'italic'}}>lent, not taken</div> : null}
      <Illus x={1600} y={140} t="illustration" />
      {/* s2: the precondition */}
      {S.on('31.44s') ? (
        <div style={{position: 'absolute', left: PC.x, top: PC.y, width: 920, opacity: S.lin('31.44s', 10)}}>
          <div style={{borderRadius: 16, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.08), padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 22}}>
            <span style={{...txt(28, 700, C.violet)}}>as_mut requires</span>
            <span style={{...txt(34, 700, C.text, true)}}>ptr <span style={{color: q ? C.gold : C.text}}>==</span> *own.ward()</span>
          </div>
          <div style={{position: 'relative', height: 100, marginTop: 14}}>
            {plateIn > 0 ? <div style={{position: 'absolute', left: 120, top: 20 + 30 * (1 - plateIn), width: 144, height: 54, borderRadius: 10, background: rgba(C.blue, 0.2), border: `2.5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: plateIn, ...txt(34, 700, C.text, true)}}>#118</div> : null}
            {S.on('32.80s') ? <QEq x={300} y={10} ok={0} s={q ? 50 : 0.01} /> : null}
            {S.on('32.80s') && !q ? <div style={{position: 'absolute', left: 316, top: 18, ...txt(44, 800, C.text, true)}}>==</div> : null}
            {faceIn > 0 ? <div style={{position: 'absolute', left: 440, top: 20 + 30 * (1 - faceIn), padding: '8px 16px', borderRadius: 12, border: `3px dashed ${C.teal}`, background: rgba(C.teal, 0.14), opacity: faceIn, ...txt(30, 700, C.teal, true)}}>ward → <span style={{color: C.blue}}>#118</span></div> : null}
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-5 (pause)
export const F19: React.FC = () => {
  const S = useS();
  const ok = S.ease('31.64s', 10);
  const lift = S.ease('29.80s', 22);
  const AX = 900, AY = 700;
  const clause = 'self.last  == *self.seq[self.seq.len() - 1].ward()';
  const cw = 28 * 0.6;
  return (
    <>
      <QCard at={0} w={1340}><span style={{fontFamily: MONO, color: C.teal}}>as_mut</span> needs the permission whose ward is <span style={{fontFamily: MONO, color: C.blue}}>self.last</span>. The code passes the one at index <span style={{fontFamily: MONO, color: C.violet}}>len - 1</span>. How does the prover know that's the right one?</QCard>
      {S.on('4.24s') ? (
        <div style={{position: 'absolute', left: 260, top: 400, opacity: S.lin('4.24s', 10)}}>
          <div style={{width: 160, height: 60, borderRadius: 10, background: rgba(C.blue, 0.2), border: `2.5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(38, 700, C.text, true)}}>#118</div>
          <div style={{marginTop: 8, ...txt(26, 600, C.dim, true)}}>self.last</div>
        </div>
      ) : null}
      {S.on('10.56s') ? <QEq x={560} y={392} ok={ok} s={50} /> : null}
      {S.on('7.52s') ? (
        <div style={{position: 'absolute', left: 760, top: 380, opacity: S.lin('7.52s', 10)}}>
          <KeyCard x={0} y={0} c={{ward: '#118'}} />
          <div style={{position: 'absolute', left: 0, top: 128, ...txt(26, 600, C.teal, true)}}>seq[len - 1]</div>
        </div>
      ) : null}
      <Ring x={1760} y={160} />
      {/* s1: the house rules return */}
      {S.on('s1') ? <Rules x={100} y={580} w={680} op={S.lin('16.28s', 12)} lit={[0, 0, S.on('25.24s') ? 1 : 0]} glow={S.on('21.48s') ? C.gold : undefined} glowA={S.lin('21.48s', 10)} /> : null}
      {S.on('21.48s') ? <div style={{position: 'absolute', left: 100, top: 530, opacity: S.lin('21.48s', 10), ...txt(28, 700, C.gold)}}>assumed on entry (<span style={{fontFamily: MONO}}>&amp;mut self</span>)</div> : null}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: AX, top: AY - 120, opacity: S.lin('s1', 12, 20)}}>
          <div style={{borderRadius: 16, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.08), padding: '12px 22px', display: 'flex', alignItems: 'center', gap: 22}}>
            <span style={{...txt(28, 700, C.violet)}}>as_mut requires</span>
            <span style={{...txt(34, 700, C.text, true)}}>ptr == *own.ward()</span>
          </div>
        </div>
      ) : null}
      {S.on('25.24s') ? (
        <div style={{position: 'absolute', left: lerp(130, AX + 20, lift), top: lerp(760, AY + 40, lift), opacity: S.lin('25.24s', 10), ...txt(28, 700, C.gold, true), background: rgba(C.gold, 0.12), padding: '6px 12px', borderRadius: 8}}>{clause}</div>
      ) : null}
      {lift > 0.9 ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
          <line x1={AX + 20 + 12 + 4.5 * cw} y1={AY + 40} x2={AX + 22 + 260 + 30} y2={AY - 50} stroke={C.gold} strokeWidth={2.5} opacity={S.lin('29.80s', 8, 22)} />
          <line x1={AX + 20 + 12 + 30 * cw} y1={AY + 40} x2={AX + 22 + 260 + 160} y2={AY - 50} stroke={C.gold} strokeWidth={2.5} opacity={S.lin('29.80s', 8, 22)} />
        </svg>
      ) : null}
      {S.on('31.64s') ? <div style={{position: 'absolute', left: AX, top: AY + 120, opacity: ok, ...txt(32, 700, C.green)}}>exactly the precondition</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-6
export const F20: React.FC = () => {
  const S = useS();
  const pos = {x: 640, y: 180, k: 0.75};
  const zoneOut = S.lin('s1', 12);
  const grow = S.ease('4.16s', 14);
  const ZX = 760;
  const approach = S.ease('4.16s', 30), cross = S.ease('8.44s', 18), file = S.ease('10.48s', 18);
  const slot3x = pos.x + (doorCX(3) - HG.CW / 2) * pos.k, slot3y = pos.y + HG.RY * pos.k;
  const cx = lerp(lerp(lerp(140, ZX - 230, approach), ZX + 60, cross), slot3x, file);
  const cy = lerp(720, slot3y, file);
  const sleeve = S.ease('8.44s', 16);
  const two = S.on('15.44s'), comp = S.ease('17.24s', 12);
  const s = 22, lh = s * 1.45, MX = 100, MY = 224;
  const fold = S.on('22.24s') ? S.ease('22.24s', 22) : 0;
  const ly = (l: number) => MY + 2 + s * 0.5 + (l - 1) * lh - (l > 15 ? 4 * lh * fold : 0);
  return (
    <>
      {!S.on('s1') ? <H color={C.teal}>push_back, change 3: file the permit</H> : null}
      <div style={{opacity: 1 - zoneOut}}>
        <Tracker x={100} y={226} cur={2} done={2} />
        <CodeCard x={100} y={300} w={1000} s={30} gut lines={[{t: 'ghost! { self.seq.push_back(link_own.into_inner()) };', m: 'h'}]} hl={[{at: '6.32s', a: 1, b: 1, c: C.teal}]} />
        {S.on('6.32s') ? <Ring2 x={100 + 2 + 33 + 30 * 18} y={300 + 18} w={12 * 18} h={40} p={S.ease('6.32s', 10)} c={C.gold} /> : null}
        <div style={{position: 'absolute', left: ZX, top: 400, width: 1080, height: 470, borderRadius: 24, border: `4px dashed ${C.teal}`, background: rgba(C.teal, 0.04), boxShadow: S.on('9.84s') ? `0 0 ${40 * bell((S.f - S.at('9.84s')) / 14)}px ${rgba(C.teal, 0.9)}` : undefined}}>
          <div style={{position: 'absolute', left: 24, top: -22, background: C.bg, padding: '0 12px', ...txt(28, 700, C.teal, true)}}>inside ghost! {'{ … }'}</div>
        </div>
        <Hall pos={pos} rack={1} slots={3 + grow} slotLabOp={1} floor={0} wall={0}
          cards={stdCards({tether: 0}).concat([])} />
        {grow > 0 ? <div style={{position: 'absolute', left: slot3x - 12 * pos.k, top: slot3y - 10 * pos.k, width: (HG.CW + 24) * pos.k, height: (HG.CH + 22) * pos.k, border: `3px dashed ${C.gold}`, borderRadius: 10, opacity: grow * (1 - file)}} /> : null}
        {/* the new card in its Ghost sleeve */}
        <div style={{position: 'absolute', left: cx, top: cy, transform: `scale(${lerp(1, pos.k, file)})`, transformOrigin: '0 0'}}>
          <KeyCard x={0} y={0} c={{ward: '#407'}} />
          {sleeve < 1 ? (
            <div style={{position: 'absolute', left: -16, top: -16 - 160 * sleeve, width: HG.CW + 32, height: HG.CH + 32, borderRadius: 18, background: rgba('#cfe9e4', 0.16), border: `3px solid ${rgba('#cfe9e4', 0.6)}`, opacity: 1 - sleeve}}>
              <div style={{position: 'absolute', left: 8, bottom: -40, ...txt(26, 700, '#cfe9e4', true)}}>Ghost</div>
            </div>
          ) : null}
        </div>
        {S.on('8.44s') ? <div style={{position: 'absolute', left: 140, top: 800, opacity: S.lin('8.44s', 10), ...txt(28, 600, C.dim), width: 560, whiteSpace: 'normal'}}><span style={{fontFamily: MONO, color: C.teal}}>into_inner</span> unwraps it: allowed only inside ghost code</div> : null}
      </div>
      {/* s1: the whole method */}
      {S.on('s1') ? (
        <>
          <CodeCard x={MX} y={MY} w={900} s={s} gut at="s1" lines={[
            {t: '#[ensures((^self)@ == (*self)@.snoc(value))]', m: 'k'},
            {t: 'pub fn push_back(&mut self, value: T) {', m: 'c'},
            {t: '    let link = Box::new(Link { value, next: std::ptr::null() });', m: 'c'},
            {t: '    let (link_ptr, link_own) = Perm::from_box(link);', m: 'c'},
            {t: '    if self.last.is_null() {', m: 'c'},
            {t: '        self.first = link_ptr;', m: 'c'},
            {t: '        self.last = link_ptr;', m: 'c'},
            {t: '    } else {', m: 'c'},
            {t: '        let link_last = unsafe {', m: 'c'},
            {t: '            Perm::as_mut(', m: 'c'},
            {t: '                self.last as *mut Link<T>,', m: 'c'},
            {t: '                ghost! {', m: 'h', out: '22.24s'},
            {t: '                    let off = self.seq.len() - 1int;', m: 'h', out: S.at('22.24s') + 2},
            {t: '                    self.seq.get_mut(off).unwrap()', m: 'h', out: S.at('22.24s') + 4},
            {t: '                },', m: 'h', out: S.at('22.24s') + 6},
            {t: '            )', m: 'c'},
            {t: '        };', m: 'c'},
            {t: '        link_last.next = link_ptr;', m: 'c'},
            {t: '        self.last = link_ptr;', m: 'c'},
            {t: '    }', m: 'c'},
            {t: '    ghost! { self.seq.push_back(link_own.into_inner()) };', m: 'h', out: S.at('22.24s') + 8},
            {t: '}', m: 'c'},
          ]} marks={two ? [{at: '15.44s', line: 4, a: 31, b: 45, c: C.gold}, {at: '15.44s', line: 10, a: 12, b: 24, c: C.gold}] : []} />
          {comp > 0 ? [[4, 'Box::into_raw'], [10, '&mut *']].map(([l, t]) => (
            <div key={t as string} style={{position: 'absolute', left: 1030, top: ly(l as number) - 4, display: 'flex', alignItems: 'center', gap: 12, opacity: comp}}>
              <span style={{...txt(30, 700, C.gold)}}>→</span><Chip mono color={C.blue} size={26}>{t as string}</Chip>
            </div>
          )) : null}
          {S.on('17.24s') ? <div style={{position: 'absolute', left: 1030, top: 720, width: 760, opacity: S.lin('17.24s', 10, 10), ...txt(30, 600, C.text), whiteSpace: 'normal'}}>at run time: the same raw pointer operations as before</div> : null}
          {S.on('22.24s') ? <div style={{position: 'absolute', left: 1030, top: 800, opacity: S.lin('22.24s', 10, 8), ...txt(30, 600, C.teal), fontStyle: 'italic'}}>every ghost block disappears</div> : null}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-7
export const F21: React.FC = () => {
  const S = useS();
  const split = S.ease('3.28s', 16);
  const dx = S.on('s3') ? lerp(lerp(1500, 420, S.ease('s2', 22)), 1960, S.ease('s3', 22)) : S.on('s2') ? lerp(1500, 420, S.ease('s2', 22)) : S.on('s1') ? lerp(960, 1500, S.ease('s1', 22)) : 960;
  const fadeAll = S.lin('s3', 14);
  // left pane: the list was empty
  const lp = {x: 150, y: 260, k: 0.95};
  const nd = S.ease('5.84s', 12);
  const leftRooms: Room[] = [{plate: '#407', val: 'v', sign: S.on('13.92s') ? 'null' : null, op: nd}];
  const leftPosts = stdPosts({tx: doorCX(0), op: nd, draw: S.ease('5.84s', 16)}, {tx: doorCX(0), op: S.lin('6.32s', 8), draw: S.ease('6.32s', 16)});
  // right pane: it wasn't
  const rp = {x: 560, y: 260, k: 0.8};
  const nd2 = S.ease('18.64s', 14);
  const rightRooms: Room[] = [...stdRooms(), {plate: '#407', val: 'v', sign: S.on('26.88s') ? 'null' : null, op: nd2}];
  rightRooms[2] = {...rightRooms[2], sign: S.on('18.64s') ? '#407' : 'null', signLit: S.on('18.64s') && !S.on('22.80s') ? 1 : 0};
  const wf = S.on('30.08s');
  const rightCards: RackCard[] = [...stdCards(), {slot: 3, ward: S.on('22.80s') ? '#407' : undefined, door: 3, tether: S.ease('22.80s', 12), op: nd2, lit: S.on('22.80s') && !S.on('26.88s') ? 1 : 0}];
  return (
    <>
      <H color={C.teal}>Why push_back proves</H>
      {/* left pane */}
      <div style={{position: 'absolute', left: 0, top: 220, width: Math.max(0, dx), height: 800, overflow: 'hidden', opacity: split * (1 - 0.75 * fadeAll)}}>
        <div style={{position: 'absolute', left: 100, top: 0, ...txt(34, 700, C.text)}}>the list was empty</div>
        <Hall pos={{...lp, y: lp.y - 220}} rooms={leftRooms} posts={leftPosts} wallX={doorCX(1) - 17} floorW={doorCX(1) + 20} rack={S.on('s1') ? 1 : 0} slots={1}
          cards={[{slot: 0, ward: '#407', door: 0, tether: S.ease('8.96s', 12), op: S.ease('8.96s', 12)}]} />
        {S.on('15.28s') ? <Rules x={820} y={90} w={560} s={24} op={S.lin('15.28s', 10)} lit={[0, 1, 1, 1, 1]} /> : null}
        {S.on('15.28s') ? <div style={{position: 'absolute', left: 820, top: 500, opacity: S.lin('15.28s', 10, 6), ...txt(28, 700, C.green)}}>the non-empty case, with one link</div> : null}
      </div>
      {/* right pane */}
      <div style={{position: 'absolute', left: Math.max(0, dx), top: 220, width: Math.max(0, 1920 - dx), height: 800, overflow: 'hidden', opacity: split * (1 - 0.75 * fadeAll)}}>
        <div style={{position: 'absolute', left: Math.max(40, 960 - dx + 40), top: 0, ...txt(34, 700, C.text)}}>it wasn't</div>
        <div style={{position: 'absolute', left: -dx, top: 0, width: 1920, height: 800}}>
          <Hall pos={{...rp, y: rp.y - 220}} rooms={rightRooms} posts={stdPosts({}, {tx: S.on('18.64s') ? doorCX(3) : doorCX(2)})} wallX={doorCX(4) - 17} floorW={doorCX(4) + 20} rack={1} slots={3 + nd2} cards={rightCards}
            style={{}} under={wf ? <div style={{position: 'absolute', left: -20, top: -100, width: 1530, height: 760, borderRadius: 20, border: `4px solid ${C.green}`, opacity: S.lin('30.08s', 10)}} /> : null} />
        </div>
      </div>
      {/* the divider */}
      {split > 0 && dx < 1920 ? <div style={{position: 'absolute', left: dx - 3, top: 220, width: 6, height: 780 * split, borderRadius: 3, background: C.text, opacity: 0.7 * (1 - fadeAll)}} /> : null}
      <Illus x={1600} y={140} t="illustration" />
      {/* s3: the view */}
      {S.on('s3') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s3', 12)}}>
          <Strip x={520} y={850} vals={S.on('34.20s') ? ['3', '1', '4', 'value'] : ['3', '1', '4']} cell={100} s={S.on('34.20s') ? 30 : 36} label={S.on('34.20s') ? '(^self)@' : '(*self)@'} />
          {S.on('36.32s') ? <div style={{position: 'absolute', left: 940, top: 878, opacity: S.lin('36.32s', 10), ...txt(36, 700, C.violet, true)}}>= (*self)@.snoc(value)</div> : null}
        </div>
      ) : null}
    </>
  );
};
