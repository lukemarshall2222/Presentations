// "Cold open".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {Illus, Lab} from '../motifs';
import {BenchTop, Clamp, Cut, Pantograph, Plate, Raised, Tx, Chips, Ln, stylusAt, useUid, mono, mix, lerp, smooth, cl01, path, BRASS, Pt} from '../world';
import {COLD_CALLS, SIG_F} from '../code';

// ------------------------------------------------------------------ S0001 One argument, or two
const ARGS: string[][] = [['"hello"'], ['"hello {}"', 'name'], ['1', '2', '3'], ['"one"', '"two"', '"three"', '"four"', '"five"'], [], []];
const CUES = ['p1', 'p2', 'v3', 'v5', 'v0', 'dbg'];
const RX = 130, RY = 228, RS = 104, FS = 35, CNT_X = 1100;
const PX = 1330, PY = 330, PW = 470, PH = 330;
const SOCK: Pt[] = [[PX + 125, PY + 190], [PX + 345, PY + 190]];
export const S0001: React.FC = () => {
  const S = useS();
  const OFF = 17; // frames per offer
  const o0 = S.at('nofn', 14);
  const frameIn = S.on('nofn') ? S.sp('nofn', 0, {damping: 14}) : 0;
  const macro = S.ease('these', 16);
  return (<>
    {/* the column of calls, each with how many arguments it was given */}
    {COLD_CALLS.map((t, i) => {
      if (!S.on(CUES[i], -2)) return null;
      const n = Math.floor(t.length * S.lin(CUES[i], Math.max(6, t.length * 0.8), -2));
      const y = RY + i * RS, done = S.f >= o0 + i * OFF + 10;
      const fits = ARGS[i].length === 2;
      const cnt = i < 5 ? String(ARGS[i].length) : '';
      const cp = S.sp(CUES[i], 10);
      const bang = t.indexOf('!');
      return (
        <React.Fragment key={i}>
          <div style={{position: 'absolute', left: RX, top: y, fontFamily: mono, fontSize: FS, lineHeight: '52px', whiteSpace: 'pre', color: C.text}}>
            <Ln x={0} y={0} t={t.slice(0, n)} s={FS} style={{position: 'relative'}} />
            {macro > 0 ? (bang >= 0 && n === t.length
              ? <div style={{position: 'absolute', left: bang * FS * 0.6 - 3, top: -2, width: FS * 0.6 + 6, height: 60, borderRadius: 10, border: `3px solid ${rgba(C.gold, macro)}`, boxShadow: `0 0 ${18 * macro}px ${rgba(C.gold, 0.6 * macro)}`}} />
              : i === 5 ? <div style={{position: 'absolute', left: -8, top: -2, width: t.length * FS * 0.6 + 16, height: 60, borderRadius: 10, border: `3px solid ${rgba(C.gold, macro)}`, boxShadow: `0 0 ${18 * macro}px ${rgba(C.gold, 0.6 * macro)}`}} /> : null) : null}
          </div>
          {i < 5 ? <div style={{position: 'absolute', left: CNT_X, top: y - 2, width: 58, height: 58, borderRadius: 29, background: rgba(C.gold, 0.14), border: `3px solid ${C.gold}`, fontFamily: mono, fontSize: 32, fontWeight: 700, color: C.gold, textAlign: 'center', lineHeight: '52px', opacity: Math.min(1, cp * 1.5), transform: `scale(${0.6 + 0.4 * cp})`}}>{cnt}</div>
            : <Lab x={CNT_X - 8} y={y + 8} s={26} c={C.dim} o={cp}>no arguments</Lab>}
          {done && i < 5 ? <div style={{position: 'absolute', left: CNT_X + 74, top: y - 2, fontFamily: FONT, fontSize: 46, fontWeight: 900, color: fits ? C.green : C.red, transform: `scale(${S.sp(o0 + i * OFF + 10)})`, lineHeight: 1}}>{fits ? '✓' : '✗'}</div> : null}
        </React.Fragment>
      );
    })}
    <Illus x={RX} y={RY + 6 * RS - 4} t="for example" o={S.ease('p1', 10, 8)} />
    {/* the function: a jig plate with exactly two sockets */}
    {frameIn > 0 ? <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, frameIn * 1.4), transform: `translateX(${(1 - frameIn) * 80}px)`}}>
      <Svg>
        <Plate x={PX} y={PY} w={PW} h={PH} tone="dark">
          <Raised x={PW / 2} y={70} s={30} m t={SIG_F} a="middle" c={mix(C.blue, '#ffffff', 0.1)} w={700} />
          <line x1={30} x2={PW - 30} y1={98} y2={98} stroke="#000" strokeOpacity={0.4} strokeWidth={2} />
        </Plate>
        {SOCK.map(([x, y], k) => {
          const sigLit = S.on('sig') ? S.ease('sig', 12) * (1 - S.lin('late', 12)) : 0;
          return <g key={k}><circle cx={x} cy={y} r={50} fill="#0b0c0f" stroke={mix('#4b515e', C.gold, sigLit)} strokeWidth={6} /><circle cx={x} cy={y} r={42} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={4} /><path d={`M${x - 38},${y + 14} A40,40 0 0 0 ${x + 38},${y + 14}`} stroke="#fff" strokeOpacity={0.12} strokeWidth={3} fill="none" /><Tx x={x} y={y + 92} s={26} m c={C.teal}>{k ? 'b: i32' : 'a: i32'}</Tx></g>;
        })}
      </Svg>
      <Lab x={PX} y={PY - 56} w={PW} center s={28} c={C.dim}>a function: fixed arguments</Lab>
      {S.on('late') ? <Lab x={PX} y={PY + PH + 30} w={PW} center s={28} c={C.red} o={S.ease('late', 12)}>runs too late to write an impl</Lab> : null}
    </div> : null}
    {/* each call offers its arguments to the sockets in turn */}
    {S.on('nofn', 14) ? ARGS.map((a, i) => {
      const t0 = o0 + i * OFF, p = smooth(S.lin(t0, 8)), gone = S.lin(t0 + 13, 4);
      if (S.f < t0 || gone >= 1) return null;
      const y0 = RY + i * RS + 26;
      const miss = a.length < 2 ? S.lin(t0 + 6, 4) * (1 - gone) : 0;
      return (
        <React.Fragment key={i}>
          {a.map((v, k) => {
            const into = k < 2, [sx, sy] = into ? SOCK[k] : [PX + 80 + (k - 2) * 150, PY + PH + 60];
            const x = lerp(CNT_X - 40 - (a.length - k) * 14, sx, p), y = lerp(y0, sy, p) - Math.sin(Math.PI * p) * 60;
            const bad = !into || a.length > 2;
            return <div key={k} style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', opacity: 1 - gone, fontFamily: mono, fontSize: 24, fontWeight: 700, whiteSpace: 'pre', color: bad && p > 0.9 ? C.red : C.gold, background: rgba(bad && p > 0.9 ? C.red : C.gold, 0.15), border: `2px solid ${bad && p > 0.9 ? C.red : C.gold}`, borderRadius: 10, padding: '2px 8px'}}>{v}</div>;
          })}
          {miss > 0 ? <Svg>{SOCK.slice(a.length).map(([x, y], k) => <circle key={k} cx={x} cy={y} r={50} fill="none" stroke={C.red} strokeWidth={7} opacity={miss} />)}</Svg> : null}
          {i === 5 && p > 0.3 ? <Lab x={PX} y={PY + PH + 30} w={PW} center s={26} c={C.dim} o={1 - gone}>nothing to offer</Lab> : null}
        </React.Fragment>
      );
    }) : null}
    {S.on('these') ? <Lab x={RX} y={150} s={44} wt={800} c={C.gold} o={macro}>macros</Lab> : null}
    {S.on('comp') ? <div style={{position: 'absolute', left: 0, width: 1920, top: 912, textAlign: 'center', opacity: S.ease('comp', 14), transform: `translateY(${(1 - S.ease('comp', 14)) * 18}px)`}}><span style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.text, background: rgba(C.bg, 0.85), padding: '8px 28px', borderRadius: 16}}>code that writes code, <span style={{color: C.gold}}>while compiling</span></span></div> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title: the pantograph cuts the title from the master plate
