// Scenes for section 0: Cold open
import React from 'react';
import {C, M, FONT, MONO, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Term, ErrBlock, paintRust} from '../verus';
import {Illus} from '../fx';
import {FinePage, fileGeo, SPOTS, FCW, PAGE_W, CORNER, Corner, Lb, lerp, clamp01, StrikeBar} from '../motifs';

// ---------------------------------------------------------------- F01 Can you read every line?
const PX = 140, PY = 30;
const STROKE_T: Record<number, number[]> = {1: [12.2], 2: [14.6, 14.9], 3: [17.3], 4: [19.1], 5: [22.4, 23.5], 6: [24.5], 7: [26.6], 8: [28.1], 9: [30.6]};
/** The gold highlighter pen, tip at (x, y). */
const Pen: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}} width={1} height={1}>
    <g transform="rotate(-38)">
      <path d="M0,0 L22,-9 L22,9 Z" fill={C.gold} />
      <rect x={22} y={-13} width={30} height={26} rx={3} fill="#c99a3e" />
      <rect x={52} y={-15} width={150} height={30} rx={8} fill="#f3efe6" />
      <rect x={52} y={-15} width={150} height={9} rx={4} fill={rgba(C.gold, 0.7)} />
      <rect x={196} y={-15} width={30} height={30} rx={8} fill={C.gold} />
    </g>
  </svg>
);
export const F01: React.FC = () => {
  const S = useS();
  const g = fileGeo(31);
  // every stroke as an event, in order, with its start and end point on screen
  const ev: {t: number; n: number; x0: number; x1: number; y: number}[] = [];
  Object.entries(STROKE_T).forEach(([n, ts]) => ts.forEach((t, k) => {
    const s = SPOTS[+n][k];
    ev.push({t, n: +n, x0: PX + g.x(s.col, s.a), x1: PX + g.x(s.col, s.b), y: PY + g.y(s.line) + g.lh * 0.75});
  }));
  ev.sort((a, b) => a.t - b.t);
  // the hover over bit_len_ends before the bare n
  const hover = {x: PX + g.x('A', 9), y: PY + g.y(18) + g.lh * 0.75};
  let px = 1500, py = 560;
  const f = S.f;
  for (let i = 0; i < ev.length; i++) {
    const e = ev[i], a = S.at(`${e.t}s`);
    const prev = i ? ev[i - 1] : null;
    const from = prev ? {x: prev.x1, y: prev.y} : {x: 1500, y: 560};
    const to = e.n === 9 ? hover : {x: e.x0, y: e.y};
    const glideStart = e.n === 9 ? S.at('29.4s') : a - 12;
    if (f < glideStart) break;
    const gp = interpolate(f, [glideStart, e.n === 9 ? S.at('29.7s') : a], [0, 1], CL);
    px = lerp(from.x, to.x, gp); py = lerp(from.y, to.y, gp);
    if (e.n === 9 && f >= S.at('29.7s')) {
      // hovers, finds no keyword, moves to the bare n
      const hp = interpolate(f, [S.at('29.7s'), S.at('30.5s')], [0, 1], CL);
      px = lerp(hover.x, e.x0, hp) + Math.sin(f / 2.5) * 6 * (1 - hp); py = hover.y - 8 * Math.sin(hp * Math.PI);
    }
    if (f >= a) { const sp = clamp01((f - a) / 8); px = lerp(e.x0, e.x1, sp); py = e.y; }
  }
  const penOn = S.on('s2') && !S.on('31.6s');
  const penO = S.lin('s2', 10) * (1 - S.lin('31.6s', 10));
  return (
    <>
      <div style={{position: 'absolute', left: PX, top: PY}}>
        <FinePage strokes={(n, k) => S.lin(`${STROKE_T[n][k]}s`, 8)} tabs={n => S.on(`${STROKE_T[n][0]}s`) ? S.sp(`${STROKE_T[n][0]}s`, 4) : 0} />
      </div>
      <Term x={PX + 60} y={PY + 716} w={700} s={22} at="s1" title="verus 01_fine_print.rs" rows={[{t: 'verification results:: 5 verified, 0 errors', c: C.green}]} />
      {penOn ? <Pen x={px} y={py} o={penO} /> : null}
      <Lb x={PX} y={PY + g.h + 14} s={30} w={800} c={C.gold} at="32.6s">explained: 0 / 9</Lb>
      <Illus x={PX + PAGE_W - 520} y={PY + g.h + 18} t="file written for this video" />
    </>
  );
};

