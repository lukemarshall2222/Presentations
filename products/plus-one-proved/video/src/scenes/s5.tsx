// Scenes for section 5: One step at a time (S5-1, S5-2)
import React from 'react';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {C, M, FONT, MONO, rgba, useS, In, H, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {Analyser, LibCard, libGeo, Prompt, Tick, txt, lerp, clamp01, bell, typed} from '../motifs';
import {Still} from './s1';

const Stopwatch: React.FC<{x: number; y: number; p: number; o?: number; ghost?: boolean; s?: number}> = ({x, y, p, o = 1, ghost, s = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, opacity: o, overflow: 'visible'}} width={90 * s} height={100 * s} viewBox="0 0 90 100">
    <rect x={38} y={0} width={14} height={12} rx={3} fill={ghost ? 'none' : C.slate} stroke={C.slate} strokeWidth={2} />
    <circle cx={45} cy={56} r={40} fill={ghost ? 'none' : '#111318'} stroke={C.slate} strokeWidth={4} strokeDasharray={ghost ? '6 6' : undefined} />
    {p > 0 ? <path d={`M45,56 L45,16 A40,40 0 ${p > 0.5 ? 1 : 0} 1 ${45 + 40 * Math.sin(2 * Math.PI * Math.min(0.999, p))},${56 - 40 * Math.cos(2 * Math.PI * Math.min(0.999, p))} Z`} fill={rgba(ghost ? C.slate : C.teal, ghost ? 0.2 : 0.45)} /> : null}
    <line x1={45} y1={56} x2={45 + 32 * Math.sin(2 * Math.PI * p)} y2={56 - 32 * Math.cos(2 * Math.PI * p)} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

// ---------------------------------------------------------------- S5-1 · The two halves, separately (fractalNoise)
export const F13: React.FC = () => {
  const S = useS();
  const split = S.ease('0.40s', 18);
  const mode = S.on('16.08s') ? 2 : S.on('5.36s') ? 1 : 0;
  const leftLit = mode === 0 ? S.lin('2.48s', 8) : mode === 1 ? 1 : 1 - S.lin('17.84s', 8);
  const rightLit = mode === 0 ? S.lin('2.48s', 8) : mode === 1 ? 1 - S.lin('5.36s', 8) : S.lin('17.84s', 8);
  const CX = 100, CY = 400, cs = 24;
  const g = libGeo(CX, CY, cs);
  const AX = 1240, AY = 600, AS = 0.9;
  const scr = {x: AX + AS * 26, y: AY + AS * 58, w: AS * 508, h: AS * 150};
  // samples: one passes on "both."; a fresh one comes out on "compiles." and stays; slides in on "skips"
  const pass = S.on('4.16s') && !S.on('5.36s') ? S.ease('4.16s', 24) : -1;
  const fresh = S.on('7.44s') ? S.sp('7.44s') : 0;
  const into = S.ease('17.84s', 20);
  const TRX = 905, TRY = 830;
  const smpX = lerp(TRX + 20, scr.x + scr.w / 2 - 40, into), smpY = lerp(TRY - 34, scr.y + scr.h / 2 - 22, into);
  const nz = S.on('24.20s') ? S.lin('24.20s', 45) : 0;
  const nzOn = S.on('24.20s') && nz < 1;
  const murk = S.on('24.20s') ? S.ease('24.20s', 45) : 0;
  const swatch = S.on('8.80s') ? Math.min(0.22, S.lin('8.80s', 18) * 0.22) : 0;
  const cmd = mode === 0 ? 'cargo creusot' : mode === 1 ? 'cargo creusot --only=coma' : 'cargo creusot --only=prove';
  const typeK = mode === 1 ? '5.36s' : mode === 2 ? '16.08s' : '2.48s';
  const check = (n: number) => S.on('11.52s', n * 8) ? S.lin('11.52s', 8, n * 8) : 0;
  const edit = S.on('22.40s') ? S.lin('22.40s', 16) : 0;
  return (
    <>
      <H color={C.slate}>The two halves, separately</H>
      {/* the bench, splitting in two */}
      <div style={{position: 'absolute', left: 0, top: 880, width: lerp(960, 880, split), height: 120, background: `linear-gradient(180deg, ${rgba('#0c0d11', 0.95)}, ${rgba('#0c0d11', 0)})`, borderTop: `3px solid ${rgba(C.slate, 0.35 + 0.4 * leftLit)}`}} />
      <div style={{position: 'absolute', left: lerp(960, 1040, split), top: 880, width: 1920, height: 120, background: `linear-gradient(180deg, ${rgba('#0c0d11', 0.95)}, ${rgba('#0c0d11', 0)})`, borderTop: `3px solid ${rgba(C.slate, 0.35 + 0.4 * rightLit)}`}} />
      <div style={{position: 'absolute', left: 100, top: 900, opacity: split, ...txt(32, 700, leftLit > 0.5 ? C.text : C.dim)}}>compile</div>
      <div style={{position: 'absolute', left: 1240, top: 900, opacity: split, ...txt(32, 700, rightLit > 0.5 ? C.text : C.dim)}}>prove</div>
      {/* the prep station: the code card and the still, small */}
      <div style={{opacity: 0.45 + 0.55 * leftLit}}>
        <LibCard x={CX} y={CY} s={cs} fx={{
          3: {bg: check(0) > 0 && !S.on('14.24s') ? rgba(C.green, 0.15 * check(0)) : undefined},
          4: {bg: check(1) > 0 && !S.on('14.24s') ? rgba(C.green, 0.15 * check(1)) : undefined},
          6: {bg: edit > 0 ? rgba(C.orange, 0.22 * edit) : undefined},
        }} />
        <Still x={600} y={660} s={0.5} labels={false} />
      </div>
      {edit > 0 ? (
        <div style={{position: 'absolute', left: CX + 40, top: CY - 56, opacity: edit, display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{padding: '3px 12px', borderRadius: 8, border: `2px solid ${C.orange}`, background: rgba(C.orange, 0.15), ...txt(24, 700, C.orange, true)}}>{typed('edited, 10:42', edit)}</div>
          <div style={{...txt(24, 600, C.dim)}}>after the last compile</div>
        </div>
      ) : null}
      {S.on('12.80s') ? (
        <div style={{position: 'absolute', left: CX + 20, top: CY + g.h + 20, display: 'flex', alignItems: 'center', gap: 12, opacity: S.lin('12.80s', 8)}}>
          <div style={{position: 'relative', width: 40, height: 40}}><Tick x={20} y={20} s={40} /></div>
          <div style={{...txt(30, 600, C.green)}}>contracts typecheck</div>
        </div>
      ) : null}
      {/* the analyser */}
      <Analyser x={AX} y={AY} s={AS} o={0.5 + 0.5 * rightLit} glow={rightLit > 0.5 ? C.slate : undefined} />
      {/* the tray between them */}
      <div style={{position: 'absolute', left: TRX, top: TRY, width: 110, height: 24, borderRadius: 6, background: '#2b2f38', border: `2px solid ${C.slate}`, opacity: split}} />
      {pass >= 0 && pass < 1 ? <div style={{position: 'absolute', left: lerp(780, scr.x + 100, pass), top: TRY - 34 - 60 * bell(pass), width: 80, height: 44, borderRadius: 6, background: '#8b93a5'}} /> : null}
      {fresh > 0 && into < 1 ? <div style={{position: 'absolute', left: smpX, top: smpY - (1 - clamp01(fresh)) * 40, width: 80, height: 44, borderRadius: 6, background: '#8b93a5', opacity: Math.min(1, fresh * 2), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(20, 700, C.bg, true)}}>Coma</div> : null}
      {/* inside the analyser: the sample, clouding over */}
      {into >= 1 ? (
        <Fx x={scr.x} y={scr.y} w={scr.w} h={scr.h} effects={nzOn ? [fractalNoise({scale: 46, complexity: 5, evolution: S.f * 8, contrast: 1.3, brightness: -0.05, amount: clamp01(0.85 * bell(nz) + 0.0), seed: 7, fractalType: 'turbulent-smooth'})] : []}>
          <div style={{position: 'absolute', inset: 0, background: '#0d1013'}} />
          <div style={{position: 'absolute', left: scr.w / 2 - 60, top: scr.h / 2 - 32, width: 120, height: 64, borderRadius: 8, background: murk > 0 ? `linear-gradient(135deg, ${rgba('#8b93a5', 1 - 0.5 * murk)}, ${rgba('#6b5a48', 0.4 + 0.6 * murk)})` : '#8b93a5', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.bg, true)}}>Coma</div>
          {murk > 0 ? <div style={{position: 'absolute', inset: 0, opacity: 0.7 * murk, background: `radial-gradient(ellipse 120px 60px at 45% 55%, ${rgba('#7a6a58', 0.7)}, transparent 70%), radial-gradient(ellipse 160px 70px at 60% 40%, ${rgba('#5c5046', 0.6)}, transparent 70%)`}} /> : null}
        </Fx>
      ) : null}
      {S.on('26.16s') ? (
        <div style={{position: 'absolute', left: AX + 40, top: AY - 90, opacity: S.lin('26.16s', 8), transform: `rotate(-3deg) translateY(${(1 - S.sp('26.16s')) * -20}px)`, padding: '6px 16px', borderRadius: 8, background: rgba(C.orange, 0.18), border: `3px solid ${C.orange}`, ...txt(32, 800, C.orange)}}>⚠ out-of-date Coma</div>
      ) : null}
      {/* stopwatches */}
      {S.on('8.80s') ? <><Stopwatch x={TRX + 10} y={TRY - 170} p={swatch} o={S.lin('8.80s', 8) * (1 - S.lin('s2', 10))} /><div style={{position: 'absolute', left: TRX - 20, top: TRY - 210, opacity: S.lin('8.80s', 8) * (1 - S.lin('s2', 10)), ...txt(26, 700, C.teal)}}>quick</div></> : null}
      {S.on('14.24s') && !S.on('s2') ? (
        <>
          <Stopwatch x={AX + 170} y={AY - 180} p={0.85 * S.lin('14.24s', 30)} ghost o={S.lin('14.24s', 8)} />
          <div style={{position: 'absolute', left: AX + 280, top: AY - 140, opacity: S.lin('14.24s', 8), ...txt(28, 600, C.dim)}}>provers: later</div>
        </>
      ) : null}
      {/* the switch */}
      {S.on('2.48s') ? (
        <div style={{position: 'absolute', left: 560, top: 250, width: 800, textAlign: 'center', opacity: S.lin('2.48s', 8)}}>
          <span style={{display: 'inline-block', padding: '14px 30px', borderRadius: 14, background: '#0b0c10', border: `3px solid ${mode === 2 ? C.slate : mode === 1 ? C.blue : C.text}`, boxShadow: '0 14px 36px rgba(0,0,0,0.5)', ...txt(36, 600, C.text, true)}}>
            <span style={{color: C.green}}>$ </span>{cmd.slice(0, 13)}<span style={{color: C.gold}}>{typed(cmd.slice(13), S.lin(typeK, 12))}</span>
          </span>
        </div>
      ) : null}
      {S.on('22.40s') ? <Illus x={CX + 500} y={CY - 52} at="22.40s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S5-2 · Just one function
const NAMES = [
  ['add_one', 'sub_one', 'double', 'halve', 'square', 'clamp', 'abs', 'sign'],
  ['parse', 'lex', 'peek', 'skip', 'token', 'digit', 'space', 'eof'],
  ['push', 'pop', 'len', 'get', 'swap', 'sort', 'find', 'rev'],
  ['min', 'max', 'gcd', 'lcm', 'pow', 'sqrt', 'log', 'mean'],
];
const MODS = ['project_name', 'parse', 'vec', 'math'];
export const F14: React.FC = () => {
  const S = useS();
  const RX = 300, RY0 = 380, CSP = 106, RSP = 128;
  const tubeX = (c: number) => RX + c * CSP + CSP / 2;
  const rowY = (r: number) => RY0 + r * RSP; // the tube's top
  const AX = 1330, AY = 560, AS = 0.9;
  const fill = (r: number, c: number) => S.on('1.48s', (r * 8 + c) * 0.6) ? S.sp('1.48s', (r * 8 + c) * 0.6) : 0;
  const queue = S.ease('4.72s', 30) * (1 - S.ease('s1', 18));
  const anaO = 1 - S.lin('s2', 12);
  // lifts: by name, by row, by coordinate, two at once
  const lift = (r: number, c: number) => {
    let l = 0;
    if (r === 0 && c === 0) l = Math.max(l, S.ease('10.64s', 12) * (1 - S.ease('s2', 12)));
    if (r === 0 && c === 0) l = Math.max(l, S.ease('15.44s', 12) * (1 - S.ease('16.56s', 10)));
    if (r === 0) l = Math.max(l, S.ease('18.68s', 12) * (1 - S.ease('19.76s', 10)));
    if (r === 0 && c === 0) l = Math.max(l, S.ease('21.60s', 12) * (1 - S.ease('23.04s', 8)));
    if ((r === 0 && c === 0) || (r === 2 && c === 4)) l = Math.max(l, S.ease('23.04s', 12));
    return l;
  };
  const inAna = S.ease('13.36s', 18) * (1 - S.ease('s2', 16));
  const grid = S.lin('19.76s', 10);
  const cmd = S.on('23.04s') ? 'cargo creusot add_one …' : 'cargo creusot add_one';
  return (
    <>
      <H color={C.slate}>Just one function</H>
      <Illus x={1600} y={150} at="1.48s" />
      {/* the rack: four rows of eight */}
      {[0, 1, 2, 3].map(r => (
        <React.Fragment key={r}>
          <div style={{position: 'absolute', left: RX - 10, top: rowY(r) + 92, width: 8 * CSP + 20, height: 16, borderRadius: 5, background: '#3b414e', border: `2px solid ${rgba(C.slate, 0.6)}`, opacity: S.lin('1.48s', 10)}} />
          {S.on('3.76s') ? <div style={{position: 'absolute', left: RX - 260, top: rowY(r) + 60, width: 230, textAlign: 'right', opacity: S.lin('3.76s', 8, r * 3), ...txt(24, 700, r === 0 && S.on('18.68s') && !S.on('19.76s') ? C.gold : C.dim, true)}}>{MODS[r]}</div> : null}
          {grid > 0 ? <div style={{position: 'absolute', left: RX + 8 * CSP + 24, top: rowY(r) + 56, opacity: grid, ...txt(30, 800, C.gold, true)}}>{'ABCD'[r]}</div> : null}
          {NAMES[r].map((n, c) => {
            const p = fill(r, c);
            if (p <= 0) return null;
            const l = lift(r, c);
            const isA = r === 0 && c === 0;
            const qx = queue * (AX - 60 - tubeX(c) - r * 8) * (0.35 + 0.08 * c);
            const ia = isA ? inAna : 0;
            const x = lerp(tubeX(c) + qx, AX + AS * 280, ia), y = lerp(rowY(r) - 50 * l, AY + AS * 100, ia);
            const lit = l > 0.3;
            return (
              <div key={c} style={{position: 'absolute', left: x - 48, top: y - (1 - clamp01(p)) * 30, width: 96, height: 110, opacity: Math.min(1, p * 2) * (ia > 0.9 ? 1 - (ia - 0.9) * 10 : 1)}}>
                <div style={{position: 'absolute', left: 0, top: 0, width: 96, textAlign: 'center', ...txt(20, 700, lit ? C.gold : C.text, true)}}>{n}</div>
                <div style={{position: 'absolute', left: 30, top: 28, width: 36, height: 12, borderRadius: 3, background: lit ? C.gold : C.slate}} />
                <div style={{position: 'absolute', left: 33, top: 40, width: 30, height: 64, borderRadius: '0 0 15px 15px', border: `2.5px solid ${lit ? C.gold : rgba(C.slate, 0.9)}`, background: rgba('#8b93a5', lit ? 0.5 : 0.25), boxSizing: 'border-box'}} />
              </div>
            );
          })}
        </React.Fragment>
      ))}
      {grid > 0 ? Array.from({length: 8}, (_, c) => <div key={c} style={{position: 'absolute', left: tubeX(c) - 20, top: rowY(3) + 116, width: 40, textAlign: 'center', opacity: grid, ...txt(28, 800, C.gold, true)}}>{c + 1}</div>) : null}
      {/* the analyser and its queue meter */}
      {anaO > 0 ? (
        <div style={{opacity: anaO * S.lin('4.72s', 10)}}>
          <Analyser x={AX} y={AY} s={AS} name="analyser" />
          <div style={{position: 'absolute', left: AX, top: AY + 300, width: 504, height: 16, borderRadius: 8, background: '#262a33'}}>
            <div style={{width: `${3 * S.lin('7.00s', 30)}%`, height: '100%', borderRadius: 8, background: C.amber}} />
          </div>
          <div style={{position: 'absolute', left: AX, top: AY + 326, ...txt(24, 600, C.dim)}}>queue: 1 of 32 …</div>
        </div>
      ) : null}
      {/* the command */}
      <In at="9.44s" x={RX} y={240} from="fade">
        <Prompt x={0} y={0} t={cmd} p={S.on('23.04s') ? 1 : S.lin('9.44s', 18)} s={34} />
      </In>
      {/* picking cards */}
      {[['15.44s', 'a name', 'add_one'], ['16.56s', 'a pattern', 'project_name::*'], ['19.76s', 'a path', 'verif/…/add_one.coma']].map(([k, t, c], i) => S.on(k) ? (
        <div key={k} style={{position: 'absolute', left: 1380, top: 330 + i * 170, width: 460, opacity: S.lin(k, 8), transform: `translateX(${(1 - S.sp(k)) * 60}px)`}}>
          <div style={{padding: '16px 22px', borderRadius: 14, background: C.panel, border: `2.5px solid ${rgba(C.gold, 0.7)}`}}>
            <div style={{...txt(30, 700, C.text)}}>{t}</div>
            <div style={{...txt(28, 600, C.gold, true), marginTop: 6}}>{c}</div>
          </div>
        </div>
      ) : null)}
    </>
  );
};
