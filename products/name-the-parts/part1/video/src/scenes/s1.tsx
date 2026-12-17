// Scenes for section 1: Define and build (S1-1 … S1-6)
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {glow} from '@remotion/effects/glow';
import {wave} from '@remotion/effects/wave';
import {C, rgba, useS, H, Svg, Arrow} from '../kit';
import {RustCard, rustGeom, CompilerMessage, msgGeom, paintRust} from '../rustkit';
import {Fx, Illus} from '../fx';
import {Sheet, sheetRooms, titleRect, userRooms, USER_F, USER_V, Leader, Cloud, DimLine, Banner, Cap, ColBox, Over, Pin, lerp, clamp01, txt, mo, mix, interpolate, CL, MONOF, Rect} from '../motifs';

// ---------------------------------------------------------------- S1-1
const USER = `struct User {
    active: bool,
    username: String,
    email: String,
    sign_in_count: u64,
}`;
export const F03: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 250, CS = 34;
  const SX = 820, SY = 250, SW = 1000, SH = 560;
  const rr = sheetRooms(0, 0, SW, SH, 4, 2);
  const fAt = ['13.20s', '14.88s', '15.68s', '17.52s'];
  const open = S.ease('5.28s', 16);
  // the sheet laid flat on the table, 21.52 s for about 1.4 s
  const tilt = S.ease('21.52s', 42);
  const TL: [number, number] = [lerp(0, 0.12, tilt), lerp(0, 0.16, tilt)], TR: [number, number] = [lerp(1, 0.88, tilt), lerp(0, 0.16, tilt)];
  const BR: [number, number] = [1, lerp(1, 0.8, tilt)], BL: [number, number] = [0, lerp(1, 0.8, tilt)];
  const pinP = (i: number) => S.sp('21.52s', 42 + i * 4);
  const corners = [TL, TR, BR, BL].map(([u, v]) => ({x: SX + u * SW, y: SY + v * SH}));
  const empty = S.ease('23.68s', 12);
  const under = S.ease('24.80s', 22);
  const outer = S.ease('7.60s', 22);
  return (
    <>
      <H color={C.blue} at="0.00s">Defining a struct</H>
      <RustCard code={USER} x={CX} y={CY} s={CS} at="2.24s" lineAt={[undefined, fAt[0], fAt[1], fAt[2], fAt[3], '7.60s']}
        hl={[{line: 0, at: '5.28s', color: C.teal, from: 7, to: 11}]} />
      <Cap at="5.28s" x={100} y={660} w={680} s={34} c={C.dim}>{mo('struct', C.violet)} + a name for the whole</Cap>
      <Cap at="9.60s" x={100} y={720} w={680} s={34} c={C.text}>fields: each a name and a type</Cap>
      {/* the drafting table, under the sheet once it is laid down */}
      {tilt > 0 ? <div style={{position: 'absolute', left: SX - 40, top: SY + SH * 0.1, width: SW + 80, height: SH * 0.82 + 40, borderRadius: 18, background: rgba(C.slate, 0.1 * tilt), border: `2px solid ${rgba(C.slate, 0.3 * tilt)}`}} /> : null}
      {/* a second, blank sheet slides out from under the pinned one */}
      {under > 0 ? (
        <Sheet x={SX + 40 + 60 * under} y={SY + SH * 0.8 - 300 + 300 * under} w={SW - 120} h={250} rooms={[]} noRooms tb={0} paper="#232833" o={clamp01(under * 3)} />
      ) : null}
      {open > 0 ? (
        <Fx x={SX} y={SY} w={SW} h={SH} effects={tilt > 0 ? [cornerPin({topLeft: TL, topRight: TR, bottomRight: BR, bottomLeft: BL})] : []}>
          <Sheet x={0} y={0} w={SW} h={SH} o={open} title="User" titleS={34} illus={false}
            rooms={USER_F.map(([n, t], i) => ({name: n, type: t, draw: S.ease(fAt[i], 16), labelO: S.ease(fAt[i], 12, 8), val: 'empty', valC: C.dim, valO: empty, valS: 26}))} ls={28}>
            <svg width={SW} height={SH} style={{position: 'absolute', left: 0, top: 0}}>
              <rect x={rr[0].x - 8} y={rr[0].y - 8} width={rr[1].x + rr[1].w - rr[0].x + 16} height={rr[3].y + rr[3].h - rr[0].y + 16} pathLength={1} fill="none" stroke={C.text} strokeWidth={4} strokeDasharray="1 1" strokeDashoffset={1 - outer} />
            </svg>
          </Sheet>
        </Fx>
      ) : null}
      {open > 0 ? <div style={{position: 'absolute', left: SX + SW - 300, top: SY + SH + 14, opacity: open * (1 - S.lin('s2', 10)), ...txt(28, 600, C.teal)}}>↑ a name for the whole</div> : null}
      <Illus x={SX} y={SY - 46} at="5.28s" />
      <Svg>{corners.map((c, i) => <Pin key={i} x={c.x} y={c.y} p={tilt >= 1 ? pinP(i) : 0} />)}</Svg>
      <Banner at="21.52s" d={20} x={100} y={880} w={680} s={32}>a template: on its own it holds no data</Banner>
    </>
  );
};

