// Scenes for section 10: Verus without verus!
import React from 'react';
import {pixelDissolve} from '@remotion/effects/pixel-dissolve';
import {C, M, FONT, MONO, H, In, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Term, Results, paintRust} from '../verus';
import {Fx, Illus} from '../fx';
import {Corner, Lb, Cap, lerp, clamp01, PL, PCard} from '../motifs';

// ---------------------------------------------------------------- F29 The same function, two spellings
export const F29: React.FC = () => {
  const S = useS();
  const s = 24, lh = s * 1.45;
  const fence = S.lin('1.7s', 12) * (1 - 0.7 * S.lin('3.4s', 20));
  const lift1 = S.ease('8.6s', 36);
  const lift2 = S.ease('13.1s', 30);
  const rArrow = S.ease('14.6s', 14);
  const plain = S.lin('19.8s', 24);
  const dimTop = S.on('s3') ? 0.45 * S.lin('s3', 15) : 0;
  // right card geometry
  const RX = 1000, RY = 236, RW = 860, PX = RX + 34, PY = RY + 14;
  const row = (r: number) => PY + r * lh;
  // digit_value: rows 0..5. sig 0→2, requires 1→0, returns 2→1.
  const arc = (a: number, b: number, p: number) => ({y: lerp(row(a), row(b), p), dx: Math.sin(p * Math.PI) * (a < b ? -30 : 60)});
  const sig = arc(0, 2, lift1), rq = arc(1, 0, lift1), rt = arc(2, 1, lift1);
  const sw = lift1 > 0.55;
  // first_digit: rows 7..9. ensures 8→7, sig 7→8
  const en = arc(8, 7, lift2), fs = arc(7, 8, lift2);
  const sw2 = lift2 > 0.55;
  const enText = !sw2 ? '    ensures r matches Some(d) ==> d < 10,' : `#[verus_spec(${'r => '.slice(0, Math.round(5 * rArrow))}ensures r matches Some(d) ==> d < 10)]`;
  const gutterDiff = S.lin('11.4s', 24);
  return (
    <>
      <H color={C.violet}>The same function, two spellings</H>
      <div style={{position: 'absolute', left: 60, top: 222, width: 880, height: 466, borderRadius: 20, border: `3px solid ${rgba(C.violet, fence)}`, boxShadow: `0 0 ${30 * fence}px ${rgba(C.violet, 0.6 * fence)}`}} />
      <div style={{opacity: 1 - dimTop}}>
        <CodeCard x={76} y={236} w={848} s={s} gut lines={[
          {t: 'verus! {', m: ''},
          {t: 'fn digit_value(c: char) -> u32', m: 'e'},
          {t: '    requires is_digit(c),', m: 's'},
          {t: "    returns (c as u32 - '0' as u32) as u32,", m: 's'},
          {t: '{', m: 'e'},
          {t: "    c as u32 - '0' as u32", m: 'e'},
          {t: '}', m: 'e'},
          {t: 'fn first_digit(v: &Vec<char>) -> (r: Option<u32>)', m: 'e'},
          {t: '    ensures r matches Some(d) ==> d < 10,', m: 's'},
          {t: '{ … }', m: 'e'},
          {t: '} // verus!', m: ''},
        ]} />
        <Lb x={80} y={194} s={24} c={C.violet} at="1.7s">inside verus!</Lb>
        {S.on('s1') ? (
          <In at="s1" from="left" x={0} y={0} w={1920}>
            <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: 10 * lh + 28, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
            <Lb x={RX} y={194} s={24} c={C.text}>plain Rust, no fence</Lb>
            <PL x={PX + sig.dx} y={sig.y} t={sw ? 'fn digit_value(c: char) -> u32' : 'fn digit_value(c: char) -> u32'} m="e" plain={plain} k="a" />
            <PL x={PX + rq.dx} y={rq.y} t={sw ? '#[verus_spec(requires is_digit(c),' : '    requires is_digit(c),'} m="s" plain={plain} k="b" />
            <PL x={PX + rt.dx} y={rt.y} t={sw ? "    returns (c as u32 - '0' as u32) as u32)]" : "    returns (c as u32 - '0' as u32) as u32,"} m="s" plain={plain} k="c" />
            <PL x={PX} y={row(3)} t="{" m="e" plain={plain} />
            <PL x={PX} y={row(4)} t="    c as u32 - '0' as u32" m="e" plain={plain} />
            <PL x={PX} y={row(5)} t="}" m="e" plain={plain} />
            {S.on('13.1s') ? (
              <>
                <PL x={PX + fs.dx} y={fs.y} t={sw2 ? 'fn first_digit(v: &Vec<char>) -> Option<u32>' : 'fn first_digit(v: &Vec<char>) -> (r: Option<u32>)'} m="e" plain={plain} k="d" />
                <PL x={PX + en.dx} y={en.y} t={enText} m="s" plain={plain} k="e" />
                <PL x={PX} y={row(9)} t="{ … }" m="e" plain={plain} />
              </>
            ) : null}
          </In>
        ) : null}
        {/* the diff gutter between the two bodies */}
        {gutterDiff > 0 ? (
          <>
            <div style={{position: 'absolute', left: 958, top: row(3) + 4, width: 6, height: 3 * lh * gutterDiff - 8, borderRadius: 3, background: rgba(C.slate, 0.8)}} />
            {[3, 4, 5].map(r => <div key={r} style={{position: 'absolute', left: 947, top: row(r) + 4, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.slate, opacity: clamp01(gutterDiff * 3 - (r - 3))}}>=</div>)}
            <Lb x={1500} y={row(4)} s={24} c={C.slate} at="12.2s" out="s2">body: identical</Lb>
          </>
        ) : null}
        {S.on('s2') ? (
          <>
            <div style={{position: 'absolute', left: 80, top: 700, opacity: S.lin('s2', 12)}}><Results v={2} e={0} /></div>
            {[[790, 246], [1700, 246]].map(([x, y], i) => (
              <div key={i} style={{position: 'absolute', left: x, top: y, transform: `scale(${S.sp('s2', i * 3)})`, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.green, border: `3px solid ${C.green}`, borderRadius: 10, padding: '0 12px', background: rgba(C.green, 0.12)}}>✓ verifies</div>
            ))}
          </>
        ) : null}
        <Lb x={RX} y={row(10) + 22} s={24} c={C.slate} at="19.8s">an ordinary Rust file: any Rust tool reads it</Lb>
      </div>
      {/* s3: proof! and the loop attribute */}
      <CodeCard x={240} y={760} w={680} s={22} gut at="23.3s" lines={[
        {t: '#[verus_spec]', m: 's'},
        {t: 'fn caller() {', m: 'e'},
        {t: '    let s = my_exec_fun(10, 20);', m: 'e'},
        {t: '    proof! { assert(s < 200); }', m: 'p'},
        {t: '}', m: 'e'},
      ]} />
      {S.on('25.4s') ? (() => {
        const land = S.ease('25.4s', 22);
        return (
          <>
            <CodeCard x={1000} y={790} w={860} s={22} gut at="25.4s" lines={[
              {t: '', m: ''}, {t: '', m: ''},
              {t: 'while i < n {', m: 'e'},
              {t: '    v.push(0); i += 1;', m: 'e'},
              {t: '}', m: 'e'},
            ]} />
            <div style={{position: 'absolute', left: 1030, top: lerp(700, 803, land), opacity: land}}>
              <PL x={0} y={0} t="#[verus_spec(invariant v.len() == i, i <= n," s={22} m="s" />
              <PL x={0} y={22 * 1.45} t="    decreases n - i)]" s={22} m="s" />
            </div>
          </>
        );
      })() : null}
      {S.on('28.3s') ? (
        <div style={{position: 'absolute', left: 1000, top: 966, opacity: S.lin('28.3s', 12), whiteSpace: 'pre', fontFamily: FONT, fontSize: 24, color: C.dim}}>
          loop attributes need <span style={{fontFamily: MONO, color: C.amber, fontWeight: 700}}>#![feature(proc_macro_hygiene)]</span>
        </div>
      ) : null}
      <Illus x={1530} y={196} t="lift: illustration" at="8.6s" />
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F30 Two builds, one file
type FR = {t: string; m?: string; ghost?: number};
const FILE: FR[] = [
  {t: 'use vstd::prelude::*;'},
  {t: '#[verus_spec(sum =>', m: 's', ghost: 1},
  {t: '    requires x < 100, y < 100,', m: 's', ghost: 1},
  {t: '    ensures sum < 200,', m: 's', ghost: 1},
  {t: ')]', m: 's', ghost: 1},
  {t: 'fn add_small(x: u32, y: u32) -> u32 {', m: 'e'},
  {t: '    x + y', m: 'e'},
  {t: '}', m: 'e'},
  {t: '#[verus_spec]', m: 's', ghost: 2},
  {t: 'fn thirty() -> u32 {', m: 'e'},
  {t: '    let s = add_small(10, 20);', m: 'e'},
  {t: '    proof! { assert(s < 200); }', m: 'p', ghost: 3},
  {t: '    s', m: 'e'},
  {t: '}', m: 'e'},
  {t: 'fn main() {'},
  {t: '    println!("thirty() = {}", thirty());'},
  {t: '}'},
];

export const F30: React.FC = () => {
  const S = useS();
  const s = 23, lh = s * 1.45;
  const FX = 80, FY = 250, FW = 860, LX = FX + 40, LY = FY + 14;
  const T0 = S.at('12.6s'), DUR = 60;
  const t = S.f - T0;
  const dissolving = t >= 0 && t < DUR;
  const gone = t >= DUR;
  const close = S.ease('12.6s', 20, DUR);
  // y of each row: ghost rows collapse after the dissolve
  let acc = 0;
  const ys = FILE.map(r => {
    const y = LY + acc;
    acc += r.ghost ? lh * (1 - close) : lh;
    return y;
  });
  const fileH = acc + 28;
  const groups = [[1, 4], [8, 8], [11, 11]];
  const mainY = ys[14];
  return (
    <>
      <H color={C.teal}>Two builds, one file</H>
      <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: fileH, borderRadius: 16, background: '#111318', border: `2px solid ${C.line}`, boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}} />
      <Lb x={FX} y={FY - 46} s={24} mono c={C.dim}>src/main.rs</Lb>
      <Lb x={FX + 230} y={FY - 46} s={24} c={C.amber} at="12.6s">as plain cargo build compiles it</Lb>
      {FILE.map((r, i) => (r.ghost ? null : <PL key={i} x={LX} y={ys[i]} t={r.t} s={s} m={r.m} k={i} />))}
      {groups.map(([a, b], gi) => {
        if (gone) return null;
        const h = Math.ceil((b - a + 1) * lh);
        const inner = FILE.slice(a, b + 1).map((r, j) => <PL key={j} x={40} y={j * lh} t={r.t} s={s} m={r.m} k={a + j} />);
        return (
          <Fx key={gi} x={LX - 40} y={ys[a]} w={FW - 60} h={h} effects={dissolving ? [pixelDissolve({progress: clamp01(t / (DUR - 8)), columns: 70, rows: Math.max(4, (b - a + 1) * 5), seed: 11 + gi, feather: 0.15})] : []}>
            {inner}
          </Fx>
        );
      })}
      {S.on('15.0s') ? (
        <>
          <div style={{position: 'absolute', left: LX - 22, top: mainY + 4, width: 5, height: 3 * lh - 8, borderRadius: 3, border: `2px dashed ${C.slate}`, opacity: S.lin('15.0s', 12)}} />
          <Lb x={FX + 10} y={FY + fileH + 14} s={24} c={C.slate} at="15.0s">main: no mode bar, unverified</Lb>
        </>
      ) : null}
      <Term x={1000} y={250} w={860} s={23} title="cargo verus verify" rows={[
        {t: 'cargo verus verify', cmd: true, at: 's1'},
        {t: 'verification results:: 2 verified, 0 errors', c: C.green, at: '5.1s'},
      ]} />
      <Term x={1000} y={430} w={860} s={22} title="plain cargo" rows={[
        {t: 'cargo build', cmd: true, at: 's2'},
        {t: 'Finished `dev` profile [unoptimized + debuginfo] target(s)', c: C.dim, at: '9.4s'},
        {t: './target/debug/spec_attr', cmd: true, at: '13.6s'},
        {t: 'thirty() = 30', c: C.green, at: '14.4s'},
      ]} />
      <PCard x={1000} y={680} w={860} s={22} at="s3" title="ghost arguments ride alongside" rows={[
        {t: '#[verus_spec(ret => with Tracked(y): Tracked<&mut int>,', m: 's'},
        {t: '    Ghost(w): Ghost<u32> -> z: Ghost<u32>, …)]', m: 's'},
        {t: 'fn exec_tracked(x: u32) -> u32', m: 'e'},
        {t: 'proof_with!{Tracked(&mut y), Ghost(0) => Ghost(z)}', m: 'p', at: '21.0s'},
      ]} />
      {S.on('24.7s') ? (
        <div style={{position: 'absolute', left: 1000, top: 932, opacity: S.lin('24.7s', 12), whiteSpace: 'pre', fontFamily: FONT, fontSize: 24, color: C.dim}}>
          an unverified caller sees <span style={{fontFamily: MONO, color: C.text}}>fn exec_tracked(x: u32) -&gt; u32</span>
        </div>
      ) : null}
      {S.on('29.5s') ? (
        <div style={{position: 'absolute', left: 240, top: 900, width: 700, display: 'flex', gap: 30, opacity: S.lin('29.5s', 14), fontFamily: FONT, fontSize: 26, color: C.text, whiteSpace: 'nowrap'}}>
          <div><span style={{fontFamily: MONO, color: C.blue, fontWeight: 700}}>#[verus_spec]</span>: exec code</div>
          <div style={{color: C.dim}}>·</div>
          <div><span style={{fontFamily: MONO, color: C.violet, fontWeight: 700}}>verus!</span>: spec and proof</div>
        </div>
      ) : null}
      <Corner />
    </>
  );
};
