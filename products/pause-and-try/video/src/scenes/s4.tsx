// Scenes for section 4: Problem 4, every path from U
import React from 'react';
import {C, FONT, MONO, rgba, useS, Ring, rnd} from '../kit';
import {Illus} from '../fx';
import {Tm, QCard, Strip, RuleMini, Plain, Note, Glow, txt, cw, useP, useFade, mo, paint} from '../motifs';

type K = string | number;
const U = '(λz. zxz)((λy. xy)x)';

// ---------------------------------------------------------------- F10 Q: every path from U
/** A puzzle-magazine answer form: a label and a blank (or filled) line. */
const Blank: React.FC<{label: string; at: K; fill?: React.ReactNode; fillAt?: K; w?: number; s?: number}> = ({label, at, fill, fillAt, w = 360, s = 32}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 12);
  const f = fillAt !== undefined && S.on(fillAt) ? S.ease(fillAt, 12) : 0;
  return (
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 16, opacity: p, transform: `translateX(${(1 - p) * 24}px)`, whiteSpace: 'nowrap'}}>
      <span style={txt(s, 700, C.text)}>{label}</span>
      <span style={{display: 'inline-block', width: w * p, height: s * 1.3, borderBottom: `3px solid ${C.slate}`, position: 'relative'}}>
        {f > 0 ? <span style={{position: 'absolute', left: 10, bottom: 2, opacity: f, ...txt(s, 700, C.green, true)}}>{fill}</span> : null}
      </span>
    </div>
  );
};

