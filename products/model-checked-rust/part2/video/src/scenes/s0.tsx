// Scenes for section 0: Cold open (S0-1, S0-2)
import React from 'react';
import {scale} from '@remotion/effects/scale';
import {lightning} from '@remotion/effects/lightning';
import {C, M, FONT, MONO, rgba, useS, In, T, rnd} from '../kit';
import {CodeCard, Term, CBMC} from '../kani';
import {Fx, Illus} from '../fx';
import {EST, TrailMap, MapStrip, Dots, Pin, Readout, entry, verRow, Cap, txt, lerp, clamp01, gridBg} from '../motifs';

// ---------------------------------------------------------------- the zooming strip (S0-1)
const SX = 100, SW = 1720, CW = SW / 32; // 32 columns at the widest scale
const ZX = SX + 4 * CW; // the point the map scales round, near its left end
/** One scale level of the strip as content inside the scale effect: grid lines every CW anchored at ZX, with
    the next level's finer lines fading in as the scale grows (so a 10x zoom of level k equals level k+1). */
const StripLevel: React.FC<{h: number; sc: number; dots?: number; red?: number; redO?: number; minorBoost?: boolean}> = ({h, sc, dots = 0, red = 0, redO = 1, minorBoost = true}) => {
  const W = 2 * (SX + SW - ZX); // box: ZX at its centre
  const ox = W / 2; // ZX inside the box
  const minorA = minorBoost ? clamp01((sc - 1) / 9) : 0;
  const lines: React.ReactNode[] = [];
  for (let k = -Math.ceil(ox / CW); k * CW <= W - ox; k++) lines.push(<div key={'M' + k} style={{position: 'absolute', left: ox + k * CW - 1, top: 0, width: 2, height: h, background: rgba(C.violet, 0.55)}} />);
  if (minorA > 0.01) for (let k = -Math.ceil(ox / CW) * 10; k * CW / 10 <= W - ox; k++) if (k % 10) lines.push(<div key={'m' + k} style={{position: 'absolute', left: ox + k * CW / 10 - 0.5, top: 0, width: 1.2, height: h, background: rgba(C.violet, 0.55 * minorA)}} />);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: h, background: rgba(C.violet, 0.07)}}>
      {lines}
      {dots > 0 ? <div style={{position: 'absolute', left: ox - (ZX - SX), top: 0}}><Dots w={SW} h={h} n={260} count={260 * dots} seed="f01" /></div> : null}
      {red > 0 ? <div style={{position: 'absolute', left: ox, top: 0, width: Math.max(1.5, red), height: h, background: rgba(C.red, red < 2 ? 0.6 : 0.85), opacity: redO}} /> : null}
    </div>
  );
};

