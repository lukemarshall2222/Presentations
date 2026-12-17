// Scenes for section 4: A crate for randomness (S4-1 … S4-7)
import React from 'react';
import {pattern} from '@remotion/effects/pattern';
import {shine} from '@remotion/effects/shine';
import {C, FONT, rgba, useS, In, H, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, paintRust} from '../rustkit';
import {Fx, Illus} from '../fx';
import {R} from '../palette';
import {Lab, Tick, QCard, Crate, Counter, Post, Pin, Clipboard, Cart, Ruler, TermRow, termRowY, Folder, useP, lerp, clamp01, MS} from '../motifs';

/** The supplier's delivery note: Cargo.lock's entry for rand, on a clipboard. */
export const DeliveryNote: React.FC<{w?: number; h?: number; s?: number; version?: string; ul?: number; sketch?: boolean}> = ({w = 600, h = 250, s = 32, version = '0.8.8', ul = 0, sketch}) => (
  <Clipboard w={w} h={h}>
    <div style={{position: 'absolute', left: 26, top: 18, fontFamily: MS, fontSize: s, lineHeight: 1.5, whiteSpace: 'pre'}}>
      <div>{paintRust('[[package]]')}</div>
      <div>{paintRust('name = "rand"')}</div>
      <div style={{position: 'relative'}}>{paintRust(`version = "${version}"`)}
        {ul > 0 ? <div style={{position: 'absolute', left: 0, bottom: 2, width: 17 * s * 0.6 * ul, height: 4, borderRadius: 2, background: C.gold}} /> : null}
        {sketch ? <span style={{marginLeft: 16, fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>(sketch)</span> : null}
      </div>
    </div>
  </Clipboard>
);

// ---------------------------------------------------------------- S4-1 Borrowing code: crates
const TILE = 120;
const WallTile: React.FC = () => (
  <div style={{position: 'absolute', left: 12, top: 22}}><Crate w={96} h={70} /></div>
);
export const F15: React.FC = () => {
  const {S, e} = useP();
  const W = {x: 100, y: 270, w: 1720, h: 420};
  const w0 = S.at('26.44s'), w1 = S.at('29.76s');
  const inWin = S.f >= w0 && S.f <= w1;
  const wallO = interpolate(S.f, [w0, w0 + 10, w1 - 22, w1], [0, 1, 1, 0], CL);
  const flat = S.on('26.44s') ? interpolate(S.f, [w1 - 22, w1], [0, 1], CL) : 0;
  const hi = {x: W.x + 13 * TILE, y: W.y};
  const C1 = {x: 430, y: 470}, C2 = {x: 1110, y: 470};
  return (
    <>
      <H at="0.40s" color={C.orange}>Borrowing code: crates</H>
      <Lab x={1000} y={150} s={30} c={C.dim} o={e('2.32s', 12)}>no random numbers in the standard library</Lab>
      {/* the registry: one crate, tiled as far as the frame reaches; then a flat slate wall */}
      {flat > 0 ? <div style={{position: 'absolute', left: W.x, top: W.y, width: W.w, height: W.h, borderRadius: 16, background: rgba(C.slate, 0.14), border: `2px solid ${rgba(C.slate, 0.4)}`, opacity: flat}} /> : null}
      {inWin ? (
        <Fx x={W.x} y={W.y} w={W.w} h={W.h} style={{opacity: wallO}} effects={[pattern({scale: 1, cropRight: W.w - TILE, cropBottom: W.h - TILE})]}>
          <WallTile />
        </Fx>
      ) : null}
      {S.on('26.44s') ? <div style={{position: 'absolute', left: W.x + 24, top: W.y + 16, padding: '6px 18px', borderRadius: 10, background: rgba(C.bg, 0.92), border: `2px solid ${C.slate}`, fontFamily: MS, fontSize: 28, fontWeight: 700, color: C.text, opacity: e('26.44s', 10)}}>crates.io · the registry</div> : null}
      {S.on('28.96s') ? <>
        <div style={{position: 'absolute', left: hi.x + 4, top: hi.y + 4, width: TILE - 8, height: TILE - 8, borderRadius: 10, border: `4px solid ${C.gold}`, opacity: e('28.96s', 8), background: rgba(C.bg, 0.4)}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 36, textAlign: 'center', fontFamily: MS, fontSize: 24, fontWeight: 700, color: C.gold}}>rand</div>
        </div>
        <Svg><Arrow x1={hi.x + 10} y1={hi.y + TILE - 10} x2={C2.x + 330} y2={C2.y + 30} at="28.96s" color={C.slate} w={5} bend={-30} dur={16} /></Svg>
        <Lab x={1340} y={290} s={30} c={C.slate} o={e('28.96s', 12, 6)}>Cargo fetches it</Lab>
      </> : null}
      <Illus x={W.x + W.w - 160} y={W.y + W.h + 14} at="10.40s" />
      {/* the stall */}
      {S.on('10.40s') ? <div style={{opacity: e('10.40s', 12)}}><Counter x={300} y={690} w={1320} h={70} /></div> : null}
      {S.on('10.40s') ? <div style={{position: 'absolute', left: C1.x, top: C1.y + (1 - S.sp('10.40s')) * -60, opacity: e('10.40s', 8)}}>
        <Crate w={320} h={210} files label={S.on('12.08s') ? <span style={{opacity: e('12.08s', 10)}}>guessing_game</span> : ''} s={30}>
          {S.on('14.88s') ? <div style={{position: 'absolute', right: 16, bottom: 12, fontSize: 40, color: C.blue, fontFamily: FONT, transform: `scale(${S.sp('14.88s')})`}}>▶</div> : null}
        </Crate>
      </div> : null}
      {S.on('12.08s') ? <div style={{position: 'absolute', left: C1.x, top: 790, opacity: e('12.08s', 10)}}>
        <div style={{display: 'inline-block', padding: '6px 18px', borderRadius: 10, background: rgba(C.blue, 0.16), border: `3px solid ${C.blue}`, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.blue}}>binary crate</div>
      </div> : null}
      <Lab x={C1.x} y={860} s={28} c={C.text} o={e('14.88s', 12)}>builds into a program you run</Lab>
      {S.on('16.88s') ? <div style={{position: 'absolute', left: C2.x, top: C2.y + (1 - S.sp('16.88s')) * -60, opacity: e('16.88s', 8)}}>
        <Crate w={320} h={210} label={S.on('24.88s') ? <span style={{opacity: e('24.88s', 10), fontSize: 44}}>rand</span> : ''}>
          {S.on('20.80s') ? <div style={{position: 'absolute', right: 16, bottom: 12, width: 44, height: 44, transform: `scale(${S.sp('20.80s')})`}}>
            <div style={{fontSize: 40, color: C.gold, fontFamily: FONT, lineHeight: 1}}>▶</div>
            <div style={{position: 'absolute', left: -6, top: 20, width: 56, height: 5, background: C.red, transform: 'rotate(-35deg)'}} />
          </div> : null}
        </Crate>
      </div> : null}
      {S.on('16.88s') ? <div style={{position: 'absolute', left: C2.x, top: 790, opacity: e('16.88s', 10)}}>
        <div style={{display: 'inline-block', padding: '6px 18px', borderRadius: 10, background: rgba(C.gold, 0.16), border: `3px solid ${C.gold}`, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold}}>library crate</div>
      </div> : null}
      <Lab x={C2.x} y={860} s={28} c={C.text} o={e('20.80s', 12)}>for other programs; can't run alone</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S4-2 One line in Cargo.toml
export const F16: React.FC = () => {
  const {S, e} = useP();
  const SX = 170, SY = 270, ss = 32;
  const sg = rustGeom(SX, SY, ss, 'Cargo.toml');
  const RY = 760, X0 = 500, X1 = 1300;
  const lift = e('9.76s', 24);
  const stretch = e('9.76s', 26, 16);
  const sx0 = sg.colX(7), sy0 = sg.lineTop(1);
  const split = e('23.92s', 14);
  const mid = e('24.80s', 14);
  return (
    <>
      <H at="0.40s" color={C.gold}>One line in Cargo.toml</H>
      {S.on('1.68s') ? <div style={{opacity: e('1.68s', 12)}}><Post x={120} y={230} h={760} /></div> : null}
      <RustCard x={SX} y={SY} s={ss} at="1.68s" w={440} title="Cargo.toml" code={'[dependencies]\nrand = "0.8.5"'} lineAt={['4.48s', '5.36s']} hl={[{line: 1, at: '7.96s', color: C.gold}]} border={C.orange} />
      {S.on('1.68s') ? <Pin x={SX + 220} y={SY + 4} /> : null}
      <Lab x={SX} y={SY + 200} s={24} c={C.dim} o={e('1.68s', 12)}>the order slip</Lab>
      <Illus x={SX + 200} y={SY + 200} at="1.68s" />
      {/* s1: the requirement stretched into a band */}
      {S.on('9.76s') ? <Ruler x={250} y={RY} w={1500} ticks={[{x: X0, t: '0.8.5'}, {x: X1, t: '0.9.0'}]} o={e('9.76s', 12)}
        band={{x0: X0, x1: X1 - 10, p: stretch, closeL: e('18.32s', 10), openR: e('20.80s', 10), fill: e('28.28s', 16)}} /> : null}
      {S.on('9.76s') && stretch < 1 ? <div style={{position: 'absolute', left: lerp(sx0, X0, lift), top: lerp(sy0, RY - 90, lift), fontFamily: MS, fontSize: ss, fontWeight: 700, color: C.gold, opacity: 1 - stretch}}>"0.8.5"</div> : null}
      <Lab x={700} y={300} s={28} c={C.dim} o={e('13.32s', 12)}>shorthand for</Lab>
      <Lab x={700} y={340} s={56} c={C.gold} mono o={e('13.32s', 12, 4)}>^0.8.5</Lab>
      <Lab x={250} y={840} s={32} c={C.text} o={e('20.80s', 12, 6) * (1 - e('28.28s', 10))}>at least 0.8.5, below 0.9.0</Lab>
      <Lab x={250} y={840} s={32} c={C.green} o={e('28.28s', 12, 6)}>inside the range: works with code written for 0.8.5</Lab>
      {/* s2: the middle number */}
      {S.on('23.92s') ? <div style={{position: 'absolute', left: 1180, top: 290, display: 'flex', alignItems: 'flex-end', gap: 30 * split + 4, fontFamily: MS, fontSize: 84, fontWeight: 700, color: C.gold, opacity: e('23.92s', 10)}}>
        <span>0</span><span style={{color: C.slate}}>.</span>
        <span style={{position: 'relative', transform: `translateY(${-30 * mid}px)`}}>8
          <div style={{position: 'absolute', left: 0, right: 0, bottom: -4, height: 7, borderRadius: 3, background: '#ff8f8f', transformOrigin: '0 50%', transform: `scaleX(${mid})`}} />
        </span>
        <span style={{color: C.slate}}>.</span><span>5</span>
      </div> : null}
      <Lab x={1100} y={450} w={700} s={32} c={C.gold} o={e('24.80s', 12, 8)}>for 0.x versions, the middle number marks breaking changes</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S4-3 Your turn: which version may Cargo pick?
const VERS = [{t: '0.8.8', at: '3.68s'}, {t: '0.9.0', at: '5.72s'}, {t: '0.10.4', at: '8.04s'}];
export const F17: React.FC = () => {
  const {S, e} = useP();
  const roll = e('1.20s', 34);
  const CX = lerp(1960, 960, roll);
  const cy = 560;
  const lift = e('18.66s', 24);
  const RY = 900, X0 = 300, X1 = 900;
  return (
    <>
      <Ring x={1760} y={190} />
      <H at="0.40s" color={C.gold}>Your turn</H>
      <QCard x={110} y={250} w={1400} h={190} at="0.40s">
        <div style={{position: 'absolute', left: 40, top: 28, fontFamily: MS, fontSize: 40, whiteSpace: 'pre'}}>{paintRust('rand = "0.8.5"')}</div>
        <div style={{position: 'absolute', left: 40, top: 100, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.text, opacity: e('12.32s', 12)}}>Which version may Cargo pick?</div>
      </QCard>
      {S.on('1.20s') ? <div style={{position: 'absolute', left: CX, top: cy + 140}}><Cart w={740} /></div> : null}
      {S.on('1.20s') ? <Illus x={CX} y={cy + 250} /> : null}
      {S.on('1.20s') ? VERS.map((v, i) => {
        const home = {x: CX + 30 + i * 235, y: cy};
        const isLift = i === 0 && lift > 0;
        const x = isLift ? lerp(home.x, 400, lift) : home.x;
        const y = isLift ? lerp(home.y, RY - 48 - 140, lift) - Math.sin(Math.PI * lift) * 120 : home.y;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y}}>
            <Crate w={200} h={140} label={S.on(v.at) ? <span style={{opacity: e(v.at, 8)}}>{v.t}</span> : ''} s={34} />
            {i === 0 ? <Tick x={170} y={-60} at="18.66s" d={24} s={56} /> : null}
            {i === 1 ? <Tick x={170} y={-60} at="19.54s" cross s={56} /> : null}
            {i === 2 ? <Tick x={170} y={-60} at="21.46s" cross s={56} /> : null}
          </div>
        );
      }) : null}
      <Lab x={CX + 265} y={cy + 250} s={30} c={C.red} o={e('22.34s', 12)}>outside the range</Lab>
      {S.on('16.82s') ? <Ruler x={200} y={RY} w={1500} ticks={[{x: X0, t: '0.8.5'}, {x: X1, t: '0.9.0'}]} o={0.6 * e('16.82s', 14)} band={{x0: X0, x1: X1 - 10, p: e('16.82s', 20), openR: 1, closeL: 1}} /> : null}
      {S.on('25.86s') ? <div style={{position: 'absolute', left: 110, top: 470, width: 760, padding: '20px 28px', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1), fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, opacity: e('25.86s', 12)}}>
        <span style={{color: C.green}}>only 0.8.8:</span> the others may change in ways that break your code
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-4 cargo build: fetch, lock, compile
const BUILD = [
  {t: '   Compiling libc v0.2.191'},
  {t: '   Compiling getrandom v0.2.17'},
  {t: '   Compiling rand_core v0.6.4'},
  {t: '   …'},
  {t: '   Compiling rand v0.8.8'},
  {t: '   Compiling guessing_game v0.1.0 (…)'},
];
export const F18: React.FC = () => {
  const {S, e} = useP();
  const TX = 90, TY = 230, ts = 28, TW = 1190;
  const cw = ts * 0.6;
  const rowY = (r: number) => TY + termRowY(r, ts);
  const w0 = S.at('14.72s'), w1 = S.at('16.00s');
  const inWin = S.f >= w0 && S.f <= w1;
  const sh = interpolate(S.f, [w0, w1], [0, 1], CL);
  const RC = {x: 1600, y: 560};
  const lid = e('26.68s', 12);
  const CX = 1330;
  const SLOTS = [{t: 'rand_core', at: '27.36s', y: 860, row: 5}, {t: 'getrandom', at: '28.32s', y: 760, row: 4}, {t: 'libc', at: '29.28s', y: 660, row: 3}];
  const fillBg = '#362e21';
  const EDGE = TX + TW;
  return (
    <>
      <H at="0.32s" color={C.green}>cargo build: fetch, lock, compile</H>
      <TerminalCard x={TX} y={TY} s={ts} w={TW} at="0.32s" title="trimmed · versions vary; yours will differ" cmd="cargo build" lines={[
        {t: '', at: '5.68s'}, {t: '', at: '7.04s'},
        ...BUILD.map((b, i) => ({t: b.t, at: '7.88s', d: i * 5})),
        {t: '    Finished `dev` profile [unoptimized + debuginfo]', at: '9.44s'},
      ]}>
        <TermRow row={1} s={ts} at="5.68s" spans={[{t: '     Locking', c: C.blue, b: true}, {t: ' 14 packages to latest Rust 1.98.1 compatible versions'}]} />
        <TermRow row={2} s={ts} at="7.04s" fill={C.gold} fillAt="11.80s" spans={[{t: '      Adding', c: C.blue, b: true}, {t: ' rand v0.8.8 (available: v0.10.4)'}]} />
        {inWin ? (
          <Fx x={32 + 18 * cw - 8} y={termRowY(2, ts) - ts * 0.75} w={6 * cw + 16} h={ts * 1.5} effects={[shine({progress: Math.max(0, Math.min(1, sh)), angle: 20, coreSigma: 10, haloSigma: 34, coreIntensity: 0.6, haloIntensity: 0.3})]}>
            <div style={{position: 'absolute', inset: 0, background: fillBg}} />
            <div style={{position: 'absolute', left: 8, top: 0, height: ts * 1.5, lineHeight: `${ts * 1.5}px`, fontFamily: MS, fontSize: ts, color: R.termText, whiteSpace: 'pre'}}>v0.8.8</div>
          </Fx>
        ) : null}
        {S.on('20.36s') ? <div style={{position: 'absolute', left: 32 + 25 * cw, top: termRowY(2, ts) + ts * 0.6, width: 20 * cw * e('20.36s', 12), height: 3, background: C.dim}} /> : null}
      </TerminalCard>
      <Lab x={EDGE + 40} y={240} w={1900 - EDGE - 60} s={32} c={C.gold} o={e('14.72s', 12)}>the newest release in range, not 0.8.5</Lab>
      {/* outside the card: a short leader from the Adding row to the fence mark */}
      {S.on('22.56s') ? <>
        <div style={{position: 'absolute', left: EDGE + 6, top: rowY(2) - 2, width: 40 * e('22.56s', 8), height: 3, background: C.slate}} />
        <div style={{position: 'absolute', left: EDGE + 52, top: rowY(2) - 16, opacity: e('22.56s', 10, 4), display: 'flex', alignItems: 'center', gap: 12}}>
          <svg width={44} height={32}><g stroke={C.slate} strokeWidth={4}><line x1={6} y1={2} x2={6} y2={32} /><line x1={22} y1={2} x2={22} y2={32} /><line x1={38} y1={2} x2={38} y2={32} /><line x1={0} y1={12} x2={44} y2={12} /><line x1={0} y1={22} x2={44} y2={22} /></g></svg>
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.slate}}>outside the range</span>
        </div>
      </> : null}
      {/* s2: one crate ordered, its own crates delivered with it */}
      {S.on('24.64s') ? <div style={{position: 'absolute', left: RC.x, top: RC.y + (1 - S.sp('24.64s')) * -50, opacity: e('24.64s', 8)}}>
        <Crate w={240} h={140} label="rand" s={40} lid={lid} />
      </div> : null}
      {SLOTS.map((sl, i) => {
        if (!S.on(sl.at)) return null;
        const p = e(sl.at, 16);
        const x = lerp(RC.x + 20, CX, p), y = lerp(RC.y + 20, sl.y, p);
        return (
          <React.Fragment key={i}>
            <Svg><Arrow x1={CX - 4} y1={sl.y + 40} x2={EDGE + 24} y2={rowY(sl.row)} at={sl.at} d={12} color={rgba(C.violet, 0.8)} w={3} head={false} /></Svg>
            <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(1, p * 2), transform: `scale(${lerp(0.5, 1, p)})`, transformOrigin: '0 0'}}>
              <Crate w={250} h={80} label={sl.t} s={28} />
            </div>
          </React.Fragment>
        );
      })}
      {S.on('31.60s') ? <div style={{position: 'absolute', left: EDGE + 6, top: rowY(3) - 20, width: 16, height: rowY(5) - rowY(3) + 40, border: `4px solid ${C.violet}`, borderLeft: 'none', borderRadius: '0 8px 8px 0', opacity: e('31.60s', 10)}} /> : null}
      <Lab x={TX} y={TY + 46 + 44 + 10 * ts * 1.5 + 30} s={34} c={C.violet} o={e('31.60s', 12, 4)}>rand's own dependencies, fetched and built too</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S4-5 Build again
const SHEET = ['libc', 'getrandom', 'rand_core', '…', 'rand', 'guessing_game'];
export const F19: React.FC = () => {
  const {S, e} = useP();
  const SX = 1180, SY = 250;
  const rub = e('8.64s', 14);
  const redraw = e('12.64s', 12);
  const pulse = S.on('16.40s') ? Math.sin(Math.PI * clamp01(S.lin('16.40s', 14))) : 0;
  return (
    <>
      <H at="0.05s" color={C.green}>Build again</H>
      <TerminalCard x={110} y={250} s={26} w={900} at="0.05s" cmd="cargo build" lines={[{t: '    Finished `dev` profile [unoptimized + debuginfo]', at: '4.00s'}]} />
      <Lab x={110} y={440} s={30} c={C.dim} o={e('4.96s', 12)}>nothing changed: nothing to do</Lab>
      {S.on('4.96s') ? <div style={{position: 'absolute', left: SX, top: SY, opacity: e('4.96s', 12)}}>
        <Clipboard w={560} h={560}>
          <div style={{position: 'absolute', left: 24, top: 16, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>stocktake</div>
          {SHEET.map((t, i) => {
            const isGame = t === 'guessing_game';
            const tickO = t === '…' ? 0 : isGame ? (S.on('12.64s') ? redraw : 1 - rub) : 1;
            return (
              <div key={i} style={{position: 'absolute', left: 24, top: 70 + i * 66, width: 470, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${rgba(C.slate, 0.3)}`}}>
                <span style={{fontFamily: MS, fontSize: 30, color: C.text}}>{t}</span>
                <span style={{fontFamily: FONT, fontSize: 40, fontWeight: 900, color: C.green, opacity: tickO, transform: `scale(${isGame ? 1 : 1 + 0.3 * pulse})`, display: 'inline-block'}}>{t === '…' ? '' : '✓'}</span>
              </div>
            );
          })}
        </Clipboard>
        <Illus x={0} y={580} />
      </div> : null}
      {S.on('8.64s') ? <div style={{position: 'absolute', left: SX + 200, top: SY + 590, opacity: e('8.64s', 10), display: 'flex', alignItems: 'center', gap: 12}}>
        <span style={{fontFamily: MS, fontSize: 30, fontWeight: 700, color: C.gold}}>main.rs</span>
        <span style={{fontFamily: FONT, fontSize: 34, color: C.gold, transform: `rotate(${-20 + 20 * rub}deg)`, display: 'inline-block'}}>✎</span>
        <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>edited</span>
      </div> : null}
      <TerminalCard x={110} y={510} s={26} w={900} at="10.56s" title="after editing main.rs" cmd="cargo build" lines={[
        {t: '   Compiling guessing_game v0.1.0 (…)', at: '12.64s'},
        {t: '    Finished `dev` profile [unoptimized + debuginfo]', at: '12.64s', d: 12},
      ]} />
      <Lab x={110} y={760} s={36} c={C.green} o={e('16.40s', 12)}>only what changed is rebuilt</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S4-6 Cargo.lock
export const F20: React.FC = () => {
  const {S, e} = useP();
  const TX = 110, TY = 250;
  const row = (i: number) => TY + 60 + i * 56;
  const NX = 1130, NY = 250;
  const pinLift = S.on('24.32s') ? e('24.32s', 10) * (1 - e('29.60s', 10, 8)) : 0;
  const rewritten = S.on('29.60s');
  const ghost = e('11.84s', 26);
  const RY = 650, R0 = 1200, R1 = 1700;
  return (
    <>
      <H at="0.40s" color={C.gold}>Cargo.lock</H>
      {/* the project tree (callback), with the new file */}
      {S.on('1.68s') ? <div style={{position: 'absolute', left: TX, top: TY, opacity: e('1.68s', 12), display: 'flex', alignItems: 'center', gap: 14}}>
        <Folder w={60} /><span style={{fontFamily: MS, fontSize: 30, fontWeight: 700, color: C.blue}}>guessing_game/</span>
      </div> : null}
      {S.on('1.68s') ? [{t: 'Cargo.toml', i: 0, x: 60}, {t: 'src/', i: 2, x: 60}, {t: 'main.rs', i: 3, x: 120}].map((r, j) => (
        <div key={j} style={{position: 'absolute', left: TX + r.x, top: row(r.i) + 10, fontFamily: MS, fontSize: 30, fontWeight: 700, color: C.text, opacity: e('1.68s', 12, 4)}}>{r.t}</div>
      )) : null}
      <Lab x={TX + 330} y={row(0) + 12} s={26} c={C.dim} o={e('1.68s', 12, 8)}>what you asked for: ^0.8.5</Lab>
      {S.on('3.52s') ? <div style={{position: 'absolute', left: TX + 60 + (1 - e('3.52s', 14)) * -60, top: row(1) + 6, padding: '2px 10px', borderRadius: 8, background: rgba(C.gold, 0.15), fontFamily: MS, fontSize: 30, fontWeight: 700, color: C.gold, opacity: e('3.52s', 10)}}>Cargo.lock</div> : null}
      <Lab x={TX + 330} y={row(1) + 12} s={26} c={C.gold} o={e('3.52s', 12, 6)}>what was chosen: 0.8.8</Lab>
      {/* the post, the delivery note and the order slip */}
      {S.on('9.92s') ? <div style={{opacity: e('9.92s', 12)}}><Post x={NX - 50} y={230} h={760} /></div> : null}
      {S.on('4.64s') ? <div style={{position: 'absolute', left: NX, top: NY + (1 - S.sp('4.64s')) * 30, opacity: e('4.64s', 10)}}>
        <DeliveryNote w={600} h={250} version={rewritten ? '0.8.9' : '0.8.8'} ul={rewritten ? 0 : e('5.20s', 12)} sketch={rewritten} />
      </div> : null}
      <Lab x={NX} y={NY + 262} s={24} c={C.dim} o={e('4.64s', 12)}>the delivery note</Lab>
      <Illus x={NX + 230} y={NY + 262} at="4.64s" />
      {S.on('9.92s') ? <Pin x={NX + 300} y={NY + 4} lift={pinLift} /> : null}
      <RustCard x={NX} y={770} s={26} w={400} at="9.92s" title="Cargo.toml" code={'[dependencies]\nrand = "0.8.5"'} border={C.orange} />
      {S.on('9.92s') ? <Pin x={NX + 200} y={774} /> : null}
      {/* a newer release comes out: the note still says 0.8.8 */}
      {S.on('11.84s') ? <div style={{position: 'absolute', left: lerp(1940, 1740, ghost), top: 290, transform: `rotate(${(1 - ghost) * 180}deg)`}}>
        <Crate w={150} h={110} ghost label="0.8.9 ?" s={26} />
      </div> : null}
      {S.on('11.84s') ? <Illus x={1740} y={420} t="for example" at="11.84s" d={20} /> : null}
      {S.on('15.68s') ? <div style={{position: 'absolute', left: 110, top: 590, width: 900, padding: '20px 30px', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1), opacity: e('15.68s', 12)}}>
        <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: C.green}}>every build uses these versions</div>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text, marginTop: 8, opacity: e('19.44s', 12), minHeight: 40}}>commit it with your code</div>
      </div> : null}
      {/* s2: cargo update (sketch) */}
      <TerminalCard x={110} y={800} s={26} at="23.84s" title="sketch: if 0.8.9 existed" cmd="cargo update" w={640} lines={[{t: '', at: '23.84s', d: 30}]}>
        <TermRow row={1} s={26} at="23.84s" d={30} spans={[{t: '    Updating', c: C.blue, b: true}, {t: ' rand v0.8.8 -> v0.8.9'}]} />
      </TerminalCard>
      {S.on('31.44s') ? <>
        <Ruler x={NX} y={RY} w={660} s={24} ticks={[{x: R0, t: '0.8.5'}, {x: R1, t: '0.9.0'}]} o={0.7 * e('31.44s', 12)} band={{x0: R0, x1: R1 - 10, p: 1, closeL: 1, openR: 1}} />
        <div style={{position: 'absolute', left: R0 + 0.8 * (R1 - R0) - 3, top: RY - 52, width: 6, height: 52, background: C.gold, opacity: e('31.44s', 12)}} />
        <Lab x={R0 + 0.8 * (R1 - R0) - 120} y={RY - 92} s={26} c={C.gold} mono o={e('31.44s', 12)}>0.8.9</Lab>
        <Lab x={NX} y={RY + 70} s={26} c={C.text} o={e('31.44s', 12, 6)}>stays inside ^0.8.5</Lab>
      </> : null}
      {S.on('34.36s') ? <div style={{position: 'absolute', left: NX + 410, top: 800, fontFamily: FONT, fontSize: 40, color: C.gold, opacity: e('34.36s', 10), transform: `translate(${(1 - e('34.36s', 12)) * 40}px, ${(1 - e('34.36s', 12)) * -40}px)`}}>✎</div> : null}
      <Lab x={NX} y={950} s={28} c={C.gold} o={e('34.36s', 12, 6)}>to reach 0.10, edit Cargo.toml yourself</Lab>
    </>
  );
};

// ---------------------------------------------------------------- S4-7 Why the range matters
const OLD = 'use rand::Rng;\nrand::thread_rng().gen_range(1..=100)';
export const F21: React.FC = () => {
  const {S, e} = useP();
  const LX = 110, RX = 1000, CY = 300, cs = 26;
  const rg = rustGeom(RX, CY, cs);
  const LIY = 470;
  const list = (items: string[], x: number, glow: number[] = [], gk?: string) => (
    <div style={{position: 'absolute', left: x, top: LIY, opacity: e('11.84s', 14), transform: `translateY(${(1 - e('11.84s', 14)) * -40}px)`}}>
      <div style={{width: 420, height: 16, borderRadius: 4, background: C.orange, border: `3px solid #9a5a36`}} />
      <div style={{width: 380, marginLeft: 20, padding: '10px 22px', boxSizing: 'border-box', background: '#22262e', border: `2px solid ${rgba('#efe4c8', 0.35)}`, borderTop: 'none', borderRadius: '0 0 10px 10px'}}>
        {items.map((t, i) => <div key={i} style={{fontFamily: MS, fontSize: 30, lineHeight: '46px', color: glow.includes(i) && gk && S.on(gk) ? C.gold : C.text, textShadow: glow.includes(i) && gk && S.on(gk) ? `0 0 14px ${rgba(C.gold, 0.9)}` : undefined}}>{t}</div>)}
      </div>
    </div>
  );
  const badge = (t: string, c: string, at: string) => S.on(at) ? <div style={{display: 'inline-block', padding: '4px 16px', borderRadius: 10, background: rgba(c, 0.14), border: `3px solid ${c}`, fontFamily: MS, fontSize: 28, fontWeight: 700, color: c, opacity: e(at, 10)}}>{t}</div> : null;
  const searchP = e('14.16s', 22);
  return (
    <>
      <H at="0.40s" color={C.red}>Why the range matters</H>
      <div style={{position: 'absolute', left: LX, top: 246}}>{badge('rand = "0.8.5"', C.green, '0.72s')}</div>
      <div style={{position: 'absolute', left: RX, top: 246}}>{badge('rand = "0.10"', C.red, '8.64s')}</div>
      <RustCard x={LX} y={CY} s={cs} w={760} at="0.72s" code={OLD} lineAt={['3.88s', '3.88s']} border={C.green} />
      <RustCard x={RX} y={CY} s={cs} w={760} at="0.72s" code={OLD} lineAt={['8.64s', '8.64s']} border={C.red} dimLines={[{lines: [0, 1], at: '8.64s'}]}>
        {S.on('14.16s') ? <div style={{position: 'absolute', left: 32 + 6 * rg.cw, top: 22 + 2 * rg.lh - 6, width: 10 * rg.cw * e('14.16s', 10), height: 4, background: C.red, borderRadius: 2}} /> : null}
      </RustCard>
      {S.on('5.84s') ? <div style={{position: 'absolute', left: LX + 300, top: 248, display: 'flex', alignItems: 'center', gap: 10, opacity: e('5.84s', 10)}}>
        <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 900, color: C.green}}>✓</span>
        <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.green}}>compiles</span>
      </div> : null}
      {/* packing lists */}
      {S.on('11.84s') ? <>
        {list(['thread_rng', 'gen_range', 'Rng'], LX)}
        {list(['rng', 'random_range', 'RngExt'], RX, [0, 1], '20.56s')}
        <Illus x={RX + 450} y={LIY + 10} t="illustration: part of the list" />
      </> : null}
      {S.on('14.16s') ? <>
        <Svg>
          <path d={`M${rg.colX(11)},${rg.lineTop(1) + rg.lh} L${rg.colX(11)},${LIY - 10} L${RX + 10},${LIY + 40} L${RX + 10},${LIY + 40 + 150 * searchP}`} fill="none" stroke={C.red} strokeWidth={3} strokeDasharray="8 6" opacity={searchP > 0 ? 1 : 0} />
        </Svg>
        <Lab x={RX + 450} y={LIY + 120} s={28} c={C.red} o={e('14.16s', 10, 20)}>✗ no match</Lab>
      </> : null}
      <CompilerMessage x={880} y={690} s={24} at="15.52s" text={'error[E0425]: cannot find function `thread_rng` in crate `rand`'} />
      {/* s1: the same idea in rand 0.10 */}
      <Lab x={LX} y={800} s={30} c={C.teal} o={e('23.36s', 12)}>the same idea in rand 0.10</Lab>
      <RustCard x={LX} y={845} s={cs} w={760} at="23.36s" code={'use rand::RngExt;\nrand::rng().random_range(1..=100)'} lineAt={['23.36s', '24.72s']} border={C.teal}>
        {!S.on('26.32s') ? <div style={{position: 'absolute', left: 32 + 11 * rustGeom(0, 0, cs).cw, top: 22 + rustGeom(0, 0, cs).lh, width: 500, height: rustGeom(0, 0, cs).lh, background: R.code}} /> : null}
      </RustCard>
      <Tick x={LX + 700} y={CY + 30} at="27.76s" s={48} />
      <Tick x={LX + 700} y={845 + 30} at="27.76s" s={48} />
      <Lab x={RX} y={880} s={32} c={C.green} o={e('27.76s', 12, 6)}>both compiled; neither is wrong</Lab>
      {S.on('32.80s') ? <div style={{position: 'absolute', left: LX + 470, top: CY + 120 + (1 - S.sp('32.80s')) * -40, opacity: e('32.80s', 8), transform: 'scale(0.55)', transformOrigin: '0 0'}}>
        <DeliveryNote w={560} h={230} />
        <div style={{position: 'absolute', left: 260, top: -12}}><Pin x={0} y={0} /></div>
      </div> : null}
      <Lab x={LX + 470} y={CY + 255} s={26} c={C.dim} o={e('32.80s', 12, 4)}>Cargo.lock keeps you here</Lab>
    </>
  );
};
