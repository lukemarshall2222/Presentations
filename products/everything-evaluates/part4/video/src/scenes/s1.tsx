// Scenes for section 1: Characters, strings and slices (S1-1 … S1-5)
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {LeanCard, Info, Nope} from '../lean';
import {Illus} from '../fx';
import {Glyphs, Bed, G, Sort, Stick, SortLine, sortLayout, lineW, Frisket, Gauge, Cap, Lit, L, Mark, txt, lerp, clamp01, bump, mix, useE} from '../motifs';

const chs = (s: string) => s.split('');

// ================================================================ S1-1 Characters and strings
export const F05: React.FC = () => {
  const S = useS();
  const e = useE();
  // phase 1: two sticks
  const SW = 100, SH = 132, GP = 8;
  const A = ['H', 'e', 'l', 'l', 'o', ',', ' ', 'w', 'o', 'r', 'l', 'd'];
  const slA = sortLayout(A, 120, SW, GP);
  const B = ['w', 'o', 'r', 'l', 'd'];
  const slB = sortLayout(B, 1220, SW, GP);
  const tip = (i: number) => e('15.32s', 16, i * 3);
  const p1 = S.on('s1') ? S.lin('s1', 10) * (1 - (S.on('s2') ? S.lin('s2', 8) : 0)) : 0;
  // phase 2
  const p2 = S.on('s2') ? S.lin('s2', 10, 6) : 0;
  const H5 = ['H', 'e', 'l', 'l', 'o', '!'];
  const slH = sortLayout(H5, 120, SW, GP);
  const bang = e('20.24s', 14);
  const swing = e('24.40s', 22);
  const g: G[] = [
    {t: '#eval String.push "Hello" \'!\'', a: [0, 0]},
    {t: '#eval', a: [1, 0], o: e('24.40s', 8)},
    {t: '"Hello"', a: [0, 18], b: [1, 6], p: swing, o: swing > 0 ? 1 : 0, dy: -46 * bump(swing)},
    {t: '.push', a: [1, 13], o: e('24.40s', 8, 10)},
    {t: "'!'", a: [1, 19], o: e('24.40s', 8, 10)},
  ];
  const again = S.on('28.52s') ? bump(S.lin('28.52s', 24)) : 0;
  return (
    <>
      <H color={C.gold} at="0.30s">Characters and strings</H>
      {/* phase 0: a Char and a String */}
      <In at="3.36s" x={0} y={0} out="s1">
        <Sort x={170} y={360} w={110} h={146} ch="!" />
        <div style={{position: 'absolute', left: 120, top: 540, ...txt(38, 700, C.text)}}><span style={{color: C.teal, fontFamily: MONO}}>Char</span> · <span style={{fontFamily: MONO, color: C.gold}}>'single quotes'</span></div>
      </In>
      {S.on('8.00s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - (S.on('s1') ? S.lin('s1', 8) : 0)}}>
          <Stick x={700} y={356} w={5 * 118 + 40} h={168} />
          {['H', 'e', 'l', 'l', 'o'].map((c, i) => S.on('8.00s', i * 4) ? <Sort key={i} x={720 + i * 118} y={360 + (1 - S.ease('8.00s', 10, i * 4)) * -50} w={110} h={146} ch={c} o={S.lin('8.00s', 6, i * 4)} /> : null)}
          <div style={{position: 'absolute', left: 700, top: 540, ...txt(38, 700, C.text), opacity: S.lin('8.00s', 10, 16)}}><span style={{color: C.teal, fontFamily: MONO}}>String</span> · <span style={{fontFamily: MONO, color: C.gold}}>"double quotes"</span></div>
          <Illus x={1350} y={370} />
        </div>
      ) : null}
      {/* phase 1: ++ */}
      <LeanCard x={100} y={260} w={760} s={38} at="s1" out="s2" lines={['#eval "Hello, " ++ "world"']} />
      <Info x={1000} y={250} w={520} s={38} at="15.84s" out="s2" lines={['"Hello, world"']} />
      {p1 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: p1}}>
          <Stick x={100} y={556} w={lineW(slA) + 40} h={SH + 22} o={e('13.76s', 10)} />
          {A.slice(0, 7).map((c, i) => <Sort key={i} x={slA[i].x} y={560} w={SW} h={SH} ch={c} o={e('13.76s', 8, i * 2)} />)}
          <Stick x={1200} y={736} w={lineW(slB) + 40} h={SH + 22} o={e('14.64s', 10) * (1 - e('15.32s', 30, 14))} />
          {B.map((c, i) => {
            const p = tip(i);
            const x = lerp(slB[i].x, slA[7 + i].x, p), y = lerp(740, 560, p) - 90 * bump(p);
            return <Sort key={i} x={x} y={y} w={SW} h={SH} ch={c} o={e('14.64s', 8, i * 2)} rot={-20 * bump(p)} />;
          })}
          <div style={{position: 'absolute', left: 100, top: 730, ...txt(30, 600, C.dim), opacity: e('13.76s', 10)}}>a space is a sort too</div>
          <Illus x={100} y={790} />
        </div>
      ) : null}
      {/* phase 2: push, and dot notation */}
      {p2 > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: p2}}>
          <Bed x={100} y={250} w={760} h={swing > 0 ? 160 : 100} />
          <Glyphs x={130} y={268} s={38} g={g} />
          <Stick x={100} y={556} w={lineW(slH) + 40} h={SH + 22} />
          {H5.slice(0, 5).map((c, i) => <Sort key={i} x={slH[i].x} y={560} w={SW} h={SH} ch={c} />)}
          <Sort x={slH[5].x} y={lerp(410, 560, bang)} w={SW} h={SH} ch="!" glow={bang} />
          <Illus x={100} y={740} />
        </div>
      ) : null}
      <Info x={1000} y={250} w={520} s={38} at="20.24s" lines={['"Hello!"']} />
      {again > 0 ? <div style={{position: 'absolute', left: 990, top: 240, width: 540, height: 130, borderRadius: 18, boxShadow: `0 0 ${40 * again}px ${rgba(C.gold, 0.7 * again)}`, border: `3px solid ${rgba(C.gold, again)}`}} /> : null}
      <In at="24.40s" x={1000} y={420} w={820} from="fade"><div style={{...txt(34, 600, C.dim), whiteSpace: 'normal'}}>a dot calls a function in the <span style={{fontFamily: MONO, color: C.teal}}>String</span> namespace, straight from the string</div></In>
    </>
  );
};

