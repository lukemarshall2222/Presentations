// Scenes for section 2: Contracts
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {gridlines} from '@remotion/effects/gridlines';
import {C, M, FONT, MONO, In, H, Svg, Arrow, rgba, useS, Ring} from '../kit';
import {CodeCard, ErrBlock, Results, Mark, Z3, Contract, paintRust} from '../verus';
import {Fx} from '../fx';
import {Hd, Ill, Lbl, IntLine, Ruler, mkScale, lerp, clamp01, op, LineGlow, lineTop, Question, Panel} from '../motifs';

// ---------------------------------------------------------------- F06 Tightening the range
const RX = 900, RW = 900, RMIN = -300, RMAX = 300;
const sx6 = mkScale(RX, RW, RMIN, RMAX);
const ROWS = ['x1', 'x2 = x1 + x1', 'x4 = x2 + x2', 'x4 + x4'];
export const F06: React.FC = () => {
  const S = useS();
  const b = lerp(64, 16, S.ease('20.9s', 30));
  const bound = Math.round(b);
  const drop = S.ease('18.7s', 22);
  const slide = S.ease('s3', 22);
  const cx = lerp(100, 760, slide);
  const rowAt = ['7.8s', '11.9s', '12.6s', '13.4s'];
  const rowsO = 1 - S.lin('s3', 10);
  return (
    <>
      <H color={C.violet}>Tightening the range</H>
      <CodeCard x={cx} y={250} w={640} s={30} gut lines={[
        {t: 'fn octuple(x1: i8) -> i8', m: 'e'},
        {t: '    requires', m: 's'},
        {t: `        -${bound} <= x1,`, m: 's'},
        {t: `        x1 < ${bound},`, m: 's'},
        {t: '{', m: 'e'}, {t: '    let x2 = x1 + x1;', m: 'e'}, {t: '    let x4 = x2 + x2;', m: 'e'}, {t: '    x4 + x4', m: 'e'}, {t: '}', m: 'e'},
      ]} hl={[{at: '2.1s', a: 2, b: 4, c: C.violet, until: '5.5s'}]} />
      {/* the slider knob: an illustration of editing the bound */}
      <In at="5.5s" out="s3" x={900} y={250} w={900}>
        <div style={{position: 'relative', height: 90}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.violet}}>bound</div>
          <div style={{position: 'absolute', left: 120, top: 18, width: 560, height: 8, borderRadius: 4, background: C.line}} />
          <div style={{position: 'absolute', left: 120 + ((b - 16) / 48) * 560 - 34, top: 0, width: 68, height: 44, borderRadius: 22, background: C.violet, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.bg, textAlign: 'center', lineHeight: '44px'}}>{bound}</div>
          <div style={{position: 'absolute', left: 106, top: 44, fontFamily: MONO, fontSize: 22, color: C.dim}}>16</div>
          <div style={{position: 'absolute', left: 664, top: 44, fontFamily: MONO, fontSize: 22, color: C.dim}}>64</div>
        </div>
      </In>
      <Ill x={1640} y={256} at="5.5s" out="s3" />
      {S.on('7.8s') && rowsO > 0 ? (
        <Svg style={{opacity: rowsO}}>
          {ROWS.map((r, k) => {
            if (!S.on(rowAt[k])) return null;
            const y = 470 + k * 140, p = S.ease(rowAt[k], 16);
            const m = 2 ** k, lo = -b * m, hi = (b - 1) * m;
            const L = Math.max(lo, RMIN), R = Math.min(hi, RMAX);
            const inL = Math.max(lo, -128), inR = Math.min(hi, 127);
            const over = lo < -128 || hi > 127;
            const dropped = S.on('18.7s');
            return (
              <g key={k} opacity={p}>
                <text x={RX - 20} y={y - 34} fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{r}</text>
                <IntLine x={RX} y={y} w={RW} min={RMIN} max={RMAX} ticks={k === 3 && S.on('28.2s') ? [-128, 120] : [-128, 127]} arrows={false} />
                <rect x={sx6(-128)} y={y - 20} width={sx6(127) - sx6(-128)} height={40} fill="none" stroke={rgba(C.blue, 0.35)} strokeWidth={2} strokeDasharray="6 6" />
                <rect x={sx6(inL)} y={y - 12} width={Math.max(0, (sx6(inR) - sx6(inL)) * p)} height={24} rx={6} fill={C.blue} />
                {over ? [[L, -128], [127, R]].filter(([a, c]) => c > a).map(([a, c], j) => (
                  <rect key={j} x={sx6(a)} y={y - 12 + (dropped ? drop * 90 : 0)} width={sx6(c) - sx6(a)} height={24} rx={6} fill={M.bad} opacity={(dropped ? 1 - drop : 1) * (0.7 + 0.3 * Math.sin(S.f / 3))} />
                )) : null}
                {k === 3 && S.on('28.2s') ? <line x1={sx6(120)} y1={y - 30} x2={sx6(120)} y2={y + 14} stroke={M.ok} strokeWidth={5} /> : null}
              </g>
            );
          })}
        </Svg>
      ) : null}
      <Lbl x={RX} y={350} s={26} c={M.bad} w={700} at="12.6s" out="20.9s">runs off the end of the i8 line</Lbl>
      <Lbl x={RX} y={350} s={26} c={M.ok} w={700} at="23.6s" out="s3">every step fits</Lbl>
      <Lbl x={RX + RW - 360} y={350} s={24} c={C.dim} at="7.8s" out="s3">dashed: the i8 range</Lbl>
      {/* s3: the caller's promise, and assumed inside */}
      <In at="30.6s" x={100} y={340} w={560} from="right">
        <div style={{borderRadius: 14, border: `3px solid ${M.sp}`, background: rgba(M.sp, 0.12), padding: '16px 22px'}}>
          <div style={{fontFamily: MONO, fontSize: 30, color: C.text}}>-16 &lt;= x1,<br />x1 &lt; 16,</div>
        </div>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: M.sp, marginTop: 12}}>the caller's promise</div>
      </In>
      <In at="34.2s" x={cx + 660} y={lineTop(250, 30, 6) + 4} w={260} from="down">
        <div style={{display: 'inline-block', borderRadius: 10, border: `2px solid ${M.sp}`, background: rgba(M.sp, 0.2), padding: '4px 14px', fontFamily: FONT, fontSize: 24, fontWeight: 700, color: M.sp}}>assumed here</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F07 Calls are checked
