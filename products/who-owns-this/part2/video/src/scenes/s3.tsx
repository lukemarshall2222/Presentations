// Scenes for section 3: Readers and writers (S3-1 … S3-7)
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {rings} from '@remotion/effects/rings';
import {uvTranslate} from '@remotion/effects/translate';
import {C, FONT, H, Svg, Arrow, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard, rustGeom, msgGeom} from '../rustkit';
import {R} from '../palette';
import {Fx, Illus} from '../fx';
import {Lab, Mark, Msg, Heap, MS, lerp, clamp01, Verdict, Rail, Dock, Bike, Fob, Question, Mo, LineHl} from '../motifs';

const bumpAt = (S: ReturnType<typeof useS>, k: string, dur = 16) => S.on(k) ? Math.sin(Math.PI * clamp01((S.f - S.at(k)) / dur)) : 0;

// ---------------------------------------------------------------- S3-1 One writer at a time
const TWO_MUT = `let mut s = String::from("hello");

let r1 = &mut s;
let r2 = &mut s;

println!("{r1}, {r2}");`;
const E0499 = `error[E0499]: cannot borrow \`s\` as mutable more than once at a time
4 |     let r1 = &mut s;
  |              ------ first mutable borrow occurs here
5 |     let r2 = &mut s;
  |              ^^^^^^ second mutable borrow occurs here
7 |     println!("{r1}, {r2}");
  |                -- first borrow later used here`;
