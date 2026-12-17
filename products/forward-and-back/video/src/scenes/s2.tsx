// Scenes for section 2: Returning a borrow: forward and back
import React from 'react';
import {uvTranslate} from '@remotion/effects/translate';
import {mirror} from '@remotion/effects/mirror';
import {C, FONT, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Code, geo, Mark, Lab, Cap, Y22, FTITLE, txt, clamp01, lerp, mix, bump, MONOF, paintFstar, paintRs, PathDraw, Check, Strike, Counter, Rail, Hanger, Garment, Slip, Timeline, FWD, BACK, INK, PAPER, RAILC} from '../motifs';

export const SIG = "fn choose<'a, T>(b: bool, x: &'a mut T, y: &'a mut T) -> &'a mut T {";
const CHOOSE = [
  SIG,
  '    if b { return x; } else { return y; }',
  '}',
  '',
  'fn test_choose() {',
  '    let mut x = 0i32; let mut y = 0i32;',
  '    let z = choose(true, &mut x, &mut y);',
  '    *z = *z + 1;',
  '    assert!(*z == 1);',
  '    assert!(x == 1); assert!(y == 0);',
  '}',
];
const ticks = (ln: string) => { const r: number[] = []; let i = ln.indexOf("&'a"); while (i >= 0) { r.push(i + 1); i = ln.indexOf("&'a", i + 1); } return r; };

