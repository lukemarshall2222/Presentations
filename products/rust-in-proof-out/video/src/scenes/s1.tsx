// Scenes for section 1: What Aeneas does
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, Arrow, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Illus} from '../fx';
import {P, monoStack} from '../palette';
import {paintLean} from '../lean';
import {LangCard, MiniCard, tok, colOf, Paper, Lab, MAG, clamp01, lerp, qpt} from '../motifs';

// ================================================================ F03 A pipeline: a relay translation through a pivot
const Desk: React.FC<{x: number; y: number; name: string; sub?: string; o?: number; lit?: number}> = ({x, y, name, sub, o = 1, lit = 0}) => (
  <div style={{position: 'absolute', left: x, top: y - 170, width: 320, height: 330, opacity: o}}>
    <div style={{position: 'absolute', left: -80, top: sub ? -40 : 0, width: 480, textAlign: 'center'}}>
      <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: C.text}}>{name}</div>
      {sub ? <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, whiteSpace: 'nowrap'}}>{sub}</div> : null}
    </div>
    <svg width={320} height={330} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {/* lamp */}
      <path d="M60,170 L60,120 L118,96" fill="none" stroke={C.slate} strokeWidth={5} strokeLinecap="round" />
      <path d="M104,84 L148,100 L136,120 L96,104 Z" fill={C.slate} />
      <polygon points="118,114 150,104 210,170 140,170" fill={rgba(C.gold, 0.08 + 0.1 * lit)} />
      {/* desk top and front */}
      <rect x={0} y={170} width={320} height={20} rx={6} fill={C.panel2} stroke={rgba(C.slate, 0.6)} strokeWidth={2} />
      <rect x={14} y={190} width={292} height={130} rx={8} fill={C.panel} stroke={rgba(C.slate, 0.4)} strokeWidth={2} />
      {/* in and out slots */}
      <rect x={10} y={210} width={8} height={90} rx={4} fill="#05070f" />
      <rect x={302} y={210} width={8} height={90} rx={4} fill="#05070f" />
      <line x1={60} y1={256} x2={260} y2={256} stroke={rgba(C.slate, 0.3)} strokeWidth={2} />
    </svg>
  </div>
);
export const F03: React.FC = () => {
  const S = useS();
  const D1 = 400, D2 = 1030, DY = 520;
  // the Rust card: in, one step right, into desk 1
  const step = S.ease('2.88s', 14), into = S.ease('7.04s', 22);
  const rx = 110 + 40 * step + 260 * into;
  // the pivot page: out of desk 1, into desk 2
  const out1 = S.ease('9.12s', 22), into2 = S.ease('17.84s', 22);
  const px = lerp(530, 770, out1) + 300 * into2;
  const open = S.ease('11.52s', 16);
  // Lean card out of desk 2
  const out2 = S.ease('20.08s', 22);
  const lx = lerp(1150, 1400, out2);
  const fan = S.ease('22.56s', 18) * (1 - 0.7 * S.ease('25.00s', 16));
  const BR = [[0, 0.1, 0.45], [1, 0.3, 0.75], [2, 0.05, 0.3], [3, 0.4, 0.8], [4, 0.15, 0.55]];
  return (
    <>
      <H at={0}>A pipeline</H>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'translateY(50px)'}}>
      {/* Rust card */}
      {S.on('2.24s') && into < 1 ? <MiniCard x={rx} y={DY - 50} w={200} h={200} lang="rust" name="lib.rs" o={Math.min(1, S.sp('2.24s') * 1.5) * (1 - clamp01((into - 0.6) / 0.4))} /> : null}
      {/* pivot page */}
      {S.on('9.12s') && into2 < 1 ? (
        <div style={{position: 'absolute', left: px, top: DY - 70, width: 230, height: 250, opacity: clamp01(out1 * 3) * (1 - clamp01((into2 - 0.6) / 0.4))}}>
          <MiniCard x={0} y={0} w={230} h={250} lang="llbc" name="my_crate.llbc" bars={[0.85, 0.6, 0.75, 0.5, 0.7]} />
          <svg width={230} height={250} style={{position: 'absolute', left: 0, top: 0}}>
            {BR.map(([row, a, b], i) => {
              const k = S.at('15.00s') + i * 4;
              if (S.f < k) return null;
              const q = clamp01((S.f - k) / 5);
              const x1 = 18 + (230 - 50) * a, x2 = 18 + (230 - 50) * b, y = 56 + row * 26 + 5;
              return <g key={i} opacity={q} stroke={MAG} strokeWidth={3} fill="none" strokeLinecap="round">
                <path d={`M${x1 + 5},${y - 10} L${x1 - 1},${y - 10} L${x1 - 1},${y + 10} L${x1 + 5},${y + 10}`} />
                <path d={`M${x2 - 5},${y - 10} L${x2 + 1},${y - 10} L${x2 + 1},${y + 10} L${x2 - 5},${y + 10}`} />
              </g>;
            })}
          </svg>
        </div>
      ) : null}
      {/* pivot tag under the page */}
      {S.on('9.12s') && into2 < 0.5 ? (
        <div style={{position: 'absolute', left: 770 + 115 - 220, top: DY + 196, width: 440, textAlign: 'center', opacity: clamp01(out1 * 2) * (1 - clamp01(into2 * 3))}}>
          <span style={{display: 'inline-block', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: MAG, border: `2px solid ${rgba(MAG, 0.7)}`, background: rgba(MAG, 0.12), borderRadius: 999, padding: '3px 16px', whiteSpace: 'nowrap'}}>
            {open > 0.5 ? 'Low-Level Borrow Calculus' : 'pivot'}
          </span>
        </div>
      ) : null}
      {S.on('9.12s') && into2 < 0.5 ? <Illus x={790} y={DY - 116} t="sketch" at="9.12s" d={10} /> : null}
      {/* Lean card out of desk 2, with the other targets fanned behind it */}
      {S.on('20.08s') ? (
        <>
          {fan > 0 ? ['F*', 'Coq', 'HOL4'].map((t, i) => (
            <div key={t} style={{position: 'absolute', left: lx + 20 + i * 36 * fan, top: DY - 70 - (24 + i * 30) * fan, width: 200, height: 230, opacity: 0.9 * fan, transform: `rotate(${(4 + i * 5) * fan}deg)`, transformOrigin: '0% 100%'}}>
              <div style={{position: 'absolute', inset: 0, background: C.panel2, border: `2px solid ${rgba(C.slate, 0.5)}`, borderRadius: 12}} />
              <div style={{position: 'absolute', right: 14, top: 8, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.slate}}>{t}</div>
            </div>
          )) : null}
          <MiniCard x={lx} y={DY - 70} w={230} h={250} lang="lean" name="Lean" bars={[0.8, 0.5, 0.7, 0.6, 0.45]} o={clamp01(out2 * 3)} />
          <Lab x={lx - 60} y={DY + 196} at="20.08s" d={8} s={26} c={C.violet} w={350} center>pure functional code</Lab>
        </>
      ) : null}
      {/* the desks sit on top, so cards pass into and out of their slots */}
      <In at="s1" x={0} y={0} from="fade"><Desk x={D1} y={DY} name="Charon" sub="a plugin for the Rust compiler" lit={S.lin('7.04s', 10) * (1 - S.lin('9.12s', 30))} /></In>
      <In at="s2" x={0} y={0} from="fade"><Desk x={D2} y={DY} name="Aeneas" lit={S.lin('17.84s', 10) * (1 - S.lin('20.08s', 30))} /></In>
      <Illus x={D1 + 60} y={DY + 172} t="illustration" at="s1" d={10} />
      {/* you, at the end: a blank gold card, the plain-words spec */}
      {S.on('27.12s') ? (() => {
        const p = S.sp('27.12s');
        const wr = S.lin('27.84s', 34);
        const txt = 'what each function should do';
        return (
          <>
            <div style={{position: 'absolute', left: 1330, top: 780, width: 440, height: 96, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 30}px)`, boxSizing: 'border-box', borderRadius: 14, background: rgba(C.gold, 0.1), border: `2px solid ${rgba(C.gold, 0.7)}`, display: 'flex', alignItems: 'center', padding: '0 22px'}}>
              <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.gold, whiteSpace: 'nowrap'}}>{txt.slice(0, Math.ceil(txt.length * wr))}</span>
            </div>
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              <path d="M1720,780 L1720,600 L1636,600" fill="none" stroke={C.green} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${300 * S.ease('30.56s', 14)} 400`} opacity={S.on('30.56s') ? 1 : 0} />
            </svg>
          </>
        );
      })() : null}
      </div>
    </>
  );
};

