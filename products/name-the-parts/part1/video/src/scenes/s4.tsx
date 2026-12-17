// Scenes for section 4: Owning the data (S4-1 … S4-3)
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, FONT, rgba, useS, H, Svg, Ring} from '../kit';
import {RustCard, rustGeom, CompilerMessage, msgGeom, paintRust} from '../rustkit';
import {Fx, Illus} from '../fx';
import {Sheet, sheetRooms, userRooms, USER_V, Banner, Cap, ColBox, Over, QCard, Mark, Boundary, lerp, clamp01, txt, mo, mix, interpolate, CL, Rect} from '../motifs';

const USER = `struct User {
    active: bool,
    username: String,
    email: String,
    sign_in_count: u64,
}`;
const USER_REF = `struct User {
    active: bool,
    username: &str,
    email: &str,
    sign_in_count: u64,
}`;

// ---------------------------------------------------------------- S4-1
export const F18: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 250, CS = 34;
  const g = rustGeom(CX, CY, CS);
  const A = {x: 880, y: 250, w: 760, h: 370};
  const BA: Rect = {x: A.x - 24, y: A.y - 22, w: A.w + 48, h: A.h + 44};
  const B = {x: 880, y: 708, w: 600, h: 284};
  const BB: Rect = {x: B.x - 20, y: B.y - 18, w: B.w + 40, h: B.h + 36};
  const T = {x: 1540, y: 760, w: 280, h: 150};
  const TB2: Rect = {x: T.x - 16, y: T.y - 16, w: T.w + 32, h: T.h + 32};
  const own = S.ease('8.56s', 18);
  const pulse = S.on('12.56s') ? Math.sin(Math.PI * clamp01((S.f - S.at('12.56s')) / 18)) : 0;
  const ref = S.ease('16.88s', 18);
  const arr = S.ease('16.88s', 22, 14);
  const rb = sheetRooms(B.x, B.y, B.w, B.h, 4, 2);
  const q = S.ease('23.20s', 12);
  const ax0 = rb[1].x + rb[1].w - 6, ay0 = rb[1].y + rb[1].h - 26, ax1 = T.x - 4, ay1 = T.y + 50;
  const crossX = BB.x + BB.w, crossY = lerp(ay0, ay1, (crossX - ax0) / (ax1 - ax0));
  const hov = S.on('5.12s') ? interpolate(S.f, [S.at('5.12s'), S.at('5.12s', 8), S.at('5.12s', 30), S.at('5.12s', 42)], [0, 0.75, 0.75, 0], CL) : 0;
  return (
    <>
      <H color={C.blue} at="0.00s">Why String, not a string slice</H>
      <RustCard code={USER} x={CX} y={CY} s={CS} at="0.88s" hl={[{line: 2, at: '3.84s', color: C.green, from: 14, to: 20}, {line: 3, at: '3.84s', color: C.green, from: 11, to: 17}]} />
      {hov > 0 ? [2, 3].map(i => <div key={i} style={{position: 'absolute', left: CX + 600, top: g.lineTop(i), height: g.lh, lineHeight: `${g.lh}px`, opacity: hov, transform: `translateY(${-6 * hov}px)`, ...txt(CS, 600, C.teal, true)}}>{mo('&str', C.teal)}<span style={{...txt(24, 600, C.dim), marginLeft: 12}}>?</span></div>) : null}
      {/* owned: the text inside the walls, inside the site boundary */}
      <Svg><Boundary r={BA} p={own} c={C.green} pulse={pulse} /></Svg>
      {own > 0 ? <Sheet x={A.x} y={A.y} w={A.w} h={A.h} o={own} title="User" titleW={240} vs={24} rooms={userRooms(USER_V, [{}, {valC: mix(C.gold, C.green, pulse)}, {valC: mix(C.gold, C.green, pulse)}, {}])} /> : null}
      <Cap at="12.56s" x={100} y={640} w={700} s={34} c={C.green}>owned: lives exactly as long as the instance</Cap>
      {/* borrowed: a line leaving the plot for text owned elsewhere */}
      <Svg>
        <Boundary r={BB} p={ref} c={C.slate} />
        <Boundary r={TB2} p={ref} c={C.slate} />
        {arr > 0 ? <line x1={ax0} y1={ay0} x2={lerp(ax0, ax1, arr) - 8} y2={lerp(ay0, ay1, arr)} stroke={C.orange} strokeWidth={4} /> : null}
        {arr >= 1 ? <polygon points={`${ax1},${ay1} ${ax1 - 20},${ay1 - 12} ${ax1 - 18},${ay1 + 10}`} fill={C.orange} /> : null}
      </Svg>
      {ref > 0 ? <Sheet x={B.x} y={B.y} w={B.w} h={B.h} o={ref} title="User" titleW={200} titleS={26} ls={22} vs={30} illus={false}
        rooms={[{name: 'active', type: 'bool'}, {name: 'username', type: '&str', note: '&', noteC: C.orange}, {name: 'email', type: '&str', note: '&', noteC: rgba(C.orange, 0.5)}, {name: 'sign_in_count', type: 'u64'}]} /> : null}
      {ref > 0 ? <div style={{position: 'absolute', left: B.x, top: BB.y - 44, opacity: ref, ...txt(28, 700, C.text)}}>a struct with {mo('&str', C.teal)}</div> : null}
      {arr > 0.6 ? (
        <div style={{position: 'absolute', left: T.x, top: T.y, width: T.w, height: T.h, boxSizing: 'border-box', borderRadius: 8, border: `2px solid ${C.slate}`, background: C.panel, opacity: clamp01((arr - 0.6) * 3), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
          <div style={txt(24, 700, C.gold, true)}>"someusername123"</div>
          <div style={txt(24, 600, C.dim)}>text owned elsewhere</div>
        </div>
      ) : null}
      {q > 0 ? <div style={{position: 'absolute', left: crossX - 20, top: crossY - 70, opacity: q, transform: `scale(${0.6 + 0.4 * q})`, ...txt(56, 800, C.red)}}>?</div> : null}
      <Cap at="23.20s" x={100} y={760} w={700} s={34} c={C.red}>borrowed: who keeps this alive?</Cap>
      
    </>
  );
};

// ---------------------------------------------------------------- S4-2
const E0106 = `error[E0106]: missing lifetime specifier
 --> src/main.rs:3:15
  |
3 |     username: &str,
  |               ^ expected named lifetime parameter
  |
help: consider introducing a named lifetime parameter
  |
1 ~ struct User<'a> {
2 |     active: bool,
3 ~     username: &'a str,
  |`;
export const F19: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 250, CS = 30;
  const MX = 720, MY = 250, MS = 26;
  const mg = msgGeom(0, 0, MS);
  const L = E0106.split('\n');
  const lineAt = (i: number) => i <= 2 ? '5.52s' : i <= 5 ? '6.08s' : i <= 7 ? '9.24s' : i <= 9 ? '10.80s' : '14.40s';
  const shown = L.map((l, i) => S.on(lineAt(i)) ? l : '').join('\n');
  // the season: snow 19.28–21.8 s, fading over the last 0.4 s
  const s0 = S.at('19.28s'), s1 = S.at('21.80s');
  const snowOn = S.f >= s0 && S.f < s1;
  const sT = Math.min(10, Math.max(0, (S.f - s0) / 30));
  const sO = interpolate(S.f, [s0, s0 + 8, s1 - 12, s1], [0, 1, 1, 0], CL);
  const settle = interpolate(S.f, [s0 + 10, s1], [0, 1], CL) * (1 - S.ease('24.32s', 12));
  const bars = S.ease('16.64s', 22);
  const BY1 = 820, BY2 = 884, BX = 470;
  const content = (
    <>
      <H color={C.blue} at="0.00s">Try a reference</H>
      {!S.on('0.88s', 8) ? <RustCard code={USER} x={CX} y={CY} s={CS} at={0} style={{opacity: 1 - S.lin('0.88s', 8)}} /> : null}
      {S.on('0.88s') ? <RustCard code={USER_REF} x={CX} y={CY} s={CS} at="0.88s" hl={[{line: 2, at: '0.88s', color: C.red, from: 14, to: 18}, {line: 3, at: '0.88s', color: C.red, from: 11, to: 15}]} /> : null}
      <div style={{position: 'absolute', left: MX + 4, top: MY - 2, opacity: S.ease('3.36s', 10), ...txt(24, 600, C.dim)}}>cargo build · trimmed</div>
      <CompilerMessage text={shown} x={MX} y={MY + 34} s={MS} at="5.52s" stagger={3} w={Math.round(53 * MS * 0.6 + 72)}>
        {S.on('10.80s') ? <Over g={mg} line={8} col={15} s={MS} cover="#101216" style={{color: C.orange, fontWeight: 700}}>{"<'a>"}</Over> : null}
        {S.on('14.40s') ? <Over g={mg} line={10} col={19} s={MS} cover="#101216" style={{color: C.orange, fontWeight: 700}}>{"'a"}</Over> : null}
      </CompilerMessage>
      <Cap at="7.12s" x={100} y={600} w={560} s={30} c={C.dim}>…and the same for {mo('email', C.dim)}</Cap>
      {/* 'a as a span of time, under the struct and, longer, under the borrowed text */}
      {bars > 0 ? (
        <>
          <div style={{position: 'absolute', left: 100, top: BY1 - 6, opacity: bars, ...txt(28, 700, C.text)}}>the struct</div>
          <div style={{position: 'absolute', left: 100, top: BY2 - 6, opacity: bars, ...txt(28, 700, C.gold, true)}}>"someusername123"</div>
          <Svg>
            <rect x={BX + 120} y={BY1} width={560 * bars} height={26} rx={13} fill={rgba(C.orange, 0.85)} />
            <rect x={BX} y={BY2} width={1000 * bars} height={26} rx={13} fill={rgba(C.orange, 0.55)} />
            {/* snow settling on both */}
            {settle > 0 ? <rect x={BX + 124} y={BY1 - 7 * settle} width={552 * bars} height={8 * settle} rx={4} fill="#f4f7fb" opacity={0.9} /> : null}
            {settle > 0 ? <rect x={BX + 4} y={BY2 - 7 * settle} width={992 * bars} height={8 * settle} rx={4} fill="#f4f7fb" opacity={0.9} /> : null}
          </Svg>
          <div style={{position: 'absolute', left: BX + 120 + 560 * bars + 16, top: BY1 - 8, opacity: bars, ...txt(30, 800, C.orange, true)}}>'a</div>
          <div style={{position: 'absolute', left: BX + 1000 * bars + 16, top: BY2 - 8, opacity: bars, ...txt(26, 600, C.dim)}}>the text lives longer</div>
          <div style={{position: 'absolute', left: 100, top: BY1 - 62, opacity: bars, ...txt(26, 600, C.dim)}}>time →</div>
        </>
      ) : null}
      <Illus x={1600} y={BY2 + 50} at="16.64s" />
    </>
  );
  return (
    <>
      <Fx x={0} y={0} w={1920} h={1080} effects={snowOn ? [snowFall({time: sT, flakes: 2600, size: 6, speed: 120, wind: 20, opacity: clamp01(sO), color: '#ffffff', seed: 7})] : []}>
        {content}
      </Fx>
      <Banner at="24.32s" x={100} y={968 - 30} w={1100} s={30}>until you need one, use owned types like {mo('String', C.teal)}</Banner>
    </>
  );
};