export const F10: React.FC = () => {
  return (
    <>
      <QCard k={4} h={620}>
        <div style={{position: 'absolute', left: 40, top: 84, ...txt(34, 600, C.text)}}>Find every redex in U, all the ways to reduce it, and its normal form.</div>
        <div style={{position: 'absolute', left: 40, top: 160, ...txt(56, 600, C.text, true), lineHeight: '73px'}}>U :=</div>
        <Tm x={210} y={160} s={56} t={U} />
        <div style={{position: 'absolute', left: 40, top: 290, width: 900, height: 290, borderRadius: 14, border: `2px solid ${C.line}`, background: '#efe9dc08'}}>
          <div style={{position: 'absolute', left: 24, top: 14, ...txt(24, 800, C.dim), letterSpacing: 2.5, textTransform: 'uppercase'}}>answers</div>
          <div style={{position: 'absolute', left: 24, top: 58, display: 'flex', flexDirection: 'column', gap: 22}}>
            <Blank label="redexes:" at="2.32s" />
            <Blank label="ways to reduce:" at="5.28s" />
            <Blank label="normal form:" at="7.04s" />
          </div>
        </div>
        <Illus x={760} y={598 - 60} at="2.32s" />
      </QCard>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F11 W: three paths, one answer
type Room = {x: number; y: number; t: string; at: K; glow?: [number, number][]; green?: boolean};
const RS = 30;
const RoomBox: React.FC<{r: Room; lit?: number}> = ({r, lit = 0}) => {
  const S = useS();
  if (!S.on(r.at)) return null;
  const p = S.sp(r.at, 0, {damping: 16});
  const w = r.t.length * cw(RS) + 40;
  const col = r.green ? C.green : C.slate;
  return (
    <div style={{position: 'absolute', left: r.x, top: r.y, width: w, height: 64, opacity: Math.min(1, p * 1.6), transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: 'left center'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: r.green ? rgba(C.green, 0.14) : C.panel2, border: `2.5px solid ${rgba(col, r.green ? 1 : 0.7)}`, boxShadow: r.green ? `0 0 24px ${rgba(C.green, 0.35)}` : undefined}} />
      {(r.glow || []).map(([a, b], k) => <Glow key={k} x={20} y={4} s={RS} a={a} b={b} o={1 - lit} />)}
      <Tm x={20} y={4} s={RS} t={r.t} w={600} />
    </div>
  );
};
/** A maze corridor: a wide dark passage with hairline walls that opens (draws) along its path. */
const Corridor: React.FC<{d: string; len: number; at: K; dur?: number; lit?: number; label?: string; lx?: number; ly?: number}> = ({d, len, at, dur = 16, lit = 0, label, lx = 0, ly = 0}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, dur);
  const off = len * (1 - p);
  const col = lit > 0 ? `rgba(95,217,154,${0.35 + 0.65 * lit})` : rgba(C.amber, 0.75);
  return (
    <g>
      <path d={d} fill="none" stroke={C.line} strokeWidth={34} strokeLinejoin="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={off} />
      <path d={d} fill="none" stroke={C.bg} strokeWidth={28} strokeLinejoin="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={off} />
      <path d={d} fill="none" stroke={col} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={off} />
      {label ? <text x={lx} y={ly} fill={C.amber} fontFamily={FONT} fontWeight={800} fontSize={24} opacity={p}>{label}</text> : null}
    </g>
  );
};

export const F11: React.FC = () => {
  const S = useS();
  const P = useP();
  const fade = useFade();
  const UX = 520, UY = 214, us = 46;
  const lit = P('22.64s', 16);
  const A: Room = {x: 610, y: 380, t: '(λy. xy)x x ((λy. xy)x)', at: '8.80s', glow: [[0, 9], [13, 22]]};
  const B: Room = {x: 1150, y: 345, t: 'xx x ((λy. xy)x)', at: '19.60s'};
  const Cc: Room = {x: 1150, y: 470, t: '(λy. xy)x x (xx)', at: '21.04s'};
  const D: Room = {x: 610, y: 755, t: '(λz. zxz)(xx)', at: '12.64s'};
  const X: Room = {x: 1580, y: 595, t: 'xxx(xx)', at: '23.92s', green: true};
  // faint maze walls (illustration)
  const walls: string[] = [];
  for (let i = 0; i < 26; i++) {
    const x = 420 + Math.floor(rnd('wx' + i) * 26) * 54, y = 340 + Math.floor(rnd('wy' + i) * 10) * 54;
    walls.push(rnd('wd' + i) > 0.5 ? `M${x} ${y} h54` : `M${x} ${y} v54`);
  }
  const g1 = fade('3.24s'), g2 = fade('4.40s');
  return (
    <>
      <Strip k={4}>Every redex, every path, and the normal form of {mo('U := ' + U, C.text)}</Strip>
      <RuleMini glow={[{row: 3, at: 'glow'}, {row: 3, at: 'first'}, {row: 3, at: 'split'}, {row: 4, at: 'meet', dur: 50}]} />
      {/* U with its two redexes */}
      <div style={{position: 'absolute', left: 420, top: UY, ...txt(us, 600, C.text, true), lineHeight: `${us * 1.3}px`}}>U ≡</div>
      <Glow x={UX} y={UY} s={us} a={0} b={20} o={g1 * (1 - lit * 0.7)} />
      <Glow x={UX} y={UY} s={us} a={10} b={19} o={g2 * (1 - lit * 0.7)} fill={0.3} />
      <Tm x={UX} y={UY} s={us} t={U} />
      <Note x={UX + 20 * cw(us) + 30} y={UY - 2} at="3.24s" c={C.amber} s={28}>R1: the whole term</Note>
      <Note x={UX + 20 * cw(us) + 30} y={UY + 34} at="4.40s" c={C.amber} s={28}>R2: the argument</Note>
      {/* the maze */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={410} y={330} width={1420} height={510} rx={10} fill="none" stroke={rgba(C.dim, 0.35)} strokeWidth={2} opacity={S.lin(0, 12)} />
        {walls.map((w, i) => <path key={i} d={w} stroke={rgba(C.dim, 0.22)} strokeWidth={2} opacity={S.lin(0, 12)} />)}
        <Corridor d="M500 627 H560 V412 H610" len={330} at="first" label="R1" lx={572} ly={520} lit={lit} />
        <Corridor d="M500 627 H560 V787 H610" len={290} at="10.80s" label="R2" lx={572} ly={740} lit={lit} />
        <Corridor d="M1080 412 H1110 V377 H1150" len={110} at="split" lit={lit} />
        <Corridor d="M1080 412 H1110 V502 H1150" len={160} at="split" lit={lit} />
        <Corridor d="M1490 377 H1530 V610 H1580" len={330} at="22.64s" lit={lit} />
        <Corridor d="M1490 502 H1530 V627 H1580" len={210} at="22.64s" lit={lit} />
        <Corridor d="M890 787 H1530 V644 H1580" len={860} at="22.64s" dur={20} lit={lit} />
      </svg>
      <Note x={1150} y={300} at="19.60s" c={C.amber} s={24}>left copy first</Note>
      <Note x={1150} y={542} at="21.04s" c={C.amber} s={24}>right copy first</Note>
      <div style={{position: 'absolute', left: 430, top: 595, width: 70, height: 64, borderRadius: 12, background: C.panel2, border: `2.5px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 700, C.text, true)}}>U</div>
      <RoomBox r={A} lit={lit} />
      <RoomBox r={D} lit={lit} />
      <RoomBox r={B} lit={lit} />
      <RoomBox r={Cc} lit={lit} />
      <RoomBox r={X} />
      <Note x={1580} y={668} at="23.92s" c={C.green} s={24}>β-normal form</Note>
      <Illus x={1690} y={800} at={0} />
      {/* callback: the answer form fills in */}
      <div style={{position: 'absolute', left: 430, top: 860, display: 'flex', gap: 40, opacity: S.on('23.92s') ? S.lin('23.92s', 10, 8) : 0, whiteSpace: 'nowrap'}}>
        <span style={txt(28, 700, C.dim)}>redexes: <span style={txt(28, 800, C.green, true)}>2</span></span>
        <span style={txt(28, 700, C.dim)}>ways to reduce: <span style={txt(28, 800, C.green, true)}>3</span></span>
        <span style={txt(28, 700, C.dim)}>normal form: <span style={txt(28, 800, C.green, true)}>xxx(xx)</span></span>
      </div>
      <Plain>The order changes the amount of work, not the answer.</Plain>
    </>
  );
};