// ================================================================ F04 References become values
const INCR_RS = `fn incr(x: &mut u32) {
    *x += 1;
}`;
const INCR_LN = `def incr (x : U32) : Result U32 :=
  x + 1#u32`;
export const F04: React.FC = () => {
  const S = useS();
  const s = 32;
  const RX = 110, RY = 280, LX = 1040, LY = 280;
  const am = tok(s, 0, colOf(INCR_RS, '&mut'), 4);
  const xu = tok(s, 0, colOf(INCR_LN, '(x : U32)'), 9);
  const ru = tok(s, 0, colOf(INCR_LN, 'Result U32'), 10);
  const CXc = 330, CYc = 640; // cell centre
  const cellO = 1 - S.lin('27.36s', 14);
  const arrowIn = S.ease('5.92s', 16), arrowBack = S.ease('14.08s', 18);
  const arrowP = arrowIn * (1 - arrowBack);
  const a0: [number, number] = [RX + am.x + am.w / 2, RY + am.y + am.h - 2];
  const a1: [number, number] = [CXc, CYc - 62];
  // value chip x: cell -> (x : U32)
  const xGo = S.ease('14.08s', 30, 6);
  const xEnd: [number, number] = [LX + xu.x + xu.w / 2, LY - 36];
  const xp = qpt([CXc, CYc], [780, 720], xEnd, xGo);
  // x + 1: Result U32 -> the cell
  const rGo = S.ease('20.32s', 26);
  const rStart: [number, number] = [LX + ru.x + ru.w / 2, LY + ru.y + ru.h + 30];
  const rp = qpt(rStart, [1000, 860], [CXc, CYc], rGo);
  const handle = S.sp('22.80s');
  const reach = S.ease('24.32s', 16);
  const stubO = 1 - S.lin('28.64s', 14);
  const glow = S.on('32.16s') ? S.lin('32.16s', 10) : 0;
  const chip = (t: string, c: string) => (
    <span style={{display: 'inline-block', fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 700, color: C.text, background: rgba(c, 0.18 + 0.12 * glow), border: `2.5px solid ${c}`, borderRadius: 10, padding: '2px 14px', boxShadow: glow ? `0 0 ${18 * glow}px ${rgba(c, 0.6)}` : undefined}}>{t}</span>
  );
  return (
    <>
      <H at={0}>References become values</H>
      <In at="3.76s" x={RX} y={RY} from="left"><LangCard x={0} y={0} w={520} lang="rust" code={INCR_RS} s={s} /></In>
      <Illus x={RX + 360} y={RY - 52} t="for example" at="3.76s" d={6} />
      {/* the memory sketch: one cell holding x */}
      {cellO > 0 && S.on('3.76s') ? (
        <div style={{position: 'absolute', left: CXc - 100, top: CYc - 60, width: 200, height: 120, opacity: Math.min(1, S.sp('3.76s', 6) * 1.5) * cellO}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 12, border: `2.5px dashed ${rgba(C.slate, 0.7)}`, background: rgba(C.panel2, 0.7)}} />
          <div style={{position: 'absolute', left: -64, top: 38, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.slate}}>x</div>
          <div style={{position: 'absolute', left: 0, top: 128, width: 200, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim}}>memory</div>
          {handle > 0 ? <div style={{position: 'absolute', left: 70, top: -26 * Math.min(1, handle), width: 60, height: 22, borderRadius: '10px 10px 0 0', background: C.orange, opacity: Math.min(1, handle * 1.5)}} /> : null}
        </div>
      ) : null}
      {cellO > 0.5 ? <Illus x={CXc - 230} y={CYc - 110} t="sketch" at="3.76s" d={10} /> : null}
      {/* the pointer arrow from &mut to the cell; it pulls back on "gone." */}
      <Svg>
        {arrowP > 0 ? (() => {
          const e = [lerp(a0[0], a1[0], arrowP), lerp(a0[1], a1[1], arrowP)];
          return <g>
            <line x1={a0[0]} y1={a0[1]} x2={e[0]} y2={e[1]} stroke={C.orange} strokeWidth={5} strokeLinecap="round" />
            {arrowIn > 0.9 && arrowBack < 0.1 ? <polygon points={`${a1[0]},${a1[1]} ${a1[0] - 11},${a1[1] - 20} ${a1[0] + 11},${a1[1] - 20}`} fill={C.orange} transform={`rotate(${Math.atan2(a1[1] - a0[1], a1[0] - a0[0]) * 180 / Math.PI - 90} ${a1[0]} ${a1[1]})`} /> : null}
          </g>;
        })() : null}
        {/* a second writer reaches for the cell and is refused */}
        {reach > 0 && stubO > 0 ? (
          <g opacity={stubO}>
            <line x1={640} y1={840} x2={lerp(640, 470, reach)} y2={lerp(840, 705, reach)} stroke={C.orange} strokeWidth={4} strokeDasharray="10 10" strokeLinecap="round" />
            {reach > 0.95 ? <text x={455} y={712} fill={C.red} fontFamily={FONT} fontWeight={900} fontSize={44} textAnchor="middle">✗</text> : null}
          </g>
        ) : null}
        {/* the paths the values take */}
        {S.on('14.08s') && cellO > 0 ? <path d={`M${CXc},${CYc} Q780,720 ${xEnd[0]},${xEnd[1]}`} fill="none" stroke={rgba(C.slate, 0.4 * Math.min(1, xGo * 2) * cellO)} strokeWidth={3} strokeDasharray="6 9" /> : null}
        {S.on('20.32s') && cellO > 0 ? <path d={`M${rStart[0]},${rStart[1]} Q1000,860 ${CXc},${CYc}`} fill="none" stroke={rgba(C.amber, 0.4 * Math.min(1, rGo * 2) * cellO)} strokeWidth={3} strokeDasharray="6 9" /> : null}
      </Svg>
      <Lab x={660} y={826} at="24.32s" d={14} s={28} c={C.red} out="28.64s">one at a time</Lab>
      {/* the Lean side */}
      <In at="7.32s" x={LX} y={LY} from="right">
        <LangCard x={0} y={0} w={720} lang="lean" code={INCR_LN} s={s}>
          {S.on('10.16s') ? <div style={{position: 'absolute', left: xu.x - 4, top: xu.y + 2, width: xu.w + 8, height: xu.h - 4, borderRadius: 8, background: rgba(C.slate, 0.22 * S.lin('10.16s', 8)), border: `2.5px solid ${rgba(C.slate, 0.9 * S.lin('10.16s', 8))}`}} /> : null}
          {S.on('12.00s') ? <div style={{position: 'absolute', left: ru.x - 4, top: ru.y + 2, width: ru.w + 8, height: ru.h - 4, borderRadius: 8, border: `3px solid ${rgba(C.amber, S.lin('12.00s', 8))}`}} /> : null}
        </LangCard>
      </In>
      <Illus x={LX + 560} y={LY - 52} t="for example" at="7.32s" d={6} />
      <Lab x={LX + ru.x - 10} y={LY + 150} at="12.00s" d={4} s={28} c={C.amber}>the new value</Lab>
      {/* captions for the two journeys */}
      <Lab x={640} y={560} at="17.44s" s={28} c={C.slate} out="27.36s">goes in as a value</Lab>
      <Lab x={120} y={800} at="20.32s" d={20} s={28} c={C.amber} out="27.36s">comes back as the result</Lab>
      {/* the value chips */}
      {S.on('14.08s') ? <div style={{position: 'absolute', left: (xGo > 0 ? xp[0] : CXc) - 28, top: (xGo > 0 ? xp[1] : CYc) - 24}}>{chip('x', C.slate)}</div> : null}
      {S.on('3.76s') && !S.on('14.08s') ? <div style={{position: 'absolute', left: CXc - 28, top: CYc - 24, opacity: Math.min(1, S.sp('3.76s', 6) * 1.5)}}>{chip('x', C.slate)}</div> : null}
      {S.on('20.32s') ? <div style={{position: 'absolute', left: rp[0] - 64, top: rp[1] - 24, opacity: Math.min(1, rGo * 4)}}>{chip('x + 1', C.amber)}</div> : null}
    </>
  );
};