export const F07: React.FC = () => {
  const S = useS();
  const CX = 1080, CY = 280, CW = 640;
  const r1 = CY + 82, r2 = r1 + 39;               // contract rows (approx. centres + 20)
  const ten = S.on('21.5s');
  // the token: 20 leaves the call, passes row 1, stops at row 2; then 10 passes both and drops into the body
  const t1 = S.ease('7.5s', 18), t2 = S.ease('10.2s', 14), t3 = S.ease('12.8s', 12);
  const u1 = S.ease('21.5s', 16, 6), u2 = S.ease('21.5s', 16, 22);
  const callX = 100 + 28 * 1.1 + 22 * 28 * 0.6, callY = lineTop(300, 28, 2) + 20;
  let tx = callX, ty = callY;
  if (!ten) {
    tx = lerp(callX, CX - 60, t1); ty = lerp(callY, r1 + 20, t1);
    if (S.on('10.2s')) { tx = CX - 60; ty = lerp(r1 + 20, r2 + 20, t3); }
  } else {
    tx = lerp(CX - 60, CX - 60, u1); ty = lerp(r2 + 20, 640, u2);
  }
  const chain = S.ease('27.8s', 16);
  const part = S.ease('33.6s', 14), amp = S.ease('36.2s', 10);
  return (
    <>
      <H color={C.violet}>Calls are checked</H>
      <CodeCard x={CX} y={520} w={CW} s={26} gut lines={[
        {t: 'fn octuple(x1: i8) -> i8', m: 'e', out: '2.1s'},
        {t: '    requires', m: 's', out: '2.1s'}, {t: '        -16 <= x1,', m: 's', out: '2.1s'}, {t: '        x1 < 16,', m: 's', out: '2.1s'},
        {t: '{', m: 'e'}, {t: '    let x2 = x1 + x1;', m: 'e'}, {t: '    let x4 = x2 + x2;', m: 'e'}, {t: '    x4 + x4', m: 'e'}, {t: '}', m: 'e'},
      ]} title="body" />
      <Contract at="2.1s" x={CX} y={CY} w={CW} s={26} sig="fn octuple(x1: i8) -> i8"
        req={chain > 0.5 ? [{t: '-16 <= x1 < 16,'}] : [{t: '-16 <= x1,'}, {t: 'x1 < 16,'}]} />
      <In at="4.2s" x={CX + CW - 170} y={CY - 40} w={170}>
        <div style={{borderRadius: '10px 10px 0 0', background: M.pf, padding: '4px 0', textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.bg}}>contract</div>
      </In>
      {/* gates */}
      {S.on('10.2s') && chain < 0.5 ? <div style={{position: 'absolute', left: CX + 8, top: r1 - 18, width: CW - 16, height: 38, borderRadius: 6, background: rgba(M.ok, 0.3 * (1 - S.lin('10.2s', 20, 14)) + (ten && S.on('21.5s', 8) ? 0.25 : 0))}} /> : null}
      {S.on('12.8s') && chain < 0.5 ? <div style={{position: 'absolute', left: CX + 8, top: r2 - 18, width: CW - 16, height: 38, borderRadius: 6, border: `3px solid ${ten && S.on('21.5s', 20) ? M.ok : M.bad}`, background: rgba(ten && S.on('21.5s', 20) ? M.ok : M.bad, 0.18)}} /> : null}
      {S.on('7.5s') && !S.on('23.6s') ? (
        <div style={{position: 'absolute', left: tx - 30, top: ty - 24, width: 60, height: 44, borderRadius: 22, background: ten ? M.ok : C.amber, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.bg, textAlign: 'center', lineHeight: '44px', opacity: ten ? 1 - S.lin('21.5s', 8, 34) : 1}}>{ten ? '10' : '20'}</div>
      ) : null}
      <Ill x={900} y={450} at="7.5s" out="s2" />
      <CodeCard x={100} y={300} w={760} s={28} gut lines={[{t: 'fn main() {', m: 'e'}, {t: `    let n = octuple(${ten ? 10 : 20});`, m: 'e'}, {t: '}', m: 'e'}]}
        marks={[{at: '18.3s', line: 2, a: 12, b: 23, out: 's2'}]} />
      <Mark at="23.6s" out="s3" x={790} y={312} s={46} />
      <Mark at="23.6s" out="s3" x={CX + CW - 60} y={CY + 6} s={46} />
      {/* the error */}
      <In at="15.4s" out="s2" x={100} y={520} w={900}>
        <div style={{borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(M.bad, 0.6)}`, padding: '14px 18px', fontFamily: MONO, fontSize: 24, lineHeight: 1.45, whiteSpace: 'pre', color: '#c9ced8'}}>
          <div><span style={{color: M.bad, fontWeight: 700}}>error</span><span style={{color: C.text, fontWeight: 700}}>: precondition not satisfied</span></div>
          <div><span style={{color: C.blue}}>{'   | '}</span>{'        x1 < 16,'}</div>
          <div><span style={{color: C.blue}}>{'   | '}</span><span style={{color: M.bad, fontWeight: 700}}>{'        ------- failed precondition'}</span></div>
          <div style={{color: C.dim}}>{'   …'}</div>
          <div><span style={{color: C.blue}}>{'   | '}</span>{'    let n = octuple(20);'}</div>
          <div><span style={{color: C.blue}}>{'   | '}</span><span style={{color: M.bad, fontWeight: 700}}>{'            ^^^^^^^^^^^'}</span></div>
          <div style={{marginTop: 8}}><Results v={1} e={1} s={24} /></div>
        </div>
      </In>
      <Svg>
        <Arrow at="18.3s" out="s2" x1={1000} y1={600} x2={CX - 70} y2={r2 + 10} color={M.bad} />
        <Arrow at="18.3s" out="s2" x1={760} y1={520} x2={600} y2={callY + 22} color={M.bad} />
      </Svg>
      <In at="23.6s" out="s3" x={100} y={520} w={900}><Results v={2} e={0} s={28} /></In>
      {/* chained comparisons */}
      <In at="27.8s" x={100} y={560} w={900}>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, marginBottom: 16}}>chained comparison</div>
        <div style={{position: 'relative', height: 70, fontFamily: MONO, fontSize: 44, color: C.text}}>
          <span style={{position: 'absolute', left: 0, top: 0}}>{paintRust('-16 <= x1', 'a')}</span>
          <span style={{position: 'absolute', left: 264 + 140 * part - 61 * amp, top: 0}}>{paintRust(part > 0 ? 'x1 < 16' : '< 16', 'b')}</span>
          {amp > 0 ? <span style={{position: 'absolute', left: 264, top: 0, opacity: amp, transform: `scale(${lerp(1.6, 1, amp)})`, color: M.pf, fontWeight: 700}}>&amp;&amp;</span> : null}
        </div>
        <div style={{fontFamily: FONT, fontSize: 28, color: C.dim, marginTop: 14, opacity: S.lin('33.6s', 10)}}>means both comparisons at once, joined by and</div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- F08 Your turn: does the assert hold?
export const F08: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.amber}>Your turn: does the assert hold?</H>
      <CodeCard x={100} y={250} w={720} s={28} gut lines={[
        {t: 'fn octuple(x1: i8) -> i8', m: 'e'}, {t: '    requires', m: 's'}, {t: '        -16 <= x1 < 16,', m: 's'},
        {t: '{', m: 'e'}, {t: '    let x2 = x1 + x1;', m: 'e'}, {t: '    let x4 = x2 + x2;', m: 'e'}, {t: '    x4 + x4', m: 'e'}, {t: '}', m: 'e'},
      ]} />
      <CodeCard x={900} y={250} w={720} s={28} gut lines={[
        {t: 'fn main() {', m: 'e'},
        {t: '    let n = octuple(10);', m: 'e', at: '3.4s'},
        {t: '    assert(n == 80);', m: 'p', at: '5.1s'},
        {t: '}', m: 'e'},
      ]} marks={[{at: '19.2s', line: 3, a: 11, b: 18}]} />
      <Mark at="16.7s" x={1560} y={lineTop(250, 28, 3) - 4} s={48} kind="bad" />
      <Panel at="8.6s" x={900} y={500} w={420} title="when it runs">n = 80</Panel>
      <Ill x={900} y={640} at="8.6s" />
      <Panel at="23.3s" x={1360} y={500} w={460} c={M.sp} title="what Verus knows about n">
        n: i8<br />{S.on('25.2s') ? <span>n = <span style={{display: 'inline-block', width: 90, height: 30, verticalAlign: 'middle', border: `2px dashed ${M.sp}`, borderRadius: 6}} /></span> : <span>&nbsp;</span>}
      </Panel>
      <Question at="10.4s" out="16.7s">octuple(10) really is 80. Does Verus accept the assert?</Question>
      <ErrBlock at="16.7s" x={100} y={720} w={720} msg="assertion failed" src="    assert(n == 80);" caret={[11, 7]} results={[1, 1]} />
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F09 Callers see the contract
export const F09: React.FC = () => {
  const S = useS();
  const CX = 1080, CY = 300, CW = 640;
  const close = S.ease('6.2s', 26);
  const fxOn = S.on('6.2s') && !S.on('6.2s', 40);
  const ap = S.on('6.2s', 40);
  const named = S.on('19.2s');
  // the aperture: a dark field with an elliptical hole round the contract card
  const ecx = CX + CW / 2, ecy = CY + 120, rx = 400, ry = 170;
  return (
    <>
      <H color={C.violet}>Callers see the contract</H>
      <CodeCard x={100} y={300} w={720} s={28} gut lines={[{t: 'fn main() {', m: 'e'}, {t: '    let n = octuple(10);', m: 'e'}, {t: '    assert(n == 80);', m: 'p'}, {t: '}', m: 'e'}]} />
      {S.on('3.5s') ? (
        <div style={{position: 'absolute', left: 700, top: 250, opacity: S.lin('3.5s', 10), display: 'flex', alignItems: 'center', gap: 10}}>
          <svg width={64} height={40}><path d="M4,20 Q32,-6 60,20 Q32,46 4,20 Z" fill="none" stroke={C.amber} strokeWidth={4} /><circle cx={32} cy={20} r={8} fill={C.amber} /></svg>
          <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.amber}}>what main sees</span>
        </div>
      ) : null}
      <Ill x={700} y={210} at="3.5s" />
      <Contract x={CX} y={CY} w={CW} s={26} sig={named ? 'fn octuple(x1: i8) -> (x8: i8)' : 'fn octuple(x1: i8) -> i8'}
        req={[{t: '-16 <= x1 < 16,', hl: '11.5s'}]} ens={S.on('20.9s') ? [{t: 'x8 == 8 * x1,', at: '20.9s', hl: '26.6s'}] : []} botLabel="ensures" topLabel="requires" />
      {S.on('13.2s') && !S.on('20.9s') ? <div style={{position: 'absolute', left: CX + 14, top: CY + 168, width: CW - 28, height: 46, borderRadius: 8, border: `3px dashed ${M.bad}`, opacity: S.lin('13.2s', 8)}} /> : null}
      <Lbl x={100} y={560} s={26} c={M.bad} at="13.2s" out="20.9s">promises nothing about what comes back</Lbl>
      <CodeCard x={CX} y={CY + 290} w={CW} s={26} gut title="body" lines={[{t: '{', m: 'e'}, {t: '    let x2 = x1 + x1;', m: 'e'}, {t: '    let x4 = x2 + x2;', m: 'e'}, {t: '    x4 + x4', m: 'e'}, {t: '}', m: 'e'}]} style={{opacity: ap ? 0 : 1}} />
      {fxOn ? (
        <Fx x={960} y={230} w={900} h={1800} style={{transform: 'scaleY(0.4222)', transformOrigin: '0 0'}}
          effects={[irisWipe({center: [(ecx - 960) / 900, (ecy - 230) / 0.4222 / 1800], points: 64, outerRadius: lerp(1500, rx, close), feather: 40})]}>
          <div style={{position: 'absolute', inset: 0, background: '#0c0d11', WebkitMaskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 72%, transparent 100%)'}} />
        </Fx>
      ) : null}
      {ap ? <div style={{position: 'absolute', left: 960, top: 230, width: 900, height: 760, background: `radial-gradient(ellipse ${rx}px ${rx * 0.4222}px at ${ecx - 960}px ${ecy - 230}px, transparent 95%, #0c0d11 100%)`, WebkitMaskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, black 72%, transparent 100%)'}} /> : null}
      {ap ? <Lbl x={980} y={940} s={26} c={C.dim} at={S.at('6.2s', 40)}>the body is hidden from main</Lbl> : null}
      <Svg><Arrow at="26.6s" x1={CX + 20} y1={CY + 192} x2={640} y2={lineTop(300, 28, 3) + 22} color={M.ok} w={3} bend={40} /></Svg>
      <LineGlow x={100} y={300} w={720} s={28} line={3} at="28.1s" c={M.ok} />
      <Mark at="28.1s" x={740} y={lineTop(300, 28, 3) - 4} s={46} />
      <In at="28.1s" x={100} y={530} w={720}><Results v={2} e={0} s={26} /></In>
      <Lbl x={100} y={620} s={32} c={C.text} w={700} width={760} at="29.3s">Callers never see a function's body. They see its contract.</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F10 Modular verification
/** A small stand-alone contract card for this scene; hollow turns its text to teal outlines. */
const MiniContract: React.FC<{hollow?: number; litReq?: number; litEns?: number; amber?: number}> = ({hollow = 0, litReq = 0, litEns = 0, amber = 0}) => {
  const txt = (t: string): React.CSSProperties => ({fontFamily: MONO, fontSize: 26, color: hollow > 0.5 ? 'transparent' : C.text, WebkitTextStroke: hollow > 0.5 ? `1.2px ${M.pf}` : undefined, whiteSpace: 'pre'});
  return (
    <div style={{borderRadius: 14, background: '#f3efe6', border: `3px solid ${amber ? C.amber : M.pf}`, overflow: 'hidden', boxShadow: amber ? `0 0 30px ${rgba(C.amber, 0.6)}` : '0 14px 30px rgba(0,0,0,0.45)'}}>
      <div style={{background: rgba(C.amber, 0.4 * litReq), padding: 10}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#6b5f45', letterSpacing: 1.5}}>REQUIRES</div>
        <div style={{background: '#16181d', borderRadius: 8, padding: '6px 12px', marginTop: 4}}><span style={txt('')}>-16 &lt;= x1 &lt; 16</span></div>
      </div>
      <div style={{height: 3, background: '#c9c2b2'}} />
      <div style={{background: rgba(M.ok, 0.4 * litEns), padding: 10}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#6b5f45', letterSpacing: 1.5}}>ENSURES</div>
        <div style={{background: '#16181d', borderRadius: 8, padding: '6px 12px', marginTop: 4}}><span style={txt('')}>x8 == 8 * x1</span></div>
      </div>
    </div>
  );
};
const FnBox: React.FC<{name: string; lines: string[]; hollowLine?: number; hollow?: number; c?: string}> = ({name, lines, hollowLine, hollow = 0, c = M.ex}) => (
  <div style={{borderRadius: 14, background: '#111318', border: `3px solid ${c}`, padding: '14px 18px', minHeight: 170, boxSizing: 'border-box'}}>
    <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: c, marginBottom: 8}}>{name}</div>
    {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 24, whiteSpace: 'pre', color: i === hollowLine && hollow > 0.5 ? 'transparent' : C.text, WebkitTextStroke: i === hollowLine && hollow > 0.5 ? `1.1px ${M.pf}` : undefined}}>{l}</div>)}
  </div>
);
const GRID = {x: 100, y: 230, w: 1140, h: 760, g: 190};
export const F10: React.FC = () => {
  const S = useS();
  const pull = S.ease('s3', 26) * (1 - S.ease('s4', 22));
  const progO = S.lin('s3', 14, 10) * (1 - S.lin('s4', 10));
  const gl = S.ease('25.1s', 20);
  const glOn = S.on('25.1s') && !S.on('25.1s', 60);
  const cost = S.on('27.1s');
  const hollow = S.on('35.8s') ? 1 : 0;
  const checking = S.on('s2') ? 'octuple' : S.on('s1') ? 'main' : '';
  const sc = lerp(1, 0.3, pull);
  const arrowsO = 1 - S.lin('s3', 8);
  const A = (k: string) => S.on(k) && !S.on('s3');
  return (
    <>
      <H color={C.violet}>Modular verification</H>
      {/* the three boxes; the camera pulls back from them at s3 */}
      <div style={{position: 'absolute', inset: 0, transform: `translate(${lerp(0, -290, pull)}px, ${lerp(0, 82, pull)}px) scale(${sc})`, transformOrigin: '50% 50%'}}>
        <In at={0} x={100} y={420} w={460}><FnBox name="main" lines={['let n = octuple(10);', 'assert(n == 80);']} hollowLine={1} hollow={hollow} /></In>
        <In at={0} d={4} x={730} y={380} w={460}><MiniContract hollow={hollow} litReq={S.on('6.5s') && !S.on('s2') ? 1 : S.on('15.4s') && !S.on('s3') ? 1 : 0} litEns={S.on('9.8s') && !S.on('s2') ? 1 : S.on('17.4s') && !S.on('s3') ? 1 : 0} /></In>
        <In at={0} d={8} x={1360} y={420} w={460}><FnBox name="octuple" lines={['let x2 = x1 + x1;', 'let x4 = x2 + x2;', 'x4 + x4']} /></In>
        <Svg style={{opacity: arrowsO}}>
          <Arrow at="6.5s" out="13.6s" x1={560} y1={470} x2={740} y2={450} color={C.amber} w={6} />
          <Arrow at="9.8s" out="13.6s" x1={740} y1={590} x2={560} y2={570} color={M.ok} w={6} />
          <Arrow at="15.4s" x1={1180} y1={450} x2={1360} y2={470} color={M.ok} w={6} />
          <Arrow at="17.4s" x1={1360} y1={570} x2={1180} y2={590} color={C.amber} w={6} />
        </Svg>
        {A('6.5s') && !S.on('13.6s') ? <Lbl x={530} y={380} s={26} c={C.amber} w={700}>must show</Lbl> : null}
        {A('9.8s') && !S.on('13.6s') ? <Lbl x={530} y={620} s={26} c={M.ok} w={700}>may assume</Lbl> : null}
        {A('15.4s') ? <Lbl x={1210} y={380} s={26} c={M.ok} w={700}>assumed</Lbl> : null}
        {A('17.4s') ? <Lbl x={1180} y={620} s={26} c={C.amber} w={700}>must be shown</Lbl> : null}
        {checking && !S.on('s3') ? <Lbl x={checking === 'main' ? 100 : 1360} y={330} s={28} c={C.text} w={700}>checking {checking}</Lbl> : null}
      </div>
      {/* the large program, cut into small questions (illustration) */}
      {progO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: progO}}>
          {(() => {
            const cells = [];
            for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
              if ((r === 1 || r === 2) && c >= 1 && c <= 4) continue;
              const x = GRID.x + c * 190 + 25, y = GRID.y + r * 190 + 22;
              cells.push(
                <div key={r + '-' + c} style={{position: 'absolute', left: x, top: y, width: 140}}>
                  <div style={{height: 34, borderRadius: 6, background: cost ? rgba(C.amber, 0.85) : '#f3efe6', border: `2px solid ${cost ? C.amber : M.pf}`, boxShadow: cost ? `0 0 18px ${rgba(C.amber, 0.6)}` : undefined}} />
                  <div style={{height: 90, marginTop: 6, borderRadius: 8, background: '#111318', border: `2px solid ${rgba(M.ex, cost ? 0.3 : 0.8)}`, fontFamily: MONO, fontSize: 22, color: cost ? C.dim : M.ex, padding: '6px 10px', boxSizing: 'border-box'}}>fn f{r * 6 + c}</div>
                </div>,
              );
            }
            return cells;
          })()}
          {glOn ? (
            <Fx x={GRID.x} y={GRID.y} w={GRID.w} h={GRID.h} effects={[gridlines({gridSize: 190, lineWidth: 5 * gl, lineColor: C.amber, backgroundColor: 'transparent'})]}>
              <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.01)'}} />
            </Fx>
          ) : S.on('25.1s', 60) ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              {[0, 1, 2, 3, 4, 5, 6].map(i => <line key={'v' + i} x1={GRID.x + i * 190} y1={GRID.y} x2={GRID.x + i * 190} y2={GRID.y + GRID.h} stroke={C.amber} strokeWidth={5} />)}
              {[0, 1, 2, 3, 4].map(i => <line key={'h' + i} x1={GRID.x} y1={GRID.y + i * 190} x2={GRID.x + GRID.w} y2={GRID.y + i * 190} stroke={C.amber} strokeWidth={5} />)}
            </svg>
          ) : null}
          <Z3 at="s3" d={10} x={1500} y={400} s={0.9} busy={['25.5s', '31.5s']} />
          {S.on('25.5s') ? Array.from({length: 10}, (_, k) => {
            const p = S.lin('25.5s', 26, k * 4);
            if (p <= 0 || p >= 1) return null;
            const c = [0, 5, 2, 3, 0, 5, 1, 4, 2, 3][k], r = [0, 1, 3, 0, 2, 3, 0, 3, 3, 3][k];
            const x0 = GRID.x + c * 190 + 95, y0 = GRID.y + r * 190 + 95;
            return <div key={k} style={{position: 'absolute', left: lerp(x0, 1610, p), top: lerp(y0, 400, p), width: 34, height: 34, borderRadius: 17, background: C.amber, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.bg, textAlign: 'center', lineHeight: '34px'}}>?</div>;
          }) : null}
          <Lbl x={1440} y={720} s={30} c={C.text} w={700} at="25.1s">many small questions</Lbl>
          <Lbl x={1440} y={770} s={30} c={C.amber} w={700} at="27.1s">the work goes here:</Lbl>
          <Lbl x={1440} y={810} s={30} c={C.amber} w={700} at="27.1s">writing the contracts</Lbl>
          <Ill x={1440} y={880} at="s3" />
        </div>
      ) : null}
      <Lbl x={100} y={820} s={34} c={M.pf} w={700} at="38.9s">in the source, not in the program</Lbl>
      <Lbl x={100} y={870} s={28} c={C.dim} at="35.8s">requires, ensures, assert: specifications, ghost code</Lbl>
    </>
  );
};
