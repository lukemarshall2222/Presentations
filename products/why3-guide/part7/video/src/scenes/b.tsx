// Chapter 2: private and abstract records.
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {sphere} from '@remotion/effects/sphere';
import {C, FONT, MONO, In, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, Code, W, Lb, Note, ChipAt, lerp, clamp01, MiniComb, FLOOR} from './_shared';

// ---------------------------------------------------------------- S0201 Private: an interface, not a value
const VALS = `val create (n: int) : t
  ensures { result.a = n }
val incr (x: t) : unit
  writes  { x.a }
  ensures { x.a = old x.a + 1 }`;
const CARD = {fx: 80, fy: 240, fw: 1760, fh: 720};
const Q0 = {x: 100, y: 474, w: 760, h: 311};       // the card's own rectangle
const Q1 = {x: 1078, y: 622, w: 724, h: 297};      // the implementation's two body slots
const uv = (x: number, y: number) => [(x - CARD.fx) / CARD.fw, (y - CARD.fy) / CARD.fh] as const;
/** The printed interface card, laid out at 1760 x 720 (shown scaled, or corner-pinned). */
const InterfaceCard: React.FC = () => (
  <div style={{width: CARD.fw, height: CARD.fh, boxSizing: 'border-box', background: '#f4ecd8', borderRadius: 30, border: '8px solid #c9b68a', padding: '40px 70px', color: '#1d1a14'}}>
    <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 60, color: '#7a2b1c', letterSpacing: 4}}>INTERFACE</div>
    <div style={{fontFamily: MONO, fontSize: 64, lineHeight: 1.32, whiteSpace: 'pre', marginTop: 18, color: '#1d1a14'}}>
      {VALS.split('\n').map((l, i) => <div key={i} style={{color: '#1d1a14'}}>{l.split(/(val|ensures|writes|old|result|unit|int)/).map((t, k) => <span key={k} style={{color: /^(val)$/.test(t) ? '#1f4fa8' : /^(ensures|writes)$/.test(t) ? '#6a2fa8' : '#1d1a14', fontWeight: /^(val|ensures|writes)$/.test(t) ? 700 : 500}}>{t}</span>)}</div>)}
    </div>
  </div>
);
const Padlock: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d="M-9,-2 v-8 a9,9 0 0 1 18,0 v8" fill="none" stroke={C.gold} strokeWidth={4} />
    <rect x={-13} y={-3} width={26} height={20} rx={4} fill={C.gold} />
  </g>
);
export const S0201: React.FC = () => {
  const S = useS();
  const toCard = S.lin('card', 14);
  const pinOn = S.on('pin');
  const ks = [0, 10, 20, 30];
  const corner = (i: number) => S.ease('pin', 20, ks[i]);
  const c0 = [[Q0.x, Q0.y], [Q0.x + Q0.w, Q0.y], [Q0.x + Q0.w, Q0.y + Q0.h], [Q0.x, Q0.y + Q0.h]];
  const c1 = [[Q1.x, Q1.y], [Q1.x + Q1.w, Q1.y], [Q1.x + Q1.w, Q1.y + Q1.h], [Q1.x, Q1.y + Q1.h]];
  // corners move one by one; each lifts a little on the way
  const cp = c0.map((p, i) => {
    const t = corner(i);
    return uv(lerp(p[0], c1[i][0], t), lerp(p[1], c1[i][1], t) - Math.sin(Math.PI * t) * 60);
  });
  const frame = S.sp('impl', 0, {damping: 18});
  return (
    <>
      <H color={C.gold}>Private: an interface, not a value</H>
      <MiniComb />
      <Svg><Padlock x={1488} y={112} o={S.lin('lock', 12, 6)} /></Svg>
      <In at="lock" x={100} y={250}><Code code={`type t = private { mutable a: int; b: bool }`} size={28} hl={[1]} hlColor={C.gold} tag="copied from the source" /></In>
      <In at="create" x={100} y={378} from="left"><Code code={`let create () = { a = 42; b = true }`} size={28} /></In>
      <ChipAt at="create" d={14} x={780} y={394} name="cannot build" status="invalid" size={26} />
      {/* the val block: code, then a printed card */}
      <In at="vals" x={Q0.x} y={Q0.y - 6} from="up">
        <div style={{opacity: 1 - toCard}}><Code code={VALS} size={28} w={Q0.w} /></div>
      </In>
      {S.on('card') && !pinOn ? (
        <div style={{position: 'absolute', left: Q0.x, top: Q0.y, width: CARD.fw, height: CARD.fh, transform: `scale(${Q0.w / CARD.fw})`, transformOrigin: '0 0', opacity: toCard}}><InterfaceCard /></div>
      ) : null}
      {/* the implementation frame */}
      {S.on('impl') ? (
        <div style={{position: 'absolute', left: 1060 + (1 - frame) * 300, top: 450, width: 760, height: 510, opacity: Math.min(1, frame * 1.5), borderRadius: 22, border: `3px solid ${C.slate}`, background: rgba(C.panel2, 0.9), boxSizing: 'border-box', padding: 20, color: C.text}}>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.dim}}>another module: the implementation</div>
          <div style={{marginTop: 12}}><Code code={`type t = { mutable a: int; b: bool }`} size={24} /></div>
          {['create: body', 'incr: body'].map((t, i) => (
            <div key={t} style={{position: 'absolute', left: 18, top: 170 + i * 155, width: 720, height: 140, boxSizing: 'border-box', border: `3px dashed ${C.line}`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, color: C.dim}}>{t}</div>
          ))}
        </div>
      ) : null}
      <Illus x={1580} y={402} at="impl" d={8} />
      {pinOn ? (
        <Fx x={CARD.fx} y={CARD.fy} w={CARD.fw} h={CARD.fh} effects={[cornerPin({topLeft: cp[0], topRight: cp[1], bottomRight: cp[2], bottomLeft: cp[3]})]}>
          <InterfaceCard />
        </Fx>
      ) : null}
      <Lb at="pin" d={50} x={1060} y={972} w={760} center s={28} c={C.gold} wt={700}>its bodies must meet these contracts</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0202 Ghost fields model the contents
