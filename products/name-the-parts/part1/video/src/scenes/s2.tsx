// Scenes for section 2: Update and move (S2-1 … S2-5)
import React from 'react';
import {scanlines} from '@remotion/effects/scanlines';
import {C, FONT, rgba, useS, H, Svg, Arrow, Ring} from '../kit';
import {RustCard, rustGeom, CompilerMessage, msgGeom, paintRust} from '../rustkit';
import {Fx, Illus} from '../fx';
import {Sheet, sheetRooms, userRooms, USER_F, USER_V, Banner, Cap, ColBox, QCard, Pill, Mark, lerp, clamp01, txt, mo, mix, interpolate, CL, Rect} from '../motifs';

// two sheets side by side, rooms stacked, so each field's room faces its twin across the gap
const SL = {x: 100, y: 250, w: 440, h: 740}, SR = {x: 1380, y: 250, w: 440, h: 740};
const RL = sheetRooms(SL.x, SL.y, SL.w, SL.h, 4, 1), RR = sheetRooms(SR.x, SR.y, SR.w, SR.h, 4, 1);
const cy = (r: Rect) => r.y + r.h / 2;

// ---------------------------------------------------------------- S2-1
const BYHAND = `let user2 = User {
    active: user1.active,
    username: user1.username,
    email: String::from("another@example.com"),
    sign_in_count: user1.sign_in_count,
};`;
export const F09: React.FC = () => {
  const S = useS();
  const SH = 700;
  const rl = sheetRooms(SL.x, SL.y, SL.w, SH, 4, 1), rr = sheetRooms(SR.x, SR.y, SR.w, SH, 4, 1);
  const CX = 585, CY = 560, CS = 25;
  const tr = [['8.60s', 0, 1], ['9.72s', 1, 2], ['10.32s', 3, 4]] as const; // [word, room, card line]
  const pencil = (k: number) => S.ease(tr[k][0], 20);
  const got = (i: number) => {
    const k = tr.findIndex(t => t[1] === i);
    return k >= 0 && S.on(tr[k][0], 18);
  };
  const em = S.ease('7.28s', 12);
  const more = S.ease('16.40s', 16), more2 = S.ease('17.92s', 16);
  const path = (k: number) => {
    const i = tr[k][1];
    const a = rl[i], b = rr[i];
    const y = cy(a) + 30;
    if (i === 3) return `M${a.x + a.w},${y} C${a.x + a.w + 60},${y + 190} ${b.x - 60},${y + 190} ${b.x},${y}`;
    return `M${a.x + a.w},${y} L${b.x},${y}`;
  };
  const extra = (sx: number, k: number, p: number) => p > 0 ? (
    <div key={sx + '-' + k} style={{position: 'absolute', left: sx + 30, top: SL.y + SH + 8 + k * 64, width: SL.w - 60, height: 56, border: `2px dashed ${rgba(C.slate, 0.5)}`, opacity: p * (k === 0 ? 0.8 : 0.45), background: rgba(C.slate, 0.05)}} />
  ) : null;
  return (
    <>
      <H color={C.blue} at="0.00s">Copying most of another</H>
      <Sheet x={SL.x} y={SL.y} w={SL.w} h={SH} cols={1} o={S.ease('2.72s', 14)} title="user1: User" titleW={260} titleS={26} vs={24} illus={false}
        rooms={userRooms(USER_V)} />
      <Sheet x={SR.x} y={SR.y} w={SR.w} h={SH} cols={1} o={S.ease('2.72s', 14, 6)} title="user2: User" titleW={260} titleS={26} vs={24} illus={false}
        rooms={userRooms([got(0) ? 'true' : undefined, got(1) ? '"someusername123"' : undefined, em > 0 ? '"another@example.com"' : undefined, got(3) ? '1' : undefined],
          [{}, {}, {valC: C.green, valO: em, fillC: C.green, fillA: 0.08 * em}, {}])} />
      <RustCard code={BYHAND} x={CX} y={CY} s={CS} at="2.72s" hl={tr.map(t => ({line: t[2], at: t[0], color: C.gold}))} />
      <Svg>
        {tr.map((t, k) => pencil(k) > 0 ? (
          <path key={k} d={path(k)} pathLength={1} fill="none" stroke="#c9ccd3" strokeWidth={2.5} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - pencil(k)} opacity={0.85} />
        ) : null)}
        {tr.map((t, k) => {
          const p = pencil(k);
          if (p <= 0 || p >= 1) return null;
          // the pencil tip
          const i = t[1], a = rl[i], b = rr[i];
          const x = lerp(a.x + a.w, b.x, p), y = cy(a) + 30 + (i === 3 ? 142 * Math.sin(Math.PI * p) : 0);
          return <g key={'t' + k} transform={`translate(${x},${y}) rotate(-35)`}><rect x={-6} y={-60} width={12} height={52} rx={2} fill={C.gold} /><polygon points="-6,-8 6,-8 0,4" fill="#e9dcc0" /></g>;
        })}
      </Svg>
      {[0, 1].map(k => extra(SL.x, k, k === 0 ? more : more2))}
      {[0, 1].map(k => extra(SR.x, k, k === 0 ? more : more2))}
      {more > 0 ? <div style={{position: 'absolute', left: 0, top: 1000, width: 1920, height: 80, background: `linear-gradient(180deg, transparent, ${C.bg})`}} /> : null}
      <Illus x={SL.x + SL.w + 300} y={SL.y + 4} at="2.72s" />
      <Cap at="15.36s" x={585} y={398} w={750} s={36} c={C.gold} center>three fields copied by hand</Cap>
      <Cap at="17.92s" x={585} y={448} w={750} s={30} c={C.dim} center>with more fields, this gets long</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-2
const SHORT = `let user2 = User {
    email: String::from("another@example.com"),
    ..user1
};`;
export const F10: React.FC = () => {
  const S = useS();
  const CS = 32, CX = 100, CY = 240;
  const gl = rustGeom(0, 0, CS);
  const fold = S.ease('1.92s', 22);
  const cop = S.ease('6.32s', 18);
  const GX = 100, GY = 540, GW = 860, GH = 450;  // the copier glass, user1's sheet under it
  const sx = GX + 20, sy = GY + 20, sw = GW - 40, sh = GH - 40;
  const r1 = sheetRooms(sx, sy, sw, sh, 4, 2);
  const U2 = {x: 1040, y: 560, w: 780, h: 410};
  // the light bar: 6.32 + 0.6 s → 9.76 s, down the sheet
  const b0 = S.at('6.32s', 18), b1 = S.at('9.76s');
  const bar = interpolate(S.f, [b0, b1], [0, 1], CL);
  const barOn = S.f >= b0 && S.f <= b1 + 6;
  const barY = sy + bar * sh;
  const passed = (i: number) => S.f >= b0 && barY > r1[i].y + r1[i].h * 0.6;
  const bump = S.on('12.64s') ? Math.sin(Math.PI * clamp01((S.f - S.at('12.64s')) / 12)) : 0;
  return (
    <>
      <H color={C.blue} at="0.00s">Struct update syntax</H>
      {/* the long form folds up into the short one */}
      {fold < 1 ? <RustCard code={BYHAND} x={CX} y={CY} s={CS} at={0} style={{opacity: 1 - fold}} dimLines={[{lines: [1, 2, 4], at: '1.92s'}]} /> : null}
      {S.on('1.92s', 10) ? (
        <RustCard code={SHORT} x={CX} y={CY} s={CS} at="1.92s" d={10}
          hl={[{line: 2, at: '3.92s', color: C.green, from: 4, to: 11}]}>
          {bump > 0 ? <ColBox g={gl} line={2} a={4} b={11} c={C.green} o={1} fill={0.2} pad={6 + 6 * bump} /> : null}
        </RustCard>
      ) : null}
      {/* the plan copier */}
      {cop > 0 ? (
        <div style={{position: 'absolute', left: GX, top: GY + (1 - cop) * 60, width: GW, height: GH, opacity: cop, borderRadius: 16, border: `3px solid ${C.slate}`, background: '#14171d', boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      ) : null}
      {cop > 0 ? (
        <Fx x={GX} y={GY} w={GW} h={GH} effects={barOn ? [scanlines({amount: 0.45, spacing: 5, thickness: 2, offset: (S.f - b0) * 2})] : []}>
          <Sheet x={20} y={20 + (1 - cop) * 60} w={sw} h={sh} o={cop} title="user1: User" titleW={280} titleS={26} vs={24} illus={false} rooms={userRooms(USER_V)} />
          {/* the glass, and the light bar under it */}
          <div style={{position: 'absolute', inset: 8, borderRadius: 10, background: `linear-gradient(135deg, ${rgba('#ffffff', 0.06)}, transparent 40%)`, opacity: cop}} />
          {barOn ? <div style={{position: 'absolute', left: 8, top: barY - GY - 26, width: GW - 16, height: 52, background: `linear-gradient(180deg, transparent, ${rgba('#bfe3ff', 0.55)} 45%, ${rgba('#ffffff', 0.85)} 50%, ${rgba('#bfe3ff', 0.55)} 55%, transparent)`, opacity: interpolate(S.f, [b0, b0 + 6, b1, b1 + 6], [0, 1, 1, 0], CL)}} /> : null}
        </Fx>
      ) : null}
      {cop > 0 ? <div style={{position: 'absolute', left: GX + 24, top: GY - 40, opacity: cop, ...txt(24, 700, C.slate)}}>plan copier</div> : null}
      {cop > 0 ? <Illus x={GX + GW - 190} y={GY - 44} /> : null}
      {cop > 0 ? (
        <Sheet x={U2.x} y={U2.y} w={U2.w} h={U2.h} o={cop} title="user2: User" titleW={280} titleS={26} vs={24} illus={false}
          rooms={userRooms([passed(0) ? 'true' : undefined, passed(1) ? '"someusername123"' : undefined, '"another@example.com"', passed(3) ? '1' : undefined],
            [{}, {}, {valC: C.green, fillC: C.slate, fillA: 0.14, note: 'set by you', noteC: C.green}, {}])} />
      ) : null}
      <Cap at="9.76s" x={1110} y={250} w={710} s={34} c={C.text}>every other field: from {mo('user1', C.text)}</Cap>
      <Cap at="12.64s" x={1110} y={330} w={710} s={34} c={C.green}>{mo('..user1', C.green)} comes last</Cap>
      <Cap at="15.60s" x={1110} y={410} w={710} s={30} c={C.dim}>the fields you set: any number, in any order</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-3 (and the state S2-4, S2-5 recall)
const TwoSheets: React.FC<{o?: number; u2: (React.ReactNode | undefined)[]; x2?: Partial<Record<number, any>>; x1?: Partial<Record<number, any>>; dashedOuter?: number; v1?: (React.ReactNode | undefined)[]}> = ({o = 1, u2, x1 = {}, x2 = {}, dashedOuter = 0, v1 = USER_V}) => (
  <>
    <Sheet x={SL.x} y={SL.y} w={SL.w} h={SL.h} cols={1} o={o} title="user1: User" titleW={260} titleS={26} vs={24} illus={false} dashedOuter={dashedOuter}
      rooms={userRooms(v1, [0, 1, 2, 3].map(i => x1[i] ?? {}))} />
    <Sheet x={SR.x} y={SR.y} w={SR.w} h={SR.h} cols={1} o={o} title="user2: User" titleW={260} titleS={26} vs={24} illus={false}
      rooms={userRooms(u2, [0, 1, 2, 3].map(i => x2[i] ?? {}))} />
  </>
);
/** An arrow across the gap, from user1's room i to user2's, with a label above its middle. */
const Across: React.FC<{i: number; p: number; c: string; label?: string; o?: number; w?: number; dy?: number}> = ({i, p, c, label, o = 1, w = 5, dy = 0}) => {
  if (p <= 0) return null;
  const y = cy(RL[i]) + dy, x1 = SL.x + SL.w + 14, x2 = SR.x - 14;
  const xe = lerp(x1, x2, p);
  return (
    <g opacity={o}>
      <line x1={x1} y1={y} x2={xe - 10} y2={y} stroke={c} strokeWidth={w} strokeLinecap="round" />
      <polygon points={`${xe},${y} ${xe - 22},${y - 11} ${xe - 22},${y + 11}`} fill={c} opacity={p > 0.7 ? 1 : 0} />
      {label ? <text x={(x1 + x2) / 2} y={y - 18} textAnchor="middle" fill={c} fontFamily={FONT} fontSize={28} fontWeight={700} opacity={clamp01(p * 2 - 1)}>{label}</text> : null}
    </g>
  );
};
const Chip: React.FC<{i: number; p: number; t: string; c: string}> = ({i, p, t, c}) => (
  p > 0 && p < 1 ? <div style={{position: 'absolute', left: lerp(SL.x + SL.w / 2, SR.x + SR.w / 2, p), top: cy(RL[i]) - 6 - 40 * Math.sin(Math.PI * p), transform: 'translate(-50%, -50%)', ...txt(26, 700, c, true), padding: '4px 12px', borderRadius: 8, background: rgba(c, 0.16), border: `2px solid ${rgba(c, 0.8)}`}}>{t}</div> : null
);

export const F11: React.FC = () => {
  const S = useS();
  const em = S.ease('3.28s', 12);
  const tA = S.ease('10.64s', 10), tC = S.ease('11.44s', 10);
  const cp = S.ease('16.40s', 22);
  const pulse = S.on('18.08s') ? Math.sin(Math.PI * clamp01((S.f - S.at('18.08s')) / 16)) : 0;
  const red = S.ease('20.48s', 10);
  const mv = S.ease('23.48s', 24);
  const gone = S.ease('27.92s', 14);
  const whole = S.ease('30.00s', 14);
  const still = S.ease('33.04s', 12);
  return (
    <>
      <H color={C.blue} at="0.00s">It moves, field by field</H>
      <TwoSheets o={S.ease('0.48s', 14)} dashedOuter={whole}
        u2={[S.on('16.40s', 22) ? 'true' : undefined, S.on('23.48s', 24) ? '"someusername123"' : undefined, em > 0 ? '"another@example.com"' : undefined, S.on('16.40s', 22) ? '1' : undefined]}
        x2={{2: {valC: C.green, valO: em, note: 'new', noteC: C.green, noteO: em, fillC: C.green, fillA: 0.07 * em}}}
        v1={['true', mv > 0 ? undefined : '"someusername123"', '"someone@example.com"', '1']}
        x1={{
          0: {edge: mix(C.slate, C.teal, tA), edgeW: 3 + 2 * tA, fillC: C.teal, fillA: 0.18 * pulse, note: still > 0 ? 'still there' : undefined, noteC: C.green, noteO: still},
          1: gone > 0 ? {dashed: true, hatch: gone, note: 'moved', noteC: C.red, noteO: gone} : {edge: mix(C.slate, C.red, red), edgeW: 3 + 2 * red},
          2: {note: still > 0 ? 'still there' : undefined, noteC: C.green, noteO: still},
          3: {edge: mix(C.slate, C.teal, tC), edgeW: 3 + 2 * tC, fillC: C.teal, fillA: 0.18 * pulse, note: still > 0 ? 'still there' : undefined, noteC: C.green, noteO: still},
        }} />
      <Svg>
        <Across i={0} p={cp} c={C.teal} label="Copy: copied" />
        <Across i={3} p={cp} c={C.teal} label="Copy: copied" />
        <Across i={1} p={mv} c={C.red} label="not Copy: moved" />
      </Svg>
      <Chip i={0} p={cp} t="true" c={C.teal} />
      <Chip i={3} p={cp} t="1" c={C.teal} />
      <Chip i={1} p={mv} t={'"someusername123"'} c={C.red} />
      <Cap at="10.64s" x={560} y={RL[2].y + 10} w={800} s={30} c={C.teal} center out="19.52s">{mo('bool', C.teal)} and {mo('u64', C.teal)} implement {mo('Copy', C.teal)}</Cap>
      <Cap at="30.00s" x={560} y={RL[2].y + 10} w={800} s={34} c={C.red} center>{mo('user1', C.red)} as a whole: can't be used</Cap>
      <Cap at="33.04s" x={560} y={RL[2].y + 66} w={800} s={34} c={C.green} center>the fields that weren't moved: still there</Cap>
      <Illus x={SL.x + SL.w + 22} y={SL.y + SL.h - 34} at="0.48s" />
    </>
  );
};

// ---------------------------------------------------------------- S2-4 (pause beat)
const E0382 = `error[E0382]: borrow of moved value: \`user1.username\`
  --> src/main.rs:20:20
   = note: move occurs because \`user1.username\` has type \`String\`,
           which does not implement the \`Copy\` trait`;
export const F12: React.FC = () => {
  const S = useS();
  const PS = 30;
  const PY = 462;
  const pills = [['user1.email', '6.16s', 2, '15.31s', false, 120], ['user1.username', '8.08s', 1, '24.95s', true, 520], ['user1.active', '10.56s', 0, '16.11s', false, 1000]] as const;
  const SX = 100, SY = 540, SW = 560, SH = 460;
  const rr = sheetRooms(SX, SY, SW, SH, 4, 1);
  const sIn = S.ease('15.31s', 16);
  const MX = 740, MY = 600, MS = 24;
  const ul = S.ease('30.51s', 14);
  const mg = msgGeom(MX, MY, MS);
  return (
    <>
      <H color={C.gold} at="0.00s">Your turn: which still compile?</H>
      <QCard x={100} y={250} w={1450} at="0.24s">
        <div style={{...txt(30, 600, C.text, true), whiteSpace: 'pre'}}>{paintRust('let user2 = User { email: String::from("…"), ..user1 };')}</div>
        <div style={{...txt(36, 700, C.gold), marginTop: 14}}>Which of these still compile?</div>
      </QCard>
      {/* user1's sheet from before, small, under the pills */}
      {sIn > 0 ? (
        <Sheet x={SX} y={SY + (1 - sIn) * 80} w={SW} h={SH} cols={1} o={sIn} title="user1: User" titleW={260} titleS={24} illus={false} ls={24}
          rooms={userRooms(undefined, [{type: undefined}, {type: undefined, dashed: true, hatch: 1}, {type: undefined}, {type: undefined}])} />
      ) : null}
      {pills.map(([t, at, room, drop, bad, x0], k) => {
        if (!S.on(at)) return null;
        const pin = S.ease(at, 12);
        const d = S.ease(drop, 18);
        const r = rr[room];
        const x = lerp(x0 + 40, r.x + r.w - 250, d), y = lerp(PY, r.y + r.h / 2 - 26, d) + (1 - pin) * 20;
        const s = lerp(PS, 24, d);
        return (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: x, top: y, opacity: pin}}><Pill t={t} s={s} c={d >= 1 ? (bad ? C.red : C.green) : C.slate} /></div>
            <Mark x={SX + SW + 14} y={r.y + r.h / 2 - 28} p={S.ease(drop, 12, 16)} cross={bad} />
          </React.Fragment>
        );
      })}
      <Ring x={1760} y={190} />
      <div style={{position: 'absolute', left: MX + 4, top: MY - 36, opacity: S.ease('27.47s', 10), ...txt(22, 600, C.dim)}}>cargo build · trimmed</div>
      <CompilerMessage text={E0382} x={MX} y={MY} s={MS} at="27.47s" stagger={3}>
        {ul > 0 ? <div style={{position: 'absolute', left: msgGeom(0, 0, MS).colX(3), top: msgGeom(0, 0, MS).lineTop(2) + msgGeom(0, 0, MS).lh - 4, width: 64 * MS * 0.6 * ul, height: 3, background: C.gold}} /> : null}
        {ul > 0 ? <div style={{position: 'absolute', left: msgGeom(0, 0, MS).colX(11), top: msgGeom(0, 0, MS).lineTop(3) + msgGeom(0, 0, MS).lh - 4, width: 40 * MS * 0.6 * ul, height: 3, background: C.gold}} /> : null}
      </CompilerMessage>
      <Cap at="16.67s" x={MX} y={860} w={1080} s={32} c={C.green}>email: never taken (user2 got a fresh one); active: copied</Cap>
      {void mg}
    </>
  );
};

// ---------------------------------------------------------------- S2-5
const BOTH = `let user2 = User {
    username: String::from("anotherusername"),
    email: String::from("another@example.com"),
    ..user1
};`;
export const F13: React.FC = () => {
  const S = useS();
  const back = S.ease('1.48s', 14);
  const fresh = S.ease('5.28s', 20), freshE = S.ease('6.32s', 20);
  const lift = S.ease('5.28s', 14);
  const pulseA = S.on('10.32s') ? Math.sin(Math.PI * clamp01((S.f - S.at('10.32s')) / 14)) : 0;
  const pulseC = S.on('11.28s') ? Math.sin(Math.PI * clamp01((S.f - S.at('11.28s')) / 14)) : 0;
  const pen = interpolate(S.f, [S.at('13.92s'), S.at('16.88s')], [0, 1], CL);
  const ok = S.ease('16.88s', 12);
  const CX = 572, CY = 528, CS = 26;
  // a value entering user2's room from beyond the frame's right edge
  const enter = (i: number, p: number, t: string) => p > 0 ? (
    <div style={{position: 'absolute', left: lerp(1960, RR[i].x + RR[i].w / 2, p), top: cy(RR[i]) + 8, transform: 'translate(-50%, -50%)', opacity: p < 1 ? 1 : 0, ...txt(24, 700, C.green, true)}}>{t}</div>
  ) : null;
  const P = 10; // the pen runs just outside user1's outer wall
  const L = 2 * (SL.w + SL.h + 4 * P);
  return (
    <>
      <H color={C.blue} at="0.00s">When user1 survives</H>
      <TwoSheets o={back}
        u2={['true', fresh >= 1 ? '"anotherusername"' : undefined, freshE >= 1 ? '"another@example.com"' : undefined, '1']}
        x2={{1: {valC: C.green}, 2: {valC: C.green}}}
        v1={['true', lift > 0.5 ? '"someusername123"' : undefined, '"someone@example.com"', '1']}
        x1={{1: lift > 0.5 ? {valO: clamp01(lift * 2 - 1)} : {dashed: true, hatch: 1 - lift}, 0: {fillC: C.teal, fillA: 0.18 * pulseA}, 3: {fillC: C.teal, fillA: 0.18 * pulseC}}} />
      <Svg>
        <Across i={0} p={back} c={C.teal} w={5 + 4 * pulseA} />
        <Across i={3} p={back} c={C.teal} w={5 + 4 * pulseC} />
        <Across i={1} p={back} c={C.red} o={1 - lift} dy={-40 * lift} />
        {pen > 0 ? <rect x={SL.x - P} y={SL.y - P} width={SL.w + 2 * P} height={SL.h + 2 * P} rx={10} fill="none" stroke={C.green} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pen} /> : null}
      </Svg>
      {enter(1, fresh, '"anotherusername"')}
      {enter(2, freshE, '"another@example.com"')}
      <RustCard code={BOTH} x={CX} y={CY} s={CS} at="4.24s" hl={[{line: 1, at: '4.24s', color: C.green, from: 14, to: 45}, {line: 2, at: '4.24s', color: C.green, from: 11, to: 46}]} />
      <Mark x={SL.x + SL.w + 24} y={SL.y + 4} p={ok} s={64} />
      <Cap at="16.88s" x={572} y={850} w={810} s={34} c={C.green} center>nothing moves: user1 is still fully usable</Cap>
      <Illus x={SL.x + SL.w + 22} y={SL.y + SL.h - 34} at="1.48s" />
      {void L}
    </>
  );
};
