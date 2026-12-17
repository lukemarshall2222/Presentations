// Scenes for section 0: Cold open
import React from 'react';
import {C, M, In, H, Svg, rgba, useS} from '../kit';
import {CodeCard} from '../verus';
import {Illus} from '../fx';
import {TrustMap, TBox, Typed, RLine, LockBadge, Lbl, Pin, lerp, clamp01, lineY, colX, cardH, txt, mono, TILES, CORNER, MAP_W} from '../motifs';

export const FIBB = ['#[verifier::external_body]', 'fn fib_impl(n: u64) -> (result: u64)', '    requires fib(n as nat) <= u64::MAX,', '    ensures result == fib(n as nat),', '{', '    if n == 0 { return 0; }', '    let mut prev: u64 = 0;', '    let mut cur: u64 = 1;', '    let mut i: u64 = 1;', '    while i <= n {', '        i = i + 1;', '        let new_cur = cur + prev;', '        prev = cur;', '        cur = new_cur;', '    }', '    cur', '}'];
const MAIN = ['spec fn fib(n: nat) -> nat { … }', '', 'fn main() {', '    assert(fib(10) == 55) by (compute_only);', '    let r = fib_impl(10);', '    assert(r == 55);', '    print_u64(r);', '}'];
const GUT = ['', 'e', 's', 's'];
const FIBS = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];

// ---------------------------------------------------------------- F01 Verified. And wrong.
/** S0-1: a strip of Fibonacci tiles; main's assert flags 55; the printed 89 lands one tile right; a counter
    i hops one tile too far; the unread body dims behind the padlock. */