const TOK = [3, 7, 7, 12];
const SEQ = 's = [3; 7; 7; 12]';
const BALL = {x: 260, y: 300, w: 1400, h: 700, r: 230};
const BallSkin: React.FC<{glow: number[]}> = ({glow}) => (
  <div style={{width: BALL.w, height: BALL.h, background: 'radial-gradient(circle at 50% 50%, #3b3f5c, #262a40)', position: 'relative', color: C.text}}>
    {[0, 1].map(rep => (
      <div key={rep} style={{position: 'absolute', left: rep * BALL.w / 2 + 40, top: BALL.h / 2 - 50, height: 100, display: 'flex', alignItems: 'center', gap: 0, fontFamily: MONO, fontWeight: 700, fontSize: 64, color: FLOOR.ghost, whiteSpace: 'pre'}}>
        <span>s = [</span>
        {TOK.map((n, i) => <span key={i} style={{color: glow[i] > 0 ? C.gold : FLOOR.ghost, textShadow: glow[i] > 0 ? `0 0 ${20 * glow[i]}px ${C.gold}` : undefined}}>{n}{i < 3 ? '; ' : ''}</span>)}
        <span>]</span>
      </div>
    ))}
    <div style={{position: 'absolute', left: 0, right: 0, top: BALL.h / 2 - 58, height: 4, background: rgba(FLOOR.ghost, 0.35)}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: BALL.h / 2 + 54, height: 4, background: rgba(FLOOR.ghost, 0.35)}} />
  </div>
);
export const S0202: React.FC = () => {
  const S = useS();
  const wrap = S.ease('ghost', 24);
  const rad = lerp(30, BALL.r, wrap);
  const rotY = 40 + (S.f - S.at('ghost')) * 0.45;
  const glow = TOK.map((_, i) => S.on('sorted', i * 6) ? clamp01(S.lin('sorted', 8, i * 6)) : 0);
  const fold = S.ease('abstract', 18);
  const ballCx = BALL.x + BALL.w / 2, ballCy = BALL.y + BALL.h / 2;
  return (
    <>
      <H color={FLOOR.ghost}>Ghost fields model the contents</H>
      <MiniComb />
      {/* the queue lane */}
      <In at="row" x={560} y={430} w={800} h={130} from="fade">
        <div style={{position: 'absolute', inset: 0, borderTop: `3px solid ${C.line}`, borderBottom: `3px solid ${C.line}`, opacity: 1 - wrap}} />
      </In>
      {S.on('row') ? TOK.map((n, i) => {
        const x0 = 620 + i * 180, y0 = 455;
        const x = lerp(x0, ballCx - 40, wrap), y = lerp(y0, ballCy - 40, wrap);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 80, height: 80, borderRadius: 40, background: C.blue, border: `3px solid ${C.text}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.bg, opacity: S.lin('row', 10, i * 4) * (1 - wrap), transform: `scale(${1 - 0.6 * wrap})`}}>{n}</div>;
      }) : null}
      <Lb at="row" d={10} x={560} y={380} s={26} c={C.dim} it wt={500}>what's inside: four integers</Lb>
      <Illus x={1220} y={380} at="row" d={10} />
      {S.on('ghost') ? (
        <Fx x={BALL.x} y={BALL.y} w={BALL.w} h={BALL.h} effects={[sphere({radius: rad, rotationY: rotY, rotationX: -8, position: [0.5, 0.5], shading: 0.5, render: 'front'})]}>
          <BallSkin glow={glow} />
        </Fx>
      ) : null}
      <Lb at="ghost" d={22} x={1250} y={560} s={26} c={FLOOR.ghost} wt={600}>only the ghost model shows</Lb>
      <In at="ghost" d={30} x={100} y={890} from="up">
        <div style={{opacity: 1 - 0.45 * fold}}><Code code={`type queue = private { mutable ghost s: seq int }`} size={28} /></div>
      </In>
      <In at="sorted" d={20} x={1250} y={640} from="pop">
        <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold, border: `2.5px solid ${C.gold}`, borderRadius: 10, padding: '6px 14px', background: rgba(C.gold, 0.1)}}>invariant {'{'} sorted {'}'}</div>
      </In>
      <Illus x={1250} y={704} at="sorted" d={24} />
      <In at="abstract" x={1000} y={890} from="right">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.gold}}>=</div>
          <Code code={`type queue = abstract { mutable s: seq int }`} size={28} hl={[1]} hlColor={C.teal} />
        </div>
      </In>
      <Lb at="abstract" d={20} x={1060} y={850} s={24} c={C.dim} it wt={500}>every field ghost: say abstract</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0203 Recursive records; equal fields, equal records
const stripes = (seed: string) => {
  let h = 7;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) % 9973;
  return Array.from({length: 14}, (_, i) => { h = (h * 73 + 19) % 9973; return {w: 3 + (h % 4) * 3, gap: 4 + ((h >> 3) % 3) * 3}; });
};
const Barcode: React.FC<{seed: string; x: number; y: number; h?: number; c?: string}> = ({seed, x, y, h = 70, c = '#1d1a14'}) => {
  let cx = x;
  return <g>{stripes(seed).map((s, i) => { const r = <rect key={i} x={cx} y={y} width={s.w} height={h} fill={c} />; cx += s.w + s.gap; return r; })}</g>;
};
const RecTag: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={400} height={210} rx={14} fill="#f4ecd8" stroke="#c9b68a" strokeWidth={4} />
    <text x={20} y={44} fontFamily={MONO} fontSize={28} fill="#1d1a14">a = 5</text>
    <Barcode seed="a=5" x={176} y={16} h={56} />
    <text x={20} y={140} fontFamily={MONO} fontSize={28} fill="#1d1a14">b = true</text>
    <Barcode seed="b=true" x={176} y={110} h={56} />
  </g>
);
export const S0203: React.FC = () => {
  const S = useS();
  const slide = S.ease('same', 30);
  const beam = S.on('same', 30) ? interpolate(S.f - S.at('same', 30), [0, 34], [0, 1], CL) : 0;
  const merge = S.ease('same', 18, 70);
  const by = 600;
  const xA = lerp(-900, 130, slide), xB = lerp(-460, 570, slide);
  const mx = (xA + xB) / 2;
  const ax = lerp(xA, mx, merge), bx = lerp(xB, mx, merge);
  const beamX = 140 + beam * 800;
  const green = S.on('same', 64);
  return (
    <>
      <H color={C.teal}>Recursive records; equal fields, equal records</H>
      <MiniComb />
      <In at="rec" x={100} y={250}><Code code={`type t = { a: int; next: option t }`} size={30} tag="copied from the source" /></In>
      {['invariant', 'mutable', 'private'].map((t, i) => (
        <In key={t} at="no" d={i * 6} x={100 + i * 300} y={396} from="pop">
          <div style={{display: 'flex', alignItems: 'center', gap: 10, color: C.text}}>
            <div style={{position: 'relative', fontFamily: MONO, fontSize: 28, color: C.dim, padding: '4px 12px', border: `2px solid ${C.line}`, borderRadius: 8}}>{t}
              <div style={{position: 'absolute', left: 4, right: 4, top: '50%', height: 4, background: W.invalid}} /></div>
            <div style={{width: 34, height: 34, borderRadius: 17, background: W.invalid, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✗</div>
          </div>
        </In>
      ))}
      <Lb at="no" d={20} x={1000} y={402} s={26} c={C.dim} it wt={500}>not for a recursive record</Lb>
      {/* the checkout belt */}
      <Svg>
        <g opacity={S.lin('same', 10)}>
          <rect x={100} y={by + 230} width={900} height={36} rx={18} fill="#262c40" stroke="#4a5272" strokeWidth={3} />
          {Array.from({length: 22}, (_, i) => {
            const off = (slide * 160 + i * 42) % 900;
            return <line key={i} x1={110 + off} y1={by + 236} x2={110 + off} y2={by + 260} stroke="#4a5272" strokeWidth={3} />;
          })}
          <g opacity={merge < 1 ? 1 : 0}><RecTag x={ax} y={by} /></g>
          <RecTag x={bx} y={by} />
        </g>
        {beam > 0 && beam < 1 ? <line x1={beamX} y1={by - 20} x2={beamX} y2={by + 220} stroke={green ? W.proved : W.invalid} strokeWidth={5} opacity={0.9} /> : null}
        {green ? <rect x={mx - 10} y={by - 12} width={420} height={234} rx={18} fill="none" stroke={W.proved} strokeWidth={4} opacity={S.lin('same', 10, 64)} /> : null}
      </Svg>
      <Illus x={100} y={by - 60} at="same" d={4} />
      <Lb at="same" d={70} x={100} y={by + 290} s={28} c={W.proved} wt={700}>every field matches: the same record</Lb>
      <In at="gen" x={1060} y={470} from="right"><Code code={`predicate r'eq (a b : r) = a.f = b.f /\\ ...\naxiom r'inj: forall a b : r. r'eq a b -> a = b`} size={24} tag="copied from the source" /></In>
      <Lb at="gen" d={10} x={1060} y={624} w={760} s={24} c={C.dim} it wt={500}>generated for non-private records with an invariant</Lb>
      <Lb at="hint" x={1060} y={700} s={26} c={C.dim} wt={600}>to use it:</Lb>
      <In at="hint" d={4} x={1060} y={744}><Code code={`by r'eq a b`} size={28} /></In>
      <In at="hint" d={12} x={1420} y={744}><Code code={`assert { r'eq a b }`} size={28} /></In>
    </>
  );
};
