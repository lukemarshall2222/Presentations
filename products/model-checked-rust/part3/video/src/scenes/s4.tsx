// Scenes for section 4: Your own types (S4-1, S4-2, S4-3).
import React from 'react';
import {emboss} from '@remotion/effects/emboss';
import {C, FONT, MONO, rgba, useS, In, T, H, Svg, Chip} from '../kit';
import {CodeCard, Term, Stamp, ErrBlock, paintRust} from '../kani';
import {Fx, Illus} from '../fx';
import {Tx, Cap, Comb, Trough, lerp, clamp01, ly, mo} from '../motifs';

// ---------------------------------------------------------------- S4-1 · Derive it: a struct
const POINT = ['#[derive(kani::Arbitrary)]', 'struct Point {', '    x: i32,', '    y: i32,', '}'];
export const F10: React.FC = () => {
  const S = useS();
  const s = 22, CXx = 100, CYy = 240;
  const KX = 960, KY = 250, KW = 560, KH = 380; // the clay slab
  const IX = KX + 80, IY = KY + 60, IW = 400, IH = 260; // the impression
  // the card copy: lifts off the code on "derive", presses into the clay, lifts away on "struct"
  const go = S.ease('4.4s', 22), away = S.ease('6.2s', 14);
  const relief = S.on('6.2s') && !S.on('8.1s', 8) ? Math.sin(Math.PI * clamp01((S.f - S.at('6.2s')) / (S.at('8.1s', 8) - S.at('6.2s')))) : 0;
  const pourX = S.ease('10.5s', 18), pourY = S.ease('11.4s', 18);
  const cav = [{k: 'x', y: IY + 90, p: pourX}, {k: 'y', y: IY + 170, p: pourY}];
  const imp = (
    <>
      <div style={{position: 'absolute', left: IX - KX, top: IY - KY, width: IW, height: IH, borderRadius: 18, background: '#3e3354', border: `4px solid ${rgba(C.violet, 0.9)}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: IX - KX + 26, top: IY - KY + 18, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.text}}>Point</div>
      {cav.map(c => (
        <div key={c.k} style={{position: 'absolute', left: IX - KX + 26, top: c.y - KY, width: IW - 52, height: 60, borderRadius: 10, background: '#221c30', border: `3px solid ${rgba(C.violet, 0.8)}`, boxSizing: 'border-box'}} />
      ))}
    </>
  );
  return (
    <>
      <H color={C.violet} at={0}>Derive it: a struct</H>
      <CodeCard x={CXx} y={CYy} w={760} s={s} gut lines={[
        ...POINT.map((t, i) => ({t, m: (i === 0 ? 'k' : 'c') as any})), {t: '', m: '' as any},
        {t: 'fn process_point(p: Point) -> i32 {', m: 'c'}, {t: '    p.x + p.y', m: 'c'}, {t: '}', m: 'c'}, {t: '', m: ''},
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn verify_point() {', m: 'h'}, {t: '    let point: Point = kani::any();', m: 'k'},
        {t: '    // point.x and point.y can be any i32 values', m: 'h'}, {t: '    process_point(point);', m: 'h'}, {t: '}', m: 'h'},
      ]} marks={[{at: '15.5s', line: 8, a: 4, b: 13, c: C.gold}]} />
      {/* the slab of clay */}
      <In at="4.4s" x={KX} y={KY} w={KW} h={KH} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: 'linear-gradient(160deg, #6f5d97, #4b3f68)', border: `3px solid ${C.slate}`}} />
        {S.on('6.2s') ? (
          <Fx x={0} y={0} w={KW} h={KH} effects={relief > 0.01 ? [emboss({amount: clamp01(0.9 * relief), size: 14, lineWidth: 4, depth: clamp01(0.9 * relief), lightAngle: 135})] : []}>
            {imp}
          </Fx>
        ) : null}
      </In>
      <Illus at="4.4s" x={KX + KW - 180} y={KY + KH + 14} />
      {/* the card copy pressing face-down */}
      {S.on('4.4s') && away < 1 ? (
        <div style={{position: 'absolute', left: lerp(CXx, IX, go), top: lerp(CYy, IY, go) - away * 120, width: IW, height: IH, opacity: 1 - away, perspective: 900}}>
          <div style={{width: '100%', height: '100%', borderRadius: 16, background: '#111318', border: `2px solid ${C.violet}`, padding: '14px 18px', boxSizing: 'border-box', transform: `rotateX(${lerp(0, 50, go)}deg) scale(${lerp(1, 0.96, go)})`, boxShadow: `0 ${30 * (1 - go)}px 40px rgba(0,0,0,0.5)`}}>
            {POINT.map((t, i) => <div key={i} style={{fontFamily: MONO, fontSize: 24, lineHeight: '42px', color: C.text, whiteSpace: 'pre'}}>{paintRust(t, i)}</div>)}
          </div>
        </div>
      ) : null}
      {/* the pour, the cavity labels */}
      {cav.map(c => c.p > 0 ? <div key={c.k} style={{position: 'absolute', left: IX + 29, top: c.y + 3, width: (IW - 58) * c.p, height: 54, borderRadius: 8, background: rgba(C.violet, 0.75)}} /> : null)}
      {S.on('8.1s') ? cav.map(c => <div key={'l' + c.k} style={{position: 'absolute', left: IX + 44, top: c.y + 12, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{c.k}: i32</div>) : null}
      <Tx at="13.8s" x={IX + 200} y={cav[0].y + 14} s={26} c={C.text} wt={700}>every {mo('i32')}</Tx>
      <Tx at="13.8s" d={4} x={IX + 200} y={cav[1].y + 14} s={26} c={C.text} wt={700}>every {mo('i32')}</Tx>
      {/* one overflowing pair lifts out */}
      {[['21.0s', '2147483647', cav[0].y], ['22.8s', '1', cav[1].y]].map(([k, t, y]) => {
        const p = S.ease(k as string, 18);
        if (p <= 0) return null;
        return <div key={k as string} style={{position: 'absolute', left: lerp(IX + 60, KX + KW + 30, p), top: (y as number) + 6, padding: '4px 14px', borderRadius: 10, background: rgba(C.red, 0.18), border: `3px solid ${C.red}`, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.red}}>{t}</div>;
      })}
      <Illus at="21.0s" x={KX + KW + 30} y={KY + 20} t="for example" />
      <Term x={KX} y={700} w={860} s={22} at="18.7s" rows={[
        {t: 'Check 1: process_point.assertion.1'}, {t: '         - Status: FAILURE', c: C.red},
        {t: '         - Description: "attempt to add with overflow"'}, {t: '…', c: C.dim}, {t: ' ** 1 of 1 failed', c: C.red},
      ]} />
      <Cap at="25.7s" x={CXx} y={812} w={800} c={C.violet}>every {mo('Point')}, including the ones you didn't think of</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-2 · Derive it: an enum
const ROSE = '#ee8fd8';
export const F11: React.FC = () => {
  const S = useS();
  const MX = 900, MY = 240;
  const flow = S.ease('13.0s', 22);
  const full = S.ease('13.0s', 36);
  const tick = (k: string, x: number, y: number, t?: string) => S.on(k) ? (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 8, opacity: S.lin(k, 8)}}>
      <div style={{width: 30, height: 30, borderRadius: 15, background: ROSE, boxShadow: `0 0 14px ${ROSE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 900, color: C.bg, fontFamily: FONT}}>✓</div>
      {t ? <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: ROSE, whiteSpace: 'nowrap'}}>{t}</span> : null}
    </div>
  ) : null;
  const runner = `M${MX + 460},${MY + 40} V${MY + 110} M${MX + 140},${MY + 110} H${MX + 780} M${MX + 140},${MY + 110} V${MY + 160} M${MX + 460},${MY + 110} V${MY + 160} M${MX + 780},${MY + 110} V${MY + 160}`;
  return (
    <>
      <H color={C.violet} at={0}>Derive it: an enum</H>
      <CodeCard x={100} y={240} w={720} s={24} gut lines={[
        {t: '#[derive(kani::Arbitrary)]', m: 'k'}, {t: 'enum Status {', m: 'c'}, {t: '    Ready,', m: 'c'}, {t: '    Processing(u32),', m: 'c'},
        {t: '    Error { code: (char, i32) },', m: 'c'}, {t: '}', m: 'c'},
      ]} hl={[{at: '4.6s', a: 3, b: 3, c: C.blue, until: '5.2s'}, {at: '5.2s', a: 4, b: 4, c: C.blue, until: '7.7s'}, {at: '7.7s', a: 5, b: 5, c: C.blue, until: 's1'}]} />
      {/* the family mould */}
      <In at="s1" x={MX} y={MY} w={920} h={330} from="right">
        <div style={{position: 'absolute', inset: 0, borderRadius: 20, background: 'linear-gradient(180deg, #4a5160, #353b47)', border: `3px solid ${C.slate}`}} />
        <div style={{position: 'absolute', left: 430, top: -6, width: 60, height: 50, borderRadius: '0 0 30px 30px', background: '#101217', border: `3px solid ${C.slate}`}} />
        {[{x: 70, w: 140, t: 'Ready'}, {x: 270, w: 380, t: 'Processing(u32)'}, {x: 700, w: 160, t: '(char, i32)'}].map((c, i) => (
          <div key={i} style={{position: 'absolute', left: c.x, top: 160, width: c.w, height: 110, borderRadius: 12, background: '#101217', border: `3px solid ${rgba(C.slate, 0.8)}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${clamp01(full * 1.4 - 0.4) * 100}%`, background: rgba(C.violet, 0.7)}} />
            {i === 2 ? <div style={{position: 'absolute', left: c.w / 2 - 2, top: 0, bottom: 0, width: 4, background: C.slate}} /> : null}
          </div>
        ))}
      </In>
      <Svg>
        {S.on('s1') ? <path d={runner} fill="none" stroke="#101217" strokeWidth={20} strokeLinecap="round" opacity={S.lin('s1', 12)} /> : null}
        {flow > 0 ? <path d={runner} fill="none" stroke={C.violet} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - flow} /> : null}
      </Svg>
      {[{x: MX + 70, w: 140, t: 'Ready'}, {x: MX + 270, w: 380, t: 'Processing(u32)'}, {x: MX + 700, w: 160, t: 'Error'}].map((c, i) => (
        <Tx key={i} at="s1" d={6} x={c.x} y={MY + 340} w={c.w} s={i === 1 ? 26 : 24} mono wt={700} c={C.text} center>{c.t}</Tx>
      ))}
      <Illus at="s1" x={MX + 920 - 180} y={MY - 40} />
      <Tx at="14.2s" x={MX} y={MY - 46} s={26} c={C.violet} wt={700}>any variant, any payload</Tx>
      {/* the harness with a cover per arm */}
      <CodeCard x={100} y={660} w={1320} s={22} gut at="s2" out="s3" lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn verify_status() {', m: 'h'}, {t: '    let status: Status = kani::any();', m: 'k'}, {t: '    match status {', m: 'h'},
        {t: '        Status::Ready => kani::cover!(true, "Ready"),', m: 'h'},
        {t: '        Status::Processing(id) => kani::cover!(id == u32::MAX, "Processing(u32::MAX)"),', m: 'h'},
        {t: "        Status::Error { code } => kani::cover!(code.0 == '\\u{10FFFF}' && code.1 == -1, \"Error\"),", m: 'h'}, {t: '    }', m: 'h'}, {t: '}', m: 'h'},
      ]} />
      {tick('17.4s', MX + 125, MY + 200)}
      {tick('20.2s', MX + 580, MY + 200)}
      <Tx at="20.2s" x={MX + 420} y={MY + 198} s={24} mono wt={800} c={C.text}>u32::MAX</Tx>
      {tick('22.6s', MX + 705, MY + 200)}
      {tick('22.6s', MX + 820, MY + 200)}
      <Tx at="22.6s" x={MX + 560} y={MY + 384} s={24} mono wt={700} c={ROSE}>{"'\\u{10FFFF}', -1"}</Tx>
      <In at="26.0s" out="s3" x={1450} y={700}><Chip color={ROSE} mono size={22}>** 3 of 3 cover</Chip></In>
      <In at="26.0s" out="s3" x={1450} y={752}><Chip color={ROSE} mono size={22}>properties satisfied</Chip></In>
      {/* the rule, and a field that can't derive */}
      <Cap at="28.3s" x={100} y={660} c={C.violet}>derive works when every field implements {mo('Arbitrary', C.violet)}</Cap>
      <CodeCard x={100} y={780} w={480} s={24} gut at="34.0s" lines={[
        {t: '#[derive(kani::Arbitrary)]', m: 'k'}, {t: 'struct Bag {', m: 'c'}, {t: '    items: Vec<u8>,', m: 'c'}, {t: '}', m: 'c'},
      ]} />
      {S.on('34.0s') ? <In at="34.0s" x={0} y={0} from="left"><Trough x={640} y={800} w={1280} s={56} pour={600} /></In> : null}
      <Tx at="34.0s" x={640} y={736} s={24} c={C.dim}>{mo('items: Vec<u8>')}: a cavity with no end</Tx>
      <ErrBlock x={620} y={900} w={1240} s={24} at="35.4s" msg="the trait bound `std::vec::Vec<u8>: kani::Arbitrary` is not satisfied" kind="error" />
    </>
  );
};

