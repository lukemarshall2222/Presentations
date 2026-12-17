// Scenes for section 3: Tuple and unit-like structs (S3-1 … S3-4)
import React from 'react';
import {C, FONT, MONO, rgba, useS, H, Svg, Ring} from '../kit';
import {RustCard, rustGeom, CompilerMessage, msgGeom, paintRust} from '../rustkit';
import {Illus} from '../fx';
import {Sheet, sheetRooms, titleRect, Banner, Cap, ColBox, Over, QCard, Mark, Bubble, lerp, clamp01, txt, mo, mix, interpolate, CL, MONOF, TB} from '../motifs';

// ---------------------------------------------------------------- S3-1
const TUP = `struct Color(i32, i32, i32);
struct Point(i32, i32, i32);

let black = Color(0, 0, 0);
let origin = Point(0, 0, 0);`;
export const F14: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 250, CS = 32;
  const A = {x: 820, y: 250, w: 1000, h: 300};
  const B = {x: 820, y: 600, w: 1000, h: 300};
  const NM = ['red', 'green', 'blue'];
  const lit = S.ease('4.56s', 12);
  const erase = S.ease('10.40s', 26);
  const under = S.ease('12.96s', 22);
  const meet = S.ease('20.00s', 24);
  const tA = titleRect(A.x, A.y, A.w, A.h, 300), tB = titleRect(B.x, B.y + (1 - under) * -350, B.w, B.h, 300);
  const rA = sheetRooms(A.x, A.y, A.w, A.h, 3, 3);
  const zeros = (at: string) => S.on(at) ? '0' : undefined;
  const label = (i: number, ra: typeof rA) => {
    // an eraser passes left to right over the names, leaving the type
    const ex = rA[0].x + erase * (rA[2].x + rA[2].w - rA[0].x);
    const gone = clamp01((ex - (ra[i].x + 60)) / 80);
    return <span>{gone < 1 ? <span style={{opacity: 1 - gone}}>{mo(NM[i] + ': ', C.text)}</span> : null}{mo('i32', C.teal)}</span>;
  };
  const rooms = (at: string, ra: typeof rA) => [0, 1, 2].map(i => ({label: label(i, ra), labelO: 1 - 0.55 * lit * (1 - S.ease('10.40s', 10)), val: zeros(at), valS: 34}));
  // the title blocks, out of their sheets, meeting in the lower left
  const MX = 100, MY = 690;
  const posA = {x: lerp(tA.x, MX, meet), y: lerp(tA.y, MY, meet)}, posB = {x: lerp(B.x + B.w - 330, MX + 360, meet), y: lerp(B.y + B.h - 30 - TB, MY, meet)};
  const block = (p: {x: number; y: number}, t: string) => (
    <div style={{position: 'absolute', left: p.x, top: p.y, width: lerp(300, 260, meet), height: TB, boxSizing: 'border-box', border: `2px solid ${C.slate}`, background: '#1f2a2c', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.teal, true)}}>{t}</div>
  );
  return (
    <>
      <H color={C.blue} at="0.00s">Tuple structs</H>
      <RustCard code={TUP} x={CX} y={CY} s={CS} at="6.08s" lineAt={[undefined, '12.96s', '18.64s', '18.64s', '19.20s']}
        hl={[{line: 0, at: '11.12s', color: C.teal, from: 12, to: 27}, {line: 1, at: '12.96s', color: C.teal, from: 12, to: 27}]} />
      {under > 0 ? <Sheet x={B.x} y={B.y + (1 - under) * -350} w={B.w} h={B.h} o={clamp01(under * 2)} title={meet > 0 ? undefined : 'Point'} titleW={300} titleS={32} illus={false} rooms={rooms('19.20s', rA)} /> : null}
      <Sheet x={A.x} y={A.y} w={A.w} h={A.h} o={S.ease('2.08s', 14)} title={meet > 0 ? undefined : S.on('12.40s') ? 'Color' : ''} titleFill={lit} titleW={300} titleS={32} illus={false} rooms={rooms('18.64s', rA)} />
      {/* the eraser */}
      {erase > 0 && erase < 1 ? (
        <div style={{position: 'absolute', left: rA[0].x + erase * (rA[2].x + rA[2].w - rA[0].x) - 40, top: rA[0].y + 4, width: 80, height: 44, borderRadius: 8, background: '#e8b4b8', border: `2px solid ${rgba('#000000', 0.3)}`, boxShadow: '0 6px 12px rgba(0,0,0,0.4)'}} />
      ) : null}
      {meet > 0 ? <>{block(posA, 'Color')}{block(posB, 'Point')}</> : null}
      {meet >= 1 ? <div style={{position: 'absolute', left: MX + 284, top: MY - 6, opacity: S.ease('20.00s', 10, 20), ...txt(60, 800, C.red, true)}}>≠</div> : null}
      <Illus x={A.x + A.w - 190} y={A.y - 44} at="2.08s" />
      <Cap at="16.80s" x={100} y={560} w={680} s={32} c={C.text}>a name for the whole; only types for the parts</Cap>
      <Banner at="23.04s" x={100} y={850} w={700} s={32}>each struct you define is its own type</Banner>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 (pause beat)
const E0308 = `error[E0308]: mismatched types
 --> src/main.rs:9:17
  |
9 |     takes_color(Point(0, 0, 0));
  |
  |
  |`;
export const F15: React.FC = () => {
  const S = useS();
  const MX = 100, MY = 560, MS = 26;
  const mg = msgGeom(0, 0, MS);
  const car = S.ease('13.01s', 16);
  const lab = S.lin('13.01s', 30, 10);
  const dash = S.ease('21.27s', 14);
  const drop = S.ease('21.27s', 10, 12);
  const LABEL = 'expected `Color`, found `Point`';
  const gold = S.ease('15.77s', 10);
  const redT = S.ease('18.21s', 10);
  const msgLines = E0308.split('\n');
  // the message opens with header, --> and source line on "mismatched"; the underline rows only get their gutters
  const shown = msgLines.map((l, i) => i <= 3 ? l : i === 4 ? (S.on('13.01s') ? l : '') : (S.on('21.27s') ? l : '')).join('\n');
  const LBL = (c0: number) => (
    <span>{LABEL.slice(0, Math.round(LABEL.length * lab)).split(/(`Color`|`Point`)/).map((p, k) => (
      <span key={k} style={{color: C.red, fontWeight: 700, background: /`(Color|Point)`/.test(p) ? rgba(C.red, 0.25 * redT) : undefined, borderRadius: 4}}>{p}</span>
    ))}</span>
  );
  return (
    <>
      <H color={C.gold} at="0.00s">Your turn: a Point where a Color goes?</H>
      <QCard x={100} y={250} w={1450} at="0.24s">
        <div style={{...txt(32, 600, C.text, true), whiteSpace: 'pre'}}>{paintRust('fn takes_color(c: Color) -> i32 { c.0 }')}</div>
        <div style={{...txt(32, 600, C.text, true), whiteSpace: 'pre', marginTop: 8, opacity: S.ease('2.96s', 10), position: 'relative'}}>
          {paintRust('takes_color(Point(0, 0, 0));')}
          {gold > 0 ? <div style={{position: 'absolute', left: 17 * 32 * 0.6 - 4, top: 0, width: 9 * 32 * 0.6 + 8, height: 40, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), borderRadius: 8, opacity: gold}} /> : null}
        </div>
        <div style={{...txt(36, 700, C.gold), marginTop: 14, opacity: S.ease('4.56s', 10)}}>Does it compile?</div>
        <Mark x={1300} y={20} s={80} p={S.ease('9.25s', 14)} cross />
      </QCard>
      <Ring x={1760} y={190} />
      <div style={{position: 'absolute', left: MX + 4, top: MY - 36, opacity: S.ease('11.17s', 10), ...txt(22, 600, C.dim)}}>cargo build · trimmed</div>
      <CompilerMessage text={shown} x={MX} y={MY} s={MS} at="11.17s" stagger={3} w={Math.round(68 * MS * 0.6 + 72)}>
        {/* the caret row, drawn stroke by stroke */}
        {S.on('13.01s') ? (
          <Over g={mg} line={4} col={20} s={MS} style={{fontWeight: 700}}>
            <span style={{color: C.red}}>{'^'.repeat(Math.round(14 * car))}</span>{car >= 1 ? <span>{' '}{LBL(0)}</span> : null}
          </Over>
        ) : null}
        {gold > 0 ? <ColBox g={mg} line={3} a={25} b={34} c={C.gold} o={gold} fill={0.12} /> : null}
        {S.on('21.27s') ? <Over g={mg} line={4} col={8} s={MS} style={{fontWeight: 700, color: C.blue}}>{'-'.repeat(Math.round(11 * dash))}</Over> : null}
        {drop > 0 ? <Over g={mg} line={5} col={8} s={MS} style={{fontWeight: 700, color: C.blue, opacity: drop}}>|</Over> : null}
        {drop > 0 ? <Over g={mg} line={6} col={8} s={MS} style={{fontWeight: 700, color: C.blue, opacity: drop}}>arguments to this function are incorrect</Over> : null}
      </CompilerMessage>
      <Cap at="17.54s" x={100} y={910} w={1720} s={34} c={C.text} center>same values inside, different types: a {mo('Color', C.teal)} can't be handed a {mo('Point', C.teal)} by mistake</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-3
const USE = `let origin = Point(0, 0, 0);
let a = origin.0;

let Point(x, y, z) = origin;`;
export const F16: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 250, CS = 34;
  const gl = rustGeom(0, 0, CS);
  const P = {x: 820, y: 340, w: 1000, h: 330};
  const rr = sheetRooms(P.x, P.y, P.w, P.h, 3, 3);
  const bub = S.ease('4.92s', 12);
  const litAt = ['6.48s', '7.36s', '8.08s'];
  const lit = (i: number) => S.ease(litAt[i], 8) * (1 - S.ease('s2', 12));
  const cut = S.ease('9.40s', 14);
  const flash = S.on('14.96s') ? Math.sin(Math.PI * clamp01((S.f - S.at('14.96s')) / 16)) : 0;
  const cutAt = ['15.76s', '16.00s', '16.32s'];
  const XYZ = ['x', 'y', 'z'];
  return (
    <>
      <H color={C.blue} at="0.00s">Using a tuple struct</H>
      <RustCard code={USE} x={CX} y={CY} s={CS} at="0.88s" lineAt={[undefined, '6.48s', '13.28s', '13.28s']}
        hl={[{line: 1, at: '6.48s', color: C.gold, out: 's2'}]}>
        <ColBox g={gl} line={3} a={4} b={9} c={C.gold} o={S.ease('13.28s', 10)} fill={0.12 + 0.3 * flash} w={3 + 3 * flash} />
      </RustCard>
      <Sheet x={P.x} y={P.y} w={P.w} h={P.h} o={S.ease('0.88s', 14)} title="Point" titleW={300} titleS={32} titleFill={flash} illus={false}
        rooms={[0, 1, 2].map(i => {
          const c = S.ease(cutAt[i], 12);
          return {label: mo('i32', C.teal), val: '0', valS: 36, fillC: C.gold, fillA: 0.16 * lit(i), edge: cut > 0 ? mix(C.slate, C.orange, cut) : undefined, dashed: cut > 0.5 && c < 1, edgeW: 3, labelO: 1 - c, valO: 1 - c};
        })} />
      {/* grid bubbles along the top edge */}
      <Svg>
        {[0, 1, 2].map(i => (
          <g key={i}>
            {bub > 0 ? <line x1={rr[i].x + rr[i].w / 2} y1={P.y - 22} x2={rr[i].x + rr[i].w / 2} y2={rr[i].y} stroke={rgba(C.slate, 0.6 * bub)} strokeWidth={1.5} strokeDasharray="10 4 2 4" /> : null}
            <Bubble x={rr[i].x + rr[i].w / 2} y={P.y - 52} t={String(i)} o={bub} lit={lit(i)} />
          </g>
        ))}
      </Svg>
      <Illus x={P.x + P.w - 470} y={P.y - 132} t="the drawing's grid numbers, not code" at="4.92s" />
      <Cap at="4.92s" x={100} y={560} w={680} s={34} c={C.text} out="s2">by position, like a tuple</Cap>
      {/* the rooms, cut free into tiles */}
      {[0, 1, 2].map(i => {
        const c = S.ease(cutAt[i], 18);
        if (c <= 0) return null;
        const r = rr[i];
        const x = lerp(r.x + 10, r.x + r.w / 2 - 90, c), y = lerp(r.y, 760, c);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: lerp(r.w - 20, 180, c), height: lerp(r.h, 150, c), boxSizing: 'border-box', border: `3px solid ${C.gold}`, background: C.panel, borderRadius: 10, transform: `rotate(${(1 - c) * 0 + Math.sin(Math.PI * c) * (i - 1) * 6}deg)`}}>
            <div style={{position: 'absolute', left: 14, top: 8, ...txt(30, 700, C.text, true)}}>{XYZ[i]}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', ...txt(40, 700, C.gold, true)}}>0</div>
          </div>
        );
      })}
      <Cap at="13.28s" x={100} y={560} w={680} s={34} c={C.gold}>destructuring names the type</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-4
