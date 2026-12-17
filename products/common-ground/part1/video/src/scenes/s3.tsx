// Scenes for section 3: Groups (S3-1 … S3-4)
import React from 'react';
import {C, H, useS, rgba, Ring, interpolate, CL, MONO} from '../kit';
import {RustCard, TerminalCard, termGeom, paintRust, paintRustc} from '../rustkit';
import {Fx, Illus} from '../fx';
import {checkerboard} from '@remotion/effects/checkerboard';
import {Cap, Lab, ColBox, QA, Tray, trayGeom, PegRail, railGeom, Desk, lerp, clamp01, txt, Comp, WOOD} from '../motifs';
import {R, monoStack} from '../palette';

const mono = (s: number, w = 600, c: string = C.text) => txt(s, w, c, true);

// ---------------------------------------------------------------- S3-1 Tuples
const TUP = `let tup: (i32, f64, u8) = (500, 6.4, 1);
let (x, y, z) = tup;
tup.0  // 500
tup.1  // 6.4`;
const COMPS: Comp[] = [{w: 220, shape: 'rect'}, {w: 200, shape: 'oval'}, {w: 140, shape: 'round'}];
export const F17: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 560;
  const tg = trayGeom(TX, TY, COMPS);
  const vals = ['500', '6.4', '1'], types = ['i32', 'f64', 'u8'];
  const typeAt = ['7.28s', '8.72s', '10.24s'], liftAt = ['15.36s', '15.68s', '16.20s'];
  const DX = [1010, 1290, 1570], DTOP = 720, DW = 240;
  const back = S.ease('s2', 16);
  const desks = S.ease('13.08s', 12) * (1 - back);
  const unit = S.ease('27.52s', 16);
  return (
    <>
      <H at={0} color={C.teal}>Tuples</H>
      <RustCard x={100} y={240} s={30} at="2.36s" code={TUP} lineAt={['2.36s', '13.08s', '23.96s', '23.96s']} />
      <Tray x={TX} y={TY} comps={COMPS} o={S.ease('5.44s', 12)} lit={[0]} litP={S.ease('25.44s', 12)}
        rim={['.0', '.1', '.2']} rimP={[0, 1, 2].map(i => S.ease('21.84s', 10, i * 4))} />
      {S.on('23.12s') ? <div style={{position: 'absolute', left: tg.comps[0].cx - 30, top: TY - 46, width: 60, height: 40, borderRadius: 8, background: rgba(C.gold, 0.3 * S.ease('23.12s', 10)), border: `2px solid ${rgba(C.gold, S.ease('23.12s', 10))}`}} /> : null}
      <Illus x={TX + tg.w - 170} y={TY + tg.h + 70} at="5.44s" />
      {types.map((t, i) => <Lab key={t} x={tg.comps[i].cx - 60} y={TY + tg.h + 12} w={120} center s={32} mono c={C.teal} wt={700} o={S.ease(typeAt[i], 10)}>{t}</Lab>)}
      {/* three desks for the destructured parts */}
      {[0, 1, 2].map(i => <Desk key={i} x={DX[i]} y={DTOP} w={DW} h={160} o={desks} label={['x', 'y', 'z'][i]} />)}
      {vals.map((v, i) => {
        if (!S.on('5.44s')) return null;
        const up = S.ease(liftAt[i], 18) * (1 - back);
        const c = tg.comps[i];
        const x = lerp(c.cx, DX[i] + DW / 2, up), y = lerp(c.cy, DTOP - 40, up) - Math.sin(Math.PI * up) * 120;
        return <div key={i} style={{position: 'absolute', left: x - 80, top: y - 30, width: 160, textAlign: 'center', ...mono(48, 700, C.gold), lineHeight: '60px', opacity: S.ease('5.44s', 12)}}>{v}</div>;
      })}
      <TerminalCard x={1000} y={240} s={30} w={820} at="18.96s" cmd="" lines={[{t: 'The value of y is: 6.4', at: '18.96s'}]} />
      {/* unit: a tray with no compartments */}
      {unit > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: unit, transform: `translateX(${(1 - unit) * 80}px)`}}>
          <Tray x={1000} y={TY} comps={[]} w={340} empty />
          <Lab x={1000} y={TY + 46} w={340} center s={64} mono c={C.teal} wt={700} o={S.ease('29.68s', 10)}>()</Lab>
        </div>
      ) : null}
      <Cap at="31.36s" x={1000} y={TY + 200} s={36} wt={700}>unit: the empty tuple</Cap>
      <Cap at="33.64s" x={1000} y={TY + 256} w={820} s={30} c={C.dim} wt={500}>the value of an expression with no other value</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 Arrays