export const F07: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 30;
  const g = rustGeom(X, Y, s);
  const MX = 100, MY = 610, ms = 24;
  const mg = msgGeom(MX, MY, ms);
  // the station
  const RY = 580, DX = 1420, k = 1.5;
  const st = S.ease('2.32s', 18);
  const f1 = S.ease('4.16s', 20), f2 = S.ease('7.2s', 18);
  const unlock = S.on('4.16s', 18);
  const refused = S.on('7.2s', 16);
  const shake = refused ? Math.sin((S.f - S.at('7.2s', 16)) * 1.6) * 8 * Math.max(0, 1 - (S.f - S.at('7.2s', 16)) / 18) : 0;
  const lamp = refused ? C.red : unlock ? C.green : null;
  const br = S.ease('31.44s', 14);
  return (
    <>
      <H color={C.gold} at="2.32s">One writer at a time</H>
      {st > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: st}}>
          <Illus x={1180} y={RY + 100} />
          <Svg>
            <Rail x0={1180} x1={1800} y={RY} />
            <Dock x={DX} y={RY} k={k} lamp={lamp} lampP={1} name="s" nameC={C.gold} />
            <Bike x={DX + (unlock ? 34 * S.ease('4.16s', 14, 18) : 0)} y={RY - 46} k={1.3} c={C.text} />
            {f1 > 0 ? <Fob x={lerp(1760, DX + 120, f1)} y={lerp(300, RY - 190, f1)} t="&mut" o={Math.min(1, f1 * 3)} rot={lerp(-20, 0, f1)} /> : null}
            {f2 > 0 ? <Fob x={lerp(1760, DX + 150, f2) + shake} y={lerp(260, RY - 262, f2)} t="&mut" o={Math.min(1, f2 * 3)} rot={lerp(20, 0, f2)} /> : null}
          </Svg>
        </div>
      ) : null}
      {S.on('8.72s') ? <Lab x={1180} y={RY + 150} s={36} wt={800} c={C.gold} o={S.ease('8.72s', 12)}>one writer at a time</Lab> : null}
      <RustCard x={X} y={Y} s={s} at="9.76s" code={TWO_MUT} hl={[{line: 5, at: '15.2s', color: C.gold}]} />
      <Mark g={g} line={2} a={9} b={15} at="10.48s" c={C.violet} />
      <Mark g={g} line={3} a={9} b={15} at="11.36s" c={C.violet} />
      <Msg text={E0499} x={MX} y={MY} s={ms} at="s1" lineAt={['17.04s', 's1', '24.48s', 's1', '26.72s', 's1', '29.28s']} />
      {br > 0 ? (
        <Svg>
          <path d={`M ${MX - 6} ${mg.lineY(2)} H ${MX - 24} V ${lerp(mg.lineY(2), mg.lineY(6), br)} ${br >= 1 ? `H ${MX - 6}` : ''}`} fill="none" stroke={C.red} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
        </Svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-2 Why: data races
const CIRC = [
  {c: C.violet, apart: [470, 520], fin: [850, 500], at: '10.16s', key: 's1', t: 'two or more pointers reach the same data at the same time', lx: 100, ly: 400, lw: 500},
  {c: C.gold, apart: [1450, 520], fin: [1070, 500], at: '14.56s', key: 's2', t: 'at least one of them writes', lx: 1320, ly: 400, lw: 500},
  {c: C.red, apart: [960, 830], fin: [960, 690], at: '16s', key: 's3', t: 'nothing keeps the accesses in order', lx: 1200, ly: 800, lw: 600},
];
export const F08: React.FC = () => {
  const S = useS();
  const R0 = 200;
  const pos = CIRC.map(c => {
    const p = S.ease(c.at, 24);
    return {x: lerp(c.apart[0], c.fin[0], p), y: lerp(c.apart[1], c.fin[1], p), r: lerp(160, R0, p), fill: p};
  });
  const outlines = S.ease('7.44s', 16);
  const race = S.ease('17.68s', 12);
  const flick = S.on('25.28s') && !S.on('25.28s', 10) ? (Math.floor((S.f - S.at('25.28s')) / 2) % 2 ? 0.35 : 1) : 1;
  // pixelate window: 26.24 - 27.80
  const w0 = S.at('26.24s'), w1 = S.at('27.8s');
  const pp = interpolate(S.f, [w0, w1], [0, 1], CL);
  const inWin = S.f >= w0 && S.f < w1;
  const gone = S.f >= w1;
  const FX = 600, FY = 280, FW = 720, FH = 640;
  const cx = 960, cy = 585;
  const green = S.ease('28.16s', 18);
  const centre = (
    <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <clipPath id="ca"><circle cx={850 - FX} cy={500 - FY} r={R0} /></clipPath>
        <clipPath id="cb"><circle cx={1070 - FX} cy={500 - FY} r={R0} /></clipPath>
      </defs>
      <g clipPath="url(#ca)"><g clipPath="url(#cb)"><circle cx={960 - FX} cy={690 - FY} r={R0} fill={C.red} opacity={0.92 * flick} /></g></g>
    </svg>
  );
  const word = S.on('19.52s') ? 'undefined behaviour' : 'a data race';
  return (
    <>
      <H color={C.red} at="4.84s">A data race needs all three</H>
      <Illus x={100} y={940} at="7.44s" />
      {outlines > 0 ? (
        <Svg>
          {pos.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={rgba(CIRC[i].c, 0.16 * p.fill)} stroke={CIRC[i].c} strokeWidth={4} opacity={outlines * (0.5 + 0.5 * p.fill)} />)}
        </Svg>
      ) : null}
      {CIRC.map((c, i) => S.on(c.at) ? <Lab key={i} x={c.lx} y={c.ly} w={c.lw} s={32} wt={700} c={c.c} o={S.ease(c.at, 14, 8)} right={i === 0}>{c.t}</Lab> : null)}
      {/* the race, where all three overlap */}
      {race > 0 && !gone ? (
        <Fx x={FX} y={FY} w={FW} h={FH} effects={inWin ? [radialProgressivePixelate({center: [(cx - FX) / FW, (cy - FY) / FH], width: Math.max(0.05, 0.6 * pp), height: Math.max(0.05, 0.6 * pp * FW / FH), start: 0, startBlockSize: Math.max(1, 1 + 47 * pp), endBlockSize: 1})] : []} style={{opacity: race * (1 - interpolate(pp, [0.6, 1], [0, 1], CL))}}>
          {centre}
          <div style={{position: 'absolute', left: cx - FX - 130, top: cy - FY - 34, width: 260, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.text, lineHeight: 1.1, textShadow: '0 2px 6px rgba(0,0,0,0.8)'}}>{word}</div>
        </Fx>
      ) : null}
      {green > 0 ? (
        <div style={{position: 'absolute', left: lerp(560, 800, green), top: cy - 9, width: 320, height: 18, borderRadius: 9, background: C.green, opacity: Math.min(1, green * 2), boxShadow: `0 0 24px ${rgba(C.green, 0.6)}`}} />
      ) : null}
      {S.on('29.04s') ? <Lab x={420} y={940} w={1080} center s={36} wt={800} c={C.green} o={S.ease('29.04s', 12)}>Rust refuses to compile code that could race</Lab> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3 Your turn: does this compile? (pause)
const SCOPED = `let mut s = String::from("hello");

{
    let r1 = &mut s;
}

let r2 = &mut s;`;
export const F09: React.FC = () => {
  const S = useS();
  const X = 140, Y = 300, s = 34;
  const g = rustGeom(X, Y, s);
  // ring geometry
  const IX = g.colX(10), IY = g.lineY(3), IRX = 300, IRY = 115;
  const OX = X + 440, OY = IY, ORX = 540, ORY = 290;
  const r0 = S.at('19.24s'), r1 = S.at('22.4s');
  const inWin = S.f >= r0 && S.f < r1;
  const ringIn = S.ease('19.24s', 18);
  const close = S.ease('21.56s', 22);
  const bx = g.colX(0) + 8, by = g.lineY(4);
  const icx = lerp(IX, bx, close), icy = lerp(IY, by, close), irx = IRX * (1 - close), iry = IRY * (1 - close);
  const band = 16;
  const ell = (cx: number, cy: number, rx: number, ry: number, o = 1) => rx > 2 ? <div style={{position: 'absolute', left: cx - rx, top: cy - ry, width: 2 * rx, height: 2 * ry, boxSizing: 'border-box', borderRadius: '50%', border: `${band}px solid ${C.violet}`, opacity: o}} /> : null;
  const RFX = 30, RFY = 200, RFW = 1110, RFH = 610;
  const glow = bumpAt(S, '27.98s', 24);
  // r1's mark, which leaves with the inner ring
  const m1 = S.on('19.24s') ? S.ease('19.24s', 10) * (1 - close) : 0;
  return (
    <>
      <H color={C.gold} at="0.24s">Your turn: does this compile?</H>
      <RustCard x={X} y={Y} s={s} at="0.24s" code={SCOPED} lineAt={[undefined, '2s', '2s', '2s', '2s', '9.04s', '9.04s']} />
      <Mark g={g} line={2} a={0} b={1} at="6.96s" c={C.violet} fill={0.3 + 0.4 * glow} />
      <Mark g={g} line={4} a={0} b={1} at="6.96s" c={C.violet} fill={0.3 + 0.4 * glow} />
      {glow > 0 ? <Svg>{[2, 4].map(l => <circle key={l} cx={g.colX(0.5)} cy={g.lineY(l)} r={30 + 10 * glow} fill={rgba(C.violet, 0.3 * glow)} />)}</Svg> : null}
      {m1 > 0 ? <div style={{position: 'absolute', left: lerp(g.colX(13) - 5, bx, close), top: lerp(g.lineTop(3) + 3, by - 10, close), width: 6 * g.cw * (1 - close) + 10, height: (g.lh - 6) * (1 - 0.7 * close), borderRadius: 8, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.2), opacity: m1}} /> : null}
      <Question x={1170} y={440} w={600} at="12.24s" s={50}>Does this compile?</Question>
      <Ring x={1760} y={190} />
      <Verdict x={1170} y={450} at="s1" word="yes" s={56} />
      {/* the scopes, as rings: the effect while they draw and the inner one closes, plain lines after */}
      {S.on('19.24s') ? (
        inWin ? (
          <Fx x={RFX} y={RFY} w={RFW} h={RFH} style={{opacity: ringIn}} effects={[rings({colors: ['#b39dff', '#6e5bb8'], center: [(OX - RFX) / RFW, (OY - RFY) / RFH], thickness: 5, gap: 0, offset: (S.f - r0) * 1.5, maskToSourceAlpha: true})]}>
            <div style={{position: 'absolute', left: -RFX, top: -RFY}}>
              {ell(OX, OY, ORX * (0.92 + 0.08 * ringIn), ORY * (0.92 + 0.08 * ringIn))}
              {ell(icx, icy, irx, iry)}
            </div>
          </Fx>
        ) : (
          <Svg><ellipse cx={OX} cy={OY} rx={ORX - band / 2} ry={ORY - band / 2} fill="none" stroke={C.violet} strokeWidth={4} opacity={0.75} /></Svg>
        )
      ) : null}
      <Mark g={g} line={6} a={9} b={15} at="23.4s" c={C.gold} fill={0.25} />
      {S.on('27.32s') ? <Lab x={X} y={836} s={38} wt={800} c={C.gold} o={S.ease('27.32s', 12)}>only ever one at a time</Lab> : null}
      {S.on('31.8s') ? <Lab x={X} y={900} s={32} c={C.dim} o={S.ease('31.8s', 12)}>a new scope: several <Mo c={C.violet}>&amp;mut</Mo>, one after another<span style={{opacity: S.ease('34.44s', 10)}}>, just not at once</span></Lab> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-4 Readers and a writer
const MIXED = `let mut s = String::from("hello");

let r1 = &s; // no problem
let r2 = &s; // no problem
let r3 = &mut s; // BIG PROBLEM

println!("{r1}, {r2}, and {r3}");`;
const E0502 = `error[E0502]: cannot borrow \`s\` as mutable because it is also borrowed as immutable
4 |     let r1 = &s; // no problem
  |              -- immutable borrow occurs here
5 |     let r2 = &s; // no problem
6 |     let r3 = &mut s; // BIG PROBLEM
  |              ^^^^^^ mutable borrow occurs here
8 |     println!("{r1}, {r2}, and {r3}");
  |                -- immutable borrow later used here`;
/** A clip on the value's top edge: a tab with a jaw. open: 0 closed on the edge, 1 held open. */
const Clip: React.FC<{x: number; y: number; t: string; c: string; name?: string; o?: number; open?: number; rot?: number; glow?: number}> = ({x, y, t, c, name, o = 1, open = 0, rot = 0, glow = 0}) => {
  const w = t.length > 1 ? 120 : 70;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}>
      {glow > 0 ? <rect x={-w / 2 - 10} y={-70} width={w + 20} height={86} rx={18} fill={rgba(c, 0.35 * glow)} /> : null}
      <path d={`M ${-w / 2 + 8} 0 L ${-w / 2 + 8 - 14 * open} ${22 + 6 * open} M ${w / 2 - 8} 0 L ${w / 2 - 8 + 14 * open} ${22 + 6 * open}`} stroke={c} strokeWidth={5} strokeLinecap="round" />
      <rect x={-w / 2} y={-58} width={w} height={58} rx={12} fill={rgba(c, 0.22)} stroke={c} strokeWidth={3.5} />
      <text x={0} y={-19} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={30} fill={c}>{t}</text>
      {name ? <text x={0} y={-72} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={26} fill={C.text}>{name}</text> : null}
    </g>
  );
};
export const F10: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 30;
  const g = rustGeom(X, Y, s);
  const MX = 100, MY = 632, ms = 22;
  const mg = msgGeom(MX, MY, ms);
  // the value block and its clips
  const BX = 1320, BY = 440, BW = 440, BH = 150;
  const blk = S.ease('5.52s', 14);
  const c1 = S.sp('5.52s', 0, {damping: 11}), c2 = S.sp('5.52s', 8, {damping: 11});
  const ghost = S.on('8.16s') ? interpolate(S.f - S.at('8.16s'), [0, 6, 18, 26], [0, 0.55, 0.55, 0], CL) : 0;
  const swing = S.ease('11.68s', 22);
  const stopP = S.ease('14.28s', 12);
  const mx = lerp(1840, 1700, swing), my = lerp(250, BY - 46, swing) - 16 * stopP;
  const thread = S.ease('26s', 26);
  const pulse = bumpAt(S, '28.24s', 18);
  // the label under {r1}, line 7 of the message: find the "--"
  const ML = E0502.split('\n');
  const dash = ML[7].indexOf('--');
  const ax = mg.colX(dash + 1), ay = mg.lineTop(7) + mg.lh;
  const c1x = BX + 70, cy = BY;
  const path = `M ${ax} ${ay} V 975 H 1290 V ${cy - 30} H ${c1x - 50}`;
  const plen = (975 - ay) + (1290 - ax) + (975 - (cy - 30)) + Math.abs(c1x - 50 - 1290);
  return (
    <>
      <H color={C.red} at="1.36s">Readers and a writer</H>
      <RustCard x={X} y={Y} s={s} at="1.36s" code={MIXED} />
      <Mark g={g} line={2} a={9} b={11} at="3.76s" c={C.green} />
      <Mark g={g} line={3} a={9} b={11} at="4.56s" c={C.green} />
      <Mark g={g} line={4} a={9} b={15} at="10.56s" c={C.red} />
      {blk > 0 ? (
        <div style={{opacity: blk}}>
          <Illus x={BX} y={BY + BH + 20} />
          <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 48, fontWeight: 700, color: R.str}}>"hello"</div>
          <Lab x={BX + BW + 16} y={BY + BH / 2 - 22} s={34} mono c={C.gold} wt={700}>s</Lab>
          <Svg>
            <Clip x={c1x} y={BY + 4 - (1 - c1) * 40} t="&" c={C.violet} name="r1" o={Math.min(1, c1 * 2)} glow={pulse} />
            {S.on('5.52s', 8) ? <Clip x={BX + 170} y={BY + 4 - (1 - c2) * 40} t="&" c={C.violet} name="r2" o={Math.min(1, c2 * 2)} /> : null}
            {ghost > 0 ? <Clip x={BX + 270} y={BY + 4 - (1 - ghost / 0.55) * 20} t="&" c={C.violet} o={ghost} /> : null}
            {S.on('11.68s') ? <Clip x={mx} y={my} t="&mut" c={C.gold} name="r3" open={Math.max(swing * 0.4, stopP)} rot={lerp(-30, 0, swing)} o={Math.min(1, swing * 3)} /> : null}
          </Svg>
        </div>
      ) : null}
      {S.on('14.28s') ? <Lab x={1520} y={BY - 190} s={28} c={C.red} o={stopP}>held open</Lab> : null}
      <Msg text={E0502} x={MX} y={MY} s={ms} at="s1" lineAt={['16.32s', 's1', '18.64s', 's1', 's1', '19.84s', 's1', '21.28s']} />
      <Mark g={mg} line={7} a={dash} b={dash + 2} at="25.28s" c={C.violet} fill={0.3} />
      {thread > 0 ? (
        <Svg>
          <path d={path} fill="none" stroke={C.violet} strokeWidth={4} strokeLinejoin="round" strokeDasharray={`${plen} ${plen}`} strokeDashoffset={plen * (1 - thread)} opacity={0.95} />
        </Svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-5 Many readers, or one writer
const PX = [100, 693, 1286], PW = 534, PY = 250, PH = 690;
const Tag: React.FC<{x: number; y: number; t: string; c: string; o?: number; glow?: number}> = ({x, y, t, c, o = 1, glow = 0}) => (
  <div style={{position: 'absolute', left: x - (t.length > 1 ? 56 : 32), top: y, width: t.length > 1 ? 112 : 64, height: 50, boxSizing: 'border-box', borderRadius: 25, border: `3px solid ${c}`, background: rgba(c, 0.15 + 0.35 * glow),
    boxShadow: glow ? `0 0 ${24 * glow}px ${rgba(c, 0.7)}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 28, fontWeight: 700, color: c, opacity: o}}>
    {t.startsWith('&') ? <><span style={{color: C.violet}}>&amp;</span>{t.slice(1)}</> : t}
  </div>
);
export const F11: React.FC = () => {
  const S = useS();
  const BY = 520, BH = 110;
  const panel = (i: number, at: string, label: string, lc: string) => {
    const p = S.ease(at, 16);
    return p > 0 ? (
      <div key={i} style={{opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
        <div style={{position: 'absolute', left: PX[i], top: PY, width: PW, height: PH, boxSizing: 'border-box', borderRadius: 22, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.55)}} />
        <Lab x={PX[i] + 30} y={PY + PH - 112} s={36} wt={800} c={lc}>{label}</Lab>
      </div>
    ) : null;
  };
  const block = (i: number, h = BH) => (
    <div style={{position: 'absolute', left: PX[i] + 20, top: BY, width: PW - 40, height: h, boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12)}}>
      <div style={{position: 'absolute', right: 24, top: 26, fontFamily: MS, fontSize: 44, fontWeight: 700, color: R.str}}>"hello"</div>
    </div>
  );
  const tagY = PY + 40;
  // left panel: three readers
  const L = [PX[0] + 110, PX[0] + 267, PX[0] + 424];
  const aff = (j: number) => S.on('9.2s', j * 10) ? Math.sin(Math.PI * clamp01((S.f - S.at('9.2s', j * 10)) / 14)) : 0;
  // right panel
  const R0 = PX[2];
  const RT = [R0 + 90, R0 + 200], RW = R0 + 420;
  const both = S.ease('16.16s', 16);
  const open = S.ease('20.2s', 20);
  const rh = lerp(BH, 280, open);
  const SX = R0 + 40, SY = BY + 120, SW = PW - 80, SH = 90, CWd = 44;
  const m0 = S.at('23.76s'), m1 = S.at('25.7s');
  const mv = interpolate(S.f, [m0, m1], [0, 1], {...CL, easing: (t: number) => t * t * (3 - 2 * t)});
  const moved = S.f >= m1;
  const grow = S.ease('25.92s', 12);
  const red = S.ease('27.36s', 10);
  const row = (dx: number, extra = 0) => (
    <div style={{position: 'absolute', left: 10 + dx, top: 14}}>
      <Heap x={0} y={0} cw={CWd} h={50} s={28} idx={false} chars={['h', 'e', 'l', 'l', 'o', ...(extra > 0 ? [''] : [])]} cellO={[1, 1, 1, 1, 1, extra]} />
    </div>
  );
  const sight = (k: number) => {
    const x0 = RT[k], y0 = tagY + 50, x1 = SX + 10 + (k === 0 ? 1.5 : 3.5) * CWd, y1 = SY + 14;
    return <line key={k} x1={x0} y1={y0} x2={x1} y2={y1} stroke={red > 0 ? C.red : C.violet} strokeWidth={3.5} strokeDasharray="10 8" opacity={S.ease('20.2s', 14, 8)} />;
  };
  return (
    <>
      <H color={C.violet} at="1.2s">Many readers, or one writer</H>
      {panel(0, '1.2s', 'many readers', C.violet)}
      {panel(1, '2.88s', 'one writer', C.gold)}
      {panel(2, '16.16s', 'both: refused', C.red)}
      {/* left */}
      {S.on('1.2s') ? <div style={{opacity: S.ease('1.2s', 16)}}>
        {block(0)}
        <Svg>{L.map((x, j) => <Arrow key={j} x1={x} y1={tagY + 54} x2={x} y2={BY - 6} at="1.2s" d={6 + j * 3} color={C.violet} w={4 + 2 * aff(j)} />)}</Svg>
        {L.map((x, j) => <Tag key={j} x={x} y={tagY} t="&" c={C.violet} glow={aff(j)} />)}
      </div> : null}
      {/* middle */}
      {S.on('2.88s') ? <div style={{opacity: S.ease('2.88s', 16)}}>
        {block(1)}
        <Svg><Arrow x1={PX[1] + 267} y1={tagY + 54} x2={PX[1] + 267} y2={BY - 6} at="2.88s" d={6} color={C.gold} w={5} /></Svg>
        <Tag x={PX[1] + 267} y={tagY} t="&mut" c={C.gold} />
      </div> : null}
      <Verdict x={PX[0] + 30} y={PY + PH - 64} at="6.48s" s={40} />
      <Verdict x={PX[1] + 30} y={PY + PH - 64} at="13.52s" s={40} />
      <Verdict x={PX[2] + 30} y={PY + PH - 64} at="16.16s" ok={false} s={40} />
      {/* right: both at once */}
      {both > 0 ? <div style={{opacity: both}}>
        {block(2, rh)}
        {open > 0 ? (
          <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: SH, boxSizing: 'border-box', borderRadius: 10, background: '#141a26', border: `2px solid ${rgba(C.blue, 0.4)}`, opacity: open}}>
            <Lab x={SW - 76} y={-32} s={22} c={C.dim} wt={700} style={{letterSpacing: 2}}>HEAP</Lab>
            {!moved ? (
              <Fx x={0} y={0} w={SW} h={SH} effects={S.f >= m0 ? [uvTranslate({u: (4 * CWd / SW) * mv, v: 0})] : []}>{row(0)}</Fx>
            ) : row(4 * CWd, grow)}
          </div>
        ) : null}
        {grow > 0 ? <Lab x={SX} y={SY + SH + 14} s={26} c={C.blue} o={grow}>a growing <Mo c={C.teal}>String</Mo> can move</Lab> : null}
        <Svg>
          {[...RT, RW].map((x, j) => <Arrow key={j} x1={x} y1={tagY + 54} x2={x} y2={BY - 6} at="16.16s" d={4 + j * 3} color={j < 2 ? C.violet : C.gold} w={4} />)}
          {open > 0 ? [0, 1].map(sight) : null}
        </Svg>
        {RT.map((x, j) => <Tag key={j} x={x} y={tagY} t="&" c={C.violet} />)}
        <Tag x={RW} y={tagY} t="&mut" c={C.gold} />
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-6 A reference lasts until its last use
const LASTUSE = `let mut s = String::from("hello");

let r1 = &s;
let r2 = &s;
println!("{r1} and {r2}");
// r1 and r2 are not used after this

let r3 = &mut s;
println!("{r3}");`;
export const F12: React.FC = () => {
  const S = useS();
  const X = 200, Y = 250, s = 36;
  const g = rustGeom(X, Y, s);
  const CWc = 36 * s * 0.6 + 72;
  const BXv = 165;
  const top = g.lineTop(2) + 4, full = g.lineTop(9) - 4, last = g.lineTop(5) - 4;
  const draw = S.ease('13.84s', 22);
  const retract = S.ease('19.48s', 40);
  const solid = S.on('24.08s');
  const bot = lerp(top, lerp(full, last, retract), draw);
  const pin = S.ease('16.68s', 12);
  const gold = S.ease('25.52s', 18);
  const gTop = g.lineTop(7) + 4, gBot = g.lineTop(9) - 4;
  const gap = S.ease('28.64s', 14);
  const foot = S.on('31.92s') ? S.ease('31.92s', 18) : 0;
  const hl = [
    {line: 2, at: '4.96s', out: '7.24s', color: C.violet}, {line: 3, at: '5.76s', out: '7.24s', color: C.violet},
    {line: 4, at: '7.24s', out: '8.24s', color: C.violet}, {line: 7, at: '8.24s', out: '11.08s', color: C.gold}, {line: 8, at: '11.08s', out: '12s', color: C.gold},
    {line: 5, at: '28.64s', color: C.green}, {line: 6, at: '28.64s', color: C.green},
  ];
  return (
    <>
      <H color={C.green} at="1.72s">A reference lasts until its last use</H>
      <RustCard x={X} y={Y} s={s} at="1.72s" code={LASTUSE} />
      {hl.map((h, k) => <LineHl key={k} g={g} x={X} w={CWc} line={h.line} at={h.at} out={h.out} c={h.color} />)}
      {draw > 0 ? (
        <Svg>
          <line x1={BXv} y1={top} x2={BXv} y2={bot} stroke={C.violet} strokeWidth={14} strokeLinecap="round" opacity={solid ? 1 : 0.45} />
          {pin > 0 ? <circle cx={BXv} cy={top} r={12 * pin} fill={C.violet} stroke={C.text} strokeWidth={2} /> : null}
          {S.on('15.44s') ? <line x1={BXv - 22} y1={full + 10} x2={BXv + 22} y2={full + 10} stroke={C.dim} strokeWidth={4} strokeDasharray="6 5" opacity={S.ease('15.44s', 10) * (1 - retract)} /> : null}
          {gold > 0 ? <line x1={BXv} y1={gTop} x2={BXv} y2={lerp(gTop, gBot, gold)} stroke={C.gold} strokeWidth={14} strokeLinecap="round" /> : null}
          {gap > 0 ? <path d={`M ${BXv - 26} ${last + 10} H ${BXv - 40} V ${gTop - 10} H ${BXv - 26}`} fill="none" stroke={C.green} strokeWidth={4} opacity={gap} /> : null}
          {foot > 0 ? <rect x={X + 10} y={g.lineTop(9) + 14} width={CWc - 20} height={8} rx={4} fill={C.violet} opacity={0.35 * foot} /> : null}
        </Svg>
      ) : null}
      {S.on('15.44s') ? <Lab x={110} y={g.lineTop(9) + 40} s={28} c={C.dim} o={S.ease('15.44s', 10) * (1 - retract)}>not here</Lab> : null}
      {solid ? <Lab x={X + CWc + 40} y={g.lineY(4) - 22} s={32} wt={700} c={C.violet} o={S.ease('24.08s', 10)}>until their last use</Lab> : null}
      {gap > 0 ? <Lab x={X + CWc + 40} y={g.lineTop(6) - 16} s={32} wt={700} c={C.green} o={gap}>no overlap: compiles</Lab> : null}
      <TerminalCard x={X + CWc + 40} y={800} at="29.92s" cmd="" title="output" lines={['hello and hello', 'hello']} />
    </>
  );
};

// ---------------------------------------------------------------- S3-7 Your turn: one line moved (pause)
const MOVED = `let mut s = String::from("hello");

let r1 = &s;
let r3 = &mut s;
r3.push('!');
println!("{r1}");`;
const E0502b = `error[E0502]: cannot borrow \`s\` as mutable because it is also borrowed as immutable
6 |     println!("{r1}");
  |                -- immutable borrow later used here`;
export const F13: React.FC = () => {
  const S = useS();
  const X = 200, Y = 250, s = 34;
  const g = rustGeom(X, Y, s);
  const BXv = 165;
  const bar = S.ease('19.8s', 26);
  const top = g.lineTop(2) + 4, bot = g.lineTop(6) - 4;
  const redP = S.ease('21.72s', 12);
  const MY = 650;
  const win = S.ease('31.88s', 14);
  const drop = S.ease('34.84s', 14);
  const changed = S.on('34.84s', 12);
  const VX = 560, VY = 850, VW = 320, VH = 100;
  const WX = 1080, WY = 840, WW = 340, WH = 120;
  return (
    <>
      <H color={C.gold} at="0.32s">Your turn: one line moved</H>
      <RustCard x={X} y={Y} s={s} at="0.32s" code={MOVED} lineAt={[undefined, '1.84s', '1.84s', '3.84s', '6.72s', '9.76s']} />
      <Question x={1080} y={400} w={660} at="10.72s" s={50}>Does this compile?</Question>
      <Ring x={1760} y={190} />
      <Verdict x={1080} y={410} at="s1" ok={false} word="no" s={56} />
      <Mark g={g} line={5} a={10} b={14} at="17.96s" c={C.violet} fill={0.25} />
      {bar > 0 ? (
        <Svg>
          <line x1={BXv} y1={top} x2={BXv} y2={lerp(top, bot, bar)} stroke={C.violet} strokeWidth={14} strokeLinecap="round" />
          {redP > 0 ? <line x1={BXv} y1={g.lineTop(3) + 2} x2={BXv} y2={g.lineTop(5) - 2} stroke={C.red} strokeWidth={14} strokeLinecap="round" opacity={redP} /> : null}
        </Svg>
      ) : null}
      <Msg text={E0502b} x={100} y={MY} s={24} at="24.2s" lineAt={['24.2s', S.at('24.2s') + 10, '30.72s']} />
      {/* what r1 would see */}
      {win > 0 ? (
        <div style={{opacity: win}}>
          <div style={{position: 'absolute', left: VX, top: VY, width: VW, height: VH, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 42, fontWeight: 700, color: R.str}}>
            {changed ? '"hello!"' : '"hello"'}
          </div>
          <Lab x={VX - 40} y={VY + VH / 2 - 22} s={32} mono c={C.gold} wt={700}>s</Lab>
          <Svg><line x1={VX + VW + 8} y1={VY + VH / 2} x2={WX - 8} y2={WY + WH / 2} stroke={C.violet} strokeWidth={4} strokeDasharray="10 8" /></Svg>
          <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${changed ? C.red : C.violet}`, background: C.panel, boxShadow: changed ? `0 0 26px ${rgba(C.red, 0.5)}` : undefined}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 36, borderBottom: `2px solid ${rgba(C.violet, 0.4)}`, paddingLeft: 14, fontFamily: MS, fontSize: 24, fontWeight: 700, color: C.violet, lineHeight: '36px'}}>r1</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 38, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 38, fontWeight: 700, color: C.text}}>{changed ? 'hello!' : 'hello'}</div>
          </div>
          <Illus x={WX} y={WY + WH + 14} t="illustration: what r1 would see" />
        </div>
      ) : null}
      {drop > 0 && !changed ? <div style={{position: 'absolute', left: VX + VW - 70, top: lerp(VY - 120, VY + 20, drop), fontFamily: MS, fontSize: 46, fontWeight: 700, color: C.gold, opacity: Math.min(1, drop * 3)}}>!</div> : null}
      {changed ? <Lab x={WX + WW + 30} y={WY + 38} w={360} s={32} wt={800} c={C.red} o={S.ease('34.84s', 10, 12)}>changed under the reader</Lab> : null}
    </>
  );
};