// ---------------------------------------------------------------- S1-2
const INST = `let user1 = User {
    active: true,
    username: String::from("someusername123"),
    email: String::from("someone@example.com"),
    sign_in_count: 1,
};`;
const SHUF = `let user1 = User {
    email: String::from("someone@example.com"),
    sign_in_count: 1,
    active: true,
    username: String::from("someusername123"),
};`;
const ORDER2 = [2, 3, 0, 1]; // shuffled line i+1 holds field ORDER2[i]
export const F04: React.FC = () => {
  const S = useS();
  const CS = 26;
  const C1 = {x: 100, y: 240}, C2 = {x: 1010, y: 240};
  const g1 = rustGeom(C1.x, C1.y, CS), g2 = rustGeom(C2.x, C2.y, CS);
  const cardBottom = C1.y + 44 + 6 * CS * 1.5;
  const S1 = {x: 100, y: 570, w: 820, h: 430}, S2 = {x: 1000, y: 570, w: 820, h: 430};
  const r1 = sheetRooms(S1.x, S1.y, S1.w, S1.h, 4, 2), r2 = sheetRooms(S2.x, S2.y, S2.w, S2.h, 4, 2);
  const L1 = INST.split('\n'), L2 = SHUF.split('\n');
  const valCol = (l: string) => l.indexOf(': ') + 2;
  const valTxt = (l: string) => l.slice(valCol(l)).replace(/,$/, '');
  const ul = S.ease('16.64s', 14);
  const dimOrder = S.ease('19.44s', 16);
  // travelling values: from just below the card, under their line's value column, into the room of their key
  const travel = (g: ReturnType<typeof rustGeom>, L: string[], line: number, room: Rect, at: string, d: number) => {
    const p = S.ease(at, 20, d);
    if (p <= 0 || p >= 1) return null;
    const l = L[line];
    const x0 = g.colX(valCol(l)), y0 = cardBottom + 12;
    const x1 = room.x + room.w / 2 - 120, y1 = room.y + room.h / 2 - 8;
    const f = USER_F.findIndex(([n]) => l.trim().startsWith(n + ':'));
    return <div style={{position: 'absolute', left: lerp(x0, x1, p), top: lerp(y0, y1, p) - 30 * Math.sin(Math.PI * p), opacity: clamp01(p * 4), ...txt(24, 700, C.gold, true), whiteSpace: 'pre'}}>{USER_V[f]}</div>;
  };
  const landed1 = (i: number) => S.on('8.88s', 20 + i * 8);
  const landed2 = (f: number) => S.on('13.44s', 30 + ORDER2.indexOf(f) * 6);
  const rooms = (land: (i: number) => boolean) => userRooms(USER_V.map((v, i) => land(i) ? v : undefined), USER_F.map(() => ({ul, ulC: C.gold})));
  return (
    <>
      <H color={C.blue} at="0.00s">An instance</H>
      <RustCard code={INST} x={C1.x} y={C1.y} s={CS} at="2.24s" lineAt={[undefined, '5.44s', '5.44s', '5.44s', '5.44s', '5.44s']}
        dimLines={[{lines: [1, 2, 3, 4], at: '19.44s'}]}>
        {[1, 2, 3, 4].map(i => {
          const p = S.on('7.84s') ? interpolate(S.f, [S.at('7.84s'), S.at('7.84s', 6), S.at('7.84s', 18)], [0, 1, 0], CL) : 0;
          return <ColBox key={i} g={rustGeom(0, 0, CS)} line={i} a={L1[i].indexOf(':')} b={L1[i].indexOf(':') + 1} c={C.gold} o={p} pad={4} />;
        })}
      </RustCard>
      <RustCard code={SHUF} x={C2.x} y={C2.y} s={CS} at="13.44s" dimLines={[{lines: [1, 2, 3, 4], at: '19.44s'}]} />
      {/* order numbers beside each card's lines, dimming away on "positions." */}
      {S.on('16.64s') ? [1, 2, 3, 4].map(i => (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: C1.x - 44, top: g1.lineTop(i), height: g1.lh, lineHeight: `${g1.lh}px`, opacity: S.ease('16.64s', 10) * (1 - dimOrder), ...txt(24, 700, C.dim, true)}}>{i}</div>
          <div style={{position: 'absolute', left: C2.x - 44, top: g2.lineTop(i), height: g2.lh, lineHeight: `${g2.lh}px`, opacity: S.ease('16.64s', 10) * (1 - dimOrder), ...txt(24, 700, C.dim, true)}}>{i}</div>
        </React.Fragment>
      )) : null}
      <Sheet x={S1.x} y={S1.y} w={S1.w} h={S1.h} o={S.ease('0.76s', 14)} style={{transform: `translateY(${(1 - S.ease('0.76s', 18)) * 120}px)`}} title="user1: User" titleW={300} titleS={28}
        rooms={rooms(landed1)} vs={24} />
      {S.on('13.44s') ? <Sheet x={S2.x} y={S2.y} w={S2.w} h={S2.h} o={S.ease('13.44s', 14)} title="user1: User" titleW={300} titleS={28} rooms={rooms(landed2)} vs={24} /> : null}
      {[0, 1, 2, 3].map(i => <React.Fragment key={i}>{travel(g1, L1, i + 1, r1[i], '8.88s', i * 8)}</React.Fragment>)}
      {[0, 1, 2, 3].map(i => <React.Fragment key={'b' + i}>{travel(g2, L2, i + 1, r2[ORDER2[i]], '13.44s', 10 + i * 6)}</React.Fragment>)}
      {S.on('15.28s') ? <div style={{position: 'absolute', left: 960 - 22, top: 740, opacity: S.ease('15.28s', 10), transform: `scale(${0.6 + 0.4 * S.sp('15.28s')})`, ...txt(72, 800, C.green, true)}}>=</div> : null}
      <Cap at="19.44s" x={1010} y={C2.y + 44 + 6 * CS * 1.5 + 20} w={810} s={32} c={C.text} center>names match values to fields, not positions</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-3