export const F01: React.FC = () => {
  const S = useS();
  const sec = (t: number) => S.f / 30 - 0.2 + 2 / 30 - t; // seconds past a recorded time
  const draw = S.ease('2.32s', 150); // the trails fork out from "sorts" to "panics."
  const fade = S.ease('s2', 14);
  const stripY = lerp(800, 470, S.ease('s2', 16));
  const H = 130;
  // zoom in: three dives, 0.7 s each, from "exactly"; zoom out: three dives back, from "four"
  const tin = sec(16.84), tout = sec(25.4);
  let level = 0, sc = 1, active = false;
  if (tin >= 0 && tin < 2.1) { level = Math.floor(tin / 0.7); sc = Math.pow(10, (tin % 0.7) / 0.7); active = true; }
  else if (tin >= 2.1 && tout < 0) { level = 3; sc = 1; }
  if (tout >= 0 && tout < 1.8) { level = 2 - Math.floor(tout / 0.6); sc = Math.pow(10, 1 - (tout % 0.6) / 0.6); active = true; }
  else if (tout >= 1.8) { level = 0; sc = 1; }
  sc = Math.min(10, Math.max(1, sc));
  const zoomOut = tout >= 0;
  // red cell width at this level (CW at level 3; a tenth per level down)
  const redW = zoomOut ? CW / Math.pow(10, 3 - level) : level === 3 ? CW : 0;
  const dotsBack = zoomOut ? S.ease('27.84s', 12) : 1;
  const dotsShown = S.lin('10.64s', 88);
  const count = Math.round(10000 * S.ease('10.64s', 88));
  const lab = !S.on('16.84s') ? null : level === 0 && !zoomOut ? null : ['0 … 4,294,967,295', '1 cell = 1,000,000 values', '1 cell = 1,000 values', '1 cell = 1 value'][zoomOut && sc > 1 ? level + 1 : level];
  const showLo = level === 0 && (!S.on('16.84s') || tout >= 1.8);
  const red3 = level === 3 && !zoomOut;
  const W = 2 * (SX + SW - ZX);
  return (
    <>
      <div style={{opacity: 1 - fade}}>
        <CodeCard x={80} y={50} w={720} s={21} gut title="src/lib.rs" lines={EST.map(t => ({t, m: 'c' as const}))} at={0} />
        <TrailMap x={930} y={110} w={740} h={440} p={draw} panicP={S.lin('7.28s', 8)} />
        <Term x={930} y={610} w={740} s={26} title="cargo test" at="15.36s" rows={[{t: 'test tests::doesnt_crash ... ok', c: M.ok}]} />
      </div>
      {/* the search map: one long strip */}
      <In at="s1" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: SX, top: stripY, width: SW, height: H, overflow: 'hidden', borderRadius: 10}}>
          <Fx x={ZX - W / 2 - SX} y={0} w={W} h={H} effects={active ? [scale({scale: sc, vertical: false})] : []}>
            <StripLevel h={H} sc={active ? sc : 1} minorBoost={active && !zoomOut} dots={level === 0 ? (zoomOut ? 0 : dotsShown) : 0} red={redW} />
          </Fx>
          {zoomOut && level === 0 && sc === 1 ? <div style={{position: 'absolute', left: 0, top: 0}}><Dots w={SW} h={H} n={260} seed="f01" o={dotsBack} hole={[ZX - SX - 24, ZX - SX + 24]} /></div> : null}
          {zoomOut && level === 0 && sc === 1 ? <div style={{position: 'absolute', left: ZX - SX - 1, top: 0, width: 3, height: H, background: rgba(C.red, 0.5)}} /> : null}
        </div>
        <div style={{position: 'absolute', left: SX, top: stripY, width: SW, height: H, borderRadius: 10, border: `2.5px solid ${rgba(C.violet, 0.75)}`, boxSizing: 'border-box'}} />
        {/* scale bar */}
        <div style={{position: 'absolute', left: SX, top: stripY + H + 14, width: SW, height: 60}}>
          <div style={{position: 'absolute', left: 0, top: 8, width: SW, height: 3, background: C.dim}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 3, height: 19, background: C.dim}} />
          <div style={{position: 'absolute', right: 0, top: 0, width: 3, height: 19, background: C.dim}} />
          {showLo ? <>
            <div style={{position: 'absolute', left: 0, top: 22, ...txt(28, 500, C.dim, true)}}>0</div>
            <div style={{position: 'absolute', right: 0, top: 22, ...txt(28, 500, C.dim, true)}}>4,294,967,295</div>
          </> : lab ? <div style={{position: 'absolute', left: 0, right: 0, top: 22, textAlign: 'center', ...txt(32, 700, C.text)}}>{lab}</div> : null}
        </div>
        {S.on('16.84s') && !(tout >= 1.8) ? <Illus x={SX + SW - 190} y={stripY + H + 90} /> : null}
      </In>
      {/* the counter */}
      {S.on('10.64s') && !S.on('s2') ? (
        <div style={{position: 'absolute', left: 1180, top: stripY - 70, width: 640, textAlign: 'right', ...txt(36, 700, C.text)}}>
          <span style={{fontFamily: MONO}}>{count.toLocaleString('en-US')}</span> <span style={{color: C.dim, fontWeight: 500}}>random inputs</span>
        </div>
      ) : null}
      {/* the bad cell and its neighbours */}
      {red3 && S.on('19.24s') ? (
        <>
          <div style={{position: 'absolute', left: ZX, top: stripY - 6, width: CW, height: H + 12, border: `4px solid ${C.red}`, borderRadius: 6, boxSizing: 'border-box', opacity: S.lin('19.24s', 8), boxShadow: `0 0 24px ${rgba(C.red, 0.6)}`}} />
          <div style={{position: 'absolute', left: ZX + CW / 2 - 60, width: 120, top: stripY - 70, textAlign: 'center', ...txt(36, 800, C.red, true), opacity: S.lin('19.24s', 8)}}>1023</div>
        </>
      ) : null}
      {red3 && S.on('21.56s') ? <div style={{position: 'absolute', left: ZX - CW / 2 - 90, width: 120, top: stripY + H + 66, textAlign: 'center', ...txt(30, 600, C.text, true), opacity: S.lin('21.56s', 8)}}>1022</div> : null}
      {red3 && S.on('23.04s') ? <div style={{position: 'absolute', left: ZX + CW * 1.5 + 30, width: 120, top: stripY + H + 66, textAlign: 'center', ...txt(30, 600, C.text, true), opacity: S.lin('23.04s', 8)}}>1024</div> : null}
      {red3 && S.on('21.56s') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <line x1={ZX - CW / 2} y1={stripY + H} x2={ZX - CW / 2 - 30} y2={stripY + H + 66} stroke={C.dim} strokeWidth={2} opacity={S.lin('21.56s', 8)} />
        {S.on('23.04s') ? <line x1={ZX + CW * 1.5} y1={stripY + H} x2={ZX + CW * 1.5 + 90} y2={stripY + H + 66} stroke={C.dim} strokeWidth={2} opacity={S.lin('23.04s', 8)} /> : null}
      </svg> : null}
      <Cap at="29.44s" y={stripY + H + 130} s={40}>10,000 random tries: about 1 run in 430,000 hits it</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0-2 · Every value at once