const ARR = `let a = [1, 2, 3, 4, 5];
let a: [i32; 5] = [1, 2, 3, 4, 5];
let a = [3; 5];`;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const F18: React.FC = () => {
  const S = useS();
  const RX = 100, RY = 570;
  const g = railGeom(RX, RY);
  const pulse = S.on('10.16s') ? Math.sin(Math.PI * clamp01((S.f - S.at('10.16s')) / 16)) : 0;
  const hover = S.ease('16.80s', 12);
  const copied = (i: number) => S.on('17.92s', i * 6);
  const hoverOut = S.lin('17.92s', 10, 30);
  const books = S.ease('27.60s', 14);
  const grow = S.ease('27.60s', 18, 24);
  return (
    <>
      <H at={0} color={C.teal}>Arrays</H>
      <RustCard x={100} y={240} s={30} at="0.36s" code={ARR} lineAt={['0.36s', '7.84s', '15.68s']}>
        <ColBox line={1} from={8} to={11} s={30} c={C.teal} p={S.ease('7.84s', 10, 4)} />
        <ColBox line={1} from={11} to={12} s={30} c={C.gold} p={S.ease('8.96s', 10)} />
        <ColBox line={1} from={13} to={14} s={30} c={C.gold} p={S.ease('10.16s', 10)} />
      </RustCard>
      <Cap at="10.16s" x={830} y={300} s={36} wt={700}>element type <span style={{fontFamily: monoStack(MONO), color: C.gold}}>;</span> length</Cap>
      <PegRail x={RX} y={RY} o={S.ease('1.44s', 12)} caps={S.ease('5.52s', 10)} pulse={pulse}
        tags={i => ({t: copied(i) ? '3' : String(i + 1), o: S.ease('1.44s', 10, i * 3), edge: S.ease('3.76s', 10), lift: copied(i) ? 1 - S.ease('17.92s', 8, i * 6 + 2) : 0})} />
      {hover > 0 ? <div style={{position: 'absolute', left: (g.pegX(0) + g.pegX(4)) / 2 - 50, top: RY - 150, width: 100, height: 76, borderRadius: 12, background: '#2a2f3a', border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: hover * (1 - hoverOut), ...mono(40, 700, C.gold)}}>3</div> : null}
      <Illus x={g.end - 150} y={RY + 130} at="1.44s" />
      <Cap at="21.20s" x={RX} y={RY + 180} s={32} wt={700}>array · fixed length · on the stack</Cap>
      {/* a wall calendar: data that never changes size */}
      {S.on('24.64s') ? (
        <div style={{position: 'absolute', left: 1000, top: 470, width: 360, height: 290, opacity: S.ease('24.64s', 12), borderRadius: 14, background: '#f0eadc', border: '3px solid #c9bfa6'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 44, background: C.red, borderRadius: '11px 11px 0 0'}} />
          {MONTHS.map((m, i) => <div key={m} style={{position: 'absolute', left: 18 + (i % 4) * 82, top: 62 + Math.floor(i / 4) * 72, width: 72, height: 60, borderRadius: 8, border: '2px solid #c9bfa6', textAlign: 'center', ...txt(24, 700, '#2b2f38'), lineHeight: '60px'}}>{m}</div>)}
        </div>
      ) : null}
      <Cap at="24.64s" x={1000} y={780} s={30} c={C.dim} wt={600}>e.g. the 12 months</Cap>
      {/* a pile of exercise books that can grow */}
      {books > 0 ? (
        <div style={{position: 'absolute', left: 1450, top: 470, width: 370, height: 290, opacity: books}}>
          {[0, 1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: 30 + (k % 2) * 10, top: 230 - k * 48, width: 280, height: 44, borderRadius: 6, background: ['#4a78b8', '#5aa08e', '#c47a4a', '#8a6fb8'][k], border: '2px solid rgba(0,0,0,0.35)'}} />)}
          <div style={{position: 'absolute', left: 40, top: lerp(-60, 230 - 4 * 48, grow), width: 280, height: 44, borderRadius: 6, background: '#b8a04a', border: '2px solid rgba(0,0,0,0.35)', opacity: grow}} />
          <div style={{position: 'absolute', left: 30, top: -10, width: 300, height: 40, borderRadius: 6, border: `2px dashed ${rgba(C.slate, 0.6)}`, opacity: grow}} />
        </div>
      ) : null}
      <Cap at="27.60s" x={1450} y={780} w={370} s={30} wt={700}>vector · can grow · on the heap</Cap>
      <Cap at="33.60s" x={1450} y={880} s={34} c={C.gold} wt={700}>unsure? use a vector</Cap>
      <Illus x={1650} y={430} at="24.64s" />
    </>
  );
};