// ---------------------------------------------------------------- S4-3 (pause beat)
const ITEM = ['struct Item {', '    active: bool,', '    name: String,', '    tag: &str,', '    count: u64,', '}'];
export const F20: React.FC = () => {
  const S = useS();
  const QX = 300, QY = 290, QW = 900, FS = 40, LHp = 60;
  const lineY = (i: number) => QY + 54 + i * LHp; // top of line i inside the card
  const BD: Rect = {x: QX - 30, y: QY - 40, w: QW + 60, h: 54 + ITEM.length * LHp + 30 + 70};
  const bnd = S.ease('8.59s', 14);
  const arr = S.ease('8.99s', 18);
  const pulse = S.on('17.31s') ? Math.sin(Math.PI * clamp01((S.f - S.at('17.31s')) / 16)) : 0;
  const ay = lineY(3) + LHp / 2, ax0 = QX + 44 + 15 * FS * 0.6, ax1 = BD.x + BD.w + 150;
  const marks: [number, string, string, string][] = [[1, '11.83s', 'a plain value', C.green], [4, '12.35s', 'a plain value', C.green], [2, '14.99s', 'owned', C.green]];
  return (
    <>
      <H color={C.gold} at="3.68s">Which fields would need a lifetime?</H>
      <QCard x={QX} y={QY} w={QW} at="0.40s">
        {ITEM.map((l, i) => <div key={i} style={{...txt(FS, 600, C.text, true), whiteSpace: 'pre', height: LHp, lineHeight: `${LHp}px`}}>{paintRust(l)}</div>)}
      </QCard>
      <Ring x={1760} y={190} />
      <Svg>
        <Boundary r={BD} p={bnd} c={C.slate} pulse={pulse} />
        {arr > 0 ? <line x1={ax0} y1={ay} x2={lerp(ax0, ax1, arr) - 10} y2={ay} stroke={C.red} strokeWidth={5} strokeLinecap="round" /> : null}
        {arr >= 1 ? <polygon points={`${ax1},${ay} ${ax1 - 24},${ay - 12} ${ax1 - 24},${ay + 12}`} fill={C.red} /> : null}
      </Svg>
      {arr >= 1 ? <div style={{position: 'absolute', left: ax1 + 16, top: ay - 22, opacity: S.ease('8.99s', 10, 18), ...txt(34, 700, C.red)}}>a reference</div> : null}
      {marks.map(([i, at, t, c], k) => {
        const p = S.ease(at, 12);
        return p > 0 ? (
          <React.Fragment key={k}>
            <Mark x={QX + 520} y={lineY(i) + LHp / 2 - 26} s={52} p={p} c={c} />
            <div style={{position: 'absolute', left: QX + 586, top: lineY(i) + LHp / 2 - 20, opacity: p, ...txt(30, 700, c)}}>{t}</div>
          </React.Fragment>
        ) : null;
      })}
      <Illus x={BD.x} y={BD.y + BD.h + 14} at="8.59s" />
      <Cap at="16.51s" x={100} y={930} w={1720} s={34} c={C.text} center>only a reference borrows: plain values and owned types don't</Cap>
    </>
  );
};
