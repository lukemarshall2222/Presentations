// Scenes for section 3: When reading fails (S3-1 … S3-5)
import React from 'react';
import {invert} from '@remotion/effects/invert';
import {contrast} from '@remotion/effects/contrast';
import {C, FONT, rgba, useS, In, H, Svg, Arrow, Ring, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, rustGeom, msgGeom, paintRust} from '../rustkit';
import {Fx, Illus} from '../fx';
import {R} from '../palette';
import {Lab, Tick, QCard, Strip, cellX, CELL, termRowY, useP, lerp, clamp01, MS} from '../motifs';

// ---------------------------------------------------------------- S3-1 Result: Ok or Err
export const F10: React.FC = () => {
  const {S, e} = useP();
  const g = rustGeom(110, 290, 48);
  const RX = 1000, RY = 306, RW = 270;
  const SX = 775, SY = 540, SW = 720, SH = 400;
  // the sign's turn: edge-on, then the Ok face, then over to the Err face
  let th = Math.PI / 2 - 0.06;
  if (S.on('15.60s')) th = lerp(Math.PI / 2, 0, e('15.60s', 14));
  if (S.on('22.32s')) th = lerp(0, Math.PI, e('22.32s', 18));
  const sx = Math.max(0.04, Math.abs(Math.cos(th)));
  const errFace = th > Math.PI / 2 && S.on('22.32s');
  const hang = S.on('14.56s') ? S.sp('14.56s', 0, {damping: 10}) : 0;
  const faceC = errFace ? C.red : C.green;
  return (
    <>
      <H at="0.40s" color={C.teal}>Result: Ok or Err</H>
      <RustCard x={110} y={290} s={48} at="2.48s" code=".read_line(&mut guess)" />
      {S.on('2.48s') ? <Svg><Arrow x1={g.colX(22) + 30} y1={g.lineY(0)} x2={RX - 14} y2={g.lineY(0)} at="2.48s" d={6} color={C.teal} w={5} /></Svg> : null}
      <In at="4.72s" x={RX} y={RY} w={RW} h={90} from="pop">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${C.teal}`, background: rgba(C.teal, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 54, fontWeight: 700, color: C.teal}}>Result</div>
      </In>
      {/* the two-faced sign */}
      {S.on('14.56s') ? <div style={{position: 'absolute', left: 0, top: (hang - 1) * 60, opacity: Math.min(1, hang * 2)}}>
        {[RX + 40, RX + RW - 40].map((x, i) => <div key={i} style={{position: 'absolute', left: x - 2, top: RY + 90, width: 4, height: SY - RY - 90 + 10, background: C.slate}} />)}
        {[RX + 40, RX + RW - 40].map((x, i) => <div key={i} style={{position: 'absolute', left: x - 11, top: SY - 6, width: 22, height: 22, borderRadius: 11, border: `4px solid ${C.slate}`, boxSizing: 'border-box'}} />)}
        <div style={{position: 'absolute', left: SX, top: SY + 8, width: SW, height: SH, transform: `scaleX(${sx})`, borderRadius: 18, background: '#262b35', border: `5px solid ${S.on('15.60s') ? faceC : C.slate}`, boxSizing: 'border-box', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '0 34px'}}>
          {S.on('15.60s') ? (errFace ? <>
            <div style={{fontFamily: MS, fontSize: 88, fontWeight: 700}}><><span style={{color: C.red}}>Err</span><span style={{color: R.punct}}>(</span><span style={{color: C.text}}>e</span><span style={{color: R.punct}}>)</span></></div>
            <div style={{fontFamily: FONT, fontSize: 42, fontWeight: 800, color: C.red}}>it failed</div>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, textAlign: 'center', opacity: e('28.52s', 12), minHeight: 80}}>carries why: for read_line, an error from the operating system</div>
          </> : <>
            <div style={{fontFamily: MS, fontSize: 88, fontWeight: 700}}><span style={{color: C.green}}>Ok</span><span style={{color: R.punct}}>(</span><span style={{color: C.gold}}>2</span><span style={{color: R.punct}}>)</span></div>
            <div style={{fontFamily: FONT, fontSize: 42, fontWeight: 800, color: C.green}}>it worked</div>
            <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.text, textAlign: 'center', opacity: e('21.04s', 12), minHeight: 80}}>carries the value: here, the number of bytes read</div>
          </>) : null}
        </div>
        <Illus x={SX + SW + 30} y={SY + SH - 20} />
      </div> : null}
      <In at="6.96s" x={110} y={560} w={600} from="up">
        <div style={{padding: '24px 34px', borderRadius: 16, background: rgba(C.teal, 0.12), border: `3px solid ${rgba(C.teal, 0.7)}`, fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.text, lineHeight: 1.3}}>
          <span style={{color: C.teal}}>an enum:</span> a value that is exactly one of a fixed set of variants
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 expect
const PILL: React.FC<{children: React.ReactNode; c: string}> = ({children, c}) => (
  <div style={{padding: '8px 24px', borderRadius: 999, background: rgba(c, 0.16), border: `3px solid ${c}`, fontFamily: MS, fontSize: 40, fontWeight: 700, whiteSpace: 'pre'}}>{children}</div>
);
export const F11: React.FC = () => {
  const {S, e} = useP();
  const g = rustGeom(110, 250, 30);
  const s1 = e('20.48s', 14);
  const merge = e('23.60s', 18);
  const GX = 900, GY = 470, GW = 170, GH = 400;
  const okIn = e('6.08s', 18), okOut = e('7.68s', 20);
  const errIn = e('10.00s', 30);
  const w0 = S.at('11.28s'), w1 = S.at('11.90s');
  const inv = S.f >= w0 && S.f < w1;
  const OKY = 540, ERY = 740;
  const body = (
    <>
      <H at="0.40s" color={C.blue}>expect</H>
      <div style={{opacity: 1 - merge}}>
        <RustCard x={110} y={250} s={30} at="3.28s" code={'io::stdin()\n    .read_line(&mut guess)\n    .expect("Failed to read line");'}
          hl={S.on('20.48s') ? [0, 1, 2].map(i => ({line: i, at: '20.48s', color: C.gold})) : []}>
          {S.on('3.28s') ? <div style={{position: 'absolute', left: 32 + 4 * g.cw, top: 22 + 3 * g.lh - 6, width: 7 * g.cw * e('3.28s', 12, 6), height: 5, borderRadius: 3, background: C.gold}} /> : null}
        </RustCard>
      </div>
      {/* the gate */}
      <div style={{position: 'absolute', inset: 0, opacity: (1 - s1) * e('3.28s', 14)}}>
        <div style={{position: 'absolute', left: GX, top: GY, width: 26, height: GH, borderRadius: 6, background: C.blue}} />
        <div style={{position: 'absolute', left: GX + GW - 26, top: GY, width: 26, height: GH, borderRadius: 6, background: C.blue}} />
        <div style={{position: 'absolute', left: GX - 20, top: GY - 50, width: GW + 40, height: 60, borderRadius: 10, background: rgba(C.blue, 0.2), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 34, fontWeight: 700, color: C.blue}}>expect</div>
        <Illus x={GX - 20} y={GY + GH + 14} />
        {/* Ok: in, and out as a bare value */}
        {S.on('6.08s') ? <div style={{position: 'absolute', left: lerp(240, GX - 230, okIn), top: OKY, opacity: okIn * (1 - 0.7 * okOut)}}>
          <PILL c={C.green}><span style={{color: C.green}}>Ok</span><span style={{color: R.punct}}>(</span><span style={{color: C.gold, opacity: 1 - okOut}}>2</span><span style={{color: R.punct}}>)</span></PILL>
        </div> : null}
        {S.on('7.68s') ? <>
          <div style={{position: 'absolute', left: lerp(GX - 140, GX + GW + 120, okOut), top: OKY + 4, fontFamily: MS, fontSize: 56, fontWeight: 700, color: C.gold}}>2</div>
          <Lab x={GX + GW + 200} y={OKY + 14} s={32} c={C.green} o={e('7.68s', 12, 14)}>you get the value</Lab>
        </> : null}
        {/* Err: in, and the program stops */}
        {S.on('10.00s') ? <div style={{position: 'absolute', left: lerp(240, GX - 250, errIn), top: ERY, opacity: Math.min(1, errIn * 3)}}>
          <PILL c={C.red}><><span style={{color: C.red}}>Err</span><span style={{color: R.punct}}>(</span><span style={{color: C.text}}>e</span><span style={{color: R.punct}}>)</span></></PILL>
        </div> : null}
        {S.on('12.56s') ? <div style={{position: 'absolute', left: GX + GW + 40, top: ERY + 8, opacity: e('12.56s', 10), display: 'flex', alignItems: 'baseline', gap: 16}}>
          <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.red}}>the program stops:</span>
          <span style={{fontFamily: MS, fontSize: 30, color: C.red}}>Failed to read line: …</span>
        </div> : null}
        {S.on('12.56s') ? <div style={{position: 'absolute', left: GX + GW + 40, top: ERY + 60, width: 700 * e('12.56s', 14), height: 4, background: C.red, borderRadius: 2}} /> : null}
        <Lab x={GX + GW + 40} y={ERY + 100} s={30} c={C.dim} o={e('15.68s', 12)}>crude, but honest</Lab>
      </div>
      {/* s1: one statement */}
      <RustCard x={110} y={420} s={26} at="23.60s" code={'io::stdin().read_line(&mut guess).expect("Failed to read line");'} />
      {S.on('26.56s') ? (() => {
        const gg = rustGeom(110, 420, 26);
        return <>
          {[11, 33].map((c, i) => <div key={i} style={{position: 'absolute', left: gg.colX(c) + gg.cw / 2 - 3, top: gg.lineTop(0) + gg.lh + 22, width: 6, height: 34 * e('26.56s', 8, i * 4), background: C.gold, borderRadius: 3}} />)}
          {[11, 33].map((c, i) => <div key={i} style={{position: 'absolute', left: gg.colX(c) + gg.cw / 2 - 12, top: gg.lineTop(0) + gg.lh + 10, width: 0, height: 0, borderLeft: '12px solid transparent', borderRight: '12px solid transparent', borderBottom: `14px solid ${C.gold}`, opacity: e('26.56s', 8, i * 4)}} />)}
          <Lab x={110} y={gg.lineTop(0) + gg.lh + 76} s={34} c={C.gold} o={e('26.56s', 12, 6)}>one statement, split at each dot to read it</Lab>
        </>;
      })() : null}
    </>
  );
  if (inv) {
    return (
      <Fx x={0} y={0} w={1920} h={1080} effects={[invert({amount: 1})]}>
        <div style={{position: 'absolute', inset: 0, background: C.bg}} />
        {body}
      </Fx>
    );
  }
  return body;
};

// ---------------------------------------------------------------- S3-3 Leave it off, and Rust warns
const WARN = `warning: unused \`Result\` that must be used
  --> src/main.rs:10:5
   |
10 |     io::stdin().read_line(&mut guess);
   |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
   = note: this \`Result\` may be an \`Err\` variant, which should be handled
help: use \`let _ = ...\` to ignore the resulting value`;
const Parcel: React.FC<{lid: number; cloth: number}> = ({lid, cloth}) => (
  <div style={{position: 'relative', width: 170, height: 120}}>
    <div style={{position: 'absolute', left: 0, top: 20, width: 170, height: 100, borderRadius: 10, background: '#2c5a54', border: `4px solid ${C.teal}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 28, fontWeight: 700, color: C.teal}}>Result</div>
    <div style={{position: 'absolute', left: 81, top: 20, width: 8, height: 100, background: rgba(C.teal, 0.5)}} />
    <div style={{position: 'absolute', left: -8, top: 6, width: 186, height: 22, borderRadius: 6, background: '#367068', border: `4px solid ${C.teal}`, transformOrigin: '0% 100%', transform: `rotate(${-lid * 40}deg)`}} />
    {cloth > 0 ? <div style={{position: 'absolute', left: -26, top: -20 - (1 - cloth) * 80, width: 222, height: 160, borderRadius: '50% 50% 14px 14px / 40% 40% 14px 14px', background: '#59606e', border: `3px solid #7a8190`, opacity: Math.min(1, cloth * 1.5)}} /> : null}
  </div>
);
export const F12: React.FC = () => {
  const {S, e} = useP();
  const g = rustGeom(110, 250, 30);
  const MX = 110, MY = 440, ms = 24;
  const mg = msgGeom(MX, MY, ms);
  const drop = e('2.88s', 22);
  const PX = lerp(g.colX(34), 1420, drop), PY = lerp(g.lineTop(0) - 20, 260, drop) - Math.sin(Math.PI * drop) * 90;
  const caret = e('7.36s', 24);
  const clothOn = S.on('17.68s') ? e('17.68s', 14) * (1 - e('26.40s', 12)) : 0;
  const lid = e('26.40s', 16, 8);
  const s1 = e('17.52s', 14);
  return (
    <>
      <H at="0.40s" color={C.gold}>Leave it off, and Rust warns</H>
      <RustCard x={110} y={250} s={30} at="2.08s" code="io::stdin().read_line(&mut guess);" />
      {S.on('2.88s') ? <div style={{position: 'absolute', left: PX, top: PY, opacity: e('2.88s', 6), transform: `scale(${lerp(0.4, 1, drop)})`, transformOrigin: '0 0'}}><Parcel lid={lid} cloth={clothOn} /></div> : null}
      <Illus x={1420} y={400} at="3.60s" />
      <div style={{opacity: 1 - 0.45 * s1}}>
        <Lab x={MX} y={MY - 40} s={24} c={C.dim} o={e('6.20s', 10)}>cargo build · trimmed</Lab>
        <CompilerMessage x={MX} y={MY} s={ms} at="6.20s" stagger={2} text={WARN}>
          {S.on('6.20s') && caret < 1 ? <div style={{position: 'absolute', left: 32 + 9 * mg.cw + caret * 33 * mg.cw, top: 22 + 4 * mg.lh, width: (1 - caret) * 33 * mg.cw + 4, height: mg.lh, background: R.term}} /> : null}
          {S.on('11.04s') ? <div style={{position: 'absolute', left: 20, top: 22 + 5 * mg.lh, width: 74 * mg.cw + 24, height: mg.lh, borderRadius: 6, background: rgba(C.gold, 0.14 * e('11.04s', 10)), border: `2px solid ${rgba(C.gold, 0.8 * e('11.04s', 10))}`}} /> : null}
          {S.on('14.36s') ? <div style={{position: 'absolute', left: 20, top: 22 + 6 * mg.lh, width: 55 * mg.cw + 24, height: mg.lh, borderRadius: 6, background: rgba(C.blue, 0.16 * e('14.36s', 10)), border: `2px solid ${rgba(C.blue, 0.9 * e('14.36s', 10))}`}} /> : null}
        </CompilerMessage>
      </div>
      {/* s1: silence it, or handle it */}
      {S.on('17.68s') ? <div style={{position: 'absolute', left: 1300, top: 470, width: 520, opacity: e('17.68s', 12) * (1 - 0.55 * e('18.88s', 12)), padding: '20px 28px', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.08)}}>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.slate}}>silence it</div>
        <div style={{fontFamily: MS, fontSize: 32, marginTop: 8, whiteSpace: 'pre'}}>{paintRust('let _ = …')}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 10}}>
          <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 900, color: C.red}}>✗</span>
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.red}}>the error is ignored</span>
        </div>
      </div> : null}
      {S.on('22.24s') ? <div style={{position: 'absolute', left: 1300, top: 720, width: 520, opacity: e('22.24s', 12), padding: '20px 28px', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.green}`, background: rgba(C.green, 0.1)}}>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.green}}>handle it</div>
        <div style={{fontFamily: MS, fontSize: 32, marginTop: 8, whiteSpace: 'pre', minHeight: 48, opacity: e('26.40s', 10)}}>{paintRust('.expect("…")')}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 10, opacity: e('26.40s', 12, 10)}}>
          <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 900, color: C.green}}>✓</span>
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.green}}>for now: stop</span>
        </div>
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-4 Placeholders
export const F13: React.FC = () => {
  const {S, e} = useP();
  const g = rustGeom(110, 250, 36);
  const ex = rustGeom(110, 440, 28);
  // the chalk price board
  const BX = 980, BY = 440, BW = 840, BH = 190;
  const ROW = BY + 58;
  const SL1 = BX + 40 + 4 * 24, SL2 = BX + 40 + 4 * 24 + 90 + 13 * 24;
  const board = e('13.00s', 14);
  const five = e('22.72s', 20);
  const q = e('16.32s', 18);
  const twelve = e('24.40s', 10);
  const drop12 = e('25.92s', 16);
  const QX = 1560, QY = 670;
  return (
    <>
      <H at="0.40s" color={C.blue}>Placeholders</H>
      <RustCard x={110} y={250} s={36} at="1.28s" code={'println!("You guessed: {guess}");'}>
        {S.on('2.56s') ? <div style={{position: 'absolute', left: 32 + 7 * g.cw - 6, top: 22 + 2, width: g.cw + 12, height: g.lh - 4, borderRadius: 10, background: rgba(C.blue, 0.35 * e('2.56s', 10)), border: `3px solid ${rgba(C.blue, e('2.56s', 10))}`, boxShadow: `0 0 ${24 * e('2.56s', 10)}px ${rgba(C.blue, 0.9)}`}} /> : null}
        {S.on('7.52s') ? <div style={{position: 'absolute', left: 32 + 23 * g.cw - 8, top: 22 + 3, width: 7 * g.cw + 16, height: g.lh - 6, borderRadius: 26, border: `4px solid ${C.gold}`, opacity: e('7.52s', 10)}} /> : null}
      </RustCard>
      <Lab x={940} y={262} s={32} c={C.blue} o={e('2.56s', 12, 4)}>a macro, not a function</Lab>
      <Lab x={940} y={312} s={30} c={C.dim} o={e('9.60s', 12)}>a name inside {'{ }'} prints its value</Lab>
      {/* s1: the example */}
      <RustCard x={110} y={440} s={28} at="13.00s" code={'let x = 5;\nlet y = 10;\nprintln!("x = {x} and y + 2 = {}", y + 2);'} />
      {S.on('20.48s') ? <div style={{position: 'absolute', left: ex.colX(13), top: ex.lineTop(1) - 4, fontFamily: MS, fontSize: 40, fontWeight: 700, color: C.gold, opacity: e('20.48s', 8), background: rgba(C.gold, 0.12), borderRadius: 8, padding: '0 8px'}}>10</div> : null}
      {S.on('13.00s') ? <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: BH, opacity: board, transform: `translateY(${(1 - board) * 30}px)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#25342d', border: '10px solid #8a5a3a', boxSizing: 'border-box', boxShadow: '0 16px 36px rgba(0,0,0,0.45)'}} />
        <div style={{position: 'absolute', left: 40, top: 50, fontFamily: MS, fontSize: 40, color: '#e8eee8', whiteSpace: 'pre', lineHeight: '64px'}}>
          {'x = '}<span style={{display: 'inline-block', width: 90}} />{' and y + 2 = '}<span style={{display: 'inline-block', width: 110}} />
        </div>
        <div style={{position: 'absolute', left: SL1 - BX, top: 50, width: 90, height: 64, borderRadius: 10, border: `3px solid ${rgba('#e8eee8', 0.7)}`, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', left: SL1 - BX, top: 120, width: 90, textAlign: 'center', fontFamily: MS, fontSize: 26, color: C.gold}}>x</div>
        <div style={{position: 'absolute', left: SL2 - BX, top: 50, width: 110, height: 64, borderRadius: 10, border: `3px ${S.on('15.20s') ? 'dashed' : 'solid'} ${S.on('15.20s') ? C.gold : rgba('#e8eee8', 0.7)}`, boxSizing: 'border-box'}} />
        <div style={{position: 'absolute', top: 120, left: SL2 - BX - 25, width: 160, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, opacity: e('15.20s', 10)}}>next in line</div>
      </div> : null}
      <Illus x={BX + BW - 170} y={BY - 40} at="13.00s" />
      {S.on('19.52s') ? <div style={{position: 'absolute', left: lerp(ex.colX(12), SL1 + 22, five), top: lerp(ex.lineTop(0) - 4, ROW - 2, five), fontFamily: MS, fontSize: 40, fontWeight: 700, color: C.gold, opacity: e('19.52s', 8), background: five < 1 ? rgba(C.gold, 0.12) : 'transparent', borderRadius: 8, padding: '0 8px'}}>5</div> : null}
      {/* y + 2 lifts off the line and queues */}
      {S.on('16.32s') ? <div style={{position: 'absolute', left: lerp(drop12 > 0 ? QX : ex.colX(36), drop12 > 0 ? SL2 + 8 : QX, drop12 > 0 ? drop12 : q), top: lerp(drop12 > 0 ? QY : ex.lineTop(2), drop12 > 0 ? ROW - 4 : QY, drop12 > 0 ? drop12 : q), padding: '2px 14px', borderRadius: 10, background: twelve > 0.5 ? rgba(C.gold, 0.12) : rgba(C.blue, 0.12), border: `3px solid ${twelve > 0.5 ? C.gold : C.blue}`, fontFamily: MS, fontSize: 36, fontWeight: 700, color: twelve > 0.5 ? C.gold : C.text, whiteSpace: 'pre'}}>
        {twelve > 0.5 ? '12' : 'y + 2'}
      </div> : null}
      <Lab x={QX - 10} y={QY + 70} s={24} c={C.dim} o={q * (1 - drop12)}>queued</Lab>
      <TerminalCard x={980} y={780} s={30} at="21.76s" title="output" cmd="" w={600} lines={[{t: 'x = 5 and y + 2 = 12', at: '25.92s', d: 14}]} />
    </>
  );
};

// ---------------------------------------------------------------- S3-5 Your turn: where does the blank line come from?
export const F14: React.FC = () => {
  const {S, e} = useP();
  const TX = 110, TY = 250, ts = 32;
  const SX = 860, SY = 580;
  const w0 = S.at('14.99s'), w1 = S.at('16.19s');
  const inWin = S.f >= w0 && S.f <= w1;
  const after = S.f > w1;
  const NLX = SX + cellX('guess', 1), NLY = SY + 4;
  const k = interpolate(S.f, [w0 + 10, w1], [1, 8], CL);
  const reveal = interpolate(S.f, [w0, w0 + 12], [0.22, 1], CL);
  const faint = (
    <div style={{position: 'absolute', left: 0, top: 0, width: CELL - 8, height: CELL - 8, borderRadius: 10, background: 'rgb(120,120,124)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 30, fontWeight: 700, color: 'rgb(150,112,118)'}}>\n</div>
  );
  const second = e('16.87s', 14);
  const nlCell2X = SX + cellX('guess', 2);
  const tRow = (r: number) => TY + termRowY(r, ts);
  return (
    <>
      <Ring x={1760} y={190} />
      <H at="0.10s" color={C.gold}>Your turn</H>
      <TerminalCard x={TX} y={TY} s={ts} at="0.10s" cmd="cargo run" w={640} lines={[
        {t: 'Guess the number!', at: '0.10s', d: 16},
        {t: 'Please input your guess.', at: '0.10s', d: 20},
        {t: '6', at: '1.36s', c: C.gold},
        {t: 'You guessed: 6', at: '2.48s'},
        {t: '', at: '4.64s'},
        {t: '$', at: '4.64s', d: 8, c: C.dim},
      ]}>
        {S.on('4.64s') ? <div style={{position: 'absolute', left: 14, right: 14, top: termRowY(5, ts) - ts * 0.75, height: ts * 1.5, borderRadius: 6, background: rgba(C.gold, 0.2 * e('4.64s', 10)), border: `2px solid ${rgba(C.gold, 0.7 * e('4.64s', 10))}`}} /> : null}
        {S.on('4.64s') ? <div style={{position: 'absolute', left: 290, top: termRowY(5, ts) - 24, fontFamily: FONT, fontSize: 40, fontWeight: 900, color: C.gold, opacity: e('4.64s', 10, 4)}}>?</div> : null}
      </TerminalCard>
      <QCard x={820} y={270} w={760} at="5.84s">
        <div style={{padding: '30px 36px', fontFamily: FONT, fontSize: 46, fontWeight: 800, color: C.text, lineHeight: 1.2}}>Where does the blank line come from?</div>
      </QCard>
      {/* s1: the string, and its hard-to-see newline */}
      {S.on('11.55s') ? <Strip x={SX} y={SY} name="guess" style={{opacity: e('11.55s', 12)}} cells={[{t: '6'}, {t: '', hidden: true}, ...(S.on('16.87s') ? [{t: '\\n', nl: true, o: second, dy: (1 - second) * -60}] : [])]} /> : null}
      {S.on('11.55s') && !after ? (
        inWin ? <Fx x={NLX} y={NLY} w={CELL - 8} h={CELL - 8} effects={[contrast({amount: Math.max(0, Math.min(256, k))})]} style={{opacity: reveal}}>{faint}</Fx>
          : <div style={{position: 'absolute', left: NLX, top: NLY, opacity: 0.22 * e('11.55s', 12)}}>{faint}</div>
      ) : null}
      {after ? <div style={{position: 'absolute', left: NLX, top: NLY, width: CELL - 8, height: CELL - 8, boxSizing: 'border-box', borderRadius: 10, background: rgba(C.red, 0.18), border: `3px solid ${S.on('25.15s') ? C.amber : rgba(C.red, 0.85)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MS, fontSize: 30, fontWeight: 700, color: '#ff8f8f'}}>\n</div> : null}
      <Lab x={nlCell2X - 40} y={SY - 44} s={26} c={'#ff8f8f'} o={e('16.87s', 12, 8)}>println! adds its own</Lab>
      {S.on('19.42s') ? <Svg>
        <Arrow x1={NLX + 10} y1={NLY + 64} x2={TX + 32 + 14 * ts * 0.6 + 16} y2={tRow(4)} at="19.42s" color={'#ff8f8f'} w={3} bend={-150} dur={16} />
        <Arrow x1={nlCell2X + 20} y1={NLY + 64} x2={TX + 340} y2={tRow(5)} at="19.42s" d={6} color={'#ff8f8f'} w={3} bend={-150} dur={16} />
      </Svg> : null}
      <Lab x={SX} y={SY + 200} s={38} c={C.text} o={e('19.42s', 12, 10)}>two newlines, one blank line</Lab>
      <Lab x={SX} y={SY + 270} s={32} c={C.amber} o={e('25.15s', 12)}>the first <span style={{fontFamily: MS}}>\n</span> has to go before this text can be a number</Lab>
    </>
  );
};