const MUT = `let mut user1 = User {
    active: true,
    username: String::from("someusername123"),
    email: String::from("someone@example.com"),
    sign_in_count: 1,
};

user1.email =
    String::from("anotheremail@example.com");`;
export const F05: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 240, CS = 28;
  const SX = 1000, SY = 240, SW = 820, SH = 540;
  const rr = sheetRooms(SX, SY, SW, SH, 4, 2);
  const em = rr[2];
  const cloud = S.ease('12.16s', 24);
  const oldO = 1 - S.ease('12.16s', 16, 12);
  const neu = S.ease('15.12s', 10);
  const lift = S.ease('6.64s', 10) * (1 - S.ease('7.44s', 10));
  const glowOn = S.on('15.12s');
  const gk = interpolate(S.f, [S.at('15.12s'), S.at('15.12s', 8), S.at('16.16s', 6)], [0, 1, 0.55], CL);
  const RX = 100, RY = 720, WY = 800;
  const swing = S.ease('10.80s', 14);
  const lx1 = lerp(RX + 360, RX + 360, swing), ly1 = lerp(RY + 22, WY + 22, swing);
  return (
    <>
      <H color={C.blue} at="0.00s">Reading and writing a field</H>
      <RustCard code={MUT} x={CX} y={CY} s={CS} at="0.72s" lineAt={[undefined, undefined, undefined, undefined, undefined, undefined, undefined, '10.80s', '10.80s']}
        hl={[{line: 0, at: '8.48s', color: C.violet, from: 4, to: 7}, {line: 7, at: '10.80s', color: C.gold}, {line: 8, at: '10.80s', color: C.gold}]} />
      <Sheet x={SX} y={SY} w={SW} h={SH} o={S.ease('0.72s', 14)} title="user1: User" titleW={300} titleS={28} vs={24}
        rooms={userRooms(USER_V, [{}, {}, {valO: oldO, valDy: -10 * lift}, {}])} />
      {/* the new value, lettered in under a glow */}
      {neu > 0 ? (
        <Fx x={em.x + 2} y={em.y + em.h / 2 - 40} w={em.w - 4} h={96} effects={glowOn && gk > 0 ? [glow({radius: 24, intensity: Math.max(0, 2.4 * gk), color: C.green})] : []}>
          <div style={{position: 'absolute', left: 0, top: 30, width: em.w - 4, textAlign: 'center', ...txt(22, 700, C.green, true), clipPath: `inset(0 ${100 - 100 * neu}% 0 0)`}}>"anotheremail@example.com"</div>
        </Fx>
      ) : null}
      <In0 at="2.00s" x={RX} y={RY}><span style={txt(36, 700, C.dim, true)}>read:  </span><span style={txt(36, 700, C.text, true)}>user1.email</span></In0>
      <In0 at="10.80s" x={RX} y={WY}><span style={txt(36, 700, C.dim, true)}>write: </span><span style={txt(36, 700, C.text, true)}>user1.email = …</span></In0>
      <Svg>
        <path d={`M${lerp(RX + 18 * 21.6 + 16, RX + 22 * 21.6 + 16, swing)},${ly1} L${em.x + 260},${ly1} L${em.x + 260},${em.y + em.h - 6}`} fill="none" stroke={C.text} strokeWidth={2.5}
          pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('4.56s', 16)} opacity={S.on('4.56s') ? 1 : 0} />
        {S.on('4.56s', 14) ? <circle cx={em.x + 260} cy={em.y + em.h - 6} r={7} fill={C.text} /> : null}
        <Cloud r={{x: em.x + 6, y: em.y + 6, w: em.w - 12, h: em.h - 12}} p={cloud} c={C.gold} pad={0} arc={30} />
      </Svg>
    </>
  );
};
const In0: React.FC<{at: string; x: number; y: number; children?: React.ReactNode}> = ({at, x, y, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return <div style={{position: 'absolute', left: x, top: y, opacity: S.ease(at, 10), transform: `translateY(${(1 - S.ease(at, 12)) * 14}px)`, whiteSpace: 'pre'}}>{children}</div>;
};

// ---------------------------------------------------------------- S1-4
const NOMUT = `let user1 = User { /* … */ };
user1.email = String::from("anotheremail@example.com");`;
const E0594 = `error[E0594]: cannot assign to \`user1.email\`, as \`user1\` is not declared as mutable
  --> src/main.rs:15:5
   |
15 |     user1.email = String::from("anotheremail@example.com");
   |     ^^^^^^^^^^^ cannot assign
   |
help: consider changing this to be mutable
   |
 9 |     let mut user1 = User {
   |         +++`;
export const F06: React.FC = () => {
  const S = useS();
  const SX = 1420, SY = 240, SW = 400, SH = 760;
  const rr = sheetRooms(SX, SY, SW, SH, 4, 1);
  const tr = titleRect(SX, SY, SW, SH, 300);
  const MX = 100, MY = 410, MS = 24;
  const mg = msgGeom(0, 0, MS);
  // the mut tag: hovers over email on "one", slides to the title block on "whole", fades there
  const tagIn = S.ease('2.00s', 12);
  const slide = S.ease('5.20s', 20);
  const tagO = tagIn * (1 - S.lin('5.20s', 14, 22));
  const tx = lerp(rr[2].x + rr[2].w - 110, tr.x + tr.w / 2 - 40, slide), ty = lerp(rr[2].y - 18, tr.y - 50, slide);
  // the wave, 22.72–24.3 s, amplitude easing in and out
  const wv = S.on('22.72s') && !S.on('24.30s') ? Math.sin(Math.PI * interpolate(S.f, [S.at('22.72s'), S.at('24.30s')], [0, 1], CL)) : 0;
  const phase = (S.f - S.at('22.72s')) * 0.35;
  // the message builds on its words
  const lineAt = (i: number) => i === 0 ? '9.76s' : i <= 2 ? '9.76s' : i <= 5 ? '10.92s' : '16.68s';
  return (
    <>
      <H color={C.blue} at="0.00s">All or nothing</H>
      <Cap at="5.20s" x={100} y={420} w={1200} s={48} c={C.text} out="7.28s" italic={false}>mutability belongs to the <span style={{color: C.violet}}>whole instance</span></Cap>
      <RustCard code={NOMUT} x={100} y={240} s={28} at="7.28s" hl={[{line: 1, at: '8.44s', color: C.gold}]} />
      {/* the compiler message, part by part */}
      {S.on('9.76s') ? (
        <CompilerMessage text={E0594.split('\n').map((l, i) => S.on(lineAt(i)) ? l : '').join('\n')} x={MX} y={MY} s={MS} at="9.76s" stagger={2}>
          {S.on('17.68s') ? <Over g={mg} line={9} col={13} s={MS} cover="#101216" style={{color: C.green, fontWeight: 700, clipPath: `inset(0 ${100 - 100 * S.ease('17.68s', 12)}% 0 0)`}}>+++</Over> : null}
          {S.on('17.68s') ? <Over g={mg} line={8} col={13} s={MS} cover="#101216" style={{color: C.green, fontWeight: 700}}><span style={{color: C.violet}}>mut</span></Over> : null}
        </CompilerMessage>
      ) : null}
      {S.on('9.76s') ? <div style={{position: 'absolute', left: MX + 8, top: MY - 36, opacity: S.ease('9.76s', 10)}}><div style={txt(22, 600, C.dim)}>cargo build</div></div> : null}
      <Fx x={SX - 30} y={SY - 30} w={SW + 60} h={SH + 30} effects={wv > 0 ? [wave({amplitude: Math.max(0, 16 * wv), wavelength: 260, phase, direction: 'vertical'})] : []}>
        <Sheet x={30} y={30} w={SW} h={SH} cols={1} o={S.ease('0.00s', 14)} title="user1: User" titleW={300} titleS={26} illus={false} vs={22} ls={24}
          rooms={userRooms(USER_V)} />
      </Fx>
      <Illus x={SX} y={SY - 46} at="0.00s" />
      {tagO > 0 ? <div style={{position: 'absolute', left: tx, top: ty, opacity: tagO, padding: '4px 14px', borderRadius: 8, background: rgba(C.violet, 0.2), border: `2.5px solid ${C.violet}`, ...txt(30, 700, C.violet, true)}}>mut</div> : null}
      <Banner at="22.72s" x={100} y={880} w={1260} s={32}>{mo('mut', C.violet)} belongs to the binding: the whole instance, never one field</Banner>
    </>
  );
};

// ---------------------------------------------------------------- S1-5
const BUILD = `fn build_user(email: String, username: String) -> User {
    User {
        active: true,
        username: username,
        email: email,
        sign_in_count: 1,
    }
}`;
export const F07: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 240, CS = 32;
  const g = rustGeom(CX, CY, CS), gl = rustGeom(0, 0, CS);
  const SX = 1340, SY = 260, SW = 480, SH = 600;
  const out = S.ease('13.36s', 28);
  const sx = lerp(g.colX(5), SX, out), sy = lerp(g.lineTop(1), SY, out);
  const dimP1 = S.ease('24.80s', 14), dimP2 = S.ease('27.12s', 14);
  const DY1 = 730, DY2 = 850;
  return (
    <>
      <H color={C.blue} at="0.00s">A function that builds one</H>
      {/* the returned sheet slides out from behind the card */}
      {S.on('13.36s') ? (
        <Sheet x={sx} y={sy} w={SW} h={SH} cols={1} o={clamp01(out * 3)} title="User" titleW={220} titleS={28} illus={false} vs={26}
          rooms={userRooms([S.on('15.84s') ? 'true' : undefined, undefined, undefined, S.on('18.16s') ? '1' : undefined])} style={{transform: `scale(${lerp(0.4, 1, out)})`, transformOrigin: '0 0'}} />
      ) : null}
      <RustCard code={BUILD} x={CX} y={CY} s={CS} at="1.84s"
        hl={[{line: 0, at: '4.16s', color: C.gold, from: 14, to: 27}, {line: 0, at: '4.88s', color: C.gold, from: 29, to: 45}, {line: 0, at: '6.64s', color: C.teal, from: 47, to: 54},
          {line: 3, at: '24.80s', color: C.gold, from: 8, to: 26}, {line: 4, at: '27.12s', color: C.gold, from: 8, to: 20}]}>
        <ColBox g={gl} line={1} a={4} b={27} lines={6} c={C.green} o={S.ease('8.36s', 12)} fill={0.06} />
        {S.on('10.72s') && !S.on('10.72s', 40) ? <Over g={gl} line={6} col={5} s={CS} o={interpolate(S.f, [S.at('10.72s'), S.at('10.72s', 8), S.at('10.72s', 26), S.at('10.72s', 40)], [0, 0.8, 0.8, 0], CL)} style={{color: C.dim, transform: `translateY(${-8 * Math.sin((S.f - S.at('10.72s')) / 6)}px)`}}>;</Over> : null}
      </RustCard>
      {out > 0.8 ? <div style={{position: 'absolute', left: SX, top: SY + SH + 14, opacity: S.ease('13.36s', 12, 22), ...txt(30, 700, C.green)}}>the value returned</div> : null}
      {out > 0.8 ? <Illus x={SX + 280} y={SY + SH + 18} /> : null}
      {/* dimension lines below the card, over the doubled names */}
      <Svg>
        <DimLine x1={g.colX(8)} x2={g.colX(26)} y={DY1} p={dimP1} label="×2" />
        <DimLine x1={g.colX(8)} x2={g.colX(20)} y={DY2} p={dimP2} label="×2" />
        {dimP1 > 0 ? <line x1={g.colX(8)} y1={g.lineTop(7) + g.lh + 30} x2={g.colX(8)} y2={DY1 - 16} stroke={rgba(C.gold, 0.5)} strokeWidth={1.5} strokeDasharray="6 6" /> : null}
      </Svg>
      {dimP1 > 0 ? <div style={{position: 'absolute', left: g.colX(8), top: DY1 + 14, opacity: dimP1, ...txt(32, 600, C.text, true)}}>{paintRust('username: username')}</div> : null}
      {dimP2 > 0 ? <div style={{position: 'absolute', left: g.colX(8), top: DY2 + 14, opacity: dimP2, ...txt(32, 600, C.text, true)}}>{paintRust('email: email')}</div> : null}
      <Cap at="23.76s" x={820} y={760} w={480} s={38} c={C.gold}>every name twice</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S1-6
const SHORT_BASE = `fn build_user(email: String, username: String) -> User {
    User {
        active: true,
        username
        email
        sign_in_count: 1,
    }
}`;
const LONG = BUILD;
export const F08: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 240, CS = 32;
  const g = rustGeom(CX, CY, CS), gl = rustGeom(0, 0, CS);
  const lift = S.ease('4.08s', 14);
  const reg = [S.ease('6.00s', 22), S.ease('7.84s', 22)];
  const NAMES = ['username', 'email'];
  const green = S.ease('10.16s', 12);
  const back = S.ease('17.44s', 20);
  const dimFade = 1 - S.ease('s1', 14);
  const blue = S.ease('13.44s', 24);
  const SX = 1380, SY = 330, SW = 440, SH = 360;
  return (
    <>
      <H color={C.blue} at="0.00s">Field init shorthand</H>
      <RustCard code={SHORT_BASE} x={CX} y={CY} s={CS} at="0.00s" w={Math.round(56 * CS * 0.6 + 72)}
        hl={[{line: 3, at: '1.76s', color: C.gold, out: '10.16s'}, {line: 4, at: '1.76s', color: C.gold, out: '10.16s'}]}>
        {[0, 1].map(k => {
          const n = NAMES[k], line = 3 + k, c0 = 8 + n.length; // ": " starts here
          const p = reg[k];
          const shift = (n.length + 2) * p; // the tracing slides left onto the first name
          return (
            <React.Fragment key={k}>
              <Over g={gl} line={line} col={c0} s={CS} o={1 - clamp01(p * 1.6)}>{paintRust(': ')}</Over>
              {/* the tracing paper, carrying the second copy and the comma */}
              <div style={{position: 'absolute', left: gl.colX(c0 + 2 - shift) - 10, top: gl.lineTop(line) - 8 * lift * (1 - p), height: gl.lh, width: (n.length + 1) * gl.cw + 20,
                background: rgba('#e8eef8', 0.12 * lift * (1 - p)), border: `1.5px solid ${rgba('#e8eef8', 0.4 * lift * (1 - p))}`, borderRadius: 4, boxShadow: lift * (1 - p) > 0.1 ? '0 6px 14px rgba(0,0,0,0.35)' : undefined}} />
              <Over g={gl} line={line} col={c0 + 2 - shift} s={CS} style={{transform: `translateY(${-8 * lift * (1 - p)}px)`, opacity: 1}}>{paintRust(n)}<span style={{color: '#cfd3dc', display: 'inline-block', transform: `translateX(0px)`}}>,</span></Over>
            </React.Fragment>
          );
        })}
        <ColBox g={gl} line={3} a={8} b={17} lines={1} c={C.green} o={green} />
        <ColBox g={gl} line={4} a={8} b={14} lines={1} c={C.green} o={green} />
      </RustCard>
      {/* the field init shorthand label, outside the card with a leader */}
      <Svg>
        {green > 0 ? <line x1={g.colX(18) + 10} y1={g.lineY(3) + g.lh / 2} x2={g.colX(30)} y2={g.lineY(3) + g.lh / 2} stroke={C.green} strokeWidth={2.5} opacity={green} /> : null}
        {/* the email parameter, routed round the card to the email line */}
        {blue > 0 ? <path d={`M${g.colX(16.5)},${g.lineTop(0) + 4} L${g.colX(16.5)},${CY - 18} L${CX - 26},${CY - 18} L${CX - 26},${g.lineY(4)} L${g.colX(8) - 8},${g.lineY(4)}`}
          pathLength={1} fill="none" stroke={C.blue} strokeWidth={3} strokeDasharray="1 1" strokeDashoffset={1 - blue} /> : null}
        {blue >= 1 ? <polygon points={`${g.colX(8) - 8},${g.lineY(4)} ${g.colX(8) - 22},${g.lineY(4) - 7} ${g.colX(8) - 22},${g.lineY(4) + 7}`} fill={C.blue} /> : null}
      </Svg>
      {green > 0 ? <div style={{position: 'absolute', left: g.colX(30) + 12, top: g.lineY(3) + g.lh / 2 - 22, opacity: green, ...txt(34, 700, C.green)}}>field init shorthand</div> : null}
      {/* S1-5's dimension lines, recalled below the card */}
      {dimFade > 0 ? (
        <>
          <Svg>
            <DimLine x1={g.colX(8)} x2={g.colX(26)} y={730} p={S.ease('1.76s', 12) * dimFade} label="×2" />
            <DimLine x1={g.colX(8)} x2={g.colX(20)} y={850} p={S.ease('1.76s', 12, 4) * dimFade} label="×2" />
          </Svg>
          <div style={{position: 'absolute', left: g.colX(8), top: 744, opacity: S.ease('1.76s', 12) * dimFade, ...txt(32, 600, C.text, true)}}>{paintRust('username: username')}</div>
          <div style={{position: 'absolute', left: g.colX(8), top: 864, opacity: S.ease('1.76s', 12, 4) * dimFade, ...txt(32, 600, C.text, true)}}>{paintRust('email: email')}</div>
        </>
      ) : null}
      {/* the long version returns in miniature; both return the same User */}
      {back > 0 ? <RustCard code={LONG} x={100} y={720} s={20} at="17.44s" style={{opacity: 0.55 * back}} /> : null}
      {back > 0 ? <Sheet x={SX} y={SY} w={SW} h={SH} cols={2} o={back} title="User" titleW={200} titleS={26} illus={false} ls={22} vs={22}
        rooms={USER_F.map(([n]) => ({label: <span style={txt(22, 600, C.text, true)}>{n}</span>}))} /> : null}
      <Svg>
        <Arrow x1={CX + 1147 + 10} y1={g.lineY(5)} x2={SX - 12} y2={SY + 150} at="17.44s" d={10} color={C.green} w={4} />
        <Arrow x1={100 + 744 + 10} y1={840} x2={SX - 12} y2={SY + 300} at="17.44s" d={14} color={rgba(C.green, 0.6)} w={4} />
      </Svg>
      <Cap at="19.04s" x={900} y={900} w={920} s={32} c={C.text} center>the same function, with less to type and less to get wrong</Cap>
    </>
  );
};