// ================================================================ S1-2 Stored as bytes
export const F06: React.FC = () => {
  const S = useS();
  const e = useE();
  const CH = ['L', 'e', 'a', 'n', ' ', 'α'];
  const BY = ['4C', '65', '61', '6E', '20', 'CE B1'];
  const SW = 120, SH = 160, GP = 12, X = 520, Y = 330;
  const sl = sortLayout(CH, X + 20, SW, GP);
  const tilt = e('4.32s', 22) * (1 - e('s2', 18, -22));
  const feetIn = e('4.32s', 22) * (1 - e('s2', 14, -22));
  const byteO = (i: number) => (i < 5 ? e('7.04s', 10, i * 3) : e('9.60s', 10));
  const ruler = e('11.28s', 16) * (1 - e('s2', 12, -22));
  // the copy
  const lift = e('16.32s', 16) * (1 - e('s3', 16));
  const copied = (i: number) => e('19.16s', 12, i * 7);
  const bytesCopied = [1, 2, 3, 4, 6];
  let count = 0;
  [1, 2, 3, 4, 5].forEach((_, j) => { if (S.on('19.16s', j * 7 + 10)) count = bytesCopied[j]; });
  const copyO = 1 - e('s3', 14);
  const NY = 760;
  const nsl = sortLayout(CH.slice(1), X + 20 + SW + GP, SW, GP);
  // the frisket
  const fl = e('23.96s', 24), fr = e('29.44s', 20);
  const x0 = X - 60, x1 = sl[5].x + sl[5].w + 60;
  const bright = S.on('31.40s') ? bump(S.lin('31.40s', 18)) : 0;
  return (
    <>
      <H color={C.gold} at="0.30s">Stored as bytes</H>
      <In at="2.32s" x={0} y={0} from="fade">
        <Stick x={X} y={Y - 4} w={lineW(sl) + 40} h={SH + 22} o={1 - tilt * 0.6} />
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, perspective: 1400, perspectiveOrigin: `960px ${Y + SH}px`}}>
          <div style={{position: 'absolute', inset: 0, transformOrigin: `960px ${Y + SH}px`, transform: `rotateX(${tilt * 58}deg)`}}>
            {CH.map((c, i) => (
              <Sort key={i} x={sl[i].x} y={Y - 90 * lift * (i === 0 ? 1 : 0)} w={sl[i].w} h={SH} ch={c} o={i === 0 ? 1 - 0.55 * lift : 1} glow={bright} />
            ))}
          </div>
        </div>
        {/* the feet, facing the viewer */}
        {feetIn > 0 ? CH.map((c, i) => (
          <div key={i} style={{position: 'absolute', left: sl[i].x, top: Y + SH + 4, width: sl[i].w, height: 92 * feetIn, borderRadius: '0 0 10px 10px', background: '#1b1f27', border: `2.5px solid ${C.slate}`, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <span style={{...txt(i === 5 ? 30 : 36, 700, C.slate, true), opacity: byteO(i)}}>{BY[i]}</span>
          </div>
        )) : null}
      </In>
      <In at="4.32s" x={100} y={250} w={1720} from="fade" out="s2"><div style={{...txt(34, 600, C.dim), textAlign: 'center'}}>UTF-8: most letters one byte, <span style={{fontFamily: MONO, color: C.text}}>α</span> two</div></In>
      {ruler > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: ruler}}>
          <Svg>
            <line x1={sl[0].x} y1={630} x2={sl[5].x + sl[5].w} y2={630} stroke={C.slate} strokeWidth={4} />
            {[0, 1, 2, 3, 4, 5, 6].map(b => {
              const a = b < 5 ? sl[b].x : sl[5].x + (b - 5) * sl[5].w / 2;
              const w = b < 5 ? sl[b].w : sl[5].w / 2;
              return (
                <g key={b}>
                  <line x1={a + 3} y1={616} x2={a + 3} y2={644} stroke={b >= 5 ? C.gold : C.slate} strokeWidth={4} />
                  <line x1={a + w - 3} y1={616} x2={a + w - 3} y2={644} stroke={b >= 5 ? C.gold : C.slate} strokeWidth={4} />
                  <text x={a + w / 2} y={684} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={b >= 5 ? C.gold : C.dim}>{b + 1}</text>
                </g>
              );
            })}
          </Svg>
          <div style={{position: 'absolute', left: 0, width: 1920, top: 720, textAlign: 'center', ...txt(34, 600, C.text)}}>7 bytes, 6 characters: the last two bytes are one <span style={{fontFamily: MONO}}>α</span></div>
        </div>
      ) : null}
      {/* copying the rest into a new string */}
      {S.on('19.16s') && copyO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: copyO}}>
          <Stick x={X + SW + GP} y={NY - 4} w={lineW(nsl) + 40} h={SH + 22} c={rgba(C.red, 0.6)} />
          {CH.slice(1).map((c, i) => {
            const p = copied(i);
            if (p <= 0) return null;
            return <Sort key={i} x={lerp(sl[i + 1].x, nsl[i].x, p)} y={lerp(Y, NY, p) - 40 * bump(p)} w={sl[i + 1].w} h={SH} ch={c} edge={C.red} fill={rgba(C.red, 0.18)} />;
          })}
          <div style={{position: 'absolute', left: 120, top: NY + 30, ...txt(40, 800, C.red)}}>{count} bytes copied</div>
          <div style={{position: 'absolute', left: 120, top: NY + 86, ...txt(32, 700, C.text), opacity: e('20.56s', 10)}}>a new string</div>
        </div>
      ) : null}
      <In at="16.32s" x={X - 360} y={Y + 10} w={330} from="fade" out="s3"><div style={{...txt(30, 600, C.dim), textAlign: 'right', whiteSpace: 'normal'}}>remove the first character…</div></In>
      {S.on('16.32s') ? <Illus x={1500} y={300} at="16.32s" /> : null}
      {/* the frisket: a new start, nothing moved */}
      {S.on('23.96s') ? <Frisket x0={x0} x1={x1} y={Y} h={SH} l={lerp(x0 - 40, (sl[0].x + sl[0].w + sl[1].x) / 2, fl)} r={lerp(x1 + 40, sl[5].x + sl[5].w + 7, fr)} showR={fr > 0 ? 1 : 0} /> : null}
      <In at="23.96s" x={100} y={620} w={1720} from="fade"><div style={{...txt(38, 700, C.green), textAlign: 'center'}}>a slice: a window with a start and an end</div></In>
      <Cap at="31.40s" y={720} c={C.text} s={38}>the same bytes, a new start</Cap>
    </>
  );
};