// ---------------------------------------------------------------- S2-1 · A function that returns a borrow
export const F06: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 26;
  const g = geo(X, Y, s);
  const tk = ticks(SIG); // the three 'a after &
  const sink = S.on('38.40s') ? S.ease('38.40s', 26) : 0;
  const L10 = CHOOSE[9];
  const pX = L10.indexOf('x =='), pY = L10.indexOf('y ==');
  const xs = [SIG.indexOf('x: &'), SIG.indexOf('y: &')];
  return (
    <>
      <H at="0.4s" color={C.orange}>A function that returns a borrow</H>
      <In at="3.84s" x={0} y={0} from="fade">
        <Code x={X} y={Y} w={1180} h={lerp(484, 112, sink)} s={s} lang="rust" title="Rust" lines={CHOOSE.map((t, i) => i === 0 ? t : {t, o: 1 - sink, dy: sink * 140})} />
      </In>
      {S.on('6.08s') ? xs.map((c, i) => <Mark key={i} g={g} line={1} a={c} b={c + 12} c={C.orange} kind="hl" o={S.lin('6.08s', 10) * (1 - S.lin('11.20s', 10))} />) : null}
      {S.on('11.20s') ? tk.map((c, i) => <Mark key={i} g={g} line={1} a={c} b={c + 2} c={C.orange} kind="fill" o={S.lin('11.20s', 10, i * 3)} pad={2} />) : null}
      {S.on('12.00s') ? (() => {
        const pts = tk.map(c => [g.col(c + 1), g.line(1) - 2]);
        const y0 = g.line(1) - 24;
        const d = `M${pts[0][0] - 60},${y0} C${pts[0][0] - 20},${y0} ${pts[0][0] - 20},${pts[0][1]} ${pts[0][0]},${pts[0][1]} C${pts[0][0] + 20},${y0 - 30} ${pts[1][0] - 20},${y0 - 30} ${pts[1][0]},${pts[1][1]} C${pts[1][0] + 20},${y0 - 30} ${pts[2][0] - 20},${y0 - 30} ${pts[2][0]},${pts[2][1]} C${pts[2][0] + 20},${y0} ${pts[2][0] + 40},${y0} ${pts[2][0] + 70},${y0}`;
        return <Svg><PathDraw d={d} p={S.ease('12.00s', 20)} c={C.orange} w={3} o={1 - 0.5 * sink} /></Svg>;
      })() : null}
      {S.on('12.00s') ? <Lab x={g.col(46)} y={g.line(2) + 4} c={C.orange} s={26} o={S.lin('12.00s', 10, 14) * (1 - sink)}>one region, 'a</Lab> : null}
      {sink < 1 ? <div style={{opacity: 1 - sink}}>
        {S.on('13.64s') ? <Mark g={g} line={7} a={CHOOSE[6].indexOf('&mut x')} b={CHOOSE[6].indexOf(');')} c={C.orange} kind="ring" o={S.lin('13.64s', 10)} /> : null}
        {S.on('16.08s') ? <Mark g={g} line={7} a={4} b={9} c={C.gold} kind="fill" o={S.lin('16.08s', 10)} /> : null}
        {S.on('19.28s') ? <Mark g={g} line={10} a={4} b={L10.length} c={C.gold} kind="hl" o={S.lin('19.28s', 10)} /> : null}
        {S.on('29.84s') ? <Mark g={g} line={8} a={4} b={16} c={C.gold} kind="fill" o={S.lin('29.84s', 10)} /> : null}
        {S.on('32.24s') ? [pX, pY].map((c, i) => <div key={i} style={{position: 'absolute', left: g.col(c) - 6, top: g.line(10) + g.lh - 8, ...txt(32, 900, C.red), opacity: S.lin('32.24s', 8, i * 4)}}>?</div>) : null}
      </div> : null}
      <In at="22.80s" x={1330} y={330} w={500} from="right" dim="34.88s" out="38.40s">
        <div style={{borderRadius: 16, background: '#1a2038', border: `2px solid ${rgba(C.slate, 0.5)}`, padding: '22px 30px'}}>
          <div style={{...txt(24, 700, C.dim), marginBottom: 10}}>the obvious translation</div>
          <div style={{fontFamily: MONOF, fontSize: 36, whiteSpace: 'pre'}}>{paintFstar('if b then x else y')}</div>
          <div style={{...txt(26, 600, C.dim), marginTop: 14, fontStyle: 'italic'}}>and after *z = *z + 1, what are x and y?</div>
        </div>
      </In>
      {/* s2: the counter-top edge */}
      {S.on('38.40s') ? <Counter x={X - 30} y={lerp(g.line(2) + 260, g.line(2) + 4, S.ease('38.40s', 22))} w={1240} h={44} o={S.lin('38.40s', 8)} /> : null}
      <Cap at="42.56s" x={X} y={g.line(2) + 90} c={C.text} s={38}>all the caller sees</Cap>
      {S.on('38.40s') ? <Illus x={X + 1210 - 160} y={g.line(2) + 96} at="38.40s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-2 · Two moments: forward and back
export const F07: React.FC = () => {
  const S = useS();
  const x1 = 160, x2 = 1760, ty = 720, xa = 560, xb = 1360;
  const p = S.ease('3.76s', 22);
  // time scrolling: forward 4.48–8.96 s, backward 17.76–22.56 s; a 25 px periodic texture shifted by uvTranslate
  const fA = S.at('4.48s'), fB = S.at('8.96s'), bA = S.at('17.76s'), bB = S.at('22.56s');
  const fwdOn = S.f >= fA && S.f < fB, backOn = S.f >= bA && S.f < bB;
  const PER = 25, FW = 1650;
  const shift = fwdOn ? ((S.f - fA) * 4.2) % PER : backOn ? -(((S.f - bA) * 4.2) % PER) : 0;
  // tokens
  const BX = xa, BY = 480;
  const intoBag = S.ease('6.08s', 22);
  const out = S.ease('20.84s', 22);
  const zOut = S.ease('8.24s', 18), zBack = S.ease('18.72s', 18);
  const locked = S.on('15.04s') && !S.on('20.84s') ? S.lin('15.04s', 10) * (1 - S.lin('18.72s', 30)) : 0;
  const pulse = S.on('13.04s') ? bump(S.lin('13.04s', 14)) : 0;
  const tok = (t: string, x: number, y: number, c: string, extra?: React.ReactNode, sc = 1) => (
    <div style={{position: 'absolute', left: x - 36, top: y - 36, width: 72, height: 72, borderRadius: 999, background: rgba(c, 0.2), border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(38, 800, c, true), transform: `scale(${sc})`}}>{t}{extra}</div>
  );
  const lockC = mix(C.amber, '#7d86a3', locked);
  const xPos = (i: number) => {
    const sx = 220, sy = BY - 40 + i * 80;
    const ix = BX - 42 + i * 84, iy = BY + 6;
    const t = S.on('20.84s') ? 1 - out : intoBag;
    return [lerp(sx, ix, t), lerp(sy, iy, t)];
  };
  const zp = S.on('18.72s') ? 1 - zBack : zOut;
  const fwdL = S.on('30.88s') ? 'forward function · the call' : 'forward';
  const backL = S.on('32.88s') ? 'backward function · the end of the region' : 'backward';
  return (
    <>
      <H at="0.3s" color={FWD}>Two moments: forward and back</H>
      <In at="1.52s" x={420} y={228} from="down">
        <div style={{fontFamily: MONOF, fontSize: 24, whiteSpace: 'pre', padding: '8px 20px', borderRadius: 12, background: '#0d1328', border: `2px solid ${rgba(C.orange, 0.45)}`}}>{paintRs(SIG.replace(' {', ''))}</div>
      </In>
      {/* the timeline, strip drawn plainly; its tick texture scrolls inside the strip */}
      <Timeline x1={x1} x2={x2} y={ty} xa={xa} xb={xb} p={p} ticks={false} fwd={S.ease('10.24s', 16)} back={S.ease('24.00s', 16)} fwdL={fwdL} backL={backL} />
      {p > 0 ? (
        <div style={{position: 'absolute', left: x1 + 8, top: ty - 11, width: (x2 - x1 - 16) * p, height: 22, overflow: 'hidden', borderRadius: 11}}>
          <Fx x={-PER} y={0} w={FW} h={22} effects={fwdOn || backOn ? [uvTranslate({u: shift / FW, v: 0})] : []}>
            <div style={{position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(90deg, ${rgba(RAILC, 0.5)} 0 3px, transparent 3px ${PER}px)`}} />
          </Fx>
        </div>
      ) : null}
      {fwdOn || backOn ? <Lab x={fwdOn ? x2 - 210 : x1 + 10} y={ty + 26} s={24} c={C.dim}>{fwdOn ? 'time →' : '← time'}</Lab> : null}
      {/* the 'a bubble above the call mark */}
      <In at="6.08s" x={BX - 110} y={BY - 90} w={220} h={180} from="pop">
        <div style={{width: 220, height: 180, borderRadius: 999, border: `4px solid ${C.orange}`, background: rgba(C.orange, 0.08)}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: -44, textAlign: 'center', ...txt(32, 800, C.orange, true)}}>'a</div>
      </In>
      {S.on('6.08s') ? [0, 1].map(i => { const [x, y] = xPos(i); return <React.Fragment key={i}>{tok(i ? 'y' : 'x', x, y, S.on('20.84s') ? C.amber : lockC)}</React.Fragment>; }) : null}
      {locked > 0 ? <svg style={{position: 'absolute', left: BX - 26, top: BY - 92, opacity: locked}} width={52} height={60}><path d="M12,28 L12,18 Q12,4 26,4 Q40,4 40,18 L40,28" fill="none" stroke={C.slate} strokeWidth={5} /><rect x={4} y={26} width={44} height={30} rx={6} fill={C.slate} /></svg> : null}
      {S.on('8.24s') ? tok('z', lerp(BX + 50, BX + 270, zp), lerp(BY, BY - 10, zp), FWD, undefined, 1 + 0.25 * pulse) : null}
      {S.on('22.56s') ? <In at="22.56s" x={xPos(0)[0] - 70} y={xPos(0)[1] - 100} from="pop"><span style={{...txt(24, 800, BACK), background: rgba(BACK, 0.14), border: `2px solid ${BACK}`, borderRadius: 999, padding: '3px 12px'}}>possibly changed</span></In> : null}
      {S.on('3.76s') ? <Illus x={1600} y={920} at="3.76s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-3 · choose_fwd and choose_back
const FB = [
  'let choose_fwd (t : Type) (b : bool) (x : t) (y : t) : result t =',
  '  if b then Return x else Return y',
  '',
  'let choose_back (t : Type) (b : bool) (x : t) (y : t) (ret : t) : result (t & t) =',
  '  if b then Return (ret, y) else Return (x, ret)',
];
const TC = [
  'let test_choose_fwd : result unit =',
  '  i <-- choose_fwd i32 true 0 0;',
  '  z <-- i32_add i 1;',
  '  massert (z = 1);',
  '  (x0, y0) <-- choose_back i32 true 0 0 z;',
  '  massert (x0 = 1);',
  '  massert (y0 = 0);',
  '  Return ()',
];
const Slot: React.FC<{x: number; y: number; t: React.ReactNode; c: string; w?: number; o?: number}> = ({x, y, t, c, w = 170, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 80, borderRadius: 14, border: `3px solid ${c}`, background: rgba(c, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 800, c, true), opacity: o}}>{t}</div>
);
export const F08: React.FC = () => {
  const S = useS();
  const X = 100, Y = 230, s = 24;
  const g = geo(X, Y, s);
  // the flow diagram and its mirror (22.32–24.40 s)
  const DX = 900, DY = 530, DW = 900, DH = 230;
  const m0 = S.at('22.32s'), m1 = S.at('24.40s');
  const mOn = S.f >= m0 && S.f < m1;
  const mp = clamp01((S.f - m0) / (m1 - m0));
  const after = S.on('24.40s') ? S.lin('24.40s', 12) : 0;
  const diagO = S.on('s2') ? 1 - S.lin('s2', 12) : 1;
  const T2Y = 520, t2 = geo(X, T2Y, s);
  const L5 = TC[4];
  const half = (
    <>
      <Slot x={30} y={60} t="x" c={FWD} w={130} />
      <svg style={{position: 'absolute', left: 170, top: 90}} width={120} height={24}><line x1={0} y1={12} x2={100} y2={12} stroke={FWD} strokeWidth={5} /><polygon points="116,12 98,2 98,22" fill={FWD} /></svg>
      <Slot x={295} y={60} t="result" c={FWD} w={150} />
      <Slot x={30} y={150} t="y" c={C.slate} w={130} o={0.5} />
    </>
  );
  return (
    <>
      <H at="0.3s" color={BACK}>choose_fwd and choose_back</H>
      <In at="1.44s" x={0} y={0} from="fade">
        <Code x={X} y={Y} w={1330} s={s} lang="fstar" title={FTITLE} chip={<Y22 />} lines={FB.map((t, i) => ({t, bg: i < 2 && S.on('1.44s') && !S.on('8.24s') ? rgba(FWD, 0.12) : i > 2 && S.on('8.24s') ? rgba(BACK, 0.1 * S.lin('8.24s', 10)) : undefined}))} />
      </In>
      {S.on('3.80s') ? <Mark g={g} line={2} a={2} b={FB[1].length} c={FWD} kind="under" o={S.lin('3.80s', 10)} /> : null}
      {S.on('10.56s') ? <Mark g={g} line={4} a={FB[3].indexOf('(ret')} b={FB[3].indexOf('(ret') + 9} c={BACK} kind="ring" o={S.lin('10.56s', 10)} /> : null}
      {S.on('14.48s') ? <Mark g={g} line={5} a={FB[4].indexOf('Return (ret')} b={FB[4].indexOf('Return (ret') + 15} c={BACK} kind="under" o={S.lin('14.48s', 10)} /> : null}
      {S.on('19.28s') ? <Mark g={g} line={5} a={FB[4].indexOf('Return (x,')} b={FB[4].indexOf('Return (x,') + 15} c={BACK} kind="under" o={S.lin('19.28s', 10)} /> : null}
      {/* the forward flow beside the card, mirrored into the backward one */}
      {diagO > 0 && S.on('s1') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: diagO * S.lin('s1', 12)}}>
          <Lab x={DX + 30} y={DY - 44} c={FWD} s={26}>choose_fwd, b true</Lab>
          {S.on('22.32s') ? <Lab x={DX + 480} y={DY - 44} c={BACK} s={26} o={after}>choose_back, b true</Lab> : null}
          <Fx x={DX} y={DY} w={DW} h={DH} effects={mOn ? [mirror({direction: 'horizontal', position: lerp(0.75, 0.5, Math.min(1, mp * 1.4))})] : []}>
            {half}
          </Fx>
          {S.on('24.40s') ? (
            <div style={{position: 'absolute', left: DX, top: DY, width: DW, height: DH}}>
              <div style={{position: 'absolute', left: 450, top: 0, width: 450, height: DH, transform: 'scaleX(-1)', transformOrigin: '50% 50%', opacity: 1 - after}}><div style={{position: 'absolute', left: -450, top: 0, width: 900, height: DH}}>{half}</div></div>
              <div style={{opacity: after}}>
                <Slot x={455} y={60} t="ret" c={BACK} w={150} />
                <svg style={{position: 'absolute', left: 615, top: 90}} width={120} height={24}><line x1={0} y1={12} x2={100} y2={12} stroke={BACK} strokeWidth={5} /><polygon points="116,12 98,2 98,22" fill={BACK} /></svg>
                <Slot x={740} y={60} t="x" c={BACK} w={130} />
                <Slot x={740} y={150} t="y" c={C.slate} w={130} o={0.5} />
                <Lab x={600} y={168} s={24} c={C.dim}>untouched</Lab>
              </div>
            </div>
          ) : null}
          <div style={{position: 'absolute', left: DX + 449, top: DY + 20, width: 2, height: DH - 40, background: rgba(C.dim, 0.4)}} />
          <Cap at="24.40s" x={DX + 30} y={DY + DH + 20} c={C.text} s={30}>the assignments, reversed</Cap>
          <Illus x={DX + DW - 170} y={DY + DH + 26} />
        </div>
      ) : null}
      {/* s2: the translated test */}
      <In at="s2" x={0} y={0} from="up">
        <Code x={X} y={T2Y} w={760} s={s} lang="fstar" title={FTITLE} chip={<Y22 />} lines={TC} />
      </In>
      {S.on('27.60s') ? <Mark g={t2} line={2} a={2} b={TC[1].length} c={FWD} kind="hl" o={S.lin('27.60s', 10)} /> : null}
      {S.on('29.36s') ? <Mark g={t2} line={3} a={2} b={TC[2].length} c={C.gold} kind="hl" o={S.lin('29.36s', 10)} /> : null}
      {S.on('33.20s') ? <Mark g={t2} line={5} a={2} b={L5.length} c={BACK} kind="hl" o={S.lin('33.20s', 10)} /> : null}
      {S.on('33.20s') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('33.20s', 12)}}>
          <Timeline x1={960} x2={1800} y={640} xa={1110} xb={1600} s={1} fwd={1} back={1} fwdL="choose_fwd" backL="choose_back" />
          <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
            <circle cx={1600} cy={640} r={14} fill={BACK} />
            <PathDraw d={`M1600,654 C1600,${t2.line(5) + 20} 1300,${t2.line(5) + t2.lh / 2} ${t2.col(L5.length) + 16},${t2.line(5) + t2.lh / 2}`} p={S.ease('33.20s', 18, 6)} c={BACK} w={3} />
          </svg>
        </div>
      ) : null}
      {S.on('39.08s') ? [6, 7].map((ln, i) => <Check key={i} x={t2.col(TC[ln - 1].length) + 18} y={t2.line(ln) + 4} s={26} p={S.lin('39.08s', 10, i * 4)} />) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-4 · Pause: choose_back true 0 0 1
export const F09: React.FC = () => {
  const S = useS();
  const Q = 'choose_back i32 true 0 0 1';
  const qs = 58, qcw = qs * 0.6;
  const qx = 960 - ((Q.length + 4) * qcw) / 2, qy = 300;
  const lit = (k: string, a: number, b: number, c: string) => S.on(k) ? <div style={{position: 'absolute', left: qx + a * qcw - 6, top: qy + 2, width: (b - a) * qcw + 12, height: qs * 1.3, borderRadius: 10, background: rgba(c, 0.22), border: `2px solid ${c}`, opacity: S.lin(k, 8)}} /> : null;
  const REM = 'if b then Return (ret, y) else Return (x, ret)';
  const rs = 30, rx = 960 - (REM.length * rs * 0.6) / 2, ry = 430;
  const slipX = 980, slipY = 580;
  const drop = S.ease('17.00s', 16);
  return (
    <>
      <H at="0.2s" color={BACK}>Try this one</H>
      <Ring x={1760} y={190} />
      <In at="0.00s" x={0} y={0} from="fade">
        {lit('4.08s', 16, 20, C.amber)}
        {S.on('5.84s') ? <>{lit('5.84s', 21, 22, C.amber)}{lit('5.84s', 23, 24, C.amber)}</> : null}
        {lit('6.72s', 25, 26, BACK)}
        <div style={{position: 'absolute', left: qx, top: qy, fontFamily: MONOF, fontSize: qs, whiteSpace: 'pre', lineHeight: 1.3}}>{paintFstar(Q)}<span style={{color: C.dim}}> = ?</span></div>
        <div style={{position: 'absolute', left: rx, top: ry, fontFamily: MONOF, fontSize: rs, whiteSpace: 'pre', opacity: 0.55, lineHeight: 1.3}}>{paintFstar(REM)}</div>
      </In>
      {S.on('14.92s') ? <div style={{position: 'absolute', left: rx + 5 * rs * 0.6 - 6, top: ry - 2, width: 20 * rs * 0.6 + 12, height: rs * 1.3 + 6, borderRadius: 8, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.12), opacity: S.lin('14.92s', 10)}} /> : null}
      {/* s1: the answer and the return slip */}
      <In at="12.56s" x={300} y={610} from="up">
        <div style={{fontFamily: MONOF, fontSize: 60, fontWeight: 700, color: C.gold, whiteSpace: 'pre'}}>Return (1, 0)</div>
      </In>
      {S.on('12.56s') ? (
        <Slip x={slipX} y={slipY} w={330} title="return slip" dx={(1 - S.ease('12.56s', 16)) * 120} o={S.lin('12.56s', 10)}>
          {['x', 'y'].map((n, i) => (
            <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, height: 64, borderBottom: `2px solid ${rgba(INK, 0.25)}`}}>
              <span style={{...txt(34, 800, INK, true), width: 40}}>{n}</span>
              {i === 0 && S.on('17.00s') ? <span style={{...txt(44, 800, BACK, true), transform: `translateY(${(1 - drop) * -90}px)`, opacity: Math.min(1, drop * 2)}}>1</span> : null}
              {i === 1 && S.on('18.36s') ? <span style={{...txt(44, 800, INK, true), opacity: S.lin('18.36s', 10)}}>0</span> : null}
              {i === 1 && S.on('18.36s') ? <span style={{...txt(24, 700, '#7a6b4e'), opacity: S.lin('18.36s', 10)}}>unchanged</span> : null}
            </div>
          ))}
        </Slip>
      ) : null}
      {S.on('21.16s') ? (
        <div style={{position: 'absolute', left: 1360, top: 640, opacity: S.lin('21.16s', 10)}}>
          {['assert!(x == 1);', 'assert!(y == 0);'].map((t, i) => (
            <div key={i} style={{position: 'relative', fontFamily: MONOF, fontSize: 32, whiteSpace: 'pre', height: 56}}>{paintRs(t)}
              {S.on(i ? '24.00s' : '22.68s') ? <Check x={330} y={4} s={34} p={S.lin(i ? '24.00s' : '22.68s', 10)} /> : null}
            </div>
          ))}
          <Lab x={0} y={-44} s={24} c={C.dim}>the Rust test</Lab>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S2-5 · A lens, with more than one target
export const F10: React.FC = () => {
  const S = useS();
  const RY = 430, hx = 380, hy = 780, CY = 860;
  const down = S.ease('4.64s', 22), up = S.ease('9.52s', 24);
  const gy0 = RY + 92, gy1 = CY - 118; // garment top when hung / on the counter
  const gt = S.on('9.52s') ? lerp(gy1, gy0, up) : lerp(gy0, gy1, down);
  const gxOff = S.on('9.52s') ? -bump(up) * 40 : bump(down) * 40;
  const rings = S.on('18.88s') ? S.lin('18.88s', 10) : 0;
  const sigLine = SIG.replace(' {', '');
  return (
    <>
      <H at="0.3s" color={BACK}>A lens, with more than one target</H>
      <Rail x1={160} x2={1000} y={RY} p={S.ease('0.64s', 18)} />
      <Counter x={100} y={CY} w={1000} h={44} o={S.lin('0.64s', 12)} />
      {S.on('0.64s') ? <>
        <Hanger x={hx} y={RY} name="x" o={S.lin('0.64s', 12)} />
        <Hanger x={hy} y={RY} name="y" o={S.lin('0.64s', 12)} dim={S.on('5.60s') && !S.on('15.36s') ? S.lin('5.60s', 10) : 0}>
          <Garment v="" />
        </Hanger>
        <div style={{position: 'absolute', left: hx - 75 + gxOff, top: gt}}><Garment v="" /></div>
        <Illus x={160} y={940} />
      </> : null}
      <In at="4.64s" x={hx + 100} y={gy1 + 30} from="fade" out="9.52s"><span style={{...txt(32, 800, FWD)}}>get = forward</span></In>
      <Svg>
        {S.on('9.52s') ? <PathDraw d={`M${hx - 90},${gy1 + 40} C${hx - 200},${gy1 - 60} ${hx - 200},${RY + 60} ${hx - 40},${RY + 50}`} p={S.ease('9.52s', 22)} c={BACK} w={5} /> : null}
        {S.on('15.36s') ? <PathDraw d={`M${hx + 80},${gy1 + 60} C${hx + 260},${gy1 + 60} ${hy - 160},${RY + 200} ${hy - 30},${RY + 60}`} p={S.ease('15.36s', 22)} c={BACK} w={5} dash="14 10" /> : null}
        {rings > 0 ? [hx, hy].map((x, i) => <circle key={i} cx={x} cy={RY - 2} r={42} fill="none" stroke={BACK} strokeWidth={5} opacity={rings} />) : null}
      </Svg>
      <In at="9.52s" x={hx - 90} y={RY + 250} from="fade"><span style={{...txt(32, 800, BACK)}}>put = backward</span></In>
      <Cap at="18.88s" x={160} y={RY - 120} c={BACK} s={32}>the put may update either</Cap>
      {/* s2: the shape comes from the signature */}
      <In at="23.32s" x={740} y={246} from="down">
        <div style={{fontFamily: MONOF, fontSize: 24, whiteSpace: 'pre', padding: '8px 18px', borderRadius: 12, background: '#0d1328', border: `2px solid ${rgba(C.orange, 0.45)}`}}>{paintRs(sigLine)}</div>
      </In>
      {S.on('23.32s') ? <Svg><PathDraw d={`M1740,300 C1740,420 1500,430 1500,520`} p={S.ease('23.32s', 18, 8)} c={C.slate} w={3} /></Svg> : null}
      <In at="23.32s" d={14} x={1200} y={530} from="up">
        <div style={{fontFamily: MONOF, fontSize: 32, whiteSpace: 'pre', padding: '14px 24px', borderRadius: 14, background: '#0d1328', border: `2px solid ${rgba(C.violet, 0.5)}`}}>{paintFstar('(ret : t) : result (t & t)')}</div>
        <div style={{...txt(24, 700, C.dim), marginTop: 8}}>choose_back's type</div>
      </In>
      <Cap at="23.32s" d={20} x={1200} y={680} c={C.text} s={30}>from the signature alone</Cap>
      {([['26.72s', 'inlining', 780], ['28.64s', 'whole-program analysis', 860]] as [string, string, number][]).map(([k, t, y]) => (
        <In key={k} at={k} x={1200} y={y} from="fade">
          <span style={{position: 'relative', ...txt(30, 700, C.dim), border: `2px solid ${rgba(C.dim, 0.5)}`, borderRadius: 999, padding: '4px 18px'}}>{t}<Strike p={S.lin(k, 12, 8)} /></span>
        </In>
      ))}
    </>
  );
};
