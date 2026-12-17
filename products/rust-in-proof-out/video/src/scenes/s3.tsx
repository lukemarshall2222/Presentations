// Scenes for section 3: Step 1: Rust to LLBC
import React from 'react';
import {shrinkwrap} from '@remotion/effects/shrinkwrap';
import {venetianBlinds} from '@remotion/effects/venetian-blinds';
import {C, FONT, MONO, H, Svg, Arrow, rgba, useS} from '../kit';
import {Fx, Illus} from '../fx';
import {P, monoStack} from '../palette';
import {CodeLine} from '../lean';
import {Route, routeX, ROUTE_Y, Term, termX, termY, Lab, MAG, MiniCard, Paper, TokBox, clamp01, lerp} from '../motifs';

// ================================================================ F08 Step 1: charon cargo
const CMD = 'charon cargo --preset=aeneas --dest-file=my_crate.llbc';
const FILES = ['Cargo.toml', 'src/lib.rs', 'src/parse.rs', 'src/util.rs'];
export const F08: React.FC = () => {
  const S = useS();
  const TX = 100, TY = 280, s = 28;
  const c0 = 13; // '~/my_crate $ ' before the command
  const segX = (a: number, b: number) => [TX + termX(s, c0 + a), TX + termX(s, c0 + b)];
  const by = TY + termY(s, 1) + 6;
  const brk = (k: string, a: number, b: number, col: string) => {
    if (!S.on(k)) return null;
    const [x1, x2] = segX(a, b);
    const p = S.ease(k, 12);
    return <path d={`M${x1 + 2},${by - 10} L${x1 + 2},${by} L${x2 - 4},${by} L${x2 - 4},${by - 10}`} fill="none" stroke={col} strokeWidth={4} strokeLinejoin="round" opacity={p} />;
  };
  // the crate's files, gathered and shrink-wrapped into one .llbc file
  const FX = 1380, FY = 270, FW = 440, FH = 330;
  const g = S.ease('21.76s', 16);
  const wOn = S.on('21.76s') && !S.on('23.60s');
  const wp = clamp01((S.f - S.at('21.76s')) / (1.8 * 30));
  const done = S.on('23.60s');
  const [s1x] = segX(0, 12), [s2x] = segX(13, 28), [s3x] = segX(29, 54);
  return (
    <>
      <H at={0}>Step 1: Rust to LLBC</H>
      <Route lit={[{i: 0, at: '0.40s'}]} />
      {S.on('4.48s') ? (
        <Term x={TX} y={TY} w={1220} s={s} o={Math.min(1, S.sp('4.48s') * 1.5)} lines={[{p: '~/my_crate $', t: CMD, at: '7.92s', dur: 28}]} />
      ) : null}
      <Svg>
        {brk('s1', 0, 12, C.blue)}
        {brk('15.04s', 13, 28, MAG)}
        {brk('18.16s', 29, 54, C.blue)}
      </Svg>
      <Lab x={s1x} y={by + 14} at="s1" d={6} s={28} c={C.blue}>build the crate through Charon</Lab>
      <Lab x={s2x} y={by + 64} at="15.04s" d={6} s={28} c={MAG}>the settings Aeneas expects</Lab>
      <Lab x={s3x + 60} y={by + 14} at="18.16s" d={6} s={28} c={C.blue}>where to write</Lab>
      {S.on('13.08s') ? (() => {
        const p = S.sp('13.08s');
        return (
          <div style={{position: 'absolute', left: s1x, top: by + 130, width: 260, height: 90, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 20}px)`, boxSizing: 'border-box', borderRadius: 14, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.1), display: 'flex', alignItems: 'center', paddingLeft: 24}}>
            <span style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.slate}}>rustc</span>
            <span style={{position: 'absolute', right: -2, top: 22, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.bg, background: MAG, borderRadius: '8px 0 0 8px', padding: '4px 12px'}}>Charon</span>
          </div>
        );
      })() : null}
      {S.on('13.08s') ? <Illus x={s1x + 280} y={by + 160} t="sketch" at="13.08s" d={6} /> : null}
      {/* the crate's files (for example), then the bundle and the shrinkwrap */}
      {S.on('4.48s') && !done ? (
        <Fx x={FX} y={FY} w={FW} h={FH} effects={wOn ? [shrinkwrap({amount: clamp01(wp * 1.25), displacement: 10 * clamp01(wp * 1.5), highlightIntensity: 0.9, wrinkleDensity: 0.55, edgeTension: 0.6, phase: wp * 2, seed: 3})] : []}>
          <div style={{position: 'absolute', left: lerp(10, 50, g), top: lerp(40, 70, g), width: lerp(420, 340, g), height: lerp(230, 190, g), borderRadius: 18, background: rgba(MAG, 0.32 * g), border: g > 0 ? `3px solid ${rgba(MAG, 0.8 * g)}` : undefined}} />
          {FILES.map((f, i) => {
            const lit = i === 0 && S.on('5.84s') ? S.lin('5.84s', 8) : 0;
            const y0 = 50 + i * 52, y1 = 92 + i * 30;
            return (
              <div key={f} style={{position: 'absolute', left: lerp(20, 80, g), top: lerp(y0, y1, g), opacity: Math.min(1, S.sp('4.48s', 6 + i * 3) * 1.5), fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700,
                color: lit > 0 ? C.blue : rgba(C.slate, 0.65 + 0.35 * g), whiteSpace: 'nowrap', transform: `scaleY(${lerp(1, 0.8, g)})`}}>
                <span style={{display: 'inline-block', width: 18, height: 22, marginRight: 14, border: `2px solid currentColor`, borderRadius: 3, verticalAlign: 'middle'}} />{f}
              </div>
            );
          })}
        </Fx>
      ) : null}
      {S.on('4.48s') && !S.on('21.76s') ? <Illus x={FX + FW - 170} y={FY - 30} t="for example" at="4.48s" d={8} /> : null}
      {done ? (() => {
        const p = S.sp('23.60s', 0, {damping: 12});
        return <MiniCard x={FX + 90} y={FY + 30} w={260} h={250} lang="llbc" name="my_crate.llbc" bars={[0.8, 0.6, 0.75, 0.5, 0.65]} style={{transform: `scale(${0.85 + 0.15 * p})`}} />;
      })() : null}
      <Lab x={FX + 20} y={FY + 300} at="26.36s" s={30} c={MAG} w={420} center>your whole crate, as data</Lab>
      <Svg><Arrow x1={FX + 60} y1={FY + 370} x2={routeX(1) + 100} y2={ROUTE_Y - 46} at="27.32s" color={MAG} w={4} dur={12} bend={-60} /></Svg>
    </>
  );
};

// ================================================================ F09 Three Charon flags: manuscript markup
const IT1 = 'impl fmt::Debug for Point { fn fmt(…) }';
const SIG = 'fn read_config(path: &str) -> Config {';
const IT3 = 'impl Shape for Square { fn area(…) fn perimeter(…) }';
const IT4 = 'pub fn add_overflow(…)';
export const F09: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 260, PW = 1000, s = 30, cw = 0.6 * s, LX = 44;
  const strike = S.ease('4.64s', 10);
  const lift = S.ease('4.64s', 22, 8);
  const close = S.ease('4.64s', 18, 14);
  const liftOut = S.lin('7.40s', 24);
  const dy = -76 * close;
  const row = (y: number) => y + dy;
  // the opaque body: blinds close over it
  const bOn = S.on('13.12s') && !S.on('13.12s', 45);
  const bp = 1 - S.ease('13.12s', 45);
  const closed = S.on('13.12s', 45);
  const BODY_Y = 196, BODY_H = 130;
  const lightSig = S.on('11.56s') ? S.lin('11.56s', 8) : 0;
  const both = S.on('20.48s') ? S.lin('20.48s', 10) : 0;
  const ca = IT3.indexOf('fn area(…)'), cp = IT3.indexOf('fn perimeter(…)');
  const it3y = row(400);
  const brk = S.ease('23.36s', 12);
  const chip = (k: string, t: string, y: number, out?: string) => {
    if (!S.on(k)) return null;
    const p = S.sp(k);
    const o = out ? 1 - S.lin(out, 12) : 1;
    return <div style={{position: 'absolute', left: PX + PW + 40, top: y, opacity: Math.min(1, p * 1.5) * o, transform: `translateX(${(1 - p) * 30}px)`}}>
      <span style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: MAG, background: rgba(MAG, 0.12), border: `2px solid ${rgba(MAG, 0.7)}`, borderRadius: 999, padding: '4px 18px'}}>{t}</span>
    </div>;
  };
  return (
    <>
      <H at={0}>Three Charon flags</H>
      {S.on('0.88s') ? (
        <Paper x={PX} y={PY} w={PW} h={520} o={Math.min(1, S.sp('0.88s') * 1.5)}>
          {/* item 1, struck and lifted off */}
          {lift < 1 || liftOut < 1 ? (
            <div style={{position: 'absolute', left: LX, top: 40, transform: `translate(${lift * 1060}px, ${lift * 70}px) scale(${1 - 0.3 * lift}) rotate(${lift * 2}deg)`, transformOrigin: '0 0', opacity: 1 - liftOut}}>
              <CodeLine t={IT1} s={s} lang="rust" abs={false} />
              {strike > 0 ? <div style={{position: 'absolute', left: -6, top: s * 0.7, width: (IT1.length * cw + 12) * strike, height: 4, background: C.red}} /> : null}
              {S.on('5.84s') ? <div style={{fontFamily: monoStack(MONO), fontSize: 36, fontWeight: 600, color: C.dim, opacity: S.lin('5.84s', 10), marginTop: 8}}>core::fmt::Debug::fmt</div> : null}
            </div>
          ) : null}
          {/* item 2: read_config, its body below */}
          <div style={{position: 'absolute', left: LX - 8, top: row(116), width: SIG.length * cw + 16, height: s * 1.4 + 4, borderRadius: 8, background: rgba(C.gold, 0.14 * lightSig), border: `2.5px solid ${rgba(C.gold, 0.9 * lightSig)}`}} />
          <CodeLine x={LX} y={row(118)} t={SIG} s={s} lang="rust" />
          <div style={{position: 'absolute', left: LX + 40, top: row(BODY_Y), width: 600, height: BODY_H}}>
            {/* the closed blinds, under the body: they show as the body is hidden */}
            <div style={{position: 'absolute', inset: 0, borderRadius: 8, opacity: closed ? 1 : bOn ? 1 - bp : 0,
              background: `repeating-linear-gradient(180deg, ${C.panel2} 0px, ${C.panel2} 13px, ${rgba(C.slate, 0.5)} 13px, ${rgba(C.slate, 0.5)} 16px)`, border: `2px solid ${rgba(C.slate, 0.5)}`}} />
            {!closed ? (
              <Fx x={0} y={0} w={600} h={BODY_H} effects={bOn ? [venetianBlinds({progress: clamp01(bp), direction: 'horizontal', slats: 8})] : []}>
                <div style={{position: 'absolute', inset: 0, background: C.panel, borderRadius: 8}}>
                  {[0.85, 0.6, 0.75].map((w, i) => <div key={i} style={{position: 'absolute', left: 14, top: 20 + i * 36, width: 560 * w, height: 14, borderRadius: 7, background: rgba(C.slate, 0.45)}} />)}
                </div>
              </Fx>
            ) : null}
          </div>
          <CodeLine x={LX} y={row(BODY_Y + BODY_H + 4)} t="}" s={s} lang="rust" />
          {/* item 3 */}
          {both > 0 ? <>
            <TokBox x={LX + ca * cw} y={it3y} w={10 * cw} h={s * 1.4} c={C.teal} p={both} />
            <TokBox x={LX + cp * cw} y={it3y} w={15 * cw} h={s * 1.4} c={C.teal} p={both} />
          </> : null}
          <CodeLine x={LX} y={it3y} t={IT3} s={s} lang="rust" />
          <div style={{position: 'absolute', left: LX + cp * cw - 4, top: it3y, width: 15 * cw + 8, height: s * 1.4, background: C.panel, opacity: 0.55 * (1 - both)}} />
          {brk > 0 ? <svg width={PW} height={80} style={{position: 'absolute', left: 0, top: it3y + s * 1.4, overflow: 'visible'}}>
            <path d={`M${LX + ca * cw},4 L${LX + ca * cw},16 L${LX + (cp + 15) * cw},16 L${LX + (cp + 15) * cw},4`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray={`${(cp + 15 - ca) * cw * 1.1 * brk} 2000`} />
          </svg> : null}
          <CodeLine x={LX} y={row(476)} t={IT4} s={s} lang="rust" />
        </Paper>
      ) : null}
      <Illus x={PX + PW - 190} y={PY - 46} t="for example" at="0.88s" d={6} />
      {/* margin chips */}
      {chip('s1', '--exclude', PY + 36, '7.40s')}
      {chip('s2', '--opaque', PY + 36)}
      {chip('s3', '--translate-all-methods', PY + it3y - 6)}
      {/* a caller still reaches the signature */}
      {S.on('14.00s') ? (
        <div style={{position: 'absolute', left: PX + PW + 40, top: PY + 120, opacity: S.lin('14.00s', 10)}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 6}}>a caller</div>
          <span style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.text, background: P.panel, border: `2px solid ${rgba(C.orange, 0.6)}`, borderRadius: 10, padding: '4px 14px'}}>read_config(…)</span>
        </div>
      ) : null}
      <Svg><Arrow x1={PX + PW + 32} y1={PY + 180} x2={PX + LX + SIG.length * cw + 14} y2={PY + 118 + dy + 21} at="14.00s" d={4} color={C.orange} w={4} bend={40} /></Svg>
      {/* you describe what it does */}
      {S.on('15.76s') ? (() => {
        const p = S.sp('15.76s');
        return <div style={{position: 'absolute', left: PX + LX + 680, top: PY + row(BODY_Y) + 14, width: 250, height: 120, opacity: Math.min(1, p * 1.5), transform: `rotate(${(1 - p) * 6}deg)`, boxSizing: 'border-box', borderRadius: 10, background: rgba(C.gold, 0.12), border: `2.5px solid ${C.gold}`, padding: '14px 18px', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold, lineHeight: 1.25}}>you describe what it does</div>;
      })() : null}
      <Illus x={PX} y={PY + 540} t="illustration" at="0.88s" d={6} />
    </>
  );
};
void lerp;
