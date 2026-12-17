// Part 1: the + operator, + or format!, and the close.
import React from 'react';
import {shine} from '@remotion/effects/shine';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL, Ring, Num} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom} from '../rustkit';
import {Fx, Lab, Illus, Tick, Question, useGapDim, useAfterGap} from '../motifs';
import {monoStack} from '../palette';
import {Tray, trayGeom, Seedling, WateringCan} from '../tray';
import {CODE, OUT, ERR, PUNCT, CAP} from '../values';

const mono = (c: string, t: React.ReactNode) => <span style={{fontFamily: monoStack(MONO), color: c}}>{t}</span>;

// ------------------------------------------------------------------ S0602 The + operator (pause)
export const S0602: React.FC = () => {
  const S = useS();
  const dim = useGapDim();
  const after = useAfterGap();
  const X = 100, Y = 240, s = 24;
  const cg = rustGeom(X, Y, s);
  // the signature, with its two slots
  const SX = 100, SY = 440, ss = 36, sc = ss * 0.6;
  const sig = 'fn add(self, s: &str) -> String';
  const selfX = SX + 32 + 7 * sc, selfW = 4 * sc;
  const strX = SX + 32 + 13 * sc, strW = 7 * sc;
  const slotY = SY + 22;
  // s1's tray: "Hello, " then "world!" appended to the same buffer
  const h = 'Hello, ', w = 'world!';
  const app = (k: number) => S.on('append') ? S.ease('append', 12, 8 + k * 5) : 0;
  const n = [...w].filter((_, k) => app(k) >= 1).length;
  const into = S.ease('self', 22);
  const ty = interpolate(into, [0, 1], [820, 630]);
  const g = trayGeom(SX, ty, h.length + n, 56, 76, 8);
  const gFull = trayGeom(SX, 630, h.length + w.length, 56, 76, 8);
  const moved = S.ease('self', 14, 18);
  const conv = S.ease('borrow', 40, 6);
  const isS3 = n === w.length;
  const errOut = S.on('append') ? 1 - S.lin('append', 10) : 1;
  return (<>
    <H at="plus" color={C.teal}>The + operator</H>
    <div style={{opacity: dim * (1 - 0.85 * after)}}>
      <RustCard x={X} y={Y} s={s} at="plus" code={CODE.s18} hl={[{line: 2, at: 'plus', d: 10, from: 9, to: 17, color: C.blue}]} />
      <TerminalCard x={1320} y={Y} s={24} at="plus" d={30} lines={OUT.s18} />
      {/* the signature */}
      {S.on('sig') ? <div style={{position: 'absolute', left: SX, top: SY, opacity: S.ease('sig', 12)}}>
        <RustCard x={0} y={0} s={ss} at="sig" code={sig} />
        <div style={{position: 'absolute', left: selfX - SX - 6, top: 16, width: selfW + 12, height: ss * 1.5 + 6, border: `3px dashed ${rgba(C.violet, 0.9)}`, borderRadius: 8}} />
        <div style={{position: 'absolute', left: strX - SX - 6, top: 16, width: strW + 12, height: ss * 1.5 + 6, border: `3px dashed ${rgba(C.teal, 0.9)}`, borderRadius: 8}} />
      </div> : null}
      {S.on('sig') ? <Illus x={SX + 32 + sig.length * sc + 120} y={SY + 34} t="its shape" o={S.ease('sig', 10, 10)} /> : null}
      {/* s1's tray, moving up under the self slot; its name fades to an outline */}
      <Tray g={g} vals={[...h, ...[...w].map((c, k) => app(k) >= 1 ? c : null)].slice(0, h.length + n)} s={34} valColor="#e8d48a" o={S.ease('plus', 12, 6)} />
      <div style={{position: 'absolute', left: SX, top: ty - 52, fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: isS3 ? C.teal : moved > 0 ? 'transparent' : C.teal, WebkitTextStroke: !isS3 && moved > 0 ? `1.5px ${rgba(C.teal, 0.9)}` : undefined, opacity: S.ease('plus', 12, 6)}}>
        {isS3 ? 's3' : 's1'}{!isS3 && moved > 0 ? <span style={{WebkitTextStroke: '0', color: C.dim, fontFamily: FONT, fontSize: 26, marginLeft: 16, opacity: moved}}>moved into add</span> : null}
      </div>
      {S.on('self') ? <Svg><Arrow x1={selfX + selfW / 2} y1={SY + ss * 1.5 + 48} x2={selfX + selfW / 2} y2={ty - 58} at="self" d={14} color={C.violet} w={4} /></Svg> : null}
      {[...w].map((c, k) => {
        const p = app(k);
        if (p <= 0 || p >= 1) return null;
        return <div key={k} style={{position: 'absolute', left: interpolate(p, [0, 1], [cg.colX(23 + k) - 18, gFull.cellX(h.length + k)]), top: interpolate(p, [0, 1], [cg.lineTop(1), gFull.cellTop + 14]) - Math.sin(p * Math.PI) * 60, width: 56, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: '#e8d48a'}}>{c}</div>;
      })}
      {S.on('append') ? <Lab x={g.x + g.W + 20} y={ty + 22} s={24} c={C.dim} o={S.ease('append', 10, 50)}>the same buffer</Lab> : null}
      {/* &s2 through the converter, into the s: &str slot */}
      {S.on('borrow') ? <>
        <div style={{position: 'absolute', left: 1100, top: SY + 120, padding: '10px 18px', borderRadius: 12, border: `2.5px solid ${rgba(C.slate, 0.8)}`, background: rgba(C.slate, 0.12), fontFamily: monoStack(MONO), fontSize: 28, color: C.text, opacity: S.ease('borrow', 10) * errOut}}>{'&String → &str'}</div>
        {conv < 1 ? <div style={{position: 'absolute', left: interpolate(conv, [0, 0.5, 1], [1500, 1180, strX]), top: interpolate(conv, [0, 0.5, 1], [SY + 30, SY + 124, SY + 104]), fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.teal, padding: '6px 14px', borderRadius: 10, background: rgba(C.teal, 0.14), border: `2px solid ${rgba(C.teal, 0.8)}`}}>{conv < 0.5 ? '&s2: &String' : '&s2: &str'}</div>
          : <div style={{position: 'absolute', left: strX, top: SY + 104, fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.teal, padding: '6px 14px', borderRadius: 10, background: rgba(C.teal, 0.14), border: `2px solid ${rgba(C.teal, 0.8)}`}}>&amp;s2</div>}
      </> : null}
      <CompilerMessage x={1000} y={640} s={22} at="e0308" text={ERR.s18c} style={{opacity: errOut}} />
    </div>
    <Question at="q">After {mono(C.text, 'let s3 = s1 + &s2;')} can you still use {mono(C.teal, 's1')}? And {mono(C.teal, 's2')}?</Question>
    <Ring x={1700} y={850} />
    <CompilerMessage x={X} y={420} s={21} at="ans" text={ERR.s18b} />
    {S.on('s2') ? <Lab x={cg.colX(33) + 60} y={cg.lineTop(1)} s={26} c={C.green}>s2: only borrowed, still fine</Lab> : null}
    <Tick x={cg.colX(33) + 10} y={cg.lineTop(1) - 2} at="s2" s={36} />
  </>);
};