const UNIT = `struct AlwaysEqual;
let subject = AlwaysEqual;`;
export const F17: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 260, CS = 34;
  const g = rustGeom(CX, CY, CS);
  const SX = 1000, SY = 340, SW = 820, SH = 480;
  const tr = titleRect(SX, SY, SW, SH, 320);
  const grow = S.ease('4.32s', 26);
  const inner = {x: SX + 22, y: SY + 22, w: SW - 44, h: SH - 44};
  const bx = lerp(tr.x, inner.x, grow), by = lerp(tr.y, inner.y, grow), bw = lerp(tr.w, inner.w, grow), bh = lerp(tr.h, inner.h, grow);
  const dimD = S.ease('22.56s', 16);
  const ghost = (at: string, t: string, x: number) => {
    if (!S.on(at)) return null;
    const p = S.ease(at, 10), st = S.ease(at, 12, 12);
    return (
      <div style={{position: 'absolute', left: x, top: g.lineTop(1) + 2, opacity: 0.85 * p, ...txt(CS, 600, C.dim, true)}}>
        {t}
        <div style={{position: 'absolute', left: -6, top: '52%', height: 4, width: `${(100 + 12) * st}%`, background: C.red, borderRadius: 2}} />
      </div>
    );
  };
  const unit = S.ease('15.68s', 24);
  const hooks = S.ease('20.96s', 20);
  return (
    <>
      <H color={C.blue} at="0.00s">Unit-like structs</H>
      <RustCard code={UNIT} x={CX} y={CY} s={CS} at="5.44s" lineAt={[undefined, '7.84s']} />
      {ghost('8.72s', '{ }', CX + 26 * CS * 0.6 + 100)}
      {ghost('9.92s', '( )', CX + 26 * CS * 0.6 + 220)}
      <Cap at="9.92s" x={100} y={g.lineTop(1) + 120} w={760} s={34} c={C.text}>no fields, no brackets</Cap>
      {/* the rail of empty hooks above the sheet */}
      {hooks > 0 ? (
        <Svg>
          <line x1={SX} y1={SY - 60} x2={SX + SW * hooks} y2={SY - 60} stroke={C.slate} strokeWidth={4} />
          {[0, 1, 2, 3, 4, 5].map(k => {
            const hx = SX + 70 + k * 135;
            return hx < SX + SW * hooks ? <path key={k} d={`M${hx},${SY - 60} L${hx},${SY - 38} A10,10 0 1 1 ${hx - 18},${SY - 34}`} fill="none" stroke={C.slate} strokeWidth={3} /> : null;
          })}
        </Svg>
      ) : null}
      {hooks > 0 ? <div style={{position: 'absolute', left: SX, top: SY - 112, opacity: hooks, ...txt(30, 700, C.dim)}}>behaviour</div> : null}
      <Sheet x={SX} y={SY} w={SW} h={SH} rooms={[]} noRooms o={S.ease('1.92s', 14)} titleO={grow > 0 ? 0 : 1} illus={false} />
      {S.on('4.32s') ? (
        <div style={{position: 'absolute', left: bx, top: by, width: bw, height: bh, boxSizing: 'border-box', border: `2px solid ${C.slate}`, background: rgba(C.teal, 0.08 + 0.1 * S.ease('4.32s', 10)), display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - 0.55 * dimD}}>
          <div style={{...txt(lerp(30, 72, grow), 700, C.teal, true)}}>AlwaysEqual</div>
        </div>
      ) : null}
      {dimD > 0 ? <div style={{position: 'absolute', left: SX, top: SY + SH + 14, opacity: dimD, ...txt(32, 700, C.dim)}}>no data</div> : null}
      <Illus x={SX + SW - 190} y={SY + SH + 16} at="1.92s" />
      {/* like the unit type */}
      {S.on('12.08s') ? (
        <div style={{position: 'absolute', left: 100, top: 560, width: 700, height: 300, opacity: S.ease('12.08s', 12), boxSizing: 'border-box', borderRadius: 20, border: `2.5px solid ${rgba(C.teal, 0.7)}`, background: rgba(C.teal, 0.07)}}>
          <div style={{position: 'absolute', left: 30, top: 22, ...txt(36, 700, C.text)}}>like the unit type</div>
          <svg width={700} height={300} style={{position: 'absolute', left: 0, top: 0}}>
            <path d="M330,100 Q290,180 330,260" pathLength={1} fill="none" stroke={C.teal} strokeWidth={9} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - unit} />
            <path d="M370,100 Q410,180 370,260" pathLength={1} fill="none" stroke={C.teal} strokeWidth={9} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - unit} />
          </svg>
          <div style={{position: 'absolute', left: 30, bottom: 20, opacity: unit, ...txt(28, 600, C.dim)}}>{mo('()', C.teal)}: nothing between</div>
        </div>
      ) : null}
      <Banner at="26.32s" x={100} y={900} w={1720} s={34}>a type to hang behaviour on, with no data to store</Banner>
    </>
  );
};
