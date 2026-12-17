// Scenes for section 2: Before and after (S2-1 … S2-6). hue on S2-2.
import React from 'react';
import {hue} from '@remotion/effects/hue';
import {C, FONT, MONO, rgba, useS, In, H, Chip, Svg, Arrow, Ring} from '../kit';
import {CodeCard} from '../creusot';
import {Fx, Illus} from '../fx';
import {Report, WallLabel, Cells, Plinth, HTag, txt, lerp, clamp01, bell, Cap, mo, Lab, ly, cx} from '../motifs';

const VALS = [7, -2, 41, 0, 5];
const typed = (S: ReturnType<typeof useS>, t: string, k: string, per = 0.9) => S.on(k) ? t.slice(0, Math.round(t.length * S.lin(k, Math.max(10, t.length * per)))) : '';

// ---------------------------------------------------------------- S2-1
export const F05: React.FC = () => {
  const S = useS();
  const X = 110, Y = 300, s = 36, W = 760;
  const slot = S.on('20.60s') ? S.ease('20.60s', 12) : 0; // the line opening above fn head
  const req = '#[requires(v@.len() >= 1)]';
  const empty = S.ease('17.28s', 14) * (1 - S.ease('s2', 14));
  const poke = S.on('18.76s') && !S.on('s2') ? S.ease('18.76s', 12) : 0;
  const flash = S.on('18.76s') ? bell(S.lin('18.76s', 20, 6)) : 0;
  const thread = S.ease('27.72s', 20);
  // geometry: line i of the un-slotted code sits at row i + slot
  const vY = ly(Y, s, 1 + slot), vX0 = cx(X, s, 4), vX1 = cx(X, s, 8);
  const CY = 690;
  const TX = 1000, TY = 300;
  return (
    <>
      <H color={C.blue}>A function that can panic</H>
      <CodeCard x={X} y={Y} w={W} s={s} gut at="2.00s" lines={[
        {t: typed(S, req, '21.76s', 0.7), m: S.on('21.76s') ? 'k' : '', at: '20.60s'},
        {t: 'fn head(v: &[i32]) -> i32 {', m: 'c'},
        {t: '    v[0]', m: 'c'},
        {t: '}', m: 'c'},
      ]} />
      {S.on('20.60s') && !S.on('21.76s') ? <div style={{position: 'absolute', left: X + 30, top: ly(Y, s, 0) + 4, width: W - 60, height: s * 1.45 - 8, border: `2px dashed ${rgba(C.violet, 0.7)}`, borderRadius: 6, opacity: slot}} /> : null}
      {S.on('21.76s') ? <Cap at="21.76s" d={10} x={X} y={CY + 120} w={700} s={34} c={C.violet}>v has at least one element</Cap> : null}
      {/* the slice */}
      <In at="4.40s" x={X} y={CY} w={600} h={100} from="up">
        <div style={{opacity: 1 - empty}}><Cells x={0} y={0} vals={VALS} first cw={110} h={90} s={38} /></div>
        {empty > 0 ? <div style={{position: 'absolute', left: 0, top: 0, opacity: empty, ...txt(64, 700, C.dim, true)}}>[ ]</div> : null}
      </In>
      <Illus x={X + 570} y={CY + 30} t="for example" at="4.40s" />
      {/* the index pointer into the empty slice */}
      {poke > 0 ? (
        <Svg><Arrow x1={(vX0 + vX1) / 2} y1={vY + s * 1.3} x2={X + 40} y2={CY + 14} at="18.76s" color={C.red} w={5} dur={12} /></Svg>
      ) : null}
      {/* the handling tag, tied to v[0] */}
      {S.on('s1') ? (
        <Svg>
          <path d={`M${vX1 + 6},${vY + s * 0.7} C${vX1 + 120},${vY + 40} ${TX - 140},${TY + 60} ${TX + 8},${TY + 70}`} fill="none" stroke={rgba(C.text, 0.6)} strokeWidth={2.5} strokeDasharray="1000" strokeDashoffset={1000 * (1 - S.ease('s1', 16))} />
          {thread > 0 ? <path d={`M${X + W - 20},${ly(Y, s, 0) + s * 0.7} C${X + W + 100},${ly(Y, s, 0)} ${TX - 160},${TY + 140} ${TX + 30},${TY + 120}`} fill="none" stroke={C.violet} strokeWidth={3.5} strokeDasharray="1000" strokeDashoffset={1000 * (1 - thread)} /> : null}
        </Svg>
      ) : null}
      <In at="s1" d={6} x={TX} y={TY} w={780} from="left">
        <HTag w={780} red={flash}>
          <div style={{...txt(28, 700, C.violet, true)}}>requires(ix.in_bounds(self@))</div>
          <div style={{...txt(28, 500, C.text), fontStyle: 'italic', marginTop: 6}}>handle only if the index is in bounds</div>
        </HTag>
      </In>
      <Lab x={TX + 60} y={TY + 128} s={24} c={C.dim} o={S.lin('s1', 12, 12)}>the contract of slice indexing</Lab>
      <Report x={TX} y={560} w={640} s={30} fn="head" at="11.80s" rows={[{t: '0 < v@.len()', sub: 'the index is in bounds', st: [['15.04s', 'q'], ['29.76s', 'ok']]}]} />
    </>
  );
};