// ================================================================ S1-3 A window, not a copy
export const F07: React.FC = () => {
  const S = useS();
  const e = useE();
  const CH = chs('small tortoiseshell');
  const SW = 70, SH = 96, GP = 6, X = 221, Y = 450;
  const sl = sortLayout(CH, X + 20, SW, GP);
  const CX = 100, CY = 250, cs = 34;
  const left = e('9.56s', 40), right = e('18.72s', 30);
  const x0 = X - 10, x1 = X + lineW(sl) + 50;
  const L0 = sl[0].x - 4, L1 = sl[6].x - GP / 2;
  const R0 = sl[18].x + sl[18].w + 4, R1 = sl[13].x + sl[13].w + GP / 2;
  const passed = (i: number) => left * 6 > i + 0.5;
  const pulse = S.on('23.92s') ? bump(S.lin('23.92s', 20)) : 0;
  // the proof
  const down = e('26.40s', 12), up = e('26.96s', 26);
  const quotes = e('28.88s', 10);
  const copiedN = S.on('26.96s', 8) ? 8 : 0;
  const PW = R1 - L1 + 60;
  const py = lerp(lerp(200, Y - 20, down), 700, up);
  return (
    <>
      <H color={C.gold} at="0.30s">A window, not a copy</H>
      <LeanCard x={CX} y={CY} w={1180} s={cs} at="0.48s" lines={['#eval (("small tortoiseshell".drop 6).dropEnd 5).copy']} />
      <Lit x={CX} y={CY} s={cs} n={1} a={29} b={36} at="4.80s" out="s2" c={C.gold} />
      <Lit x={CX} y={CY} s={cs} n={1} a={37} b={47} at="16.40s" out="s3" c={C.gold} />
      <Lit x={CX} y={CY} s={cs} n={1} a={48} b={53} at="26.40s" c={C.gold} />
      <In at="2.96s" x={0} y={0} from="fade">
        <SortLine x={X} y={Y} chars={CH} sw={SW} sh={SH} gap={GP} />
      </In>
      {S.on('9.56s') ? <Frisket x0={x0} x1={x1} y={Y} h={SH} l={lerp(L0, L1, left)} r={lerp(R0, R1, right)} showR={S.on('18.72s') ? 1 : 0} /> : null}
      {/* the tiny count under the passed sorts */}
      {S.on('9.56s') ? [0, 1, 2, 3, 4, 5].map(i => passed(i) ? <div key={i} style={{position: 'absolute', left: sl[i].x, width: sl[i].w, top: Y + SH + 26, textAlign: 'center', ...txt(26, 700, C.dim, true), opacity: 1 - e('s2', 10)}}>{i + 1}</div> : null) : null}
      <In at="14.04s" x={L1} y={Y + SH + 40} w={1100} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <span style={{padding: '4px 14px', borderRadius: 8, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.12), ...txt(32, 700, C.teal, true)}}>: String.Slice</span>
          <span style={txt(36, 700, C.text, true)}>⇒ <span style={{color: C.gold}}>{S.on('20.80s') ? 'tortoise' : 'tortoiseshell'}</span></span>
        </div>
      </In>
      {/* the counter */}
      <In at="2.96s" x={100} y={700} w={520} from="fade">
        <div style={{display: 'inline-block', padding: '10px 22px', borderRadius: 12, border: `2.5px solid ${rgba(C.slate, 0.6 + 0.4 * pulse)}`, background: rgba(C.gold, 0.15 * pulse), boxShadow: pulse > 0 ? `0 0 ${30 * pulse}px ${rgba(C.gold, 0.6 * pulse)}` : undefined, transform: `scale(${1 + 0.08 * pulse})`, transformOrigin: 'left center', ...txt(34, 700, C.text)}}>
          characters copied: <span style={{fontFamily: MONO, color: copiedN ? C.gold : C.text}}>{copiedN}</span>
        </div>
      </In>
      {/* the proof pulled through the frisket */}
      {down > 0 ? (
        <div style={{position: 'absolute', left: L1 - 30, top: py, width: PW, height: 140, borderRadius: 6, background: rgba(C.text, 0.9 - 0.25 * (1 - up) * down * 0), boxShadow: '0 16px 36px rgba(0,0,0,0.5)', opacity: up > 0 ? 1 : 0.55 + 0.35 * down, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={{...txt(64, 700, '#1b1d22', true), opacity: up}}>{quotes > 0 ? <span style={{opacity: quotes, color: C.orange}}>"</span> : null}tortoise{quotes > 0 ? <span style={{opacity: quotes, color: C.orange}}>"</span> : null}</span>
        </div>
      ) : null}
      {down > 0 ? <Illus x={L1 - 30} y={py + 156} /> : null}
      <Info x={1400} y={700} w={420} s={36} at="28.88s" lines={['"tortoise"']} />
      <Cap at="33.60s" y={900} c={C.green} s={40}>one copy, at the end</Cap>
    </>
  );
};

// ================================================================ S1-4 Three ways to say what to drop
type RowP = {y: number; code: string; chars: string[]; at: string; dim?: string};
const SW8 = 58, SH8 = 76, GP8 = 5, X8 = 100;
const rowGeom = (chars: string[]) => sortLayout(chars, X8 + 20, SW8, GP8);
const Row8: React.FC<RowP & {l?: number; r?: number; showL?: number; showR?: number; glow?: (i: number) => number; gc?: (i: number) => string; children?: React.ReactNode}> = ({y, code, chars, at, dim, l, r, showL = 0, showR = 0, glow, gc, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const sl = rowGeom(chars);
  const x0 = X8, x1 = X8 + lineW(sl) + 40;
  const o = S.lin(at, 10) * (dim && S.on(dim) ? 1 - 0.55 * S.lin(dim, 12) : 1);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: X8, top: y}}><L t={code} s={28} /></div>
      <SortLine x={X8} y={y + 50} chars={chars} sw={SW8} sh={SH8} gap={GP8} glow={glow} gc={gc} />
      {showL || showR ? <Frisket x0={x0} x1={x1} y={y + 50} h={SH8} l={l ?? x0} r={r ?? x1} showL={showL} showR={showR} /> : null}
      {children}
    </div>
  );
};
export const F08: React.FC = () => {
  const S = useS();
  const e = useE();
  const RY = [282, 462, 642, 822];
  const sy = (k: number) => RY[k] + 50;
  const RX = 1250;
  // holders
  const HX = [1250, 1350, 1660], HY = 212;
  // row 1: 'l' from the end
  const c1 = chs('red admiral'), s1 = rowGeom(c1);
  const r1a = e('11.40s', 18), r1seat = e('12.48s', 10), r1try = e('12.48s', 12, 18), r1back = e('12.48s', 12, 40);
  const r1x = lerp(lerp(HX[0], s1[10].x + 80, r1a), s1[10].x, r1seat) + (s1[9].x - s1[10].x) * r1try * (1 - r1back) + 80 * r1back;
  const r1y = lerp(HY, sy(0), r1a);
  const r1bad = r1try > 0.9 && r1back < 0.5 ? 1 : 0;
  const r1edge = lerp(s1[10].x + SW8 + 3, s1[10].x - GP8 / 2, r1seat);
  // row 2: "the " twice from the front
  const c2 = chs('the the butterfly'), s2 = rowGeom(c2);
  const w4 = 4 * (SW8 + GP8) - GP8;
  const r2a = e('23.04s', 18), r2s1 = e('25.36s', 12), r2s2 = e('27.44s', 12), r2s3 = e('28.96s', 10);
  const r2x = lerp(lerp(HX[1], s2[0].x - 0, r2a), s2[0].x, r2s1) + 4 * (SW8 + GP8) * r2s2 + 4 * (SW8 + GP8) * r2s3;
  const r2y = lerp(HY, sy(1), r2a) - 0;
  const r2edge = lerp(s2[0].x - 6, s2[4].x - GP8 / 2, e('25.36s', 10, 6)) + 4 * (SW8 + GP8) * e('27.44s', 10, 6);
  const r2fail = S.on('28.96s', 8);
  // row 3: "gray " once
  const c3 = chs('gray grayling'), s3 = rowGeom(c3);
  const w5 = 5 * (SW8 + GP8) - GP8;
  const r3a = e('s3', 18, 20), r3s1 = e('34.72s', 12), r3s2 = e('37.20s', 12);
  const r3x = lerp(lerp(HX[1], s3[0].x, r3a), s3[0].x, r3s1) + 5 * (SW8 + GP8) * r3s2;
  const r3y = lerp(HY, sy(2), r3a);
  const r3edge = lerp(s3[0].x - 6, s3[5].x - GP8 / 2, e('34.72s', 10, 6));
  const r3fail = S.on('37.20s', 12) ? bump(S.lin('37.20s', 30, 12)) : 0;
  // row 4: the gauge
  const c4 = chs('red admiral'), s4 = rowGeom(c4);
  const gIn = e('42.32s', 18);
  const run = S.on('48.16s') ? clamp01((S.f - S.at('48.16s')) / (S.at('50.88s') - S.at('48.16s'))) : 0;
  const passedN = Math.min(7, Math.floor(run * 7 + 0.0001));
  const edge4i = 11 - Math.min(7, run * 7); // fractional boundary index (sort index of the edge)
  const bx = (fi: number) => {
    const i = Math.floor(fi), f = fi - i;
    const at = (k: number) => (k >= 11 ? s4[10].x + SW8 + GP8 / 2 : s4[k].x - GP8 / 2);
    return lerp(at(i), at(Math.min(11, i + 1)), f);
  };
  const r4edge = bx(edge4i);
  const stuck = S.on('50.88s') ? bump(S.lin('50.88s', 20)) : 0;
  return (
    <>
      <H color={C.gold} at="0.30s">Three ways to say what to drop</H>
      <In at="5.68s" x={100} y={226} w={1150} from="fade"><div style={txt(32, 600, C.dim)}>a pattern: a character, a string, or a test</div></In>
      {/* the sample holders */}
      <In at="8.32s" x={0} y={0} from="fade">
        {[{x: HX[0] - 10, w: 72, t: 'char'}, {x: HX[1] - 10, w: 4 * (SW8 + GP8) + 15, t: 'string'}, {x: HX[2] - 10, w: 210, t: 'test'}].map((h, i) => (
          <div key={i} style={{position: 'absolute', left: h.x, top: HY - 10, width: h.w, height: SH8 + 20, borderRadius: 10, border: `2px dashed ${rgba(C.slate, 0.7)}`}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: SH8 + 24, textAlign: 'center', ...txt(22, 700, C.dim)}}>{h.t}</div>
          </div>
        ))}
        {!S.on('42.32s') ? <Gauge x={HX[2]} y={HY} w={190} h={SH8} /> : null}
      </In>
      {S.on('8.32s') ? <Illus x={1700} y={330} at="8.32s" /> : null}
      {/* row 1 */}
      <Row8 y={RY[0]} code={`#eval "red admiral".dropEndWhile 'l'`} chars={c1} at="s1" dim="s2" r={r1edge} showR={S.on('12.48s') ? 1 : 0}>
        {r1a > 0 && !S.on('15.20s', 6) ? <Sort x={r1x} y={r1y} w={SW8} h={SH8} ch="l" fill="transparent" edge={r1bad ? C.red : C.gold} face={r1bad ? C.red : C.gold} glow={r1seat * (1 - r1try)} gc={C.green} /> : null}
        <In at="15.20s" x={RX} y={sy(0) + 8} w={700} from="left">
          <div style={txt(38, 700, C.text, true)}>⇒ {S.on('17.36s') ? <span style={{display: 'inline-block', width: 20, height: 34, border: `2px dotted ${C.slate}`, borderRadius: 4, verticalAlign: 'middle', marginRight: 4}} /> : null}<span style={{color: C.gold}}>red admira</span>{S.on('17.36s') ? <span style={{display: 'inline-block', width: 20, height: 34, border: `2px dotted ${C.slate}`, borderRadius: 4, verticalAlign: 'middle', marginLeft: 4}} /> : null}</div>
        </In>
        <In at="17.36s" x={RX} y={sy(0) + 64} w={700} from="fade" out="s2"><div style={txt(26, 600, C.dim)}>a slice: shown without quotes</div></In>
      </Row8>
      {/* row 2 */}
      <Row8 y={RY[1]} code={`#eval "the the butterfly".dropWhile "the "`} chars={c2} at="s2" dim="s3" l={r2edge} showL={S.on('25.36s') ? 1 : 0}>
        {r2a > 0 && !S.on('29.60s') ? <Sort x={r2x} y={r2y} w={w4} h={SH8} ch="the␣" pitch={SW8 + GP8} fill="transparent" edge={r2fail ? C.red : C.gold} face={r2fail ? C.red : C.gold} /> : null}
        <In at="28.96s" x={RX} y={sy(1) + 8} w={700} from="left"><div style={txt(38, 700, C.text, true)}>⇒ <span style={{color: C.gold}}>butterfly</span></div></In>
      </Row8>
      {/* row 3 */}
      <Row8 y={RY[2]} code={`#eval ("a gray grayling".drop 2).dropWhile "gray "`} chars={c3} at="s3" dim="s4" l={r3edge} showL={S.on('34.72s') ? 1 : 0}>
        {r3a > 0 && !S.on('40.40s') ? <Sort x={r3x} y={r3y} w={w5} h={SH8} ch="gray␣" pitch={SW8 + GP8} fill="transparent" edge={r3fail > 0.2 ? C.red : C.gold} face={C.gold} /> : null}
        {r3fail > 0 ? <div style={{position: 'absolute', left: s3[9].x - 4, top: sy(2) - 4, width: SW8 + 8, height: SH8 + 8, borderRadius: 8, border: `4px solid ${C.red}`, background: rgba(C.red, 0.3 * r3fail), boxShadow: `0 0 ${24 * r3fail}px ${rgba(C.red, 0.8)}`}} /> : null}
        <In at="40.40s" x={RX} y={sy(2) + 8} w={700} from="left"><div style={txt(38, 700, C.text, true)}>⇒ <span style={{color: C.gold}}>grayling</span></div></In>
        <In at="40.40s" x={RX} y={sy(2) + 64} w={700} from="fade"><div style={txt(26, 600, C.dim)}>only whole matches go</div></In>
      </Row8>
      {/* row 4 */}
      <Row8 y={RY[3]} code={`#eval ("red admiral".dropEndWhile Char.isAlpha).copy`} chars={c4} at="s4" r={r4edge} showR={S.on('48.16s') ? 1 : 0}
        glow={i => (i >= 11 - passedN && S.on('48.16s') ? 1 : 0)} gc={() => C.green}>
        {gIn > 0 ? <Gauge x={lerp(HX[2], S.on('48.16s') ? r4edge + 8 : s4[10].x + SW8 + 16, gIn)} y={lerp(HY, sy(3), gIn)} w={lerp(190, 52, e('48.16s', 8))} h={SH8} glow={0} /> : null}
        <In at="48.16s" x={RX} y={sy(3) - 36} w={500} from="fade" out="53.44s"><div style={txt(26, 600, C.blue, true)}>Char.isAlpha: letters pass</div></In>
        {stuck > 0 ? <div style={{position: 'absolute', left: s4[3].x - 4, top: sy(3) - 4, width: SW8 + 8, height: SH8 + 8, borderRadius: 8, border: `4px solid ${C.red}`, boxShadow: `0 0 ${24 * stuck}px ${rgba(C.red, 0.8)}`, opacity: stuck}} /> : null}
        <In at="53.44s" x={RX} y={sy(3) + 8} w={500} from="left"><div style={txt(38, 700, C.text, true)}>⇒ <span style={{color: C.gold}}>"red "</span></div></In>
      </Row8>
    </>
  );
};