// ================================================================ F05 Result: ok or fail
const ADD_LN = `def add_overflow (a : U32) (b : U32) : Result U32 :=
  a + b`;
export const F05: React.FC = () => {
  const S = useS();
  const s = 28, LX = 100, LY = 270;
  const plus = tok(s, 1, 2, 5);
  const res = tok(s, 0, colOf(ADD_LN, 'Result U32'), 10);
  const SX = 100, SY = 440, SW = 960;
  const reasons: [string, string][] = [['16.00s', 'a panic'], ['16.80s', 'an overflow'], ['17.84s', 'an index out of bounds'], ['19.40s', 'a division by zero']];
  // right side: the checked integer
  const BX = 1200, BW = 520, BY = 760;
  const chipIn = S.sp('22.72s');
  const toU = S.ease('24.48s', 14);
  const band = S.ease('26.72s', 20);
  const lid = S.ease('31.60s', 16);
  const past = S.ease('35.44s', 22);
  const wrap = S.ease('36.92s', 22);
  const strike = S.ease('36.92s', 10, 22);
  return (
    <>
      <H at={0}>Result: ok or fail</H>
      <In at="4.56s" x={LX} y={LY}>
        <LangCard x={0} y={0} w={960} lang="lean" code={ADD_LN} s={s}>
          {S.on('4.56s') ? <div style={{position: 'absolute', left: plus.x, top: plus.y + plus.h - 6, width: plus.w * S.ease('4.56s', 14, 6), height: 4, borderRadius: 2, background: rgba(C.red, 0.7)}} /> : null}
        </LangCard>
      </In>
      {/* the return slip, pinned under Result U32 */}
      {S.on('8.64s') ? (() => {
        const p = S.sp('8.64s');
        return (
          <div style={{position: 'absolute', left: SX, top: SY, width: SW, height: 470, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * -30}px)`}}>
            <svg width={SW} height={60} style={{position: 'absolute', left: 0, top: -60, overflow: 'visible'}}>
              <line x1={res.x + res.w / 2} y1={4} x2={res.x + res.w / 2} y2={62} stroke={rgba(PAPER_C, 0.6)} strokeWidth={2} strokeDasharray="4 6" />
              <circle cx={res.x + res.w / 2} cy={62} r={8} fill={C.slate} />
            </svg>
            <Paper x={0} y={0} w={SW} h={470} style={{padding: '22px 30px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <T s={26} w={700} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>return slip · <span style={{fontFamily: MONO, textTransform: 'none', letterSpacing: 0, color: C.slate}}>Result U32</span></T>
              </div>
              <div style={{display: 'flex', gap: 26, marginTop: 20}}>
                {[0, 1].map(i => {
                  const k = i === 0 ? '9.76s' : '13.60s';
                  const f = S.on(k) ? S.lin(k, 10) : 0;
                  const c = i === 0 ? C.gold : C.red;
                  const tick = i === 1 && S.on('38.32s') ? S.sp('38.32s') : 0;
                  return (
                    <div key={i} style={{position: 'relative', flex: i === 0 ? '0 0 360px' : '1 1 auto', height: 340, boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${rgba(c, 0.25 + 0.65 * f)}`, background: rgba(c, 0.08 * f), padding: '20px 24px'}}>
                      <div style={{fontFamily: monoStack(MONO), fontSize: 40, fontWeight: 700, color: c, opacity: f}}>{i === 0 ? 'ok v' : 'fail'}</div>
                      {i === 0 ? <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, marginTop: 14, opacity: f}}>it worked,<br />with value <span style={{fontFamily: MONO}}>v</span></div> : (
                        <div style={{marginTop: 10}}>
                          {reasons.map(([rk, t]) => {
                            const q = S.on(rk) ? S.ease(rk, 10) : 0;
                            return <div key={t} style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, lineHeight: 1.5, opacity: q, transform: `translateX(${(1 - q) * 12}px)`}}>{t}</div>;
                          })}
                        </div>
                      )}
                      {tick > 0 ? <div style={{position: 'absolute', right: 18, top: 10, fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.red, transform: `scale(${0.5 + 0.5 * tick})`, opacity: Math.min(1, tick * 1.5)}}>✓</div> : null}
                    </div>
                  );
                })}
              </div>
            </Paper>
          </div>
        );
      })() : null}
      <Illus x={SX + SW - 180} y={SY + 22} t="illustration" at="8.64s" d={8} />
      {/* the checked integer: u32 becomes U32, a band from 0 to U32.max */}
      {S.on('22.72s') ? (
        <div style={{position: 'absolute', left: BX, top: 300, width: 220, height: 96, opacity: Math.min(1, chipIn * 1.5), transform: `scale(${0.8 + 0.2 * chipIn})`}}>
          {/* the box (opens on "val") */}
          <div style={{position: 'absolute', left: 0, top: 0, width: 220, height: 96, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${toU > 0.5 ? C.slate : C.orange}`, background: rgba(toU > 0.5 ? C.slate : C.orange, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {lid > 0.4 ? <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.amber, opacity: clamp01((lid - 0.4) * 3)}}>a plain number</span> : null}
          </div>
          {/* the lid carries the type name and swings up */}
          <div style={{position: 'absolute', left: 0, top: 0, width: 220, height: 96, transformOrigin: '50% 0%', transform: `perspective(600px) rotateX(${lid * 105}deg)`, borderRadius: 14, background: toU > 0.5 ? '#2a3354' : '#3a2620', border: `3px solid ${toU > 0.5 ? C.slate : C.orange}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - clamp01((lid - 0.5) * 2) * 0.6, backfaceVisibility: 'hidden'}}>
            <span style={{fontFamily: monoStack(MONO), fontSize: 48, fontWeight: 700, color: toU > 0.5 ? C.slate : C.orange}}>{toU > 0.5 ? 'U32' : 'u32'}</span>
          </div>
        </div>
      ) : null}
      <Lab x={BX + 250} y={322} at="31.60s" d={6} s={30} c={C.amber} mono>.val</Lab>
      <Svg>
        {band > 0 ? <g>
          <rect x={BX} y={BY - 18} width={BW * band} height={36} rx={18} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={2.5} />
          <text x={BX} y={BY + 62} fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700} textAnchor="middle">0</text>
        </g> : null}
        {S.on('28.80s') ? <g opacity={S.lin('28.80s', 10)}>
          <line x1={BX + BW} y1={BY - 34} x2={BX + BW} y2={BY + 34} stroke={C.slate} strokeWidth={4} />
          <text x={BX + BW} y={BY + 62} fill={C.text} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="middle">U32.max</text>
          <text x={BX + BW} y={BY + 98} fill={C.dim} fontFamily={MONO} fontSize={26} fontWeight={600} textAnchor="middle">= 4,294,967,295</text>
        </g> : null}
        {past > 0 ? <Arrow x1={BX + 20} y1={BY - 46} x2={BX + BW + 120} y2={BY - 46} at="35.44s" dur={22} color={C.amber} w={4} /> : null}
        {wrap > 0 ? <g>
          <path d={`M${BX + BW + 60},${BY - 60} C${BX + BW + 60},${BY - 300} ${BX},${BY - 300} ${BX},${BY - 60}`} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="12 10"
            pathLength={1000} style={{strokeDasharray: `${12} ${10}`}} opacity={wrap} />
          {strike > 0 ? <g stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={strike}>
            <line x1={BX + BW / 2 + 20 - 40} y1={BY - 270} x2={BX + BW / 2 + 20 + 40} y2={BY - 200} />
            <line x1={BX + BW / 2 + 20 + 40} y1={BY - 270} x2={BX + BW / 2 + 20 - 40} y2={BY - 200} />
          </g> : null}
        </g> : null}
      </Svg>
      <Lab x={BX + BW / 2 - 100} y={BY - 340 + 10} at="36.92s" d={22} s={28} c={C.red}>no wrap-around</Lab>
    </>
  );
};
const PAPER_C = '#d8ccb4';