export const F01: React.FC = () => {
  const S = useS();
  const cx = 100, cy = 250, cs = 22;
  const lines = FIBB.map((t, i) => ({t, m: (GUT[i] || '') as any, dim: i >= 4 ? '29.4s' : undefined}));
  // the strip
  const TW = 118, TG = 14, TX = 168, TY = 884;
  const tx = (k: number) => TX + k * (TW + TG);
  const stripIn = S.ease(0, 20, 6);
  // the hopping counter: fib(1) .. fib(10) quickly, then one more gold hop to fib(11)
  const h0 = S.at('26.6s'), hopF = 4;
  const hopsDone = Math.max(0, Math.min(9, (S.f - h0) / hopF));
  const lastP = S.ease('28.0s', 14);
  const counterOn = S.on('26.6s');
  const kPos = counterOn ? (lastP > 0 ? 10 + lastP : 1 + hopsDone) : 1;
  const frac = kPos - Math.floor(kPos);
  const hopY = -Math.sin(frac * Math.PI) * (lastP > 0 && lastP < 1 ? 70 : 34);
  const flagP = S.sp('12.5s');
  const dropP = S.ease('20.1s', 18);
  const brP = S.ease('22.7s', 14);
  return (
    <>
      <H color={M.tr}>Verified. And wrong.</H>
      <CodeCard x={cx} y={cy} w={740} s={cs} gut lines={lines} border={M.tr}
        marks={[{at: '24.6s', line: 10, a: 12, b: 14, c: C.gold}]} hl={[{at: '24.6s', a: 10, b: 10, until: '29.4s'}]} />
      <LockBadge x={cx + 740 - 58} y={cy + 14} s={40} />
      <CodeCard x={920} y={cy} w={900} s={24} gut lines={MAIN.map((t, i) => ({t, m: (['s', '', 'e', 'p', 'e', 'p', 'e', 'e'][i]) as any}))} />
      <TBox x={920} y={574} w={900} h={184} at={0} d={8}>
        <Typed x={20} y={10} t="verus fib.rs" at="13.0s" cmd s={24} />
        <Typed x={20} y={44} t="" at={0} s={24} />
        <RLine x={20} y={44} v={2} e={0} at="15.1s" s={24} />
        <Typed x={20} y={80} t="verus fib.rs --compile && ./fib" at="17.6s" cmd s={24} />
        <Typed x={20} y={114} t="fib(10) = 89" at="19.9s" s={24} c={C.red} w={700} />
      </TBox>
      {/* the strip of tiles */}
      <div style={{opacity: stripIn}}>
        {FIBS.map((v, k) => (
          <div key={k} style={{position: 'absolute', left: tx(k), top: TY, width: TW, height: 66, borderRadius: 10, background: k === 10 ? rgba(C.blue, 0.16) : C.panel, border: `2px solid ${k === 10 && flagP > 0.1 ? C.blue : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(30, C.text, 700)}}>{v}</div>
        ))}
        {FIBS.map((_, k) => <div key={'l' + k} style={{position: 'absolute', left: tx(k), top: TY + 72, width: TW, textAlign: 'center', ...mono(22, C.dim)}}>fib({k})</div>)}
      </div>
      <Illus x={100} y={842} t="for example" />
      {/* main's flag on 55 */}
      {S.on('12.5s') ? (
        <svg style={{position: 'absolute', left: tx(10) + 14, top: TY - 54, overflow: 'visible', opacity: Math.min(1, flagP * 1.5)}} width={60} height={60}>
          <g transform={`translate(0 ${(1 - flagP) * -30})`}>
            <line x1={4} y1={54} x2={4} y2={4} stroke={C.text} strokeWidth={3} />
            <path d="M4,4 L40,13 L4,24 Z" fill={C.blue} />
          </g>
        </svg>
      ) : null}
      {/* the printed value drops onto 89 */}
      {S.on('20.1s') ? (
        <div style={{position: 'absolute', left: tx(11) - 10, top: lerp(780, TY - 4, dropP), width: TW + 20, height: 74, borderRadius: 12, border: `4px solid ${C.red}`, boxSizing: 'border-box', opacity: Math.min(1, dropP * 2)}} />
      ) : null}
      {S.on('20.1s') && dropP > 0.9 && !S.on('26.6s') ? <Lbl x={tx(11) - 4} y={TY - 44} s={24} c={C.red}>printed</Lbl> : null}
      {/* the red bracket over 55 and 89 */}
      {S.on('22.7s') ? (
        <Svg>
          <path d={`M${tx(10) + 6},${TY + 108} V${TY + 118} H${tx(10) + (tx(11) + TW - tx(10)) * brP - 6 + 0} V${TY + 108}`} fill="none" stroke={C.red} strokeWidth={4} opacity={brP} />
        </Svg>
      ) : null}
      {/* the counter i */}
      {counterOn ? (
        <div style={{position: 'absolute', left: tx(0) + kPos * (TW + TG) + TW / 2 - 22, top: TY - 52 + hopY, width: 44, height: 44, borderRadius: 22, background: lastP > 0 ? C.gold : C.slate, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(26, C.bg, 700)}}>i</div>
      ) : null}
      {lastP > 0 ? (
        <Svg>
          <path d={`M${tx(10) + TW / 2},${TY - 30} Q${tx(10) + TW + TG / 2},${TY - 120} ${tx(11) + TW / 2},${TY - 30}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="8 6" opacity={lastP} />
          <text x={tx(10) + TW / 2 - 40} y={TY - 106} fill={C.gold} fontFamily="JetBrains Mono" fontSize={26} fontWeight={700} opacity={lastP}>i {'<='} n</text>
        </Svg>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F02 Where it took your word
const F02CODE = ['#[verifier::external_body]', 'fn fib_impl(n: u64) -> (result: u64)', '    requires fib(n as nat) <= u64::MAX,', '    ensures result == fib(n as nat),', '{ … }', '', '#[verifier::external_body]', 'fn print_u64(x: u64) {', '    println!("{}", x);', '}'];
const ERR = 'error: `external_body`/`assume_specification` not allowed with `--no-cheating`';

/** S0-2: two errors pin the two trusted functions; the map is drawn; the pins fly to the wall and become
    the orange tiles; the map shrinks to its corner home and the title sets. */
export const F02: React.FC = () => {
  const S = useS();
  const cx = 100, cy = 260, cs = 24;
  const MX = 960, MY = 250, MW = 760;
  const k = MW / MAP_W;
  const shrink = S.ease('29.2s', 30);
  const mx = lerp(MX, CORNER.x, shrink), my = lerp(MY, CORNER.y, shrink), mw = lerp(MW, CORNER.w, shrink);
  const fly = S.ease('24.5s', 26);
  const pinA = {x: colX(cx, cs, 44, true), y: lineY(cy, cs, 2) + 24};
  const pinB = {x: colX(cx, cs, 44, true), y: lineY(cy, cs, 8) + 24};
  const tileAt = (i: number) => ({x: MX + (TILES[i][0] + 11) * k, y: MY + (TILES[i][1] + 22) * k});
  const pinPos = (p: {x: number; y: number}, i: number) => {
    const t = tileAt(i);
    const x = lerp(p.x, t.x, fly), y = lerp(p.y, t.y, fly) - Math.sin(fly * Math.PI) * 160;
    return {x, y};
  };
  const landed = (i: number) => clamp01((fly - 0.85) / 0.15);
  const pulse = (d: number) => 1 + 0.35 * Math.sin(clamp01((S.f - S.at('35.4s', d)) / 14) * Math.PI);
  const codeOut = '29.2s';
  return (
    <>
      <H color={M.tr} at={0}>Where it took your word</H>
      <CodeCard x={cx} y={cy} w={760} s={cs} gut border={M.tr} out={codeOut}
        lines={F02CODE.map((t, i) => ({t, m: (['', 'e', 's', 's', '', '', '', 'e', '', ''][i]) as any, dim: '13.6s'}))} />
      <TBox x={100} y={690} w={1300} h={240} at="4.8s" out="13.6s" title="terminal">
        <Typed x={20} y={14} t="verus fib.rs --no-cheating" at="4.8s" cmd s={24} />
        <Typed x={20} y={52} t={ERR} at="7.4s" s={22} c={C.red} w={700} />
        <Typed x={20} y={86} t="   | fn fib_impl(n: u64) -> (result: u64)" at="7.4s" s={22} />
        <Typed x={20} y={124} t={ERR} at="7.4s" d={10} s={22} c={C.red} w={700} />
        <Typed x={20} y={158} t="   | fn print_u64(x: u64)" at="7.4s" d={10} s={22} />
      </TBox>
      {/* pins on the code, then flying to the wall */}
      {S.on('9.2s') && fly < 1 ? (() => { const p = pinPos(pinA, 0); return <Pin x={p.x} y={p.y - (1 - S.sp('9.2s')) * 80} o={1 - landed(0)} />; })() : null}
      {S.on('10.3s') && fly < 1 ? (() => { const p = pinPos(pinB, 1); return <Pin x={p.x} y={p.y - (1 - S.sp('10.3s')) * 80} o={1 - landed(1)} />; })() : null}
      {/* the map */}
      {S.on('13.6s') ? (
        <TrustMap x={mx} y={my} w={mw}
          wall={S.ease('16.2s', 36)} garden={S.ease('16.2s', 30, 20)} grey={S.ease('20.1s', 24)} bars={S.ease('16.2s', 30, 24)}
          tiles={[landed(0), landed(1), 0, 0]} bedrock={0}>
          {S.on('35.4s') ? TILES.slice(0, 2).map(([tx, ty], i) => <circle key={i} cx={tx + 11} cy={ty + 11} r={16 * pulse(i * 4)} fill="none" stroke={M.tr} strokeWidth={2.5} opacity={clamp01(2 - pulse(i * 4) * 1.4)} />) : null}
        </TrustMap>
      ) : null}
      {/* legend, under the code while the map is large */}
      <In at="16.2s" out={codeOut} x={100} y={700} w={800}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{width: 30, height: 30, borderRadius: 6, background: rgba(C.green, 0.2), border: `3px solid ${C.green}`}} /><span style={txt(30, 700, C.green)}>verus!: what Verus checks</span></div></In>
      <In at="20.1s" out={codeOut} x={100} y={760} w={800}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{width: 30, height: 30, borderRadius: 6, background: '#3a3f4a', border: '3px solid #6b7180'}} /><span style={txt(30, 700, C.dim)}>ordinary Rust: never read</span></div></In>
      <In at="24.5s" d={20} out={codeOut} x={100} y={820} w={800}><div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{width: 30, height: 30, borderRadius: 6, background: rgba(M.tr, 0.3), border: `3px solid ${M.tr}`}} /><span style={txt(30, 700, M.tr)}>orange tiles: where Verus takes your word</span></div></In>
      {!S.on('29.2s') ? <Illus x={MX} y={MY + 600} t="illustration" at="16.2s" /> : null}
      {/* the title */}
      {S.on('29.2s') ? (
        <div style={{position: 'absolute', left: 0, width: 1920, top: 430, textAlign: 'center', opacity: S.ease('29.2s', 24, 14), transform: `translateY(${(1 - S.ease('29.2s', 24, 14)) * 30}px)`}}>
          <div style={txt(120, 800, C.text)}>Where the Proof Stops</div>
          <div style={{margin: '26px auto 0', width: 420 * S.ease('29.2s', 24, 24), height: 8, borderRadius: 4, background: C.green}} />
        </div>
      ) : null}
    </>
  );
};