// ---------------------------------------------------------------- S3-3 Past the end
const IDX = `let a = [1, 2, 3, 4, 5];
// read a line from the user,
// trim it, parse it as a usize
let index: usize = /* … */;
let element = a[index];
println!("… {index} is: {element}");`;
export const F19: React.FC = () => {
  const S = useS();
  const RX = 100, RY = 660, PITCH = 100;
  const g = railGeom(RX, RY, 5, PITCH);
  const capX = g.end;
  const WX = 690, WY = 570, WW = 190, WH = 180;
  const TX = 900, TW = 920;
  const t2 = termGeom(TX, 496, 26);
  // the index pointer
  let px = g.pegX(0), red = 0;
  if (S.on('7.52s')) px = lerp(g.pegX(0), g.pegX(3), S.ease('7.52s', 18));
  if (S.on('9.92s')) { px = lerp(g.pegX(3), capX - 14, S.ease('9.92s', 36)); red = S.ease('11.20s', 6); }
  const capFade = S.ease('26.72s', 10) * (1 - S.ease('32.64s', 6));
  const off = S.ease('26.72s', 26, 8) * (1 - S.ease('32.64s', 10));
  px = lerp(px, WX + WW / 2 + 10, off);
  const flash = S.on('19.84s') ? Math.sin(Math.PI * clamp01((S.f - S.at('19.84s')) / 14)) : 0;
  const c0 = S.at('30.24s'), c1 = S.at('32.64s');
  const ckO0 = interpolate(S.f, [c0, c0 + 8, c1, c1 + 8], [0, 1, 1, 0], CL);
  const ckO = ckO0;
  const ckOn = S.f >= c0 && S.f < c1 + 8 && ckO0 > 0.02;
  
  const PANIC = 'index out of bounds: the len is 5 but the index is 10';
  const len = PANIC.indexOf('the len is 5'), ix = PANIC.indexOf('the index is 10');
  return (
    <>
      <H at={0} color={C.red}>Past the end</H>
      <RustCard x={100} y={226} s={30} at="0.80s" code={IDX}
        hl={[1, 2, 3].map(l => ({line: l, at: '4.08s', out: '7.20s', color: C.gold}))} dimLines={[{lines: [5], at: '17.44s'}]} />
      {/* the wall past the rail */}
      {S.on('7.52s') ? <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, borderRadius: 10, background: '#1a1d23', border: `2px solid ${rgba(C.slate, 0.25)}`, opacity: S.ease('7.52s', 12)}} /> : null}
      {ckOn ? <Fx x={WX} y={WY} w={WW} h={WH} effects={[checkerboard({colors: ['#cfd3dc', '#8e95a3'], cellSize: 22, gap: 0})]} >
        <div style={{position: 'absolute', inset: 0, background: '#1a1d23'}} />
      </Fx> : null}
      {ckOn ? <div style={{position: 'absolute', left: WX, top: WY, width: WW, height: WH, background: '#1a1d23', opacity: 1 - ckO}} /> : null}
      <PegRail x={RX} y={RY} pitch={PITCH} o={S.ease('7.52s', 12)} caps={1} capR={{o: 1 - capFade, c: red > 0 ? C.red : C.slate, flash}}
        tags={i => ({t: String(i + 1), lift: i === 3 ? S.ease('8.72s', 10) * (1 - S.ease('9.92s', 10)) : 0})} />
      {S.on('7.52s') ? (
        <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: S.ease('7.52s', 12)}} width={1920} height={1080}>
          <polygon points={`${px},${RY - 70} ${px - 16},${RY - 100} ${px + 16},${RY - 100}`} fill={red > 0.5 && off < 0.5 ? C.red : C.gold} />
          <text x={px} y={RY - 108} textAnchor="middle" fill={C.dim} fontFamily={MONO} fontSize={22}>index</text>
        </svg>
      ) : null}
      <Lab x={capX - 60} y={RY + 96} s={26} c={C.green} wt={700} o={S.on('19.84s') ? S.ease('19.84s', 10) * (1 - capFade) : 0}>checked</Lab>
      {capFade > 0 ? <Illus x={WX} y={WY + WH + 12} t="no check" /> : null}
      <Illus x={RX} y={RY + 120} at="7.52s" />
      <TerminalCard x={TX} y={226} s={26} w={TW} at="7.52s" cmdAt="7.00s" lines={[
        {t: 'Please enter an array index.', at: '7.60s'}, {t: '3', at: '7.76s'}, {t: 'The value of the element at index 3 is: 4', at: '8.72s'}]} />
      <TerminalCard x={TX} y={496} s={26} w={TW} at="9.92s" cmdAt="9.40s" lines={[
        {t: 'Please enter an array index.', at: '10.00s'}, {t: '10', at: '10.10s'},
        {t: "thread 'main' (…) panicked at src/main.rs:13:19:", at: '12.28s', c: C.red}, {t: PANIC, at: '12.28s', d: 4, c: C.red}]}>
      </TerminalCard>
      {[[len, 12, '14.24s'], [ix, 15, '15.68s']].map(([c, n, k]) => S.on(k as string) ? (
        <div key={k as string} style={{position: 'absolute', left: t2.colX(c as number) - 4, top: t2.lineTop(4) + 2, width: (n as number) * t2.cw * S.ease(k as string, 10) + 8, height: t2.lh - 4, borderRadius: 6, background: rgba(C.gold, 0.22), border: `2px solid ${C.gold}`, boxSizing: 'border-box'}} />
      ) : null)}
      <Cap at="32.64s" x={100} y={812} s={32} c={C.green} wt={700}>checked: stop, rather than read memory it doesn't own</Cap>
      {S.on('37.84s') ? (
        <div style={{position: 'absolute', left: 100, top: 880, width: 1720, height: 84, borderRadius: 14, background: R.term, border: `2px solid ${rgba(C.slate, 0.4)}`, borderLeft: `6px solid ${S.on('39.44s') ? C.red : C.slate}`, display: 'flex', alignItems: 'center', paddingLeft: 32, gap: 60, boxSizing: 'border-box', opacity: S.ease('37.84s', 12)}}>
          <span style={mono(28, 500)}>{paintRust('let element = a[10];')}</span>
          <span style={{...mono(28, 500), opacity: S.ease('39.44s', 10)}}>{paintRustc('error: this operation will panic at runtime', 'error')}</span>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-4 Your turn: name the type
const PARTS: [string, string][] = [['[1, 2]', '2.16s'], ["'x'", '4.28s'], ['true', '6.72s']];
const ACOMPS: Comp[] = [{w: 240, shape: 'rect'}, {w: 170, shape: 'oval'}, {w: 200, shape: 'rect'}];
export const F20: React.FC = () => {
  const S = useS();
  const shown = PARTS.filter(([, k]) => S.on(k)).map(([p]) => p);
  const code = `let t = (${shown.join(', ')}${shown.length < 3 ? (shown.length ? ', …' : '…') : ''});`;
  const ans = S.ease('12.99s', 16);
  const TX = 160, TY = 700;
  const tg = trayGeom(TX, TY, ACOMPS, 150);
  const drops: [string, string, string, string][] = [['[1, 2]', '14.51s', '[i32; 2]', '15.55s'], ["'x'", '20.19s', 'char', '20.19s'], ['true', '22.77s', 'bool', '22.77s']];
  return (
    <>
      <H at="1.28s" color={C.gold}>Your turn: name the type</H>
      <QA x={100} y={250} w={1100} h={270} c={C.gold} p={S.ease('1.28s', 14)} />
      <RustCard x={150} y={290} s={48} w={960} at="1.28s" code={code} />
      <Cap at="8.24s" x={150} y={430} s={46} wt={800}>What is the type of <span style={{fontFamily: monoStack(MONO)}}>t</span>?</Cap>
      <Ring x={1760} y={190} />
      <QA x={100} y={560} w={1720} h={430} c={C.green} p={ans} label="answer" />
      {ans > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: Math.min(1, ans * 1.5)}}>
          <Tray x={TX} y={TY} comps={ACOMPS} h={150} />
          {drops.map(([v, k, t, kt], i) => {
            if (!S.on(k)) return null;
            const p = S.sp(k, 0, {damping: 12});
            const c = tg.comps[i];
            return (
              <React.Fragment key={i}>
                <div style={{position: 'absolute', left: c.cx - 120, top: lerp(TY - 120, c.cy - 28, p), width: 240, textAlign: 'center', ...mono(40, 700), lineHeight: '56px', opacity: Math.min(1, p * 1.5)}}>{paintRust(v)}</div>
                <Lab x={c.cx - 110} y={TY + 162} w={220} center s={30} mono c={C.teal} wt={700} o={S.ease(kt, 10)}>{t}</Lab>
              </React.Fragment>
            );
          })}
          <Illus x={TX} y={TY - 44} />
        </div>
      ) : null}
      <Cap at="17.83s" x={TX} y={TY + 214} s={28} c={C.dim} wt={500}>integers default to <span style={{fontFamily: monoStack(MONO)}}>i32</span></Cap>
      <Cap at="22.77s" x={960} y={640} s={50} mono c={C.green} wt={800}>([i32; 2], char, bool)</Cap>
      <Cap at="22.77s" x={960} y={740} s={30} c={C.dim} wt={600}>checked by compiling</Cap>
      {S.on('22.77s') ? <div style={{position: 'absolute', left: 960, top: 790, opacity: S.ease('22.77s', 12, 4), ...mono(28, 500)}}>{paintRust('let _: ([i32; 2], char, bool) = t;')}</div> : null}
    </>
  );
};