const TITLE = 'Code That Writes Code';
const PIV: Pt = [300, 1170], K = 2.0;
const BLANK = {x: 590, y: 372, w: 1200, h: 300};
const TS = 88, TX0 = BLANK.x + 85, TX1 = BLANK.x + BLANK.w - 85, TY = BLANK.y + 182;
export const S0002: React.FC = () => {
  const S = useS();
  const id = useUid();
  const lightOn = S.ease('bench', 30);
  const cut = S.lin('title', 62, 2);
  // the cutter's path on the blank: across the title, hatching up and down through the letters; then it parks below the text
  const cx = lerp(TX0 - 10, TX1 + 10, cut), cy = TY - TS * 0.34 + Math.sin(cut * Math.PI * 2 * 15) * TS * 0.33;
  const park = smooth(S.lin('title', 16, 66));
  const rest: Pt = [BLANK.x + BLANK.w - 10, BLANK.y + BLANK.h - 42]; // parked so the beam passes below the master's lettering
  const pre = smooth(S.lin('bench', 20, 10));
  const C0: Pt = cut <= 0 ? [lerp(TX0 - 160, TX0 - 10, pre), lerp(BLANK.y + BLANK.h - 46, TY - TS * 0.34, pre)] : cut < 1 ? [cx, cy] : [lerp(TX1 + 10, rest[0], park), lerp(TY - TS * 0.34, rest[1], park)];
  const Sxy = stylusAt(PIV, C0, K);
  const m0 = stylusAt(PIV, [BLANK.x, BLANK.y], K), mW = BLANK.w / K, mH = BLANK.h / K;
  const mt = stylusAt(PIV, [TX0, TY], K);
  const live = cut > 0 && cut < 1 ? 1 : 0;
  const sub = S.ease('sub', 22);
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: 0.25 + 0.75 * lightOn}}>
      <Svg>
        <defs><clipPath id={id + "b"}><rect x={60} y={190} width={1800} height={810} rx={8} /></clipPath></defs>
        <g clipPath={`url(#${id}b)`}>
          <BenchTop x={60} y={190} w={1800} h={810} light={0.55 + 0.45 * lightOn} />
          {/* the master: raised lettering, clamped */}
          <Plate x={m0[0] - 40} y={m0[1] - 14} w={mW + 80} h={mH + 28} tone="brass" bevel={9}>
            <Raised x={mt[0] - (m0[0] - 40)} y={mt[1] - (m0[1] - 14)} s={TS / K} t={TITLE} c="#c99a3c" />
          </Plate>
          <Clamp x={m0[0] - 40} y={m0[1] + mH / 2} dir={1} s={0.75} />
          <Clamp x={m0[0] + mW + 40} y={m0[1] + mH / 2} dir={-1} s={0.75} />
          {/* the blank, and the letters the cutter has reached */}
          <Plate x={BLANK.x} y={BLANK.y} w={BLANK.w} h={BLANK.h} tone="nickel" bevel={14}>
            <defs><clipPath id={id + "c"}><rect x={-40} y={-40} width={C0[0] - BLANK.x + 40 + (cut >= 1 ? 2000 : 0)} height={BLANK.h + 80} /></clipPath></defs>
            {cut > 0 ? <g clipPath={`url(#${id}c)`}><Cut x={TX0 - BLANK.x} y={TY - BLANK.y} s={TS} t={TITLE} fresh={live * 0.6} /></g> : null}
          </Plate>
          <Chips x={C0[0]} y={C0[1]} t={S.f} on={live} />
          <Pantograph P={PIV} S={Sxy} k={K} glow={live} f={S.f} />
        </g>
        <rect x={60} y={190} width={1800} height={810} rx={8} fill="none" stroke="#000" strokeOpacity={0.5} strokeWidth={4} />
      </Svg>
    </div>
    <div style={{position: 'absolute', left: BLANK.x, top: 236, width: BLANK.w, textAlign: 'center', opacity: sub, transform: `translateY(${(1 - sub) * 16}px)`}}>
      <span style={{fontFamily: FONT, fontSize: 44, fontWeight: 600, color: '#f6e7c8', background: rgba('#1a110a', 0.82), padding: '10px 26px', borderRadius: 14}}>macros in Rust: by example, and by program</span>
    </div>
  </>);
};