// ------------------------------------------------------------------ S0603 Many pieces: + or format!
export const S0603: React.FC = () => {
  const S = useS();
  const X = 110, Y = 300, s = 44;
  const cg = rustGeom(X, Y, s);
  const line = CODE.s19;
  const cols = [...line].map((c, i) => (c === '+' || c === '"' || c === '&') && i > 7 ? i : -1).filter(i => i >= 0);
  const FX = 90, FY = 500, FW = 1120, FH = 150;
  const sh = S.lin('format', 34, 10);
  return (<>
    <H at="plus" color={C.teal}>Many pieces: + or format!</H>
    <RustCard x={X} y={Y} s={s} at="plus" type="plus" typeDur={50} code={line}>
      {S.on('full') ? cols.map((c, k) => {
        const on = S.f >= S.at('full', k * 3);
        const flick = 0.55 + 0.45 * Math.abs(Math.sin((S.f - S.at('full')) / 4 + k));
        return on ? <div key={k} style={{position: 'absolute', left: cg.colX(c) - X - 2, top: cg.lineTop(0) - Y + 4, width: s * 0.6 + 4, height: s * 1.5 - 8, borderRadius: 6, background: rgba(C.orange, 0.35 * flick), border: `2px solid ${rgba(C.orange, flick)}`}} /> : null;
      }) : null}
    </RustCard>
    {S.on('full') ? <div style={{position: 'absolute', left: 1300, top: 300, textAlign: 'center', width: 400, opacity: S.ease('full', 12)}}>
      <div style={{fontFamily: MONO, fontSize: 110, fontWeight: 700, color: C.orange, lineHeight: 1}}><Num at="full" to={PUNCT} dp={0} dur={cols.length * 3} /></div>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 8}}>{mono(C.orange, '+')}, {mono(C.orange, '"')} and {mono(C.orange, '&')}</div>
    </div> : null}
    {/* shine (its only use): once across the readable format! line */}
    {S.on('format') ? <Fx x={FX} y={FY} w={FW} h={FH} effects={sh > 0 && sh < 1 ? [shine({progress: sh, angle: 20, coreIntensity: 0.4, haloIntensity: 0.25, coreSigma: 50, haloSigma: 160})] : []}>
      <RustCard x={20} y={20} s={s} at="format" code={CODE.s20} border={C.green} />
    </Fx> : null}
    {S.on('like') ? <Lab x={1240} y={FY + 40} s={30} c={C.text} o={S.ease('like', 12)}>like {mono(C.blue, 'println!')},<br />but returns a {mono(C.teal, 'String')}</Lab> : null}
    <TerminalCard x={X} y={720} at="full" d={20} lines={OUT.s19} />
    <TerminalCard x={640} y={720} at="still" lines={OUT.s20} />
    {S.on('still') ? <Illus x={640} y={682} t="for example" o={S.ease('still', 10, 20)} /> : null}
    {S.on('still') ? ['s1', 's2', 's3'].map((n, k) => (
      <div key={n} style={{position: 'absolute', left: 1240 + k * 170, top: 740, display: 'flex', alignItems: 'center', gap: 10, opacity: S.ease('still', 10, 14 + k * 8)}}>
        <span style={{fontFamily: monoStack(MONO), fontSize: 38, fontWeight: 700, color: C.teal}}>{n}</span>
        <span style={{fontFamily: FONT, fontSize: 40, fontWeight: 900, color: C.green}}>✓</span>
      </div>
    )) : null}
  </>);
};

