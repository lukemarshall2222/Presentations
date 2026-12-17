// Scenes for section 4: Reading the generated files (S4-1 the re-run sweep, S4-2 a band under a ceiling, S4-3 prefixes lifting off)
import React from 'react';
import {C, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Illus} from '../fx';
import {P} from '../palette';
import {Lbl, LeanLine, grid, txt, lerp, clamp01, mix, useF, MONOF} from '../motifs';

// ================================================================ S4-1 Six files
type FC = {name: string; x: number; y: number; w: number; h: number};
export const F15: React.FC = () => {
  const {S, fi, fo} = useF();
  const W = 600;
  const gen = [{name: 'Types.lean', x: 120, y: 260, w: W, h: 140}, {name: 'Funs.lean', x: 820, y: 260, w: W, h: 140}];
  const yours = [{name: 'TypesExternal.lean', x: 120, y: 490, w: W, h: 160}, {name: 'FunsExternal.lean', x: 820, y: 490, w: W, h: 160}];
  const tmpl = [{name: 'TypesExternal_Template.lean', x: 120, y: 740, w: W, h: 120}, {name: 'FunsExternal_Template.lean', x: 820, y: 740, w: W, h: 120}];
  // the sweeps: x position of the sweep line
  const sweep = (k: string) => (S.on(k) && !S.on(k, 34) ? lerp(90, 1460, S.ease(k, 32)) : -1);
  const sw1 = sweep('12.28s'), sw2 = sweep('31.60s');
  const flash = (c: FC, k: string) => {
    if (!S.on(k)) return 0;
    const t = S.f - S.at(k);
    const xAt = 90 + (c.x + c.w / 2 - 90);
    const pass = Math.round(32 * clamp01((xAt - 90) / 1370)) ;
    const dt = t - pass;
    return dt >= 0 && dt < 14 ? 1 - dt / 14 : 0;
  };
  const card = (c: FC, color: string, at: string, body: React.ReactNode, opts: {dashed?: boolean; fl?: number; d?: number; dy?: number} = {}) => (
    <In at={at} d={opts.d ?? 0} x={c.x} y={c.y + (opts.dy ?? 0)} w={c.w} h={c.h} from="up">
      <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `${opts.dashed ? '3px dashed' : '2.5px solid'} ${rgba(color, 0.75)}`, background: opts.dashed ? rgba(color, 0.04) : `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, padding: '16px 24px', boxShadow: (opts.fl ?? 0) > 0 ? `0 0 ${30 * (opts.fl ?? 0)}px ${rgba(C.teal, 0.7)}` : undefined}}>
        <div style={{...txt(32, 800, color, true)}}>{c.name}</div>
        <div style={{marginTop: 10}}>{body}</div>
      </div>
    </In>
  );
  const copy = S.on('24.40s') ? S.ease('24.40s', 26) : 0;
  const scribble = (o: number) => (
    <div style={{opacity: o}}>
      {[300, 380, 240].map((w, i) => <div key={i} style={{width: w, height: 12, borderRadius: 6, background: rgba(C.gold, 0.55), marginTop: i ? 12 : 4}} />)}
    </div>
  );
  const lock = (x: number, y: number, o: number) => o <= 0 ? null : (
    <svg width={44} height={52} style={{position: 'absolute', left: x, top: y, opacity: o}} viewBox="0 0 44 52">
      <path d="M11 22 V14 A11 11 0 0 1 33 14 V22" fill="none" stroke={C.gold} strokeWidth={5} />
      <rect x={4} y={22} width={36} height={28} rx={6} fill={C.gold} />
    </svg>
  );
  return (
    <>
      <H color={C.teal} at="0.00s">Six files</H>
      {card(gen[0], C.violet, '3.76s', <div style={{...txt(28, 600, C.text), opacity: fi('7.52s', 10) * (1 - 0.85 * (flash(gen[0], '12.28s') + flash(gen[0], '31.60s')))}}>structs, enums ⇒ inductive types</div>, {fl: flash(gen[0], '12.28s') + flash(gen[0], '31.60s')})}
      {card(gen[1], C.violet, '10.16s', <div style={{...txt(28, 600, C.text), opacity: 1 - 0.85 * (flash(gen[1], '12.28s') + flash(gen[1], '31.60s'))}}>function bodies</div>, {fl: flash(gen[1], '12.28s') + flash(gen[1], '31.60s')})}
      <Lbl x={1460} y={300} s={28} c={C.teal} italic width={420} o={fi('12.28s', 10)} style={{whiteSpace: 'normal'}}>rewritten every time Aeneas runs</Lbl>
      {/* what it can't translate */}
      <In at="16.72s" x={1490} y={720} from="left"><span style={{display: 'inline-block', padding: '6px 18px', borderRadius: 999, border: `2px solid ${C.dim}`, ...txt(28, 700, C.dim)}}>opaque types</span></In>
      <In at="19.16s" x={1490} y={790} from="left"><span style={{display: 'inline-block', padding: '6px 18px', borderRadius: 999, border: `2px solid ${C.dim}`, ...txt(28, 700, C.dim)}}>standard-library functions</span></In>
      {tmpl.map((c, i) => <React.Fragment key={i}>{card(c, C.slate, '21.92s', <div style={{...txt(26, 600, C.dim), fontStyle: 'italic'}}>starting point</div>, {dashed: true, d: i * 4})}</React.Fragment>)}
      {/* your copies */}
      {copy > 0 ? yours.map((c, i) => (
        <div key={i} style={{position: 'absolute', left: 0, top: (1 - copy) * (tmpl[i].y - c.y), width: 1920, height: 1080, opacity: Math.min(1, copy * 2)}}>
          {card(c, C.gold, '24.40s', scribble(fi('28.16s', 12)))}
        </div>
      )) : null}
      {lock(yours[0].x + W - 64, yours[0].y + 18, fi('31.60s', 10, 22))}
      {lock(yours[1].x + W - 64, yours[1].y + 18, fi('31.60s', 10, 26))}
      <Lbl x={1460} y={500} s={30} c={C.gold} w={700} italic o={fi('28.16s', 10)}>your models</Lbl>
      <Lbl x={1460} y={550} s={30} c={C.gold} w={700} italic o={fi('31.60s', 10, 26)}>yours: never overwritten</Lbl>
      {/* the sweep */}
      <Svg>
        {sw1 > 0 ? <line x1={sw1} y1={240} x2={sw1} y2={420} stroke={C.teal} strokeWidth={6} strokeLinecap="round" /> : null}
        {sw2 > 0 ? <line x1={sw2} y1={240} x2={sw2} y2={880} stroke={C.teal} strokeWidth={6} strokeLinecap="round" /> : null}
        <Arrow x1={420} y1={402} x2={420} y2={486} at="33.68s" color={C.blue} w={4} />
        <Arrow x1={818} y1={330} x2={724} y2={330} at="36.56s" color={C.blue} w={4} />
        <Arrow x1={1120} y1={402} x2={1120} y2={486} at="36.56s" d={6} color={C.blue} w={4} />
      </Svg>
      <Lbl x={436} y={420} s={24} c={C.blue} w={700} o={fi('33.68s', 10)}>imports</Lbl>
      <Lbl x={1136} y={420} s={24} c={C.blue} w={700} o={fi('36.56s', 10, 6)}>imports</Lbl>
      {/* the option */}
      <In at="42.32s" x={120} y={910} w={1700} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '12px 24px', borderRadius: 14, background: rgba(C.panel2, 0.7), border: `2px solid ${rgba(C.line, 1)}`}}>
          <span style={txt(32, 700, C.text, true)}>-split-files</span>
          <span style={{...txt(30, 600, C.dim)}}>gives this layout</span>
          <span style={{...txt(30, 600, C.teal), opacity: fi('45.12s', 10)}}>· handy for large crates</span>
        </div>
      </In>
    </>
  );
};

// ================================================================ S4-2 Numbers with a ceiling
const fmt = (v: number) => Math.round(v).toLocaleString('en-US');
export const F16: React.FC = () => {
  const {S, fi, fo} = useF();
  const rows = [['3.36s', '4.80s', 'i8 … i128', 'I8 … I128'], ['3.36s', '7.28s', 'u8 … u128', 'U8 … U128'], ['3.36s', '9.76s', 'isize, usize', 'Isize, Usize']];
  // the scale
  const AX = 1520, Y0 = 960, YT = 250, CEIL = 620;
  const scaleIn = S.on('23.76s') ? S.ease('23.76s', 24) : 0;
  const ride = S.on('31.36s') ? S.ease('31.36s', 40) : 0;
  const band = S.on('32.80s') ? S.ease('32.80s', 20) : 0;
  const cnt = S.on('36.64s') ? S.ease('36.64s', Math.round((39.04 - 36.64) * 30)) : 0;
  const rise = S.on('40.16s') ? S.ease('40.16s', Math.round((43.28 - 40.16) * 30)) : 0;
  const hit = fi('43.28s', 8);
  const split = S.on('14.24s') ? S.ease('14.24s', 14) : 0;
  return (
    <>
      <H color={C.teal} at="0.00s">Numbers with a ceiling</H>
      <In at="3.36s" x={100} y={250} w={820} h={290} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2px solid ${rgba(C.line, 1)}`, background: rgba(C.panel2, 0.5)}} />
      </In>
      <Lbl x={130} y={264} s={26} c={P.rust} w={800} o={fi('3.36s', 10)}>Rust</Lbl>
      <Lbl x={540} y={264} s={26} c={C.violet} w={800} o={fi('3.36s', 10)}>Lean</Lbl>
      {rows.map(([a, k, r, l], i) => (
        <In key={i} at={k} x={130} y={318 + i * 70} w={780} from="left">
          <div style={{display: 'flex', alignItems: 'center'}}>
            <span style={{width: 330, ...txt(34, 700, P.rust, true)}}>{r}</span>
            <span style={{width: 80, ...txt(34, 700, C.dim, true)}}>⇒</span>
            <span style={{...txt(34, 700, C.slate, true)}}>{l}</span>
          </div>
        </In>
      ))}
      {/* the literal */}
      {S.on('12.24s') ? (
        <div style={{position: 'absolute', left: 160, top: 640, opacity: fi('12.24s', 10), display: 'flex', alignItems: 'baseline', ...txt(110, 800, C.text, true)}}>
          <span style={{color: mix(C.text, C.amber, split)}}>1</span>
          <span style={{color: C.dim, margin: `0 ${30 * split}px`}}>#</span>
          <span style={{color: mix(C.text, C.slate, split)}}>i32</span>
        </div>
      ) : null}
      <Lbl x={140} y={800} s={30} c={C.amber} italic w={700} o={fi('17.52s', 10)}>the number one</Lbl>
      <Lbl x={400} y={800} s={30} c={C.slate} italic w={700} o={fi('18.48s', 10)}>as an i32</Lbl>
      {/* x : U32 and x.val */}
      <In at="21.84s" x={980} y={300} from="up">
        <div style={{display: 'inline-block', padding: '12px 26px', borderRadius: 14, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.1), ...txt(38, 700, C.slate, true)}}>x : U32</div>
      </In>
      <In at="21.84s" d={8} x={980} y={410} from="up">
        <div style={{display: 'inline-block', padding: '12px 26px', borderRadius: 14, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.1), ...txt(38, 700, C.gold, true)}}>x.val</div>
      </In>
      <Lbl x={980} y={500} s={28} c={C.dim} italic width={420} o={fi('23.76s', 10)} style={{whiteSpace: 'normal'}}>a plain number: no wrap-around</Lbl>
      {/* the unbounded scale */}
      <Svg>
        {scaleIn > 0 ? <g opacity={scaleIn}>
          <line x1={AX} y1={Y0} x2={AX} y2={lerp(Y0, YT, scaleIn)} stroke={C.slate} strokeWidth={5} />
          <polygon points={`${AX},${YT - 26} ${AX - 14},${YT} ${AX + 14},${YT}`} fill={C.slate} opacity={scaleIn >= 1 ? 1 : 0} />
          {[0, 1, 2, 3, 4, 5, 6].map(i => <line key={i} x1={AX - 12} x2={AX + 12} y1={Y0 - i * 110} y2={Y0 - i * 110} stroke={C.slate} strokeWidth={3} />)}
        </g> : null}
        {band > 0 ? <g>
          <rect x={AX - 110} y={lerp(Y0, CEIL, band)} width={100} height={Y0 - lerp(Y0, CEIL, band)} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={2} />
          <line x1={AX - 150} y1={CEIL} x2={AX + 300} y2={CEIL} stroke={mix(C.slate, C.red, hit)} strokeWidth={5} opacity={band >= 1 ? 1 : 0} />
        </g> : null}
      </Svg>
      <Lbl x={AX - 4} y={YT - 80} center width={100} s={40} c={C.slate} w={800} o={scaleIn >= 1 ? 1 : 0}>ℕ</Lbl>
      <Lbl x={AX - 100} y={Y0 - 60} s={30} mono c={C.slate} w={800} o={band}>U32</Lbl>
      <Lbl x={AX + 30} y={CEIL - 50} s={30} mono c={C.slate} w={800} o={fi('35.84s', 10)}>U32.max</Lbl>
      <Lbl x={AX + 30} y={CEIL + 14} s={30} mono c={C.amber} w={700} o={fi('36.64s', 6)}>{fmt(4294967295 * cnt)}</Lbl>
      {S.on('31.36s') ? <div style={{position: 'absolute', left: AX + 40, top: lerp(Y0 - 60, YT + 30, ride), opacity: fi('31.36s', 8) * fo('40.16s', 10), padding: '6px 16px', borderRadius: 12, border: `2.5px solid ${C.gold}`, background: rgba(C.gold, 0.12), ...txt(30, 700, C.gold, true)}}>x.val</div> : null}
      {S.on('40.16s') ? (
        <div style={{position: 'absolute', left: AX - 160, top: lerp(Y0 - 60, CEIL - 2, rise), transform: 'translateX(-100%)', display: 'flex', alignItems: 'center', gap: 10, opacity: fi('40.16s', 8)}}>
          <span style={{padding: '6px 14px', borderRadius: 10, border: `2px solid ${C.violet}`, background: rgba(C.violet, 0.15), ...txt(26, 700, C.violet, true), opacity: hit}}>Result</span>
          <span style={{padding: '6px 16px', borderRadius: 12, border: `2.5px solid ${mix(C.text, C.red, hit)}`, background: rgba(mix(C.text, C.red, hit), 0.14), ...txt(30, 700, mix(C.text, C.red, hit), true)}}>x + y</span>
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S4-3 Collections, and the rest
const OPEN = 'open Aeneas Aeneas.Std Result ControlFlow Error';
export const F17: React.FC = () => {
  const {S, fi} = useF();
  const vec = (k: string) => fi(k, 6);
  const OX = 140, OY = 250, os = 34, ocw = os * 0.6;
  const NY = 800, ns = 36, ncw = ns * 0.6;
  const names = [
    {pre: 'Result.', bare: 'ok', k: '32.24s', to: OPEN.indexOf('Result')},
    {pre: 'Result.', bare: 'fail', k: '32.88s', to: OPEN.indexOf('Result')},
    {pre: 'ControlFlow.', bare: 'cont', k: '33.44s', to: OPEN.indexOf('ControlFlow')},
    {pre: 'ControlFlow.', bare: 'done', k: '34.16s', to: OPEN.indexOf('ControlFlow')},
  ];
  const nx = [140, 540, 940, 1420];
  const bare = S.on('34.96s') ? S.ease('34.96s', 18) : 0;
  const row = (y: number, a: React.ReactNode, b: React.ReactNode, at: string) => (
    <In at={at} x={0} y={y} w={0} from="left">
      <div style={{display: 'flex', alignItems: 'center', ...txt(34, 700, C.text, true)}}>{a}<span style={{color: C.dim, margin: '0 22px'}}>⇒</span>{b}</div>
    </In>
  );
  return (
    <>
      <H color={C.teal} at="0.00s">Collections, and the rest</H>
      {S.on('29.36s') ? (
        <div style={{position: 'absolute', left: OX - 24, top: OY - 12, padding: '12px 24px', borderRadius: 14, background: P.panel, border: `2px solid ${rgba(C.violet, 0.5)}`, borderLeft: `8px solid ${C.violet}`, opacity: fi('29.36s', 10), width: OPEN.length * ocw + 64, height: os * 1.3 + 24, boxSizing: 'border-box'}}>
          <LeanLine x={24} y={10} t={OPEN} s={os} />
        </div>
      ) : null}
      <div style={{position: 'absolute', left: 120, top: 350}}>
        {row(0, <span style={{color: P.rust}}>[T; N]</span>, <span>Array T <span style={{color: S.on('4.56s') ? C.amber : C.text}}>n</span></span>, '3.00s')}
        {row(80, <span style={{color: P.rust}}>Vec&lt;T&gt;</span>, <span><span style={{opacity: vec('11.08s')}}>alloc.</span><span style={{opacity: vec('11.60s')}}>vec.</span><span style={{opacity: vec('12.24s')}}>Vec T</span></span>, '6.16s')}
        {row(160, <span style={{color: P.rust}}>Box&lt;T&gt;</span>, <span>T</span>, '13.28s')}
      </div>
      <Lbl x={120} y={600} s={26} c={C.dim} italic o={fi('9.84s', 10)}>the full path, as the generated code writes it</Lbl>
      <div style={{position: 'absolute', left: 1000, top: 350}}>
        {row(0, <span style={{color: P.rust}}>match</span>, <span style={{color: C.violet}}>match</span>, '15.12s')}
        {row(80, <span><span style={{color: P.rust}}>recursive</span> <span style={{color: P.rust}}>fn</span></span>, <span>recursive <span style={{color: C.violet}}>def</span></span>, '17.80s')}
        {row(160, <span style={{color: P.rust}}>trait</span>, <span>type class</span>, '20.16s')}
        {row(240, <span style={{color: P.rust}}>panic!()</span>, <span style={{color: C.red}}>fail</span>, '22.96s')}
      </div>
      {/* the four full names, their prefixes lifting off into the open line */}
      {S.on('29.36s') ? names.map((n, i) => {
        const fly = S.on(n.k) ? S.ease(n.k, 18) : 0;
        const px0 = nx[i], py0 = NY;
        const px1 = OX + n.to * ocw, py1 = OY;
        const bx = lerp(nx[i] + n.pre.length * ncw, nx[i] + 40, bare);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: lerp(px0, px1, fly), top: lerp(py0, py1, fly) - Math.sin(Math.PI * fly) * 60, opacity: fi('29.36s', 10) * (fly >= 1 ? 0 : 1), fontFamily: MONOF, fontSize: lerp(ns, os, fly), lineHeight: 1.3, color: C.slate, fontWeight: 700, whiteSpace: 'pre'}}>{grid([n.pre])}</div>
            <div style={{position: 'absolute', left: bx, top: NY, opacity: fi('29.36s', 10), fontFamily: MONOF, fontSize: ns, lineHeight: 1.3, color: i < 2 ? C.violet : C.text, fontWeight: 800, whiteSpace: 'pre'}}>{grid([n.bare])}</div>
          </React.Fragment>
        );
      }) : null}
      <Lbl x={140} y={900} s={30} c={C.dim} italic o={fi('34.96s', 12)}>which is why they appear bare</Lbl>
    </>
  );
};