// ---------------------------------------------------------------- S4-3 · Write it yourself
export const F12: React.FC = () => {
  const S = useS();
  const s = 24;
  const MX = 940, MY = 240, MW = 880;
  const lab = Array.from({length: 14}, (_, i) => String(i));
  const lay = S.ease('10.0s', 16), slide = S.ease('13.1s', 20);
  const knife = S.on('11.8s') ? S.ease('11.8s', 24) : 0;
  const lay2 = S.ease('18.7s', 16), knife2 = S.ease('23.0s', 10), slide2 = S.ease('23.8s', 18);
  const Mat: React.FC<{x: number; y: number; w: number; h: number; at: string}> = ({x, y, w, h, at}) => (
    <In at={at} x={x} y={y} w={w} h={h} from="right">
      <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#1f4a3c', border: `3px solid ${C.slate}`, backgroundImage: `linear-gradient(${rgba('#ffffff', 0.12)} 1.5px, transparent 1.5px), linear-gradient(90deg, ${rgba('#ffffff', 0.12)} 1.5px, transparent 1.5px)`, backgroundSize: '40px 40px'}} />
    </In>
  );
  const Sleeve: React.FC<{x: number; y: number; w: number; at: string}> = ({x, y, w, at}) => S.on(at) ? (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 120, borderRadius: 14, border: `4px solid ${C.violet}`, background: rgba(C.violet, 0.12), opacity: S.lin(at, 8)}} />
  ) : null;
  const Wrap: React.FC<{x0: number; x1: number; y: number; t: string; at: string}> = ({x0, x1, y, t, at}) => S.on(at) ? (
    <>
      <div style={{position: 'absolute', left: x0, top: y, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.violet, opacity: S.lin(at, 10, 12)}}>{t}(</div>
      <div style={{position: 'absolute', left: x1, top: y, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: C.violet, opacity: S.lin(at, 10, 12)}}>)</div>
    </>
  ) : null;
  return (
    <>
      <H color={C.violet} at={0}>Write it yourself</H>
      <CodeCard x={100} y={240} w={780} s={s} gut at="5.2s" lines={[
        {t: 'struct Even(u32);', m: 'c'}, {t: '', m: ''}, {t: 'impl kani::Arbitrary for Even {', m: 'k'}, {t: '    fn any() -> Self {', m: 'k'},
        {t: '        let val: u32 = kani::any();', m: 'k'}, {t: '        kani::assume(val % 2 == 0);', m: 'h'}, {t: '        Even(val)', m: 'k'}, {t: '    }', m: 'k'}, {t: '}', m: 'k'},
      ]} hl={[{at: '10.0s', a: 5, b: 5, c: C.violet, until: '11.8s'}, {at: '11.8s', a: 6, b: 6, c: C.gold, until: '13.1s'}, {at: '13.1s', a: 7, b: 7, c: C.violet, until: 's2'}]} />
      {/* the cutting mat: a u32 strip, odd notches cut, slid into a sleeve */}
      <Mat x={MX} y={MY} w={MW} h={300} at="s1" />
      <Illus at="s1" x={MX + MW - 180} y={MY - 40} />
      <Sleeve x={MX + 20} y={MY + 160} w={MW - 40} at="13.1s" />
      <Wrap x0={MX + 34} x1={MX + 130 + 13 * 54 + 4} y={MY + 208} t="Even" at="13.1s" />
      {lay > 0 ? (
        <div style={{position: 'absolute', left: 0, top: (1 - lay) * -40 + slide * 116, opacity: lay}}>
          <Comb x={MX + 130} y={MY + 50} labels={[...lab.slice(0, 12), null]} fw={46} fh={84} gap={8} cut={knife} ls={22} />
          <div style={{position: 'absolute', left: MX + 30, top: MY + 70, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet, opacity: 1 - slide}}>u32</div>
        </div>
      ) : null}
      {S.on('11.8s') && knife < 1 ? <div style={{position: 'absolute', left: MX + 130 + knife * 13 * 54, top: MY + 24, fontSize: 44, transform: 'rotate(-30deg)', color: C.text, fontFamily: FONT}}>✂</div> : null}
      <Tx at="16.6s" x={MX} y={MY + 310} s={28} c={C.violet} wt={700}>the cloud of {mo('u32', C.violet)}s becomes a comb</Tx>
      {/* a second mat: Kani's own NonZeroU8 */}
      <Mat x={MX} y={MY + 400} w={MW} h={260} at="18.7s" />
      <Sleeve x={MX + 20} y={MY + 520} w={MW - 40} at="23.8s" />
      <Wrap x0={MX + 34} x1={MX + 214 + 11 * 54 + 4} y={MY + 566} t="NonZeroU8" at="23.8s" />
      <Tx at="18.7s" x={MX} y={MY + 356} s={26} c={C.violet} wt={700}>{mo('u8', C.violet)}: {mo('NonZeroU8', C.violet)}, inside Kani</Tx>
      {lay2 > 0 ? (
        <div style={{position: 'absolute', left: 0, top: (1 - lay2) * -40 + slide2 * 106, opacity: lay2}}>
          <Comb x={MX + 214} y={MY + 420} labels={[...lab.slice(0, 10), null]} fw={46} fh={80} gap={8} cut={knife2 * 0.06} isOdd={i => i === 0} ls={22} />
          <div style={{position: 'absolute', left: MX + 30, top: MY + 440, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.violet, opacity: 1 - slide2}}>u8</div>
        </div>
      ) : null}
      {/* the harness, and the footnote */}
      <CodeCard x={100} y={640} w={780} s={s} gut at="s3" lines={[
        {t: '#[kani::proof]', m: 'h'}, {t: 'fn even_halves_exactly() {', m: 'h'}, {t: '    let e: Even = kani::any();', m: 'k'}, {t: '    assert!((e.0 / 2) * 2 == e.0);', m: 'h'}, {t: '}', m: 'h'},
      ]} hl={[{at: '27.8s', a: 4, b: 4, c: C.teal}]} />
      <Stamp x={100} y={870} ok at="30.2s" s={26} rot={0} sum=" ** 0 of 6 failed" />
      <In at="35.3s" x={MX} y={920} w={MW}>
        <div style={{borderRadius: 12, border: `2px solid ${C.slate}`, background: rgba(C.slate, 0.12), padding: '10px 18px', fontFamily: MONO, fontSize: 24, color: C.dim, whiteSpace: 'pre'}}>
          {'trait kani::Invariant { fn '}<span style={{color: S.on('37.1s') ? C.text : C.dim, background: S.on('37.1s') ? rgba(C.violet, 0.35) : undefined, borderRadius: 4}}>is_safe</span>{'(&self) -> bool; }'}
        </div>
      </In>
    </>
  );
};
void T; void ly; void Cap;
