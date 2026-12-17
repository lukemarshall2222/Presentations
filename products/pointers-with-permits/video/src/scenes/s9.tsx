// Scenes for section 9: Outro (S9-1, S9-2)
import React from 'react';
import {levels} from '@remotion/effects/levels';
import {C, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {CodeCard, Mark, Ln} from '../creusot';
import {Fx, Illus} from '../fx';
import {Door, HG, KeyCard, Strip, txt, lerp, clamp01, bell} from '../motifs';
import {Board, Press} from './s0';

const GH = '#2b5a55'; // ghost lines for the levels beat: dark enough to sink under the raised black point

export const F27: React.FC = () => {
  const S = useS();
  const s1o = 1 - S.lin('s3', 12);
  const rows = [
    {t: 'Perm::as_mut', at: '4.24s'},
    {t: 'Perm::from_box', at: '5.60s'},
    {t: 'Perm::to_box', at: '5.60s', d: 6},
  ];
  const brick = (k: string) => S.ease(k, 24);
  const doorsO = 1 - S.lin('18.64s', 12);
  const q = S.ease('21.32s', 30);
  // levels
  const bp = 0.45 * S.ease('24.20s', 36) * (1 - S.ease('30.00s', 14));
  const fxOn = S.on('24.20s') && S.f < S.at('30.00s') + 16;
  const CARD = '#111318', bpc = Math.min(0.9, Math.max(0, bp));
  const lv = (['red', 'green', 'blue'] as const).map((ch, i) => levels({channel: ch, blackPoint: bpc, whitePoint: 1, outputBlack: Math.min(bpc, [0x11, 0x13, 0x18][i] / 255)}));
  const ghost = (t: string): Ln => ({t, m: '', c: GH, out: '27.68s'});
  const dk = 3;
  const doorAt = (i: number, kind: string, at: string) => {
    const x = 980 + i * 300;
    const k = 0.9;
    if (!S.on(at)) return null;
    const b = clamp01((S.f - S.at('15.36s')) / 26);
    return (
      <div key={i} style={{position: 'absolute', left: x, top: 330, width: 250, height: 360, opacity: S.lin(at, 10)}}>
        <div style={{position: 'absolute', left: 40, top: 300 - HG.FY * k, width: 1, height: 1, transform: `scale(${k})`, transformOrigin: '0 0'}}>
          <Door noSign r={{x: 0, plate: kind === 'null' ? 'null' : kind === 'lot' ? '#212' : '#118', open: kind === 'alias' ? 0 : 0.55, dashed: kind === 'lot', grey: kind === 'lot' ? 1 : 0}}
            interior={kind === 'null' ? <div style={{position: 'absolute', inset: 0, background: '#000'}} /> : <div style={{position: 'absolute', inset: 0, background: '#1c1d20'}} />} />
        </div>
        {kind === 'alias' ? (
          <>
            <KeyCard x={40} y={150} w={120} h={70} c={{}} style={{transform: 'rotate(-8deg)'}} />
            <KeyCard x={80} y={200} w={120} h={70} c={{}} style={{transform: 'rotate(6deg)'}} />
          </>
        ) : null}
        {/* bricks, course by course from the bottom */}
        {S.on('15.36s') ? Array.from({length: 7}, (_, r) => {
          const p = clamp01(b * 7 - (6 - r));
          return p > 0 ? <div key={r} style={{position: 'absolute', left: 40 - 8, top: 300 - (7 - r) * (230 * k / 7) - 4, width: HG.DW * k + 16, height: 230 * k / 7 + 2, opacity: p, background: `repeating-linear-gradient(90deg, #8a4a36 0 38px, #5a2f22 38px 41px)`, borderTop: '2px solid #5a2f22', transform: `translateX(${(r % 2) * 0}px)`}} /> : null;
        }) : null}
        <div style={{position: 'absolute', left: 0, top: 316, width: 250, textAlign: 'center', ...txt(26, 700, C.text)}}>{kind === 'null' ? 'null pointer' : kind === 'lot' ? 'use after free' : 'unchecked aliasing'}</div>
      </div>
    );
  };
  return (
    <>
      {!S.on('s3') ? <H color={C.green}>What was proved</H> : null}
      <div style={{opacity: s1o}}>
        {rows.map((r, i) => S.on(r.at, r.d || 0) ? (
          <div key={i} style={{position: 'absolute', left: 120, top: 300 + i * 120, opacity: S.lin(r.at, 10, r.d || 0), display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 10, height: 70, borderRadius: 4, background: S.on('9.60s') ? C.green : C.blue}} />
            <div style={{width: 360, ...txt(40, 700, C.text, true)}}>{r.t}</div>
            {S.on('7.68s') ? <KeyCard x={0} y={0} w={90} h={60} c={{op: S.lin('7.68s', 10, i * 3)}} style={{position: 'relative'}} /> : null}
            {S.on('9.60s') ? <div style={{position: 'relative', width: 60, height: 50}}><Mark x={0} y={0} s={50} kind="ok" at="9.60s" d={i * 4} /></div> : null}
          </div>
        ) : null)}
        {S.on('s1') ? <div style={{position: 'absolute', left: 120, top: 220, opacity: S.lin('s1', 10), ...txt(30, 600, C.dim)}}>every unsafe operation, through a permission</div> : null}
        <div style={{opacity: doorsO}}>
          {doorAt(0, 'null', '12.00s')}
          {doorAt(1, 'lot', '13.28s')}
          {doorAt(2, 'alias', '14.80s')}
        </div>
        {S.on('13.28s') ? <Illus x={1600} y={140} t="illustration" /> : null}
        {/* s2: a full functional spec */}
        {S.on('18.64s') ? (
          <div style={{position: 'absolute', left: 1000, top: 300, opacity: S.lin('18.64s', 12)}}>
            {[['new', '[ ]'], ['push_back', 'snoc'], ['pop_front', 'tail'], ['push_front', 'cons']].map(([a, b], i) => (
              <div key={a} style={{display: 'flex', alignItems: 'center', gap: 24, height: 72, borderBottom: `2px solid ${C.line}`, opacity: S.lin('18.64s', 8, i * 3)}}>
                <span style={{width: 260, ...txt(34, 700, C.blue, true)}}>{a}</span>
                <span style={{...txt(30, 700, C.dim)}}>→</span>
                <span style={{...txt(34, 700, C.violet, true)}}>{b}</span>
              </div>
            ))}
          </div>
        ) : null}
        {S.on('21.32s') ? (
          <div style={{position: 'absolute', left: 1000, top: 660, width: 700, height: 130, overflow: 'hidden', opacity: S.lin('21.32s', 8)}}>
            <div style={{position: 'absolute', left: 120, top: 10, width: 5 * 84, height: 100}}>
              <Strip x={-84 * clamp01(q * 2 - 1) * 1} y={0} vals={['3', '1', '4', 'v']} cell={84} s={32} cellOp={[1 - clamp01(q * 2 - 1), 1, 1, clamp01(q * 2)]} />
            </div>
            <div style={{position: 'absolute', left: 0, top: 96, ...txt(24, 600, C.dim), fontStyle: 'italic'}}>a queue of values: in at the back, out at the front</div>
          </div>
        ) : null}
      </div>
      {/* s3: the verified code, and levels crushing the ghost layer. Each card is its own Fx panel; per-channel
          levels with output black = the card colour keep the card ground exactly #111318 while the dim ghost
          lines (#2b5a55, below the black point) sink into it. */}
      {S.on('s3') ? (
        <div style={{opacity: S.lin('s3', 12)}}>
          {[{x: 60, y: 220, w: 720, s: 24, lines: [
              {t: 'pub struct List<T> {', m: 'c'}, {t: '    first: *const Link<T>,', m: 'c'}, {t: '    last: *const Link<T>,', m: 'c'},
              ghost('    seq: Ghost<Seq<Perm<*const Link<T>>>>,'), {t: '}', m: 'c'},
            ] as Ln[]},
            {x: 820, y: 190, w: 1060, s: 22, lines: [
              ghost('#[ensures((^self)@ == (*self)@.snoc(value))]'),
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
              ghost('                ghost! {'),
              ghost('                    let off = self.seq.len() - 1int;'),
              ghost('                    self.seq.get_mut(off).unwrap()'),
              ghost('                },'),
              {t: '            )', m: 'c'},
              {t: '        };', m: 'c'},
              {t: '        link_last.next = link_ptr;', m: 'c'},
              {t: '        self.last = link_ptr;', m: 'c'},
              {t: '    }', m: 'c'},
              ghost('    ghost! { self.seq.push_back(link_own.into_inner()) };'),
              {t: '}', m: 'c'},
            ] as Ln[]}].map((cd, i) => {
            const h = Math.ceil(cd.lines.reduce((a, l) => a + cd.s * 1.45 * (typeof l !== 'string' && l.out !== undefined ? 1 - S.ease(l.out, 16) : 1), 0) + cd.s + 4);
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: cd.x, top: cd.y, width: cd.w, height: h, borderRadius: 16, background: CARD, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
                <Fx x={cd.x} y={cd.y} w={cd.w} h={h} style={{borderRadius: 16, overflow: 'hidden'}} effects={fxOn ? lv : []}>
                  <div style={{position: 'absolute', inset: 0, background: CARD}} />
                  <CodeCard x={0} y={0} w={cd.w} s={cd.s} gut lines={cd.lines} style={{background: CARD, boxShadow: 'none'}} border={CARD} />
                </Fx>
                <div style={{position: 'absolute', left: cd.x, top: cd.y, width: cd.w, height: h, boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${C.line}`}} />
              </React.Fragment>
            );
          })}
          <div style={{position: 'absolute', left: 60, top: 510, width: 700, opacity: 1 - S.lin('24.20s', 10), ...txt(28, 600, C.dim), whiteSpace: 'normal'}}>run-time code bright; the ghost parts dim</div>
        </div>
      ) : null}
      {S.on('30.00s') ? (
        <>
          <div style={{position: 'absolute', left: 820 - 10, top: 180, width: 1080, height: 22 * 1.45 * 17 + 50, border: `3px dashed ${C.gold}`, borderRadius: 18, opacity: S.lin('30.00s', 12)}} />
          <div style={{position: 'absolute', left: 60, top: 560, width: 700, opacity: S.lin('30.00s', 12), ...txt(30, 600, C.gold), whiteSpace: 'normal'}}>the same shape as a plain list's run-time code</div>
        </>
      ) : null}
      {S.on('31.04s') ? <div style={{position: 'absolute', left: 60, top: 680, width: 700, opacity: S.lin('31.04s', 10), ...txt(36, 700, C.text), fontStyle: 'italic', whiteSpace: 'normal'}}>runs exactly like the unverified list</div> : null}
    </>
  );
};

export const F28: React.FC = () => {
  const S = useS();
  const rows: {old: string; nu: string; at: string; extra?: {t: string; at: string}}[] = [
    {old: 'permissions', nu: 'a permission per pointer', at: '3.20s'},
    {old: 'an invariant', nu: 'permissions beside the pointers', at: '5.36s', extra: {t: 'tied by an invariant', at: '8.04s'}},
    {old: 'a view', nu: 'a view', at: '10.76s'},
    {old: 'three methods', nu: 'each raw operation → its Perm version', at: '13.36s'},
  ];
  const ys = [292, 372, 524, 604];
  const light = 0.7 + 0.3 * S.ease('18.88s', 20);
  const topOut = S.at('s1');
  return (
    <>
      <div style={{opacity: S.lin('0.40s', 12)}}>
        <Board light={light}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 54, textAlign: 'center'}}>
            <Press t="Pointers With Permits" f0={-100} s={86} out={S.on('s1') ? topOut : undefined} />
          </div>
          {S.on('s1') ? <div style={{position: 'absolute', left: 0, right: 0, top: 54, textAlign: 'center'}}><Press t="Pointers With Permits" f0={topOut + 8} per={1} s={86} /></div> : null}
          <div style={{position: 'absolute', left: 90, right: 90, top: 214, height: 3, background: rgba('#ffffff', 0.25)}} />
          <div style={{position: 'absolute', left: 90, top: 236}}>{S.on('3.20s') ? <Press t="Recipe" f0={S.at('3.20s')} s={36} c={'#d9c9a8'} /> : <Press t="Directory" f0={-100} s={36} c={'#d9c9a8'} out={S.at('3.20s')} />}</div>
          {rows.map((r, i) => (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: 90, top: ys[i]}}><Press t={String(i + 1)} f0={-100} s={46} c={'#d9c9a8'} /></div>
              {!S.on(r.at, 10) ? <div style={{position: 'absolute', left: 190, top: ys[i], whiteSpace: 'nowrap'}}><Press t={r.old} f0={-100} s={44} out={S.at(r.at)} /></div> : null}
              {S.on(r.at, 6) ? <div style={{position: 'absolute', left: 190, top: ys[i], whiteSpace: 'nowrap'}}><Press t={r.nu} f0={S.at(r.at) + 6} per={0.8} s={44} mono={['Perm']} /></div> : null}
              {r.extra && S.on(r.extra.at) ? <div style={{position: 'absolute', left: 190, top: ys[i] + 66, whiteSpace: 'nowrap'}}><Press t={r.extra.t} f0={S.at(r.extra.at)} per={0.8} s={44} /></div> : null}
            </React.Fragment>
          ))}
        </Board>
      </div>
      <In at="0.40s" x={0} y={892} w={1920} from="fade">
        <div style={{textAlign: 'center', ...txt(40, 500, C.dim)}}>Verifying unsafe code with Creusot</div>
      </In>
    </>
  );
};