// ================================================================ S1-5 Two messages about patterns
export const F09: React.FC = () => {
  const S = useS();
  const e = useE();
  const LX = 100, RX = 1040, CY = 270, cs = 30, W = 900, RW = 780;
  const gapO = e('4.16s', 12);
  const slot = {x: LX + 2 + cs * 0.8 + 33 * cs * 0.6, y: CY + 2 + cs * 0.5 + 2, w: 250, h: cs * 1.45 - 4};
  const caret = e('9.92s', 14);
  const smp = [{k: '31.04s'}, {k: '31.84s'}, {k: '32.80s'}];
  const cur = smp.reduce((a, s, i) => (S.on(s.k) ? i : a), -1);
  return (
    <>
      <H color={C.red} at="0.30s">Two messages about patterns</H>
      <LeanCard x={LX} y={CY} w={W} s={cs} at="0.64s" lines={['#eval "red admiral".dropEndWhile']} />
      <LeanCard x={RX} y={CY} w={RW} s={cs} at="0.64s" d={4} lines={['#eval "12345abcde".dropEndWhile [12]']} />
      <Lit x={RX} y={CY} s={cs} n={1} a={32} b={36} at="18.72s" c={C.red} />
      {/* the gap where a pattern would go, and the caret */}
      {gapO > 0 ? <div style={{position: 'absolute', left: slot.x + 10, top: slot.y, width: slot.w * gapO, height: slot.h, borderRadius: 8, border: `3px dashed ${rgba(cur >= 0 ? C.green : C.slate, 0.9)}`, background: rgba(cur >= 0 ? C.green : C.slate, 0.08)}} /> : null}
      {caret > 0 ? <svg style={{position: 'absolute', left: slot.x + 10 + slot.w / 2 - 26, top: slot.y + slot.h + 14 - (1 - caret) * 40, opacity: caret}} width={52} height={40}><path d="M4,36 L26,6 L48,36" fill="none" stroke={C.red} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></svg> : null}
      {/* the empty "Lean says no" cards, which print on their words */}
      <In at="0.64s" x={LX} y={440} w={W} from="fade" out="6.56s"><div style={{height: 150, borderRadius: 14, border: `2.5px dashed ${rgba(C.red, 0.5)}`, padding: '10px 18px', ...txt(26, 800, rgba(C.red, 0.6))}}>Lean says no</div></In>
      <In at="0.64s" x={RX} y={440} w={RW} from="fade" out="23.08s"><div style={{height: 150, borderRadius: 14, border: `2.5px dashed ${rgba(C.red, 0.5)}`, padding: '10px 18px', ...txt(26, 800, rgba(C.red, 0.6))}}>Lean says no</div></In>
      <Nope x={LX} y={440} w={W} s={25} at="6.56s" msg={["don't know how to synthesize implicit argument `ρ`", '@String.dropEndWhile ?m.2 "red admiral"']}
        plain={<span>you didn't say what to drop</span>} plainAt="9.92s" />
      <Nope x={RX} y={440} w={RW} s={25} at="23.08s" msg={['failed to synthesize instance of type class', 'String.Slice.Pattern.BackwardPattern [12]']}
        plain={<span>a list of numbers is not something to search text for</span>} plainAt="25.76s" />
      {/* ρ and BackwardPattern [12], lit */}
      {S.on('8.80s') ? <div style={{position: 'absolute', left: LX + 2 + 25 * 0.7 + 48 * 25 * 0.6 - 3, top: 440 + 2 + 25 * 0.4 + 22 + 25 * 0.25 + 1, width: 25 * 0.6 + 6, height: 32, borderRadius: 6, border: `3px solid ${C.gold}`, opacity: S.lin('8.80s', 8)}} /> : null}
      {S.on('23.08s', 8) ? <div style={{position: 'absolute', left: RX + 2 + 25 * 0.7 + 21 * 25 * 0.6 - 4, top: 440 + 2 + 25 * 0.4 + 22 + 25 * 0.25 + 36 + 6, width: 20 * 25 * 0.6 + 8, height: 32, borderRadius: 6, border: `3px solid ${C.gold}`, opacity: S.lin('23.08s', 8, 8)}} /> : null}
      {/* the wrong-fount mark in the margin by [12] */}
      <In at="25.76s" x={RX + RW - 92} y={CY - 6} from="pop">
        <div style={{width: 72, height: 72, borderRadius: 99, background: C.bg, border: `3.5px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, 800, C.red), fontStyle: 'italic'}}>wf</div>
      </In>
      {S.on('9.92s') ? <Illus x={LX} y={830} at="9.92s" t="proofreader's marks: illustration" /> : null}
      {/* the three samples drop into the gap */}
      {smp.map((s, i) => {
        if (!S.on(s.k)) return null;
        const p = S.ease(s.k, 10);
        const gone = i < cur ? S.ease(smp[i + 1].k, 8) : 0;
        const x = slot.x + 22, y = lerp(slot.y - 120, slot.y + 2, p) + 40 * gone;
        const o = Math.min(1, p * 2) * (1 - gone);
        if (o <= 0) return null;
        return i === 0 ? <Sort key={i} x={x} y={y - 8} w={40} h={slot.h + 12} ch="l" o={o} glow={p} />
          : i === 1 ? <Sort key={i} x={x} y={y - 8} w={4 * 34 - 4} h={slot.h + 12} ch="the␣" pitch={34} fs={26} o={o} glow={p} />
          : <div key={i} style={{opacity: o}}><Gauge x={x} y={y - 8} w={220} h={slot.h + 12} glow={p} /></div>;
      })}
      <In at="28.08s" x={100} y={720} w={1720} from="fade">
        <div style={{display: 'flex', justifyContent: 'center', gap: 26, alignItems: 'center', ...txt(38, 700, C.text)}}>
          the fix: give it
          {[{t: 'a character', k: '31.04s'}, {t: 'a string', k: '31.84s'}, {t: 'a test', k: '32.80s'}].map((q, i) => (
            <span key={i} style={{padding: '6px 18px', borderRadius: 10, border: `2.5px solid ${rgba(C.green, S.on(q.k) ? 1 : 0.3)}`, color: S.on(q.k) ? C.green : C.dim}}>{q.t}</span>
          ))}
        </div>
      </In>
    </>
  );
};
