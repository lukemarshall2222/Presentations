// Cold open: thirty lines fold into one; the title on the course map.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {LeanCard, paintLean, leanGeom} from '../lean';
import {Illus, Lab, Tick} from '../motifs';
import {Tx, ValCard, Slot, Pen, COURSE_PTS, lerp, cl01, smooth, mix, mono, settle} from '../world';
import {Course, MAP} from '../course';
import {BINTREE_HAND, DERIVE_BINTREE} from '../code';

// ------------------------------------------------------------------ S0001 Thirty lines, or one
const HL = BINTREE_HAND.split('\n');
const COLS = [{x: 90, y: 290, from: 0, to: 14}, {x: 974, y: 290, from: 15, to: 26}];
const CS = 26, CW = 860;
const DER = {x: 500, y: 300, s: 32};
export const S0001: React.FC = () => {
  const S = useS();
  const lh = CS * 1.45;
  const fold = S.on('fold') ? S.lin('fold', 34) : 0;
  const fe = smooth(fold);
  // lines appear top-down: the first card from {tree}, the second from {hash}
  const shown = (i: number) => {
    const c = i < 14 ? 0 : 1;
    const t0 = c === 0 ? S.at('tree', 6) + i * 3 : S.at('hash') + (i - 15) * 3;
    return S.f >= t0 ? cl01((S.f - t0) / 5) : 0;
  };
  const count = fold > 0.5 ? 1 : HL.reduce((n, _, i) => n + (shown(i) >= 1 ? 1 : 0), 0);
  // the reading band: on {scroll} it walks down both cards, line by line
  const band = S.on('scroll') ? interpolate(S.f, [S.at('scroll', 4), S.at('fold', -8)], [0, 26], CL) : -1;
  const region = (i: number) => (S.on('eq') && !S.on('hash') && i >= 4 && i <= 13) || (S.on('hash') && !S.on('scroll') && i >= 15);
  const gT = leanGeom(DER.x, DER.y, DER.s);
  const derIn = S.on('fold', 26);
  // counter position: over the second card, then beside the one line
  const cx = lerp(1660, DER.x + 900 + 30, fe), cy = lerp(226, DER.y + 4, fe);
  const fills = S.on('fills') ? S.sp('fills') : 0, fillBody = S.ease('fills', 18, 16);
  const conv = S.on('conv') ? S.lin('conv', 26) : 0;
  const land = settle(conv);
  const ok = S.ease('conv', 10, 26);
  return (<>
    {/* the two hand-written cards, folding into one line on {fold} */}
    {fold < 1 ? COLS.map((c, k) => {
      const n = c.to - c.from;
      const vis = k === 0 ? S.sp('tree') : S.on('hash') ? S.sp('hash') : 0;
      if (vis <= 0) return null;
      const h0 = n * lh + CS;
      const x = lerp(c.x, DER.x, fe), y = lerp(c.y, DER.y, fe), w = lerp(CW, 900, fe), h = lerp(h0, DER.s * 1.45 + DER.s, fe);
      return <div key={k} style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)', opacity: Math.min(1, vis * 1.5) * (1 - cl01((fold - 0.75) * 4)), transform: `translateY(${(1 - vis) * 30}px)`}} />;
    }) : null}
    {fold < 1 ? HL.map((t, i) => {
      const c = i < 14 ? COLS[0] : COLS[1];
      const r = i < 14 ? i : i - 15;
      if (i === 14) return null;
      const sh = shown(i);
      if (sh <= 0) return null;
      const x0 = c.x + CS * 0.8 + 2, y0 = c.y + CS * 0.5 + r * lh;
      // concertina: every line slides to the one line's place, tilting alternately and flattening
      const st = cl01(fold * 1.25 - (Math.abs(r - 6) / 26) * 0.25);
      const se = smooth(st);
      const x = lerp(x0, gT.col(0), se), y = lerp(y0, gT.line(1), se);
      const tilt = (r % 2 ? 1 : -1) * 78 * Math.sin(Math.min(1, st) * Math.PI * 0.5);
      const sc = 1 - 0.85 * se;
      const inBand = band >= 0 && Math.floor(band) === i;
      const lit = region(i);
      return (
        <div key={i} style={{position: 'absolute', left: x, top: y, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: CS, whiteSpace: 'pre', opacity: sh * (1 - cl01((st - 0.7) * 3.3)),
          transform: `perspective(700px) rotateX(${tilt}deg) scaleY(${sc})`, transformOrigin: '0 50%'}}>
          {inBand ? <div style={{position: 'absolute', left: -CS * 0.8 + 2, top: 0, width: CW - 4, height: lh, background: rgba(C.gold, 0.14), borderLeft: `5px solid ${C.gold}`}} /> : null}
          {lit ? <div style={{position: 'absolute', left: -CS * 0.8 + 2, top: 0, width: 5, height: lh, background: C.blue}} /> : null}
          <span style={{position: 'relative'}}>{paintLean(t || ' ', i)}</span>
        </div>
      );
    }) : null}
    {derIn ? <LeanCard x={DER.x} y={DER.y} w={900} s={DER.s} lines={[DERIVE_BINTREE]} at="fold" d={26} from="pop" /> : null}
    {derIn ? <Illus x={DER.x + 900 - 166} y={DER.y + 100} t="for example" o={S.ease('fold', 10, 30)} /> : null}
    {/* labels for the two hand-written parts */}
    {S.on('eq') && fold < 0.2 ? <Lab x={COLS[0].x + 10} y={COLS[0].y + 14 * lh + CS + 16} s={24} c={C.blue} o={S.ease('eq', 10) * (1 - fold * 5)}>equality, written by hand</Lab> : null}
    {S.on('hash') && fold < 0.2 ? <Lab x={COLS[1].x + 10} y={COLS[1].y + 11 * lh + CS + 16} s={24} c={C.blue} o={S.ease('hash', 10, 12) * (1 - fold * 5)}>hash, written by hand</Lab> : null}
    {/* the line counter */}
    {S.on('tree', 6) ? (
      <div style={{position: 'absolute', left: cx, top: cy, display: 'flex', alignItems: 'baseline', gap: 10, padding: '4px 16px', borderRadius: 12, background: rgba(fold > 0.5 ? C.green : C.gold, 0.12), border: `2px solid ${rgba(fold > 0.5 ? C.green : C.gold, 0.7)}`, transform: `scale(${1 + 0.25 * Math.sin(cl01((fold - 0.5) * 4) * Math.PI)})`, transformOrigin: '0 50%'}}>
        <span style={{fontFamily: mono, fontSize: 34, fontWeight: 700, color: fold > 0.5 ? C.green : C.gold, minWidth: 44, textAlign: 'right'}}>{count}</span>
        <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>{count === 1 ? 'line' : 'lines'}</span>
      </div>
    ) : null}
    {/* a method left out, filled in */}
    {fills > 0 ? (
      <div style={{position: 'absolute', left: 250, top: 560, width: 640, opacity: Math.min(1, fills * 1.5), transform: `translateY(${(1 - fills) * 40}px)`}}>
        <div style={{borderRadius: 18, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(C.violet, 0.6)}`, borderTop: `6px solid ${C.violet}`, padding: '18px 24px', boxShadow: '0 18px 40px rgba(0,0,0,0.45)'}}>
          <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.violet, marginBottom: 12}}>a class with two methods</div>
          <div style={{display: 'flex', gap: 14, alignItems: 'center', marginBottom: 12}}>
            <div style={{width: 160, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text}}>written</div>
            <div style={{flex: 1, height: 52, borderRadius: 10, background: rgba(C.blue, 0.22), border: `2px solid ${C.blue}`}} />
          </div>
          <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
            <div style={{width: 160, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>left out</div>
            <div style={{flex: 1, height: 52, borderRadius: 10, border: `2px dashed ${C.dim}`, position: 'relative', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fillBody * 100}%`, background: rgba(C.blue, 0.12)}} />
              <div style={{position: 'absolute', left: 14, top: 10, fontFamily: FONT, fontSize: 25, fontWeight: 600, color: rgba(C.blue, 0.9), opacity: fillBody}}>filled in for you</div>
            </div>
          </div>
        </div>
      </div>
    ) : null}
    {/* a Pos card into a Nat slot */}
    {S.on('conv') ? <Svg>
      <g opacity={S.ease('conv', 8)}>
        <Slot x={1400} y={690} w={210} h={120} type="Nat" lit={ok} />
        <Tx x={1400} y={810} s={24} c={C.dim} w={600}>a slot for a Nat</Tx>
      </g>
      <ValCard x={lerp(1760, 1400, land)} y={lerp(560, 690, land)} t="2" type={ok > 0.5 ? undefined : 'Pos'} s={40} w={150} rot={lerp(12, 0, land)} />
    </Svg> : null}
    {S.on('conv') ? <Tick x={1530} y={610} at="conv" d={28} s={46} /> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title
const SHEET = {x: 110, y: 196, w: 1700, h: 780};
const sx = (X: number) => 860 + X * 142, sy = (Y: number) => 700 - Y * 100;
export const S0002: React.FC = () => {
  const S = useS();
  const enter = S.sp('map', 0, {damping: 18});
  const print = S.ease('map', 26, 8);
  const title = S.ease('title', 22), sub = S.ease('sub', 22);
  const ctrls = COURSE_PTS.map(([X, Y]) => ({x: sx(X), y: sy(Y)}));
  // the pen hovers over the course and never touches down
  const t = S.f / 30;
  const hx = SHEET.x + 1250 + Math.sin(t * 0.9) * 40, hy = SHEET.y + 430 + Math.cos(t * 0.7) * 18;
  return (<>
    <Svg style={{opacity: Math.min(1, enter * 1.4), transform: `translateY(${(1 - enter) * 60}px)`}}>
      <Course x={SHEET.x} y={SHEET.y} w={SHEET.w} h={SHEET.h} ctrls={ctrls} r={34} draw={print} seed="wfy" />
      {/* the map's margin: a white title block */}
      <g transform={`translate(${SHEET.x + 40},${SHEET.y + 40})`}>
        <rect x={0} y={0} width={640} height={SHEET.h - 80} rx={4} fill={MAP.paper} stroke={MAP.ink} strokeWidth={2} opacity={0.97} />
        <rect x={30} y={SHEET.h - 200} width={240} height={14} fill={MAP.ink} /><rect x={30} y={SHEET.h - 200} width={60} height={14} fill={MAP.paper} stroke={MAP.ink} strokeWidth={2} /><rect x={150} y={SHEET.h - 200} width={60} height={14} fill={MAP.paper} stroke={MAP.ink} strokeWidth={2} />
        <Tx x={30} y={SHEET.h - 150} s={22} c={MAP.ink} a="start" w={600}>scale 1 : 10 000</Tx>
        <polygon points="560,560 580,500 600,560" fill={MAP.north} /><Tx x={580} y={490} s={24} c={MAP.north}>N</Tx>
      </g>
    </Svg>
    <div style={{position: 'absolute', left: SHEET.x + 80, top: SHEET.y + 110, width: 560, opacity: title, transform: `translateY(${(1 - title) * 20}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 92, fontWeight: 800, lineHeight: 1.02, color: MAP.ink}}>Written for You</div>
      <div style={{width: 120 * title, height: 8, background: MAP.mag, borderRadius: 4, marginTop: 22}} />
    </div>
    <div style={{position: 'absolute', left: SHEET.x + 80, top: SHEET.y + 370, width: 540, fontFamily: FONT, fontSize: 36, fontWeight: 600, lineHeight: 1.3, color: '#4b4f57', opacity: sub, transform: `translateY(${(1 - sub) * 16}px)`}}>hashing, deriving, functors and coercions</div>
    <Svg style={{opacity: S.ease('map', 18, 20)}}><Pen x={hx} y={hy} lift={46 + Math.sin(t * 1.3) * 10} /></Svg>
    <Illus x={SHEET.x + SHEET.w - 190} y={SHEET.y + SHEET.h + 10} t="illustration" o={print} />
  </>);
};
