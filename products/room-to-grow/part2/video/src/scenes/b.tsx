// Part 2: three ways to look, slicing and iterating.
import React from 'react';
import {saturation} from '@remotion/effects/saturation';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL, Ring} from '../kit';
import {RustCard, TerminalCard} from '../rustkit';
import {Fx, Lab, Illus, Question, useGapDim, useAfterGap} from '../motifs';
import {monoStack} from '../palette';
import {Tray, trayGeom, Brk, DEVA} from '../tray';
import {V, CODE, NAMASTE, NAM_OLD, PANIC, OUT, cp} from '../values.mjs';

const mono = monoStack(MONO);
type K = string | number;

// ------------------------------------------------------------------ the Здравствуйте tray, shared by S0302–S0402
export const ZN = 24, ZCW = 62, ZGAP = 8, ZCH = 72;
export const ZX = (1920 - (ZN * ZCW + (ZN - 1) * ZGAP)) / 2;
export const zg = trayGeom(ZX, ZCW, ZGAP);
/** The word's bytes in a 24-cell tray, each letter over its two-cell bracket, as built in S0202. */
export const ZdTray: React.FC<{y: number; at?: K; letter?: (i: number) => {o?: number; dx?: number; dy?: number; c?: string}; brk?: (i: number) => string | undefined; lit?: (i: number) => string | undefined; starts?: boolean; o?: number}> =
  ({y, at = 0, letter, brk, lit, starts = true, o = 1}) => {
    const S = useS();
    if (!S.on(at)) return null;
    const p = S.ease(at, 14);
    return (
      <div style={{position: 'absolute', inset: 0, opacity: p * o}}>
        <Tray x={ZX} y={y} n={ZN} cw={ZCW} ch={ZCH} gap={ZGAP} at={at} stagger={0.3} lit={lit} cells={i => <span style={{fontSize: 22}}>{V.zd.bytes[i]}</span>} />
        {V.zd.chars.map((c, i) => {
          const L = letter?.(i) ?? {};
          return (
            <React.Fragment key={i}>
              <Brk x0={zg.left(2 * i) + 3} x1={zg.right(2 * i + 1) - 3} y={y - 30} color={brk?.(i) ?? C.teal} w={4} tick={14} />
              <div style={{position: 'absolute', left: (zg.left(2 * i) + zg.right(2 * i + 1)) / 2 - 40 + (L.dx ?? 0), width: 80, top: y - 120 + (L.dy ?? 0), textAlign: 'center', fontFamily: mono, fontSize: 60, fontWeight: 700, color: L.c ?? C.gold, opacity: L.o ?? 1}}>{c}</div>
              {starts ? <Lab x={zg.left(2 * i)} y={y + ZCH + 22} s={22} mono c={C.teal}>{V.zd.starts[i]}</Lab> : null}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

// ------------------------------------------------------------------ S0301 Bytes, chars, letters
export const S0301: React.FC = () => {
  const S = useS();
  const n = 18, cw = 80, gap = 8, ch = 70;
  const X = (1920 - (n * cw + (n - 1) * gap)) / 2;
  const g = trayGeom(X, cw, gap);
  const BY = 790, CY = 560, CH = 140, LY = 480;
  const chars = V.nam.chars, starts = V.nam.starts;
  const isMark = (c: string) => /\p{M}/u.test(c);
  const drain = S.ease('marks', 26);
  // letters: the grapheme clusters, by byte range
  const enc = new TextEncoder();
  let b = 0;
  const letters = V.nam.letters.map(l => { const a = b; b += enc.encode(l).length; return {l, a, b}; });
  b = 0;
  const old = NAM_OLD.map(l => { const a = b; b += enc.encode(l).length; return {l, a, b}; }).slice(2);
  const RowLab: React.FC<{y: number; t: string; n: number; at: K}> = ({y, t, n: k, at}) => (
    <div style={{position: 'absolute', left: 26, top: y, width: 120, opacity: S.ease(at, 12)}}>
      <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 2, color: C.dim}}>{t}</div>
      <div style={{fontFamily: mono, fontSize: 44, fontWeight: 700, color: C.text, lineHeight: 1.1}}>{k}</div>
    </div>
  );
  const charBox = (i: number) => {
    const c = chars[i];
    const w = 3 * cw + 2 * gap;
    return (
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: CH, borderRadius: 14, background: `linear-gradient(180deg, ${rgba(C.violet, 0.3)}, ${rgba(C.violet, 0.14)})`, border: `3px solid ${rgba(C.violet, 0.85)}`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
        <div style={{fontFamily: DEVA, fontSize: 64, color: C.gold, lineHeight: 1.15}}>{isMark(c) ? '◌' + c : c}</div>
        <div style={{fontFamily: MONO, fontSize: 20, color: C.text}}>{cp(c)}</div>
      </div>
    );
  };
  return (<>
    <H at="word" color={C.violet}>Three ways to look</H>
    <div style={{position: 'absolute', left: 1330, top: 96, fontFamily: DEVA, fontSize: 120, color: C.gold, opacity: S.ease('word', 14)}}>{NAMASTE}</div>
    <Lab x={1060} y={160} s={26} c={C.dim} o={S.ease('word', 14)}>namaste, in Hindi</Lab>
    {/* bytes */}
    <RowLab y={BY - 4} t="BYTES" n={V.nam.bytes.length} at="bytes" />
    <Tray x={X} y={BY} n={n} cw={cw} ch={ch} gap={gap} at="bytes" stagger={0.8} cells={i => <span style={{fontSize: 26}}>{V.nam.bytes[i]}</span>} />
    {/* chars */}
    {S.on('chars') ? <>
      <RowLab y={CY + 30} t="CHARS" n={chars.length} at="chars" />
      {chars.map((c, i) => {
        const x = g.left(starts[i]);
        const p = S.ease('chars', 12, i * 3);
        const box = charBox(i);
        return (
          <React.Fragment key={i}>
            <Brk x0={g.left(starts[i]) + 4} x1={g.right(starts[i] + 2) - 4} y={BY - 26} p={p} color={C.violet} w={4} tick={12} />
            {isMark(c) ? (
              <Fx x={x} y={CY} w={3 * cw + 2 * gap} h={CH} effects={drain > 0 ? [saturation({amount: 1 - drain})] : []} style={{opacity: p}}>{box}</Fx>
            ) : <div style={{position: 'absolute', left: x, top: CY, opacity: p * (1 - 0.0 * drain)}}>{box}</div>}
          </React.Fragment>
        );
      })}
      {drain > 0 ? [3, 5].map(i => <Lab key={i} x={g.left(starts[i])} w={3 * cw + 2 * gap} center y={CY + CH + 4} s={20} c={C.dim} o={drain}>combining mark</Lab>) : null}
    </> : null}
    {/* letters */}
    {S.on('letters') ? <>
      <RowLab y={LY - 100} t="LETTERS" n={letters.length} at="letters" />
      {letters.map((L, i) => {
        const p = S.ease('letters', 14, i * 5);
        return (
          <React.Fragment key={i}>
            <Brk x0={g.left(L.a) + 4} x1={g.right(L.b - 1) - 4} y={LY} p={p} color={C.gold} w={5} tick={16} />
            <div style={{position: 'absolute', left: (g.left(L.a) + g.right(L.b - 1)) / 2 - 150, width: 300, top: LY - 108, textAlign: 'center', fontFamily: DEVA, fontSize: 76, color: C.gold, opacity: p}}>{L.l}</div>
          </React.Fragment>
        );
      })}
      <Lab x={g.left(6)} y={LY - 150} s={22} c={C.dim} o={S.ease('letters', 10, 14)}>today's Unicode rules</Lab>
    </> : null}
    {S.on('older') ? <>
      {old.map((L, i) => <Brk key={i} x0={g.left(L.a) + 10} x1={g.right(L.b - 1) - 10} y={LY + 34} p={S.ease('older', 12, i * 5)} color={C.slate} w={3} tick={10} dash />)}
      <Lab x={g.left(12) - 8} y={LY + 44} s={22} c={C.slate} mono o={S.ease('older', 10, 10)}>|</Lab>
      <Illus x={g.left(12)} y={LY - 142} t={`older rules: 4  (${old.map(o => o.l).join(' + ')})`} o={S.ease('older', 12, 8)} />
    </> : null}
    {S.on('choose') ? <Lab x={X} y={980} s={30} c={C.text} o={S.ease('choose', 12)}>Rust gives you <span style={{color: C.gold}}>bytes</span> and <span style={{color: C.violet}}>chars</span>; the program chooses.</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0302 And it can't be constant time
export const S0302: React.FC = () => {
  const S = useS();
  const Y = 560;
  const gp = S.ease('gradient', 24);
  // the marker hops letter by letter from byte 0 to the sixth letter's start
  const target = V.sixthLetterByte, hops = V.zd.starts.indexOf(target);
  const f0 = S.at('walk', 6), f1 = Math.max(f0 + hops * 8, S.at('stop'));
  const per = (f1 - f0) / hops;
  const k = Math.max(0, Math.min(hops, (S.f - f0) / per));
  const kk = Math.floor(k), fr = k - kk;
  const from = V.zd.starts[Math.min(kk, hops)], to = V.zd.starts[Math.min(kk + 1, hops)];
  const mx = interpolate(kk >= hops ? 1 : fr, [0, 1], [zg.left(from), zg.left(to)]) + ZCW / 2;
  const my = Y + ZCH + 30 - (kk >= hops ? 0 : Math.sin(fr * Math.PI) * 60);
  const steps = Math.min(hops, kk);
  const GW = zg.right(ZN - 1) - ZX + 32;
  return (<>
    <H at="instant" color={C.orange}>It can't be constant time</H>
    <Lab x={ZX} y={250} s={34} c={C.text} o={S.ease('instant', 12, 6)}>indexing should cost the same at <span style={{color: C.gold}}>any</span> position</Lab>
    <ZdTray y={Y} at="instant" starts={false} lit={i => (S.on('walk') && i >= target && i < target + 2 ? C.gold : undefined)} />
    {S.on('gradient') ? <>
      <Fx x={ZX - 16} y={Y + ZCH + 120} w={GW} h={30} effects={[linearGradient({start: [0, 0.5], end: [1, 0.5], startColor: '#2f6fd6', endColor: '#e0603a'})]} style={{clipPath: `inset(0 ${(1 - gp) * 100}% 0 0 round 15px)`}}>
        <div />
      </Fx>
      <Lab x={ZX - 16} y={Y + ZCH + 160} s={24} c={C.blue} o={gp}>cheap: near the start</Lab>
      <Lab x={ZX + GW - 300} y={Y + ZCH + 160} w={284} s={24} c={C.orange} o={gp} style={{textAlign: 'right'}}>costly: further along</Lab>
    </> : null}
    {S.on('walk', 6) ? <>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
        <polygon points={`${mx},${my - 14} ${mx - 16},${my + 14} ${mx + 16},${my + 14}`} fill={C.gold} />
      </svg>
      <div style={{position: 'absolute', left: mx - 60, width: 120, top: my + 18, textAlign: 'center', fontFamily: mono, fontSize: 24, color: C.gold}}>byte {V.zd.starts[Math.min(kk, hops)]}</div>
      <div style={{position: 'absolute', left: 1580, top: 220, padding: '14px 26px', borderRadius: 16, background: rgba(C.gold, 0.1), border: `2.5px solid ${rgba(C.gold, 0.7)}`}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, letterSpacing: 2, color: C.dim}}>STEPS</div>
        <div style={{fontFamily: mono, fontSize: 72, fontWeight: 700, color: C.gold, lineHeight: 1}}>{steps}</div>
      </div>
    </> : null}
    {S.on('stop') ? <Lab x={ZX} y={930} s={30} c={C.text} o={S.ease('stop', 12, 8)}>the sixth letter starts at byte <span style={{color: C.gold, fontFamily: mono}}>{target}</span>: five steps to get there</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0401 Slice by a range of bytes
export const S0401: React.FC = () => {
  const S = useS();
  const Y = 700;
  const open = S.ease('range', 18, 16);
  const lift = S.ease('lift', 22);
  return (<>
    <H at="range" color={C.gold}>Slice by a range of bytes</H>
    <RustCard x={760} y={250} s={36} at="range" code={CODE.slice[1]} hl={[{line: 2, at: 'range', d: 14, from: 9, to: 20, color: C.gold}]} />
    <ZdTray y={Y} at="range" starts={false} letter={i => (i < 2 ? {dy: -200 * lift, dx: (i === 0 ? 1 : -1) * 28 * lift, c: C.gold} : {o: 1 - 0.4 * lift})} brk={i => (i < 2 ? C.gold : undefined)} />
    <Brk x0={zg.left(0) + 2} x1={interpolate(open, [0, 1], [zg.left(0) + 2, zg.right(3) - 2])} y={Y + ZCH + 18} below color={C.gold} w={6} tick={-16} p={open > 0 ? 1 : 0} />
    {[0, 4].map((b, k) => <Lab key={k} x={(k ? zg.edge(4) : zg.left(0)) - 10} y={Y + ZCH + 34} s={28} mono c={C.gold} o={open}>{b}</Lab>)}
    {lift > 0.6 ? <Lab x={zg.right(3) + 30} y={Y - 290} s={30} c={C.dim} o={interpolate(lift, [0.6, 1], [0, 1])}>two whole letters</Lab> : null}
    <TerminalCard x={1480} y={250} at="lift" d={10} lines={[OUT.slice]} />
  </>);
};

// ------------------------------------------------------------------ S0402 Half a letter (pause)
export const S0402: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const Y = 560;
  const cut = S.ease('cut', 16);
  const red = S.ease('cut', 12, 18);
  const cx = zg.edge(1);
  return (<>
    <H at="q" color={C.red}>Half a letter</H>
    <div style={{opacity: dim}}>
      <RustCard x={140} y={230} s={34} at="q" code={CODE.panic[1]} hl={[{line: 1, at: 'q', from: 9, to: 20, color: C.gold}]} />
      <ZdTray y={Y} at="q" starts={false} brk={i => (i === 0 && red > 0 ? C.red : undefined)} letter={i => (i === 0 ? {c: red > 0.5 ? C.red : C.gold} : {})} />
    </div>
    <Question at="q">What does <span style={{fontFamily: mono, color: C.gold}}>&amp;hello[0..1]</span> do?</Question>
    <Ring x={1700} y={850} />
    {after > 0 ? <>
      <Brk x0={zg.left(0) + 2} x1={interpolate(cut, [0, 1], [zg.left(0) + 2, cx])} y={Y + ZCH + 18} below color={C.gold} w={6} tick={-16} p={1} />
      <Lab x={cx - 8} y={Y + ZCH + 34} s={28} mono c={C.gold} o={cut}>1</Lab>
      <div style={{position: 'absolute', left: cx - 1.5, top: Y - 140, width: 3, height: (ZCH + 160) * cut, background: interpolate(red, [0, 1], [0, 1]) > 0.5 ? C.red : C.text, boxShadow: red > 0 ? `0 0 12px ${rgba(C.red, 0.8)}` : undefined}} />
      <TerminalCard x={140} y={770} s={26} at="panic" lines={PANIC.map((t, i) => ({t, c: i === 1 ? C.red : i === 0 ? C.red : C.dim}))} stagger={4} />
      <Illus x={140 + 26 * 0.6 * 14 + 60} y={728} t="thread number differs every run" o={S.ease('panic', 10, 10)} />
      {S.on('crash') ? <Lab x={1080} y={300} s={34} c={C.text} o={S.ease('crash', 12)}>a range must not cut a letter</Lab> : null}
    </> : null}
  </>);
};

// ------------------------------------------------------------------ S0403 Say which you mean
export const S0403: React.FC = () => {
  const S = useS();
  // the colander (illustration)
  const BX = 1060, BY = 470, BW = 520, BH = 210;
  const holes = Array.from({length: 7}, (_, i) => BX + 70 + i * 63);
  const pour = (k: K, i: number) => S.ease(k, 18, i * 6);
  const chars = OUT.chars;
  const byts = OUT.bytes;
  const fallB = (i: number) => S.ease('bytes', 22, 26 + i * 5);
  return (<>
    <H at="say" color={C.teal}>Say which you mean</H>
    <RustCard x={110} y={250} s={32} at="say" code={CODE.chars[1]} border={S.on('bytes') ? C.slate : C.violet} />
    <RustCard x={110} y={500} s={32} at="bytes" code={CODE.bytes[1]} />
    <Illus x={BX + BW - 150} y={BY - 230} o={S.ease('say', 10)} />
    {/* colander */}
    <Svg>
      <g opacity={S.ease('say', 14)}>
        <path d={`M${BX},${BY} Q${BX + BW / 2},${BY + BH * 1.5} ${BX + BW},${BY}`} fill={rgba(C.slate, 0.22)} stroke={C.slate} strokeWidth={5} />
        <line x1={BX - 30} y1={BY} x2={BX + BW + 30} y2={BY} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
        {holes.map((x, i) => <circle key={i} cx={x} cy={BY + 70 + Math.sin(((x - BX) / BW) * Math.PI) * 52} r={9} fill={C.bg} stroke={rgba(C.slate, 0.8)} strokeWidth={2} />)}
        <line x1={BX + BW / 2 - 60} y1={BY + BH * 0.75 + 10} x2={BX + BW / 2 + 60} y2={BY + BH * 0.75 + 10} stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
      </g>
    </Svg>
    <Lab x={BX} y={BY + BH + 20} s={24} c={C.dim} o={S.ease('say', 14)}>a colander</Lab>
    {/* chars: the two letters fall in and stay whole */}
    {S.on('chars') && !S.on('bytes') ? chars.map((c, i) => {
      const p = pour('chars', i);
      return <div key={i} style={{position: 'absolute', left: BX + 170 + i * 120, top: interpolate(p, [0, 1], [BY - 260, BY + 20]), fontFamily: mono, fontSize: 90, fontWeight: 700, color: C.violet, opacity: Math.min(1, p * 3)}}>{c}</div>;
    }) : null}
    {S.on('chars') ? <TerminalCard x={110} y={780} s={26} at="chars" d={20} cmd="" title="chars()" lines={chars} rows={2} out="bytes" /> : null}
    {/* bytes: the same word poured again; four bytes drop through the holes */}
    {S.on('bytes') ? <>
      {chars.map((c, i) => {
        const p = pour('bytes', i);
        const brk = S.ease('bytes', 8, 22 + i * 6);
        return <div key={'w' + i} style={{position: 'absolute', left: BX + 170 + i * 120, top: interpolate(p, [0, 1], [BY - 260, BY + 20]), fontFamily: mono, fontSize: 90, fontWeight: 700, color: C.gold, opacity: Math.min(1, p * 3) * (1 - brk)}}>{c}</div>;
      })}
      {byts.map((b, i) => {
        const p = fallB(i);
        const hx = holes[1 + i + (i > 1 ? 1 : 0)];
        return p > 0 ? <div key={i} style={{position: 'absolute', left: interpolate(p, [0, 0.4, 1], [hx - 50, hx - 50, BX - 40 + i * 150]), top: interpolate(p, [0, 0.4, 1], [BY + 60, BY + 160, BY + BH + 100]), width: 100, textAlign: 'center', fontFamily: mono, fontSize: 52, fontWeight: 700, color: C.gold, opacity: Math.min(1, p * 4)}}>{b}</div> : null;
      })}
      {/* the chars, kept whole in the bowl (callback) */}
      {chars.map((c, i) => <div key={'k' + i} style={{position: 'absolute', left: BX + 175 + i * 120, top: BY - 130, fontFamily: mono, fontSize: 64, fontWeight: 700, color: C.violet, opacity: 0.9 * S.ease('bytes', 10, 50)}}>{c}</div>)}
      <Lab x={BX - 150} y={BY - 110} s={24} c={C.violet} o={S.ease('bytes', 10, 50)}>chars()</Lab>
      <Lab x={BX - 150} y={BY + BH + 112} s={24} c={C.gold} o={S.ease('bytes', 10, 50)}>bytes()</Lab>
    </> : null}
    {S.on('crates') ? <Lab x={110} y={820} s={28} c={C.text} o={S.ease('crates', 12)}>grapheme clusters: from crates on <span style={{fontFamily: mono, color: C.blue}}>crates.io</span></Lab> : null}
    {S.on('methods') ? <Lab x={110} y={880} s={28} c={C.text} o={S.ease('methods', 12)}>everyday work: <span style={{fontFamily: mono, color: C.blue}}>contains</span>, <span style={{fontFamily: mono, color: C.blue}}>replace</span>, …</Lab> : null}
  </>);
};
