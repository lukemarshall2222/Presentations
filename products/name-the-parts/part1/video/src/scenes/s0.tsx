// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {noise} from '@remotion/effects/noise';
import {C, rgba, useS, H, Svg} from '../kit';
import {RustCard, rustGeom} from '../rustkit';
import {Fx} from '../fx';
import {Sheet, sheetRooms, titleRect, Leader, Banner, Cap, lerp, clamp01, txt, mix, interpolate, CL} from '../motifs';

// ---------------------------------------------------------------- S0-1
const TUPLE = `let user = (
    true,
    "someusername123",
    "someone@example.com",
    1,
);

user.2  // the email? the name?`;

export const F01: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 232, CS = 30;
  const g = rustGeom(CX, CY, CS);
  const SX = 100, SY = 664, SW = 1720, SH = 336;
  const rr = sheetRooms(SX, SY, SW, SH, 4, 4);
  const VALS = ['true', '"someusername123"', '"someone@example.com"', '1'];
  const NAMES = ['active', 'username', 'email', 'sign_in_count'];
  const valAt = ['2.96s', '4.08s', '5.12s', '6.64s'];
  // noise: rises 8.88–10.4, holds, clears 15.2–16.72
  const nz = S.on('8.88s') && !S.on('16.72s') ? interpolate(S.f, [S.at('8.88s'), S.at('10.40s'), S.at('15.20s'), S.at('16.72s')], [0, 1, 1, 0], CL) : 0;
  const still = S.on('13.04s');
  const seed = still ? S.at('13.04s') : S.f;
  // stencil along the doors
  const st = S.lin('16.72s', 36);
  const swap = S.ease('21.04s', 24);
  const ttl = S.ease('23.68s', 14);
  const thick = interpolate(S.f, [S.at('25.36s'), S.at('25.36s', 6), S.at('25.36s', 18)], [2, 8, 5], CL);
  // leader: to room 2 on "two,", wavers to room 1 on "one?"
  const lp = S.ease('10.64s', 12);
  const wav = S.ease('12.16s', 16);
  const tgt = (i: number) => ({x: rr[i].x + rr[i].w / 2, y: rr[i].y + 6});
  const lx2 = lerp(lerp(g.colX(6), tgt(2).x, S.ease('11.04s', 14)), tgt(1).x, wav) + (S.on('12.16s') && !S.on('12.16s', 16) ? 10 * Math.sin((S.f - S.at('12.16s')) * 1.2) : 0);
  const leaderO = 1 - S.lin('15.20s', 12);
  const roomOf = (i: number) => {
    // rooms 1 and 2 swap places on "order"
    const off = i === 1 ? swap : i === 2 ? -swap : 0;
    return {dx: off * rr[0].w, dy: (i === 1 ? -1 : i === 2 ? 1 : 0) * 46 * Math.sin(Math.PI * swap)};
  };
  return (
    <>
      <H color={C.blue} at="0.00s">A tuple forgets what its values mean</H>
      <RustCard code={TUPLE} x={CX} y={CY} s={CS} at="1.92s" lineAt={[undefined, undefined, undefined, undefined, undefined, undefined, '10.64s', '10.64s']}
        hl={[{line: 7, at: '10.64s', color: C.gold, out: '15.20s'}]} />
      <Fx x={SX} y={SY} w={SW} h={SH} effects={nz > 0 ? [noise({amount: clamp01(nz), seed})] : []}>
        <Sheet x={0} y={0} w={SW} h={SH} cols={4} o={S.ease('1.92s', 14)} frameW={thick} title={S.on('23.68s') ? 'User' : undefined} titleO={1} titleFill={ttl} titleScale={0.9 + 0.1 * ttl}
          rooms={VALS.map((v, i) => {
            const m = roomOf(i);
            return {val: v, valO: S.ease(valAt[i], 10), valDy: (1 - S.ease(valAt[i], 14)) * -40 - 18, valBlur: 7 * nz, valC: mix(C.gold, C.slate, 0.5 * nz), dx: m.dx, dy: m.dy, valS: 28};
          })} />
      </Fx>
      {/* door marks: numbers, then names lettered over them by a stencil */}
      {S.on('1.92s') ? rr.map((q, i) => {
        const m = roomOf(i);
        const cx = q.x + q.w / 2 + m.dx, cy = q.y + q.h - 30 + m.dy;
        const passed = clamp01((st * (SW + 200) - (q.x + q.w / 2 - SX)) / 120);
        const ul = S.ease('27.20s', 10, i * 5);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: cx - 24, top: cy - 24, width: 48, height: 48, borderRadius: 24, border: `2px solid ${C.slate}`, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.ease('1.92s', 14) * (1 - passed), ...txt(28, 700, C.slate, true)}}>{i}</div>
            {passed > 0 ? (
              <div style={{position: 'absolute', left: cx, top: cy - 24, transform: 'translateX(-50%)', opacity: passed, ...txt(30, 700, C.text, true)}}>
                {NAMES[i]}
                <div style={{height: 4, borderRadius: 2, background: C.gold, width: `${100 * ul}%`, marginTop: 2}} />
              </div>
            ) : null}
          </React.Fragment>
        );
      }) : null}
      {/* the lettering stencil */}
      {S.on('16.72s') && st < 1 ? (
        <div style={{position: 'absolute', left: SX - 100 + st * (SW + 200) - 110, top: rr[0].y + rr[0].h - 62, width: 220, height: 64, borderRadius: 8, border: `2.5px solid ${rgba(C.gold, 0.8)}`, background: rgba(C.gold, 0.1), opacity: interpolate(st, [0, 0.06, 0.92, 1], [0, 1, 1, 0], CL)}}>
          <div style={{position: 'absolute', left: 16, top: 14, ...txt(24, 800, rgba(C.gold, 0.7), true), letterSpacing: 6}}>A B C</div>
        </div>
      ) : null}
      <Svg>
        {leaderO > 0 ? <Leader x1={g.colX(6)} y1={g.lineY(7) + 26} x2={lx2} y2={lerp(g.lineY(7) + 26, tgt(2).y, S.ease('11.04s', 14))} p={lp} c={C.gold} dash /> : null}
      </Svg>
      {/* right of the card: the question, then the answer */}
      <Cap at="13.04s" x={900} y={330} w={900} s={40} c={C.dim} out="15.20s">nothing in the tuple says which is which</Cap>
      <Cap at="18.16s" x={900} y={300} w={900} s={38} c={C.text} out="24.56s">same four values: each one says what it is</Cap>
      <Banner at="24.56s" x={780} y={330} w={1040} s={34}>a struct: one name for the whole, one name for each piece</Banner>
    </>
  );
};