// ---------------------------------------------------------------- F02 One arrow, one character
const ZS = 38, ZX = 240, ZY = 250, ZLH = ZS * 1.5;
export const F02: React.FC = () => {
  const S = useS();
  const cw = ZS * 0.6;
  const flip = S.ease('s1', 16);
  const glyph = flip < 0.5 ? '<==' : '==>';
  const fold = S.on('s3');
  const zoomO = 1 - S.lin('s3', 8);
  const push = S.ease(0, 40);
  // caret walks the last line right to left
  const walk = interpolate(S.f, [S.at('5.4s'), S.at('7.6s')], [0, 1], CL);
  const caretOn = S.on('5.4s') && !S.on('s1');
  const cx = lerp(ZX + 40 + 22 * cw, ZX + 40 + 8 * cw, walk), cwid = lerp(14, 9, walk) * cw;
  const reading = 'if v is empty, then r is None';
  const typed = Math.round(reading.length * interpolate(S.f, [S.at('7.4s'), S.at('9.6s')], [0, 1], CL));
  const L = [
    {t: 'fn first_digit(v: &Vec<char>) -> (r: Option<u32>)', m: M.ex},
    {t: '    ensures', m: M.ex},
    {t: '        r matches Some(d) ==> d < 10,', m: M.sp},
  ];
  const red = S.lin('s1', 10, 10);
  // the fold: half, half again, then off to the corner
  const fp1 = S.ease('s3', 12, 6), fp2 = S.ease('s3', 12, 20), fp3 = S.ease('s3', 20, 34);
  const g = fileGeo(31);
  const sc0 = 0.6;
  const fx = lerp(960 - (PAGE_W * sc0) / 2, CORNER.x, fp3), fy = lerp(540 - (g.h * sc0) / 2, CORNER.y, fp3);
  const scl = lerp(sc0, CORNER.sc, fp3);
  return (
    <>
      <div style={{opacity: zoomO}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${lerp(0.9, 1, push)})`, transformOrigin: '40% 30%'}}>
          <div style={{position: 'absolute', left: ZX, top: ZY - 30, width: 1440, height: ZLH * 4 + 60, borderRadius: 18, background: '#111318', border: `2px solid ${C.line}`}} />
          {L.map((l, i) => (
            <div key={i} style={{position: 'absolute', left: ZX + 40, top: ZY + i * ZLH, fontFamily: MONO, fontSize: ZS, lineHeight: `${ZLH}px`, whiteSpace: 'pre', color: C.text}}>
              <div style={{position: 'absolute', left: -22, top: ZLH * 0.14, width: 7, height: ZLH * 0.72, borderRadius: 3, background: l.m}} />
              {paintRust(l.t, i)}
            </div>
          ))}
          <div style={{position: 'absolute', left: ZX + 40, top: ZY + 3 * ZLH, fontFamily: MONO, fontSize: ZS, lineHeight: `${ZLH}px`, whiteSpace: 'pre', color: C.text, display: 'flex'}}>
            <div style={{position: 'absolute', left: -22, top: ZLH * 0.14, width: 7, height: ZLH * 0.72, borderRadius: 3, background: red > 0 ? (red > 0.5 ? M.bad : M.sp) : M.sp}} />
            <span>{paintRust('        r is None ', 'a')}</span>
            <span style={{display: 'inline-block', perspective: 400}}>
              <span style={{display: 'inline-block', transform: `rotateY(${flip * 180 + (flip >= 0.5 ? 180 : 0)}deg)`, color: flip > 0 ? C.gold : M.pf, fontWeight: 700}}>{glyph}</span>
            </span>
            <span>{paintRust(' v@.len() == 0,', 'b')}</span>
          </div>
          {red > 0 ? <div style={{position: 'absolute', left: ZX + 40 + 8 * cw, top: ZY + 4 * ZLH - 6, width: 27 * cw * red, height: 5, borderRadius: 3, background: M.bad}} /> : null}
          {caretOn ? (
            <div style={{position: 'absolute', left: cx, top: ZY + 4 * ZLH - 8, width: cwid, height: 6, borderRadius: 3, background: C.gold}}>
              <div style={{position: 'absolute', left: -14, top: -9, width: 0, height: 0, borderTop: '12px solid transparent', borderBottom: '12px solid transparent', borderRight: `16px solid ${C.gold}`}} />
            </div>
          ) : null}
          {S.on('7.4s') ? <div style={{position: 'absolute', left: ZX + 40, top: ZY + 4 * ZLH + 24, fontFamily: FONT, fontSize: 36, fontWeight: 700, fontStyle: 'italic', color: S.on('s1') ? rgba(C.gold, 0.4) : C.gold, whiteSpace: 'pre'}}>{reading.slice(0, typed)}</div> : null}
        </div>
        <ErrBlock x={240} y={600} w={1040} s={24} at="12.6s" msg="postcondition not satisfied" src="        r is None ==> v@.len() == 0," caret={[8, 27]} label="failed this postcondition" extra={[{t: '   = at the end of the function body', c: C.dim}]} results={[4, 1]} />
        {/* for example: ['x'] goes in, None comes out */}
        {S.on('21.7s') ? (
          <>
            <In at="21.7s" x={1330} y={560} w={420} from="fade">
              <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, textAlign: 'center', position: 'relative'}}>
                None ⇒ <span style={{color: S.on('24.2s') ? C.red : C.text}}>empty</span>
                <StrikeBar x={262} y={20} w={110} p={S.lin('24.2s', 8)} />
              </div>
            </In>
            {(() => {
              const drop = S.ease('21.7s', 16, 4), out = S.ease('21.7s', 16, 26);
              return (
                <>
                  <div style={{position: 'absolute', left: 1440, top: lerp(600, 660, drop), opacity: 1 - S.lin('21.7s', 6, 20), width: 80, height: 70, border: `3px solid ${C.blue}`, borderRadius: 8, background: rgba(C.blue, 0.15), fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text, textAlign: 'center', lineHeight: '70px'}}>'x'</div>
                  <div style={{position: 'absolute', left: 1370, top: 740, width: 300, height: 100, borderRadius: 14, border: `3px solid ${C.blue}`, background: '#111318', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.blue, textAlign: 'center', lineHeight: '100px'}}>first_digit</div>
                  {out > 0 ? <div style={{position: 'absolute', left: 1450, top: lerp(800, 870, out), opacity: out, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: '#e6c07b'}}>None</div> : null}
                </>
              );
            })()}
            <Illus x={1370} y={960} t="for example" at="21.7s" />
            <Lb x={1360} y={510} s={26} c={C.dim} at="21.7s">a vector holding 'x'</Lb>
          </>
        ) : null}
      </div>
      {fold ? (
        <>
          {fp3 < 1 ? (
            <div style={{position: 'absolute', left: fx, top: fy, width: PAGE_W, height: g.h, transform: `scale(${scl})`, transformOrigin: '0 0', opacity: S.lin('s3', 6)}}>
              <div style={{width: PAGE_W, height: g.h, transformOrigin: 'top left', transform: `perspective(2400px) scaleY(${1 - 0.5 * fp1 * (1 - fp3)}) scaleX(${1 - 0.5 * fp2 * (1 - fp3)})`}}>
                <FinePage tabs={() => 1} />
                <div style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: g.h, background: `linear-gradient(180deg, transparent 45%, ${rgba('#000', 0.35 * fp1)} 50%, transparent 55%)`, borderRadius: 16}} />
              </div>
            </div>
          ) : <Corner />}
          <In at="s3" d={38} x={0} y={440} w={1920} from="pop">
            <div style={{fontFamily: FONT, fontSize: 120, fontWeight: 800, color: C.text, textAlign: 'center', letterSpacing: -1}}>The Fine Print</div>
          </In>
        </>
      ) : null}
    </>
  );
};