// ------------------------------------------------------------------ S0701 Close
export const S0701: React.FC = () => {
  const S = useS();
  // callback: the bigger tray from the borrowing scene, six filled cells with seedlings, four waiting
  const [, [l6, c6]] = CAP;
  const g = trayGeom(110, 330, c6, 90, 90, 10);
  const gs = trayGeom(1330, 330, 6, 72, 90, 8);
  const st = S.sp('string', 0, {damping: 16, stiffness: 110});
  const t = S.f - S.at('string', 40);
  const canIn = interpolate(t, [0, 20, 70, 90], [0, 1, 1, 0], CL);
  const tilt = interpolate(t, [18, 32, 56, 70], [0, -38, -38, 0], CL);
  const pour = interpolate(t, [30, 58], [0, 1], CL);
  const lines = [
    {k: 'vec', d: 0, t: <>A vector: a row of one type that can grow.</>},
    {k: 'read', d: 0, t: <>Read with {mono(C.gold, '[]')} when a bad index is a bug, {mono(C.blue, 'get')} when it may happen.</>},
    {k: 'hold', d: 0, t: <>Hold no reference into it while it grows.</>},
    {k: 'string', d: 0, t: <>A {mono(C.teal, 'String')}: a vector of bytes that grows the same way.</>},
  ];
  return (<>
    <Tray g={g} vals={Array.from({length: c6}, (_, i) => i < l6 ? String(i + 1) : null)} meta={`len ${l6}, cap ${c6}`} s={36} o={S.ease('vec', 14)} />
    {Array.from({length: l6}, (_, i) => <Seedling key={i} x={g.cellCx(i)} y={g.cellTop + 6} p={S.ease('vec', 30, 10 + i * 6)} size={58} sway={2 * Math.sin(S.f / 18 + i)} />)}
    <Illus x={g.x} y={g.y + g.H + 16} o={S.ease('vec', 10, 40)} />
    {S.on('string') ? <div style={{opacity: Math.min(1, st * 1.5), transform: `translateX(${(1 - st) * 300}px)`}}>
      <Tray g={gs} vals={OUT.s15[0].split('')} s={40} valColor="#e8d48a" label="String" />
    </div> : null}
    {canIn > 0 ? <WateringCan x={interpolate(canIn, [0, 1], [1950, 1180])} y={70} tilt={tilt} pour={pour} o={canIn} size={0.9} /> : null}
    {lines.map((l, i) => S.on(l.k, l.d) ? <Lab key={i} x={110} y={560 + i * 58} s={36} c={C.text} wt={600} o={S.ease(l.k, 14, l.d)}>{l.t}</Lab> : null)}
    {S.on('end') ? <div style={{position: 'absolute', left: 110, right: 110, top: 830, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: C.green, lineHeight: 1.3, opacity: S.ease('end', 18)}}>
      A vector grows, so hold no reference while it does; a {mono(C.teal, 'String')} is a vector of bytes that grows the same way.
    </div> : null}
  </>);
};