// ---------------------------------------------------------------- S0-2
const STOPS: [string, string, string][] = [['A', 'define', '2.04s'], ['B', 'build', '3.20s'], ['C', 'update and move', '4.80s'], ['D', 'tuple structs', '8.40s'], ['E', 'own your data', '12.24s']];
export const F02: React.FC = () => {
  const S = useS();
  const SX = 100, SY = 110, SW = 1720, SH = 880;
  const tbH = 250, tw = 1060;
  const tr = titleRect(SX, SY, SW, SH, tw, tbH);
  const zw = (SW - 60) / 5;
  const tt = S.ease('0.56s', 18);
  const fillA = S.ease('13.00s', 12);
  return (
    <>
      <Sheet x={SX} y={SY} w={SW} h={SH} rooms={[]} noRooms o={S.ease('0.00s', 12)} tb={tbH} titleW={tw} title={undefined} illus />
      {/* title, lettered into the block */}
      {S.on('0.56s') ? (
        <div style={{position: 'absolute', left: tr.x, top: tr.y + 30, width: tr.w, textAlign: 'center'}}>
          <div style={{...txt(104, 800, C.text), clipPath: `inset(0 ${100 - 100 * tt}% 0 0)`}}>Name the Parts</div>
          <div style={{...txt(34, 500, C.dim), marginTop: 10, opacity: S.ease('0.56s', 14, 16)}}>Structs in Rust: building, copying and owning data</div>
        </div>
      ) : null}
      {/* zone markers along the top border */}
      <Svg>
        {STOPS.map((z, i) => {
          const p = S.ease('s1', 10, i * 3);
          const x = SX + 30 + zw * (i + 1);
          return i < 4 ? <line key={i} x1={x} y1={SY} x2={x} y2={SY + 60 * p} stroke={C.slate} strokeWidth={2.5} /> : null;
        })}
      </Svg>
      {STOPS.map(([L, name, at], i) => {
        const p = S.ease('s1', 10, i * 3);
        const lab = S.ease(at, 14);
        const cx = SX + 30 + zw * (i + 0.5);
        const solid = i === 0 ? fillA : 0;
        return p > 0 ? (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: cx - 32, top: SY - 32, width: 64, height: 64, borderRadius: 32, background: solid > 0 ? mix(C.panel, C.blue, solid) : C.panel, border: `3px solid ${lab > 0 ? C.blue : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p, transform: `scale(${0.6 + 0.4 * p})`, ...txt(32, 800, solid > 0.5 ? C.bg : lab > 0 ? C.blue : C.slate, true)}}>{L}</div>
            {lab > 0 ? <div style={{position: 'absolute', left: cx, top: SY + 56, transform: `translateX(-50%) translateY(${(1 - lab) * 16}px)`, opacity: lab, ...txt(38, 700, C.text)}}>{name}</div> : null}
          </React.Fragment>
        ) : null;
      })}
    </>
  );
};