// ---------------------------------------------------------------- S2-2
export const F06: React.FC = () => {
  const S = useS();
  const SX = 1150, SY = 560, CW = 110; // the strip, on the logic side
  const lampIn = S.ease('1.28s', 18);
  const swing = S.ease('5.68s', 20);
  const lx = lerp(960, SX + 2.5 * CW - 4, swing), lyy = lerp(250, 330, swing);
  const t0 = S.at('5.68s');
  const cellP = (i: number) => clamp01((S.f - t0 - 6 - i * 7) / 14);
  const inWin = S.f >= t0 && S.f <= t0 + 6 + 4 * 7 + 14;
  const refO = (1 - S.lin('5.68s', 20)) * (S.on('2.72s') ? S.lin('2.72s', 12) : 0);
  const pulse = bell(S.lin('4.48s', 16));
  const div = S.ease('9.84s', 20);
  const chip = S.ease('13.52s', 22);
  const lift = S.ease('18.24s', 12) * 18;
  const slotIn = S.ease('21.92s', 18);
  const cnt = S.on('17.68s') ? Math.min(5, Math.floor((S.f - S.at('17.68s')) / 3) + 1) : 0;
  const cellCol = (i: number) => (S.f > t0 + 6 + i * 7 + 14 ? C.teal : C.blue);
  return (
    <>
      <H color={C.teal}>The view</H>
      {/* program / logic divide */}
      {div > 0 ? (
        <>
          <div style={{position: 'absolute', left: 900, top: 260, width: 4, height: 700 * div, borderRadius: 2, background: rgba(C.text, 0.35)}} />
          <Lab x={380} y={280} s={40} w={800} c={C.blue} o={div}>program</Lab>
          <Lab x={1660} y={280} s={40} w={800} c={C.teal} o={div}>logic</Lab>
        </>
      ) : null}
      {/* the @ lamp */}
      {S.on('0.24s') ? (
        <div style={{position: 'absolute', left: 0, top: 0}}>
          {lampIn > 0 ? (
            <Svg>
              <g opacity={lampIn * (1 - swing)}>
                <line x1={960} y1={lyy + 70} x2={960} y2={lyy + 230} stroke={rgba(C.text, 0.5)} strokeWidth={6} />
                <line x1={920} y1={lyy + 230} x2={1000} y2={lyy + 230} stroke={rgba(C.text, 0.5)} strokeWidth={6} />
              </g>
              {swing > 0 ? <polygon points={`${lx - 40},${lyy + 60} ${lx + 40},${lyy + 60} ${SX + 5 * CW + 20},${SY + 90} ${SX - 30},${SY + 90}`} fill={rgba(C.teal, 0.13 * swing)} /> : null}
            </Svg>
          ) : null}
          <div style={{position: 'absolute', left: lx - 60, top: lyy - 60, width: 120, height: 120, borderRadius: '60px 60px 20px 20px', border: `4px solid ${rgba(C.teal, lampIn)}`, background: rgba(C.teal, 0.12 * lampIn), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(lerp(130, 84, lampIn), 800, C.teal, true), opacity: S.lin('0.24s', 10), transform: `scale(${0.6 + 0.4 * S.ease('0.24s', 14)})`}}>@</div>
        </div>
      ) : null}
      {/* the slice as a Rust reference */}
      <In at="2.72s" x={SX} y={SY} w={5 * CW} h={90} from="fade">
        {VALS.map((v, i) => {
          const p = cellP(i);
          return (
            <div key={i} style={{position: 'absolute', left: i * CW, top: -(i === 0 ? lift : 0)}}>
              <Fx w={CW} h={90} effects={inWin && p > 0 && p < 1 ? [hue({degrees: -42 * p})] : []}>
                <Cells x={0} y={0} vals={[v]} cw={CW} h={84} col={() => inWin && p < 1 ? C.blue : cellCol(i)} />
              </Fx>
              {cnt > i ? <div style={{position: 'absolute', left: 0, width: CW - 8, top: 96, textAlign: 'center', ...txt(26, 600, C.teal, true)}}>{i + 1}</div> : null}
            </div>
          );
        })}
      </In>
      {refO > 0 ? (
        <>
          <Svg><g opacity={refO}><Arrow x1={560} y1={605} x2={SX - 16} y2={605} at="2.72s" color={C.blue} w={5 + 4 * pulse} dur={14} /></g></Svg>
          <div style={{position: 'absolute', left: 160, top: 580, opacity: refO, ...txt(40, 700, C.blue, true)}}>v : &amp;[i32]</div>
          <Lab x={160} y={640} s={26} c={C.dim} o={refO}>a Rust reference</Lab>
        </>
      ) : null}
      <Illus x={SX + 5 * CW - 170} y={SY - 44} t="for example" at="2.72s" />
      {S.on('6.32s') ? <div style={{position: 'absolute', left: SX, top: SY + 150, opacity: S.lin('6.32s', 12), ...txt(40, 700, C.teal, true)}}>v@ : Seq&lt;i32&gt;</div> : null}
      {S.on('6.32s') ? <Lab x={SX} y={SY + 205} s={28} c={C.dim} o={S.lin('6.32s', 12, 6)}>a mathematical sequence</Lab> : null}
      {/* program code stops at the line */}
      {S.on('13.52s') ? (
        <div style={{position: 'absolute', left: lerp(160, 692, chip), top: 600, opacity: S.lin('13.52s', 10)}}><Chip mono color={C.blue} size={34}>v.len()</Chip></div>
      ) : null}
      <Cap at="14.88s" x={160} y={700} w={720} s={34} c={C.blue}>program code: not callable in logic</Cap>
      {/* logical operations on the sequence */}
      {S.on('17.68s') ? (
        <div style={{position: 'absolute', left: lerp(SX, 1060, slotIn), top: lerp(SY + 270, 870, slotIn), opacity: S.lin('17.68s', 10) * (1 - slotIn)}}><Chip mono color={C.teal} size={32}>v@.len()</Chip></div>
      ) : null}
      {S.on('18.24s') ? (
        <div style={{position: 'absolute', left: lerp(SX + 260, 1200, slotIn), top: lerp(SY + 270, 870, slotIn), opacity: S.lin('18.24s', 10) * (1 - slotIn)}}><Chip mono color={C.teal} size={32}>v@[0]</Chip></div>
      ) : null}
      <CodeCard x={960} y={850} w={600} s={30} at="21.92s" d={10} lines={[{t: '#[requires(v@.len() >= 1)]', m: 'k'}]} gut />
    </>
  );
};

