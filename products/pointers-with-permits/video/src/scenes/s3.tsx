// Scenes for section 3: Ghost permissions (S3-1, S3-2, S3-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {CodeCard} from '../creusot';
import {Illus} from '../fx';
import {Hall, Door, HG, doorCX, stdRooms, stdCards, KeyCard, Cap, txt, lerp, clamp01, bell, PAPER} from '../motifs';

const digits = (t: string, lit: number, c = C.blue) => t.split('').map((d, i) => (
  <span key={i} style={{color: i < lit ? C.gold : c, background: i < lit ? rgba(C.gold, 0.25) : undefined, borderRadius: 4}}>{d}</span>
));

export const F07: React.FC = () => {
  const S = useS();
  const k = 1.3, DXw = 1450, FYw = 900;
  const cam = S.ease('25.60s', 30);
  const cardIn = S.sp('5.40s');
  const raise = S.ease('28.56s', 22);
  const CX = lerp(560, 840, raise), CY = lerp(400, 330, raise), CW = 560, CH = 320;
  const tether = S.ease('6.56s', 16);
  const ward = S.on('13.84s');
  const win = S.ease('16.40s', 20);
  const res = S.ease('20.24s', 14);
  const nextLit = S.on('22.00s');
  // the digit comparison
  const cmp = S.on('30.00s') ? Math.min(4, 1 + Math.floor((S.f - S.at('30.00s')) / 6)) : 0;
  const match = S.on('31.44s');
  const plateCX = DXw + (HG.DW / 2) * k, plateTop = FYw - HG.FY * k + (HG.FY - HG.DH - 58) * k;
  const reach = S.ease('26.80s', 18);
  return (
    <>
      <H color={C.teal}>A permission per pointer</H>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '1300px 560px', transform: `scale(${1 + 0.28 * cam})`}}>
        {/* the door */}
        <div style={{position: 'absolute', left: DXw, top: FYw - HG.FY * k, width: 1, height: 1, transform: `scale(${k})`, transformOrigin: '0 0'}}>
          <Door noSign r={{x: 0, plate: <>{digits('#212', match ? 4 : cmp, C.text)}</>, val: '3', open: match ? 0.16 * S.ease('31.44s', 12) : 0, edge: match ? C.green : undefined, glow: match ? C.green : undefined, glowA: 0.7 * S.lin('31.44s', 10)}}
            interior={<div style={{position: 'absolute', inset: 0, background: match ? `linear-gradient(90deg, ${rgba(C.green, 0.5)}, transparent 40%)` : undefined}} />} />
        </div>
        <Illus x={DXw - 60} y={FYw + 20} t="illustration" />
        {/* tether */}
        {tether > 0 ? (
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <line x1={CX + CW} y1={CY + CH / 2} x2={lerp(CX + CW, DXw - 10, tether)} y2={lerp(CY + CH / 2, FYw - 140, tether)} stroke={C.teal} strokeWidth={ward ? 6 : 3.5} strokeDasharray="10 8" opacity={ward ? 1 : 0.75} />
          </svg>
        ) : null}
        {/* the blue reach for the door */}
        {reach > 0 ? (
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <line x1={plateCX} y1={250} x2={plateCX} y2={lerp(250, plateTop - 14, reach)} stroke={C.blue} strokeWidth={6} strokeLinecap="round" />
            {reach > 0.9 ? <polygon points={`${plateCX - 13},${plateTop - 30} ${plateCX + 13},${plateTop - 30} ${plateCX},${plateTop - 8}`} fill={C.blue} /> : null}
          </svg>
        ) : null}
        {reach > 0 ? <div style={{position: 'absolute', left: plateCX + 18, top: 250, opacity: reach, ...txt(26, 700, C.blue)}}>dereference</div> : null}
        {/* the key card */}
        {S.on('5.40s') ? (
          <div style={{position: 'absolute', left: CX, top: CY - (1 - cardIn) * 80, width: CW, height: CH, opacity: Math.min(1, cardIn * 1.6)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `4px dashed ${C.teal}`, background: rgba(C.teal, 0.12), boxShadow: match ? `0 0 30px ${rgba(C.green, 0.6)}` : undefined}} />
            {S.on('9.28s') ? <div style={{position: 'absolute', left: 6, top: -48, opacity: S.lin('9.28s', 10), ...txt(32, 700, C.teal, true)}}>Perm&lt;*const Link&lt;T&gt;&gt;</div> : null}
            {ward ? <div style={{position: 'absolute', left: 30, top: 34, opacity: S.lin('13.84s', 10), ...txt(40, 700, C.teal, true)}}>ward → <span>{digits('#212', match ? 4 : cmp)}</span></div> : null}
            {ward ? <div style={{position: 'absolute', left: 30, top: 92, opacity: S.lin('13.84s', 10, 8), ...txt(26, 500, C.dim), fontStyle: 'italic'}}>the pointer it protects</div> : null}
            {/* the window */}
            {win > 0 ? (
              <div style={{position: 'absolute', left: 300, top: 70, width: 240, height: 240}}>
                <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden', clipPath: `circle(${win * 50}% at 50% 50%)`, background: '#0b0c10', border: `3px solid ${C.teal}`, boxSizing: 'border-box'}}>
                  {/* the room inside */}
                  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 40%, ${rgba(C.gold, 0.18)}, transparent 70%)`, opacity: 1 - res}}>
                    <div style={{position: 'absolute', left: 84, top: 70, width: 72, height: 64, borderRadius: 8, background: PAPER, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(38, 700, '#23262d', true)}}>3</div>
                    <div style={{position: 'absolute', left: 58, top: 150, ...txt(26, 700, C.blue, true)}}>→ #305</div>
                  </div>
                  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 28, opacity: res}}>
                    <div style={{...txt(28, 700, C.text, true)}}>Link {'{'}</div>
                    <div style={{...txt(28, 700, C.text, true)}}>  value: 3,</div>
                    <div style={{...txt(28, 700, nextLit ? C.gold : C.text, true)}}>  next: <span style={{color: nextLit ? C.gold : C.blue}}>#305</span> {'}'}</div>
                  </div>
                </div>
                <div style={{position: 'absolute', left: -110, top: 200, opacity: win, ...txt(30, 700, C.teal, true)}}>val</div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      {S.on('5.40s') ? <div style={{position: 'absolute', left: 560, top: 760, opacity: S.lin('5.40s', 10, 6) * (1 - cam), ...txt(30, 600, C.dim), fontStyle: 'italic'}}>a ghost token for one pointer</div> : null}
    </>
  );
};

export const F08: React.FC = () => {
  const S = useS();
  const I = {x: 100, y: 240, w: 840, h: 740}, II = {x: 980, y: 240, w: 840, h: 740};
  const fill1 = S.lin('s1', 10), fill2 = S.lin('s2', 10);
  const rule = (r: typeof I, n: string, t: string, f: number) => (
    <div style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: 24, border: `3px solid ${rgba(C.teal, 0.3 + 0.5 * f)}`, background: rgba(C.teal, 0.04 * f), opacity: S.lin(0, 12), boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 28, top: 22, display: 'flex', alignItems: 'baseline', gap: 18}}>
        <span style={{...txt(52, 800, C.teal)}}>{n}</span>
        <span style={{...txt(36, 700, C.text), opacity: f}}>{t}</span>
      </div>
    </div>
  );
  // card I
  const pull = bell((S.f - S.at('4.48s')) / 26);
  const move = S.ease('9.44s', 22);
  const kx = lerp(I.x + 60, I.x + 330, move), ky = lerp(I.y + 260, I.y + 400, move);
  const who = S.on('12.40s');
  // card II
  const drain = S.ease('24.00s', 18);
  const lay = S.ease('26.32s', 20);
  const lift = S.ease('27.84s', 26);
  return (
    <>
      <H color={C.teal}>Two rules</H>
      {rule(I, 'I', "can't be copied", fill1)}
      {rule(II, 'II', 'ghost', fill2)}
      {/* rule I */}
      {S.on('s1') ? (
        <div style={{opacity: fill1}}>
          {/* the desk tray */}
          <div style={{position: 'absolute', left: I.x + 40, top: I.y + 380, width: 240, height: 30, borderRadius: '0 0 14px 14px', border: `3px solid ${C.slate}`, borderTop: 'none'}} />
          <div style={{position: 'absolute', left: I.x + 40, top: I.y + 418, ...txt(24, 600, C.slate)}}>desk tray</div>
          {/* holders */}
          {S.on('9.44s') ? (
            <>
              <div style={{position: 'absolute', left: I.x + 310, top: I.y + 380, width: 240, height: 160, borderRadius: 14, border: `3px solid ${who ? C.gold : C.blue}`, boxShadow: who ? `0 0 24px ${rgba(C.gold, 0.6)}` : undefined, opacity: S.lin('9.44s', 10)}} />
              <div style={{position: 'absolute', left: I.x + 310, top: I.y + 548, opacity: S.lin('9.44s', 10), ...txt(26, 700, C.blue, true)}}>push_back</div>
            </>
          ) : null}
          {S.on('14.08s') ? (
            <>
              <div style={{position: 'absolute', left: I.x + 580, top: I.y + 380, width: 220, height: 160, borderRadius: 14, border: `3px dashed ${C.line}`, opacity: S.lin('14.08s', 10)}} />
              <div style={{position: 'absolute', left: I.x + 580, top: I.y + 548, opacity: S.lin('14.08s', 10), ...txt(26, 700, '#6a707c', true)}}>pop_front</div>
              <div style={{position: 'absolute', left: I.x + 600, top: I.y + 440, width: 180, textAlign: 'center', opacity: S.lin('14.08s', 10), ...txt(24, 600, '#6a707c'), fontStyle: 'italic'}}>empty</div>
            </>
          ) : null}
          {/* the door, small */}
          <div style={{position: 'absolute', left: I.x + 620, top: I.y + 330 - HG.FY * 0.7, width: 1, height: 1, transform: 'scale(0.7)', transformOrigin: '0 0'}}>
            <Door noSign r={{x: 0, plate: '#212', glow: who ? C.gold : undefined, glowA: 0.6}} />
          </div>
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <line x1={kx + 170} y1={ky + 20} x2={I.x + 620} y2={I.y + 260} stroke={who ? C.gold : C.teal} strokeWidth={who ? 5 : 3} strokeDasharray="8 7" />
          </svg>
          {/* the pulled duplicate and its band */}
          {pull > 0.01 ? (
            <>
              <div style={{position: 'absolute', left: kx + 90, top: ky + 30, width: 200 * pull + 10, height: 50, background: rgba(C.teal, 0.25), borderTop: `2px dashed ${C.teal}`, borderBottom: `2px dashed ${C.teal}`}} />
              <KeyCard x={kx + 200 * pull} y={ky - 70 * pull} w={190} h={108} c={{ward: '#212', op: 0.75}} />
            </>
          ) : null}
          <KeyCard x={kx} y={ky} w={190} h={108} c={{ward: '#212'}} />
          {S.on('5.76s') ? <div style={{position: 'absolute', left: I.x + 40, top: I.y + 130, opacity: S.lin('5.76s', 10), ...txt(36, 700, C.text)}}>one per pointer</div> : null}
          {S.on('9.44s') ? <div style={{position: 'absolute', left: I.x + 40, top: I.y + 186, width: 540, opacity: S.lin('9.44s', 10, 6), ...txt(28, 500, C.dim), whiteSpace: 'normal'}}>ownership does the alias tracking: whoever holds it is the only one who can use the pointer</div> : null}
          {S.on('16.88s') ? (
            <div style={{position: 'absolute', left: I.x + 40, top: I.y + 610, opacity: 0.85 * S.lin('16.88s', 12), ...txt(28, 500, C.dim)}}>
              separation logic{S.on('18.56s') ? <span style={{opacity: S.lin('18.56s', 10)}}>: <span style={{fontFamily: MONO, color: C.text}}>p ↦ v</span></span> : null}
              {S.on('18.56s') ? <div style={{marginTop: 6, opacity: S.lin('18.56s', 10, 6), fontStyle: 'italic'}}>a points-to assertion, as a Rust value</div> : null}
            </div>
          ) : null}
        </div>
      ) : null}
      {/* rule II */}
      {S.on('s2') ? (
        <div style={{opacity: fill2}}>
          <CodeCard x={II.x + 40} y={II.y + 360} w={620} s={26} gut lines={[
            {t: 'pub struct List<T> {', m: 'c'}, {t: '    first: *const Link<T>,', m: 'c'}, {t: '    last: *const Link<T>,', m: 'c'}, {t: '}', m: 'c'},
          ]} />
          {/* the tracing sheet with the card drawn on it */}
          <div style={{position: 'absolute', left: lerp(II.x + 300, II.x + 340, lay) + lift * 520, top: lerp(II.y + 140, II.y + 330, lay) - lift * 260, width: 440, height: 250, transform: `rotate(${-4 * lift}deg)`, opacity: 1 - lift}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 6, background: rgba('#e8f0ff', 0.13 * lay), border: lay > 0 ? `2px solid ${rgba('#e8f0ff', 0.4 * lay)}` : undefined}} />
            <KeyCard x={110} y={60} w={220} h={120} c={{ward: '#212', fill: lerp(0.85, 0.06, drain), dashed: drain > 0.5 ? undefined : false}} />
            {lay > 0.5 ? <div style={{position: 'absolute', left: 14, top: 8, opacity: (lay - 0.5) * 2, ...txt(24, 600, C.dim), fontStyle: 'italic'}}>tracing sheet: proof only</div> : null}
          </div>
          {S.on('24.00s') ? <div style={{position: 'absolute', left: II.x + 40, top: II.y + 130, opacity: S.lin('24.00s', 10), ...txt(32, 600, C.text), width: 260, whiteSpace: 'normal'}}>exists only for the proof</div> : null}
          {S.on('27.84s') ? <div style={{position: 'absolute', left: II.x + 40, top: II.y + 560, opacity: S.lin('27.84s', 10), ...txt(28, 600, C.dim), fontStyle: 'italic'}}>compiled: the sheet comes off</div> : null}
          {S.on('30.72s') ? <div style={{position: 'absolute', left: II.x + 40, top: II.y + 620, transform: `scale(${S.sp('30.72s')})`, transformOrigin: 'left center'}}><Chip color={C.green} size={32}>0 bytes at run time</Chip></div> : null}
          {S.on('26.32s') ? <Illus x={II.x + 560} y={II.y + 30} t="illustration" at="26.32s" /> : null}
        </div>
      ) : null}
    </>
  );
};

export const F09: React.FC = () => {
  const S = useS();
  const pos = {x: 420, y: 196, k: 0.82};
  const rackP = S.ease('6.24s', 16);
  const cards = stdCards({tether: 0}).map((c, i) => {
    const p = S.ease('7.60s', 12, i * 8);
    return {...c, op: p, dy: -90 * (1 - p), tether: S.ease('9.36s', 14, i * 3)};
  });
  // the type, read inside out
  const T = {x: 960, y: 800, s: 38};
  const cw = T.s * 0.6;
  const type = 'Ghost<Seq<Perm<*const Link<T>>>>';
  const box = (a: number, b: number, k: string, c: string, lab: string, dashed: boolean, depth: number) => {
    const p = S.ease(k, 12);
    if (p <= 0) return null;
    const pad = 8 + depth * 12;
    const LY = T.y + T.s * 1.3 + 8 + 3 * 12 + 14;
    return (
      <>
      <div style={{position: 'absolute', left: T.x + a * cw - pad + 6, top: LY, opacity: p, ...txt(26, 700, c, true), borderLeft: `3px solid ${c}`, paddingLeft: 6}}>{lab}</div>
      <div style={{position: 'absolute', left: T.x + a * cw - pad, top: T.y - pad, width: (b - a) * cw + 2 * pad, height: T.s * 1.3 + 2 * pad, border: `3px ${dashed ? 'dashed' : 'solid'} ${c}`, borderRadius: 10 + depth * 3, opacity: p, transform: `scale(${1.08 - 0.08 * p})`}} />
      </>
    );
  };
  const erased = S.ease('21.76s', 12);
  const s2 = S.lin('s2', 12);
  const rack2 = S.ease('26.72s', 16);
  return (
    <>
      <H color={C.teal}>Keep the permits in the list</H>
      <Hall pos={pos} rooms={stdRooms()} rack={rackP} cards={cards} />
      <Illus x={1600} y={140} t="illustration" />
      {/* s1: the struct with its new field */}
      <div style={{opacity: 1 - s2}}>
        <CodeCard x={80} y={730} w={800} s={26} gut at="s1" lines={[
          {t: 'pub struct List<T> {', m: 'c'}, {t: '    first: *const Link<T>,', m: 'c'}, {t: '    last: *const Link<T>,', m: 'c'},
          {t: '    seq: Ghost<Seq<Perm<*const Link<T>>>>,', m: 'h', at: '10.88s'}, {t: '}', m: 'c'},
        ]} hl={[{at: '10.88s', a: 4, b: 4, c: C.teal}]} />
        {erased > 0 ? <div style={{position: 'absolute', left: 84, top: 730 + 2 + 13 + 3 * 37.7, width: 792, height: 37.7, border: `3px dashed ${C.teal}`, borderRadius: 6, opacity: erased}} /> : null}
        {S.on('13.84s') ? (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.5 * erased}}>
            <div style={{position: 'absolute', left: T.x, top: T.y, ...txt(T.s, 700, C.text, true), opacity: S.lin('13.84s', 8)}}>
              <span style={{color: S.on('20.16s') ? C.teal : C.dim}}>Ghost&lt;</span><span style={{color: S.on('17.12s') ? C.violet : C.dim}}>Seq&lt;</span><span style={{color: S.on('15.32s') ? C.teal : C.dim}}>Perm&lt;</span><span style={{color: C.blue}}>*const Link&lt;T&gt;</span><span style={{color: S.on('15.32s') ? C.teal : C.dim}}>&gt;</span><span style={{color: S.on('17.12s') ? C.violet : C.dim}}>&gt;</span><span style={{color: S.on('20.16s') ? C.teal : C.dim}}>&gt;</span>
            </div>
            {box(15, 31, '13.84s', C.blue, 'pointer', false, 0)}
            {box(10, 32, '15.32s', C.teal, 'Perm', false, 1)}
            {box(6, 33, '17.12s', C.violet, 'Seq', false, 2)}
            {box(0, 34, '20.16s', C.teal, 'Ghost', true, 3)}
            <div style={{position: 'absolute', left: T.x, top: T.y - 74, opacity: S.lin('13.84s', 10), ...txt(26, 600, C.dim), fontStyle: 'italic'}}>read from the inside out</div>
          </div>
        ) : null}
      </div>
      {/* s2: new */}
      {S.on('s2') ? (
        <>
          <CodeCard x={80} y={740} w={1180} s={22} gut at="s2" lines={[
            {t: 'pub fn new() -> List<T> {', m: 'c'},
            {t: '    List { first: std::ptr::null(), last: std::ptr::null(), seq: Seq::new() }', m: 'c'},
            {t: '}', m: 'c'},
          ]} marks={[{at: 's2', line: 2, a: 62, b: 77, c: C.teal}]} />
          {rack2 > 0 ? (
            <div style={{position: 'absolute', left: 1360, top: 760, width: 420, height: 130, border: `3px dashed ${C.teal}`, borderRadius: 14, opacity: 1, clipPath: `inset(0 ${100 - rack2 * 100}% 0 0)`}} />
          ) : null}
          {S.on('27.44s') ? <div style={{position: 'absolute', left: 1360, top: 900, opacity: S.lin('27.44s', 10), ...txt(30, 700, C.violet, true)}}>Seq::empty()</div> : null}
          {S.on('26.72s') ? <div style={{position: 'absolute', left: 1420, top: 805, opacity: S.lin('26.72s', 10, 10), ...txt(26, 600, C.dim), fontStyle: 'italic'}}>no slots, no cost</div> : null}
        </>
      ) : null}
    </>
  );
};