// ================================================================ F06 Pause: four billion plus half a billion
export const F06: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 270;
  const q = S.on('6.08s') ? S.lin('6.08s', 8) : 0;
  const failT = S.on('10.92s') ? S.sp('10.92s') : 0;
  const red1 = S.on('19.88s') ? S.lin('19.88s', 10) : 0;
  const red2 = S.on('21.92s') ? S.lin('21.92s', 10) : 0;
  // bars, to scale: 1400 px for 4.5e9
  const X0 = 120, PX = 1400 / 4.5e9, BY = 720;
  const ax = 4e9 * PX, bx = 0.5e9 * PX, cx = 4294967295 * PX;
  const barA = S.ease('12.44s', 16), barB = S.ease('12.44s', 12, 14);
  const ceil = S.ease('16.44s', 14);
  const over = S.on('17.88s') ? S.lin('17.88s', 10) : 0;
  return (
    <>
      <H at={0} color={C.gold}>Pause: four billion plus half a billion</H>
      <Ring x={1760} y={190} />
      <In at="1.04s" x={CX} y={CY}>
        <div style={{width: 1000, boxSizing: 'border-box', borderRadius: 20, background: rgba(C.gold, 0.08), border: `2.5px solid ${rgba(C.gold, 0.7)}`, padding: '26px 36px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24, fontFamily: monoStack(MONO), fontSize: 50, fontWeight: 700}}>
            <span style={{color: red2 > 0 ? `rgba(255,107,122,${0.35 + 0.65 * red2})` : C.text, textShadow: red2 > 0 ? `0 0 0 ${C.red}` : undefined}}>
              <span style={{color: red2 > 0.5 ? C.red : C.text}}>add_overflow a b</span>
            </span>
            {q > 0 && failT <= 0 ? <span style={{color: C.gold, opacity: q}}>= ?</span> : null}
            {failT > 0 ? <span style={{color: C.text, opacity: Math.min(1, failT * 1.5)}}>= <span style={{display: 'inline-block', fontSize: 40, color: C.bg, background: C.red, borderRadius: 10, padding: '2px 16px', transform: `scale(${0.7 + 0.3 * failT})`}}>fail</span></span> : null}
          </div>
          <div style={{fontFamily: monoStack(MONO), fontSize: 30, fontWeight: 600, color: C.dim, marginTop: 8}}>
            body: <span style={{color: red1 > 0.5 ? C.red : C.text, fontWeight: 700}}>a + b</span>
          </div>
          <div style={{display: 'flex', gap: 60, marginTop: 18, fontFamily: monoStack(MONO), fontSize: 36, fontWeight: 700}}>
            <span style={{color: C.text}}>a = <span style={{color: C.amber}}>4,000,000,000</span></span>
            <span style={{color: C.text}}>b = <span style={{color: C.amber}}>500,000,000</span></span>
          </div>
        </div>
      </In>
      {/* two bars end to end against the U32.max ceiling, to scale */}
      <Svg>
        {barA > 0 ? <g>
          <rect x={X0} y={BY} width={ax * barA} height={64} rx={10} fill={rgba(C.blue, 0.55)} stroke={C.blue} strokeWidth={2} />
          <text x={X0 + 24} y={BY + 43} fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700} opacity={barA}>a = 4,000,000,000</text>
        </g> : null}
        {barB > 0 ? <g>
          <rect x={X0 + ax + 4} y={BY} width={(bx - 4) * barB} height={64} rx={10} fill={rgba(C.violet, 0.55)} stroke={C.violet} strokeWidth={2} />
          {over > 0 ? <rect x={X0 + cx} y={BY} width={(X0 + ax + bx) - (X0 + cx)} height={64} rx={6} fill={rgba(C.red, 0.85 * over)} /> : null}
          <text x={X0 + cx - 14} y={BY + 104} fill={C.violet} fontFamily={MONO} fontSize={28} fontWeight={700} textAnchor="end" opacity={barB}>b = 500,000,000</text>
        </g> : null}
        {S.on('13.64s') ? <text x={X0 + ax + bx + 20} y={BY + 43} fill={C.text} fontFamily={MONO} fontSize={32} fontWeight={700} opacity={S.lin('13.64s', 10)}>= 4,500,000,000</text> : null}
        {ceil > 0 ? <line x1={X0 + cx} y1={BY - 70} x2={X0 + cx} y2={BY - 70 + 220 * ceil} stroke={C.gold} strokeWidth={5} strokeLinecap="round" /> : null}
        {S.on('17.88s') ? <text x={X0 + cx - 14} y={BY - 34} fill={C.gold} fontFamily={FONT} fontSize={30} fontWeight={700} textAnchor="end" opacity={S.lin('17.88s', 10)}><tspan fontFamily={MONO}>U32.max</tspan> = 4,294,967,295, about 4.3 billion</text> : null}
        {over > 0 ? <text x={X0 + cx + 14} y={BY + 194} fill={C.red} fontFamily={FONT} fontSize={30} fontWeight={700} textAnchor="end" opacity={over}>205,032,705 too many</text> : null}
      </Svg>
    </>
  );
};