// ---------------------------------------------------------------- S2-3
export const F07: React.FC = () => {
  const S = useS();
  const X = 100, Y = 280, s = 30, W = 720;
  const ens = '#[ensures(v@[0] == result)]';
  const PX = 700, PY = 690;
  const go = S.ease('11.08s', 26);
  // the exit path: from the closing brace to the plinth top
  const ex0 = cx(X, s, 2), ey0 = ly(Y, s, 4) + s * 0.75;
  const p = (t: number) => {
    const ax = 160, ay = 790, bx = PX + 130, by = PY - 40, mx = 520, my = 620;
    return [(1 - t) * (1 - t) * ax + 2 * (1 - t) * t * mx + t * t * bx, (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * my + t * t * by - 60 * Math.sin(Math.PI * t)];
  };
  const [tx, ty] = p(go);
  const LX = 1000, LY = 290;
  const rowY = LY + 20 + 34 + 22 + 39; // ensures row top on the label
  const viewF = S.on('16.00s') ? bell(S.lin('16.00s', 30)) : 0;
  return (
    <>
      <H color={C.violet}>After: ensures</H>
      <CodeCard x={X} y={Y} w={W} s={s} gut lines={[
        {t: '#[requires(v@.len() >= 1)]', m: 'k'},
        {t: typed(S, ens, '4.64s', 0.7), m: S.on('4.64s') ? 'k' : '', at: '4.64s'},
        {t: 'fn head(v: &[i32]) -> i32 {', m: 'c'},
        {t: '    v[0]', m: 'c'},
        {t: '}', m: 'c'},
      ]} />
      <WallLabel x={LX} y={LY} w={620} sig="fn head(v: &[i32]) -> i32" slot="0.24s" rows={[
        {t: '#[requires(v@.len() >= 1)]'},
        {t: ens, at: '4.64s', type: true},
      ]} />
      <Lab x={LX} y={LY - 40} s={24} c={C.dim} o={S.lin(0, 12)}>wall label</Lab>
      <Cap at="4.64s" d={14} x={LX} y={LY + 250} w={800} s={34} c={C.violet}>head returns v's first element</Cap>
      {/* the exit arrow from the closing brace */}
      <Svg>
        <Arrow x1={ex0 + 20} y1={ey0 - 6} x2={PX + 60} y2={PY - 30} at="2.80s" color={rgba(C.text, 0.7)} w={4} bend={-120} dur={18} />
      </Svg>
      <Lab x={ex0 + 60} y={ey0 + 20} s={26} c={C.dim} o={S.on('2.80s') ? S.lin('2.80s', 12, 8) : 0}>returns</Lab>
      {/* the strip, whose first cell is the value returned */}
      <In at={0} x={100} y={760} w={500} h={80} from="fade">
        <Cells x={0} y={0} vals={VALS} cw={86} h={70} s={30} first o={i => i === 0 && S.on('11.08s') ? 0.25 : 1} />
      </In>
      <Illus x={100} y={850} t="for example" />
      {/* the plinth */}
      <In at="s1" x={PX} y={PY} w={260} h={250} from="up">
        <Plinth x={0} y={0} label="result" />
      </In>
      {S.on('11.08s') ? <div style={{position: 'absolute', left: lerp(110, PX + 90, go), top: lerp(770, PY - 78, go) - 80 * Math.sin(Math.PI * go), width: 78, height: 70, borderRadius: 10, border: `3px solid ${C.gold}`, background: rgba(C.blue, 0.3), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true)}}>7</div> : null}
      {void tx}{void ty}
      {/* type tags */}
      {S.on('12.00s') ? (
        <>
          <Svg>
            <line x1={cx(LX - 2, 26, 12, false)} y1={rowY + 30} x2={cx(LX - 2, 26, 12, false)} y2={rowY + 70} stroke={rgba(C.text, 0.5)} strokeWidth={2} opacity={S.lin('12.00s', 10)} />
            <line x1={PX + 190} y1={PY + 110} x2={PX + 290} y2={PY + 110} stroke={rgba(C.text, 0.5)} strokeWidth={2} opacity={S.lin('12.00s', 10, 6)} />
          </Svg>
          <div style={{position: 'absolute', left: cx(LX - 2, 26, 12, false) - 40, top: rowY + 66, opacity: S.lin('12.00s', 10)}}><Chip mono color={C.text} size={24}>i32</Chip></div>
          <div style={{position: 'absolute', left: PX + 290, top: PY + 90, opacity: S.lin('12.00s', 10, 6)}}><Chip mono color={C.text} size={26}>i32</Chip></div>
          <Cap at="12.00s" d={14} x={LX} y={LY + 320} w={800} s={30} c={C.dim}>both sides are ordinary i32s</Cap>
        </>
      ) : null}
      {viewF > 0 ? <div style={{position: 'absolute', left: PX + 104, top: PY - 160, opacity: 0.7 * viewF, ...txt(56, 800, C.teal, true)}}>@</div> : null}
      <Cap at="16.00s" x={PX + 300} y={PY + 160} w={500} s={32} c={C.teal}>no view needed</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-4
export const F08: React.FC = () => {
  const S = useS();
  const LX = 760, LY = 300, LW = 640;
  const door = S.ease('10.96s', 22);
  const shuffle = S.on('24.64s') ? S.lin('24.64s', 70) : 0;
  const glow = S.on('30.72s') ? bell(S.lin('30.72s', 20)) : 0;
  const reqY = LY + 20 + 40 + 34 + 22 + 19, ensY = reqY + 39;
  const CXp = 100, CYp = 320;
  return (
    <>
      <H color={C.violet}>Only the contract crosses</H>
      <WallLabel x={LX} y={LY} w={LW} sig="fn head(v: &[i32]) -> i32" head="logical signature" headAt="5.52s" glow={glow} rows={[
        {t: '#[requires(v@.len() >= 1)]', at: '4.00s', glow: '14.64s'},
        {t: '#[ensures(v@[0] == result)]', at: '4.00s', glow: '20.68s'},
      ]} />
      <Cap at="4.00s" d={10} x={LX} y={LY + 250} w={LW} s={30} c={C.dim}>the contract: all a caller sees</Cap>
      {/* the body, behind a frosted door */}
      <In at="10.96s" x={1460} y={300} w={360} h={330} from="left">
        <div style={{position: 'absolute', inset: 0, borderRadius: 10, border: `3px solid ${rgba(C.text, 0.5)}`, overflow: 'hidden', background: '#111318'}}>
          <div style={{position: 'absolute', left: 20, top: 24, ...txt(24, 500, C.text, true), lineHeight: 1.5}}>
            {[['fn head(…) {', '    v[0]', '}'], ['fn head(…) {', '    let y = v[0];', '    y', '}'], ['fn head(…) {', '    *v.first()', '      .unwrap()', '}']][Math.min(2, Math.floor(shuffle * 3))].map((l, i) => <div key={i} style={{whiteSpace: 'pre'}}>{l}</div>)}
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${door * 100}%`, background: `linear-gradient(115deg, ${rgba('#c9d6e3', 0.82)}, ${rgba('#aab8c6', 0.9)})`, backdropFilter: 'blur(8px)'}} />
        </div>
        {door > 0.6 ? <div style={{position: 'absolute', left: 40, right: 40, top: 130, padding: '10px 0', textAlign: 'center', borderRadius: 8, background: C.panel2, border: `2px solid ${rgba(C.text, 0.6)}`, opacity: (door - 0.6) / 0.4, ...txt(26, 700, C.text), whiteSpace: 'normal'}}>closed: not looked at</div> : null}
      </In>
      {shuffle > 0 ? <Illus x={1460} y={650} at="24.64s" /> : null}
      {/* the caller */}
      <CodeCard x={CXp} y={CYp} w={560} s={30} at="7.12s" gut lines={[{t: '// a caller', m: ''}, {t: 'let x = head(&w);', m: 'c'}]} />
      <Illus x={CXp + 400} y={CYp - 40} t="for example" at="7.12s" />
      <Svg>
        <Arrow x1={CXp + 470} y1={CYp + 85} x2={LX - 10} y2={reqY + 16} at="14.64s" color={C.violet} w={4} bend={-30} dur={14} />
        <Arrow x1={LX + 40} y1={reqY + 40} x2={CXp + 300} y2={680} at="14.64s" d={16} color={C.violet} w={3} bend={60} dur={14} />
        <Arrow x1={LX - 10} y1={ensY + 16} x2={CXp + 560} y2={CYp + 160} at="20.68s" color={C.teal} w={4} bend={30} dur={14} />
      </Svg>
      <In at="20.68s" d={12} x={CXp} y={CYp + 140} w={560} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 18px', borderRadius: 12, border: `2px solid ${rgba(C.teal, 0.6)}`, background: rgba(C.teal, 0.08)}}>
          <span style={{...txt(30, 700, C.text, true)}}>x == w@[0]</span>
          <span style={{...txt(24, 600, C.teal)}}>known fact</span>
        </div>
      </In>
      <Cap at="20.68s" d={20} x={CXp} y={CYp + 220} w={560} s={30} c={C.teal}>the caller may assume</Cap>
      <Report x={CXp} y={680} w={560} fn="the caller" at="14.64s" d={28} rows={[{t: 'w@.len() >= 1', sub: 'w has at least one element'}]} />
      <Cap at="18.00s" x={CXp + 600} y={760} w={560} s={32} c={C.violet}>the caller must prove</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S2-5
export const F09: React.FC = () => {
  const S = useS();
  const X = 100, Y = 290, s = 30;
  const strike = S.ease('1.36s', 12);
  const gone = S.ease('2.00s', 18);
  const rep = S.on('s1');
  const push = S.on('22.66s') ? S.ease('22.66s', 40) : 0;
  const AX = 1080, AY = 650; // the red arrow's tip, in the damage diagram
  return (
    <div style={{position: 'absolute', inset: 0, transformOrigin: `${AX}px ${AY}px`, transform: `scale(${1 + 0.07 * push})`}}>
      <H color={C.gold}>Pause: delete the requires</H>
      <CodeCard x={X} y={Y} w={680} s={s} gut lines={[
        {t: '#[requires(v@.len() >= 1)]', m: 'k', out: '2.00s'},
        {t: '#[ensures(v@[0] == result)]', m: 'k'},
        {t: 'fn head(v: &[i32]) -> i32 {', m: 'c'},
        {t: '    v[0]', m: 'c'},
        {t: '}', m: 'c'},
      ]} />
      {strike > 0 && gone < 1 ? <div style={{position: 'absolute', left: X + 34, top: ly(Y, s, 0) + 22 - gone * 30, width: 480 * strike, height: 4, background: C.red, opacity: 1 - gone}} /> : null}
      <WallLabel x={860} y={290} w={620} sig="fn head(v: &[i32]) -> i32" out="s1" rows={[
        {t: '#[requires(v@.len() >= 1)]', strike: '1.36s', out: '2.00s'},
        {t: '#[ensures(v@[0] == result)]'},
      ]} />
      <In at="4.24s" x={X} y={580} w={760} out="s1" from="up">
        <div style={{padding: '24px 30px', borderRadius: 16, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.1), ...txt(44, 700, C.text), whiteSpace: 'normal'}}>Which check fails, and where?</div>
      </In>
      <Ring x={1760} y={160} />
      {/* the condition report with its damage diagram */}
      {rep ? (
        <Report x={860} y={300} w={760} fn="head" at="s1" rows={[{t: '0 < v@.len()', sub: 'the bounds check on v[0]', st: [['10.50s', 'bad']]}]}>
          <div style={{position: 'relative', height: 290, marginTop: 12}}>
            <div style={{position: 'absolute', left: 6, top: 0, ...txt(20, 800, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>damage diagram</div>
            <svg width={700} height={260} style={{position: 'absolute', left: 0, top: 30}}>
              <rect x={40} y={20} width={420} height={210} rx={16} fill="none" stroke={rgba(C.text, 0.6)} strokeWidth={2.5} strokeDasharray="10 6" />
              <text x={64} y={70} fill={rgba(C.text, 0.75)} fontFamily={MONO} fontSize={26}>fn head(v) {'{'}</text>
              <text x={110} y={130} fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>v[0]</text>
              <text x={64} y={200} fill={rgba(C.text, 0.75)} fontFamily={MONO} fontSize={26}>{'}'}</text>
            </svg>
          </div>
        </Report>
      ) : null}
      {S.on('10.50s') ? (
        <Svg><Arrow x1={1430} y1={880} x2={AX} y2={AY} at="10.50s" color={C.red} w={6} bend={-40} dur={14} /></Svg>
      ) : null}
      <In at="13.38s" x={1440} y={868} from="fade"><Chip color={C.red} size={30}>inside head</Chip></In>
      {/* the callers are fine */}
      <CodeCard x={X} y={640} w={680} s={30} at="17.38s" from="left" gut lines={[{t: '// a caller', m: ''}, {t: 'let x = head(&w);', m: 'c'}]} />
      <In at="17.38s" d={8} x={X} y={790} w={680} from="left">
        <div style={{padding: '12px 20px', borderRadius: 12, border: `2px dashed ${rgba(C.text, 0.4)}`, ...txt(28, 600, C.dim)}}>caller's goals: (none)</div>
      </In>
      <Cap at="20.26s" x={X} y={880} w={680} s={34} c={C.green}>nothing to prove</Cap>
    </div>
  );
};

// ---------------------------------------------------------------- S2-6
export const F10: React.FC = () => {
  const S = useS();
  const eng = S.on('2.84s') ? Math.round(2 * S.lin('2.84s', 16)) : 0;
  const plate = 'result' + 'at'.slice(0, eng);
  const leave = S.ease('s1', 18);
  const open = S.ease('14.88s', 20);
  const bar1 = S.on('5.64s'), name = S.on('6.24s'), bar2 = S.on('7.04s'), cond = S.on('8.44s');
  const line = `#[ensures(${bar1 ? '|' : ''}${name ? 'resultat' : ''}${bar2 ? '|' : ''}${cond ? ' v@[0] == resultat' : ''}${cond ? ')]' : ''}`;
  const DX = 1060, DY = 560, PW = 280, PH = 240;
  return (
    <>
      <H color={C.violet}>Naming the result</H>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - leave, transform: `translateY(${leave * 60}px)`}}>
        <Plinth x={1300} y={480} label={plate} glow={bell(S.lin('1.20s', 24))}>
          <div style={{width: 78, height: 70, marginBottom: 2, borderRadius: 10, border: `3px solid ${C.gold}`, background: rgba(C.blue, 0.3), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text, true)}}>7</div>
        </Plinth>
      </div>
      <In at="2.84s" x={100} y={300} w={1000} from="up">
        <div style={{position: 'relative', padding: '18px 28px', borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`}}>
          <span style={{fontFamily: MONO, fontSize: 34, color: C.violet, fontWeight: 700, whiteSpace: 'pre'}}>{line}</span>
          {bar2 ? <div style={{position: 'absolute', left: 28 + 10 * 34 * 0.6 - 2, top: 12, width: 10 * 34 * 0.6 + 6, height: 56, borderRadius: 8, border: `3px solid ${C.violet}`, opacity: S.lin('7.04s', 10)}} /> : null}
        </div>
      </In>
      <Cap at="5.64s" x={100} y={410} w={1000} s={30} c={C.dim}>a bar, a name, another bar, then the condition</Cap>
      {/* apair and the diptych */}
      <CodeCard x={100} y={500} w={820} s={30} gut at="10.64s" lines={[
        {t: '#[ensures(|(fst, snd)| fst <= snd)]', m: 'k'},
        {t: 'pub fn apair() -> (i32, i32) {', m: 'c'},
        {t: '    (0, 1)', m: 'c'},
        {t: '}', m: 'c'},
      ]} marks={[{at: '14.88s', line: 1, a: 10, b: 22, c: C.violet}]} />
      {S.on('12.64s') ? (
        <div style={{position: 'absolute', left: DX, top: DY, opacity: S.lin('12.64s', 12)}}>
          {/* left panel */}
          <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, borderRadius: '12px 0 0 12px', border: `3px solid ${rgba(C.text, 0.7)}`, background: rgba(C.text, 0.06), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{...txt(72, 800, C.text, true)}}>0</div>
            {S.on('15.60s') ? <div style={{marginTop: 12, opacity: S.lin('15.60s', 10)}}><Chip mono color={C.violet} size={28}>fst = 0</Chip></div> : null}
          </div>
          {/* right panel, hinged on the left panel's right edge */}
          <div style={{position: 'absolute', left: PW, top: 0, width: PW, height: PH, transformOrigin: '0 50%', transform: `scaleX(${lerp(-1, 1, open)})`, borderRadius: '0 12px 12px 0', border: `3px solid ${rgba(C.text, 0.7)}`, background: open < 0.5 ? '#3a3328' : rgba(C.text, 0.06), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            {open >= 0.5 ? <>
              <div style={{...txt(72, 800, C.text, true)}}>1</div>
              {S.on('16.64s') ? <div style={{marginTop: 12, opacity: S.lin('16.64s', 10)}}><Chip mono color={C.violet} size={28}>snd = 1</Chip></div> : null}
            </> : <div style={{transform: 'scaleX(-1)', ...txt(48, 800, C.gold, true)}}>(0, 1)</div>}
          </div>
          {S.on('19.16s') ? <div style={{position: 'absolute', left: PW - 44, top: PH / 2 - 44, width: 88, height: 88, borderRadius: 44, background: C.bg, border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: S.lin('19.16s', 10), ...txt(40, 800, C.violet, true)}}>&lt;=</div> : null}
          <Lab x={0} y={PH + 20} s={28} c={C.dim} o={S.lin('12.64s', 12, 8)}>the returned pair, as a diptych</Lab>
        </div>
      ) : null}
    </>
  );
};