export const F02: React.FC = () => {
  const S = useS();
  const SY = 450, SH = 110;
  const fin = S.ease('s3', 18); // everything but the map goes; the map dims to a band
  const pour = S.ease('14.96s', 22);
  const back = S.ease('s2', 12);
  const wash = S.ease('11.44s', 12);
  const lift = pour * (1 - back);
  // the bolt: about half a second from "value"
  const bt = S.f - S.at('22.64s');
  const bolt = bt >= 0 && bt < 15;
  const PX = SX + 1.5 * CW; // the cell the strike lands on
  const machine = {x: 830, y: 690};
  const bright = S.on('27.84s') ? Math.sin(Math.PI * clamp01(S.lin('27.84s', 24))) : 0;
  return (
    <>
      <div style={{opacity: 1 - fin}}>
        <CodeCard x={100} y={70} w={720} s={28} gut title="src/lib.rs" lines={[
          {t: '#[cfg(kani)]', m: 'h', at: '3.20s'}, {t: '#[kani::proof]', m: 'h', at: '3.20s'}, {t: 'fn check_estimate_size() {', m: 'h', at: '3.20s'},
          {t: '    let x: u32 = kani::any();', m: 'k', at: '6.64s'}, {t: '    estimate_size(x);', m: 'c', at: '6.64s'}, {t: '}', m: 'h', at: '3.20s'},
        ]} at={0} />
        <TrailMap x={1000} y={80} w={640} h={330} s={0.85} conds={false} p={1} />
        <CBMC x={machine.x} y={machine.y} s={0.9} at="14.96s" busy={['14.96s', '18.96s']} />
        <Readout x={1100} y={680} w={760} s={21} at="18.96s" rows={[...entry(1, 'estimate_size.assertion.1', false, 'Oh no, a failing corner case!'), {t: '...', c: C.dim}, verRow(false, '21.36s')]} />
      </div>
      {/* the map: empty, then one wash, then poured into the machine, then laid back down */}
      <In at="s1" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${machine.x + 117}px ${machine.y}px`, transform: `translateY(${-lift * 30}px) scale(${1 - 0.92 * lift}, ${1 - 0.6 * lift})`, opacity: (1 - 0.95 * lift) * (1 - 0.7 * fin)}}>
          <MapStrip x={SX} y={SY - fin * 120} w={SW} h={SH} cols={32} rows={2} wash={wash} washA={0.45 + 0.35 * bright} bar={!S.on('s3')} />
          {S.on('26.40s') ? <div style={{position: 'absolute', left: SX + 2 * CW, top: SY}}><Dots w={SW - 2 * CW} h={SH} n={260} seed="f01" o={(0.35 + 0.2 * Math.sin(S.f * 1.3)) * (1 - S.lin('27.84s', 12))} /></div> : null}
        </div>
      </In>
      {/* the strike */}
      {bolt ? (
        <Fx x={SX} y={SY} w={1100} h={360} effects={[lightning({lightningType: 'strike', origin: [(machine.x + 60 - SX) / 1100, (machine.y + 60 - SY) / 360], direction: [(PX - SX) / 1100, (SH / 2) / 360], coreColor: '#ffffff', coreRadius: 3, glowColor: '#ff8a8a', glowRadius: 26, glowOpacity: 0.7, seed: 7, complexity: 7, turbulence: 0.8, forking: 0.2})]}>
          <div style={{position: 'absolute', inset: 0}} />
        </Fx>
      ) : null}
      {S.on('22.64s', 6) && !S.on('s3') ? <Pin x={PX} y={SY + SH / 2} p={S.sp('22.64s', 6)} flag={S.on('24.28s') ? 'x = 1023' : 'x = ?'} /> : null}
      {S.on('22.64s') && !S.on('s3') ? <Illus x={SX + SW - 190} y={SY - 50} at="22.64s" /> : null}
      {/* title */}
      <In at="s3" d={6} x={0} y={250} w={1920} from="fade">
        <T s={120} w={800} center>One in Four Billion</T>
      </In>
      {[['33.68s', 'what Kani checks'], ['34.56s', 'narrowing the inputs'], ['36.48s', 'loops'], ['38.88s', 'your own types']].map(([k, t], i) => (
        <In key={k} at={k} x={0} y={520 + i * 70} w={1920} from="up"><T s={44} w={600} c={C.dim} center>{t}</T></In>
      ))}
    </>
  );
};
