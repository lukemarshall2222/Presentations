// Scenes for section 4: Which functions get one (S4-1 the insert rack, S4-2 solo and mute, S4-3 the audition line).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {CodeCard, CBMC, Mark} from '../kani';
import {Illus} from '../fx';
import {Cap, Shell, KTab, Mono, Lamp, Note, mix, clamp01} from '../motifs';

const ChipBox: React.FC<{t: string; c?: string; lit?: number; dash?: boolean; s?: number; style?: React.CSSProperties}> = ({t, c = C.blue, lit = 1, dash, s = 26, style}) => (
  <div style={{display: 'inline-block', padding: '6px 16px', borderRadius: 10, border: `3px ${dash ? 'dashed' : 'solid'} ${rgba(c, 0.35 + 0.65 * lit)}`, background: rgba(c, 0.06 + 0.14 * lit), fontFamily: MONO, fontSize: s, fontWeight: 700, color: lit > 0.5 ? c : C.dim, whiteSpace: 'nowrap', ...style}}>{t}</div>
);

// ---------------------------------------------------------------- S4-1 · Who's eligible
const UNITS = [
  {t: 'compile time only?', k: '17.20s'}, {t: 'generic, no type fits?', k: '19.00s'}, {t: 'no body?', k: '21.76s'},
  {t: 'filtered out?', k: '23.36s'}, {t: "an argument Kani can't make?", k: '26.00s'},
];
const UX = (i: number) => 100 + i * 350, UW = 320, UY = 480;
export const F08: React.FC = () => {
  const S = useS();
  const free = S.on('5.80s') ? S.lin('5.80s', 8) : 0, meth = S.on('6.80s') ? S.lin('6.80s', 8) : 0, trait = S.on('7.64s') ? S.lin('7.64s', 8) : 0;
  // chips through the chain: x along the lane
  const LANE = 418;
  const pass = [0, 1, 2].map(i => S.on('28.40s', i * 8) ? S.ease('28.40s', 34, i * 8) : -1);
  const ini = S.on('33.52s') ? S.ease('33.52s', 26) : -1, iniDrop = S.on('33.52s', 30) ? S.ease('33.52s', 14, 30) : 0;
  const lku = S.on('36.88s') ? S.ease('36.88s', 26) : -1, lkuDrop = S.on('36.88s', 30) ? S.ease('36.88s', 14, 30) : 0;
  const led = (u: number) => {
    // a unit's LED: green while a chip is at it, red on the fifth for the stopped chips
    if (u === 4 && (S.on('33.52s', 24) && !S.on('33.52s', 60) || S.on('36.88s', 24))) return {on: 1, c: C.red};
    const xs = [...pass.map(p => p >= 0 ? mix(110, 1900, p) : -999), ini >= 0 && ini < 1 ? mix(110, UX(4) + 100, ini) : -999, lku >= 0 && lku < 1 ? mix(110, UX(4) + 100, lku) : -999];
    const near = xs.some(x => x > UX(u) - 40 && x < UX(u) + UW);
    return {on: near ? 1 : S.on(UNITS[u].k) ? 0.15 : 0, c: C.green};
  };
  const argLit = S.on('42.24s') ? S.lin('42.24s', 8) : 0;
  const chip = (t: string, x: number, y: number, c = C.blue, key = t) => <div key={key} style={{position: 'absolute', left: x, top: y}}><ChipBox t={t} c={c} s={24} /></div>;
  return (
    <>
      {/* s1: the crate and its candidates */}
      <In at="s1" x={100} y={150} w={1150} h={230} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${rgba(C.blue, 0.6)}`, background: rgba(C.blue, 0.05)}}>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.blue, padding: '10px 20px'}}>crate sizes</div>
          <div style={{display: 'flex', gap: 30, padding: '4px 20px'}}>
            <div>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: free > 0.5 ? C.text : C.dim, marginBottom: 8}}>free functions</div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, width: 520}}>{['estimate_size', 'average', 'midpoint', 'initial'].map(n => <ChipBox key={n} t={n} lit={free} s={22} />)}</div>
            </div>
            <div>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: meth > 0.5 ? C.text : C.dim, marginBottom: 8}}>methods</div>
              <ChipBox t="Type::method" lit={meth} s={22} dash />
            </div>
            <div>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: trait > 0.5 ? C.text : C.dim, marginBottom: 8}}>trait implementations</div>
              <ChipBox t="impl Trait for Type" lit={trait} s={22} dash />
            </div>
          </div>
        </div>
      </In>
      <In at="10.16s" x={1300} y={150} w={520} h={230} from="right">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px dashed ${rgba(C.slate, 0.6)}`, background: rgba(C.slate, 0.05), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.dim}}>dependencies</div>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>not candidates</div>
        </div>
      </In>

      {/* s2: the rack of five insert units */}
      {S.on('s2') ? <Illus x={1620} y={UY - 46} /> : null}
      {UNITS.map((u, i) => {
        const on = S.on(u.k) ? S.lin(u.k, 8) : 0;
        const l = led(i);
        return (
          <In key={i} at="s2" d={i * 3} x={UX(i)} y={UY} w={UW} h={130} from="fade">
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, background: 'linear-gradient(180deg, #353b47, #2a2f38)', border: `3px solid ${rgba(C.slate, 0.6)}`, position: 'relative'}}>
              <Lamp x={30} y={34} r={13} on={l.on} c={l.c} />
              <div style={{position: 'absolute', left: 56, right: 12, top: 14, fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.text, opacity: on, lineHeight: 1.2}}>{u.t}</div>
              <div style={{position: 'absolute', left: 14, bottom: 10, fontFamily: MONO, fontSize: 22, color: C.dim}}>{i + 1}</div>
            </div>
            {i < 4 ? <div style={{position: 'absolute', left: UW, top: 60, width: 30, height: 6, background: C.slate}} /> : null}
          </In>
        );
      })}
      {/* s3: chips through the chain */}
      {['estimate_size', 'average', 'midpoint'].map((n, i) => {
        const p = pass[i];
        if (p < 0) return null;
        const x = mix(110, 1560 - i * 30, Math.min(1, p * 1.15));
        const drop = clamp01((p - 0.8) / 0.2);
        return chip(n, mix(x, 1480, drop), mix(LANE, 662 + i * 46, drop), C.blue, n);
      })}
      <In at="28.40s" d={20} x={1460} y={650} w={360} h={190} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${rgba(C.green, 0.7)}`, background: rgba(C.green, 0.06)}}>
          <div style={{position: 'absolute', right: 16, bottom: 10, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.green}}>selected</div>
        </div>
      </In>
      {ini >= 0 && iniDrop < 1 ? chip('initial', mix(110, UX(4) + 80, ini), mix(LANE, 870, iniDrop)) : null}
      {lku >= 0 && lkuDrop < 1 ? chip('lookup', mix(110, UX(4) + 80, lku), mix(LANE, 930, lkuDrop), C.blue) : null}
      <In at="33.52s" d={20} x={100} y={820} w={1320} from="fade">
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>skipped</div>
      </In>
      {S.on('33.52s', 40) ? (
        <div style={{position: 'absolute', left: 100, top: 866, opacity: S.lin('33.52s', 8, 40)}}>
          <Mono x={0} y={0} s={23} c="#c9ced8">{'| sizes  | initial | Requires --bounded-arguments for argument(s) '}<span style={{color: C.gold, fontWeight: 700, background: rgba(C.gold, 0.18 * argLit)}}>name: &str</span>{' |'}</Mono>
        </div>
      ) : null}
      {S.on('36.88s', 40) ? (
        <div style={{position: 'absolute', left: 100, top: 920, opacity: S.lin('36.88s', 8, 40)}}>
          <Mono x={0} y={0} s={23} c="#c9ced8">{'| shapes | lookup  | Missing Arbitrary implementation for argument(s) '}<span style={{color: C.gold, fontWeight: 700, background: rgba(C.gold, 0.18 * argLit)}}>{'m: &std::collections::HashMap<u32, u32>'}</span>{' |'}</Mono>
        </div>
      ) : null}
      {S.on('36.88s') ? <div style={{position: 'absolute', left: 1000, top: 822, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, opacity: S.lin('36.88s', 10)}}>(lookup is from a second crate, shapes)</div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S4-2 · Choosing by name
const CH = ['estimate_size', 'average', 'midpoint', 'initial'];
const ROWY = (i: number) => 300 + i * 130;
export const F09: React.FC = () => {
  const S = useS();
  const pre = S.on('15.12s') ? S.lin('15.12s', 10) : 0;
  const rx = S.on('17.52s') ? S.ease('17.52s', 16) : 0;
  const listOn = S.on('28.72s');
  const fade = listOn ? S.ease('28.72s', 16) : 0;
  const LBX = 300, cs = 32, chw = cs * 0.6;
  return (
    <>
      <Shell x={100} y={150} s={28} at="s1" out="28.72s" parts={[{t: 'cargo kani autoharness ', at: 's1'}, {t: '-Z autoharness', at: 's1', d: 16, c: C.orange, lock: true}, {t: " --include-pattern '^sizes::average$'", at: 's1', d: 30, c: C.gold}]} />
      {listOn ? <Shell x={100} y={150} s={28} at="28.72s" parts={[{t: 'cargo kani autoharness ', at: 0}, {t: '-Z autoharness', at: 0, c: C.orange, lock: true}, {t: ' --list', at: '28.72s', c: C.teal}]} /> : null}

      {/* the console strip: one channel per function */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - fade}}>
        {S.on('1.76s') ? <Illus x={100} y={262} at="1.76s" /> : null}
        {CH.map((n, i) => {
          const y = ROWY(i) + 20;
          const solo = i === 1 && S.on('6.24s') ? S.lin('6.24s', 6) : 0;
          const both = i === 2 && S.on('24.16s', -12) ? S.lin('24.16s', 6, -12) : 0;
          const darkWin = i === 2 && S.on('24.16s', 8) ? S.lin('24.16s', 8, 8) : 0;
          const dimmed = i !== 1 && S.on('9.04s') ? S.lin('9.04s', 8) : 0;
          const op = 1 - 0.55 * Math.max(dimmed * (i === 2 ? 1 - both : 1), darkWin * 0.4);
          return (
            <In key={n} at="1.76s" d={i * 3} x={100} y={y} w={880} h={80} from="left">
              <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(90deg, #2f343e, #262a32)', border: `2px solid ${rgba(C.slate, 0.5)}`, opacity: op}} />
              {[['S', solo || both, C.gold], ['M', both, C.orange]].map(([b, on, c], k) => (
                <div key={k} style={{position: 'absolute', left: 16 + k * 76, top: 10, width: 60, height: 60, borderRadius: 10, boxSizing: 'border-box', background: (on as number) > 0.1 ? rgba(c as string, 0.85) : '#1b1e25', border: `2px solid ${rgba(C.slate, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: (on as number) > 0.1 ? C.bg : C.dim, boxShadow: (on as number) > 0.5 ? `0 0 18px ${c}` : undefined}}>{b}</div>
              ))}
              <div style={{position: 'absolute', left: LBX - 100, top: 20, fontFamily: MONO, fontSize: cs, whiteSpace: 'pre', color: C.text, opacity: op * (1 - 0.7 * darkWin)}}>
                <span style={{color: C.dim, opacity: pre}}>sizes::</span><span style={{fontWeight: 700}}>{n}</span>
              </div>
            </In>
          );
        })}
        {/* the regex lined up over average's label */}
        {rx > 0 ? <div style={{position: 'absolute', left: LBX - chw, top: ROWY(1) - 30 - (1 - rx) * 30, fontFamily: MONO, fontSize: cs, fontWeight: 700, whiteSpace: 'pre', color: C.gold, opacity: rx}}>^sizes::average$</div> : null}
        {/* legend for S and M */}
        <Note at="s1" x={1000} y={720} c={C.gold} s={26} mono>{'S  --include-pattern'}</Note>
        <Note at="19.76s" x={1000} y={790} c={C.orange} s={26} mono>{'M  --exclude-pattern'}</Note>
        <Cap at="24.16s" x={1000} y={870} w={820} s={32} c={C.orange}>matches both? exclude wins.</Cap>
        {/* the run's skipped rows */}
        <KTab x={1000} y={300} s={22} rows={[
          {c: ['sizes', 'estimate_size', 'Did not match provided filters'], at: '9.04s'},
          {c: ['sizes', 'midpoint', 'Did not match provided filters'], at: '9.04s', d: 3},
          {c: ['sizes', 'initial', 'Did not match provided filters'], at: '9.04s', d: 6},
        ]} />
        {S.on('9.04s', 14) ? <Mono x={985} y={430} s={21} c={C.text} w={700} style={{opacity: S.lin('9.04s', 8, 14)}}>Complete - 0 successfully verified functions, 1 failures, 1 total.</Mono> : null}
      </div>

      {/* s3: --list prints the tables, the checker stays dark */}
      {S.on('30.32s') ? (
        <>
          <KTab x={100} y={300} s={26} rows={[
            {c: ['Crate', 'Selected Function'], head: true, at: '30.32s'},
            {c: ['sizes', 'average'], at: '30.32s', d: 2}, {c: ['sizes', 'estimate_size'], at: '30.32s', d: 4}, {c: ['sizes', 'midpoint'], at: '30.32s', d: 6},
          ]} />
          <KTab x={100} y={520} s={26} rows={[
            {c: ['Crate', 'Skipped Function', 'Reason for Skipping'], head: true, at: '30.32s', d: 8},
            {c: ['sizes', 'initial', 'Requires --bounded-arguments for argument(s) name: &str'], at: '30.32s', d: 10},
          ]} />
        </>
      ) : null}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 0.55}}><CBMC x={1460} y={300} s={1} at="30.32s" d={6} /></div>
      {S.on('31.56s') ? <div style={{position: 'absolute', left: 1470, top: 640, width: 340, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, opacity: S.lin('31.56s', 8)}}>power: off</div> : null}
      <Cap at="31.56s" x={100} y={700} w={1720} s={36} c={C.teal} center>what would run, without running it</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S4-3 · Generics: one type, chosen for you
const Q1 = ['i32', 'u32', 'usize', 'u8'], Q1K = ['14.96s', '16.88s', '18.08s', '18.96s'];
const Q2 = ['i64', 'u64', 'f64', 'f32', 'bool', 'char'];
export const F10: React.FC = () => {
  const S = useS();
  const SOCK = {x: 1000, y: 210, w: 190, h: 130};
  const plugged = S.on('24.48s') ? S.ease('24.48s', 14) : 0;
  const qfade = S.on('34.56s') ? S.lin('34.56s', 14) : 0;
  const pulse = S.on('21.76s') && !S.on('24.48s') ? 0.5 + 0.5 * Math.sin((S.f - S.at('21.76s')) / 3) : 0;
  const meet = S.on('29.12s') ? S.ease('29.12s', 14) : 0;
  return (
    <>
      <CodeCard x={100} y={150} w={820} s={30} gut lines={[
        {t: 'pub fn not_equal<T: Eq>(x: T, y: T) {', m: 'c'}, {t: '    if x == y {', m: 'c'}, {t: '        panic!("x and y are equal");', m: 'c'}, {t: '    }', m: 'c'}, {t: '}', m: 'c'},
      ]} marks={[
        {at: '5.84s', line: 1, a: 17, b: 18, c: C.violet}, {at: '5.84s', line: 1, a: 27, b: 28, c: C.violet}, {at: '5.84s', line: 1, a: 33, b: 34, c: C.violet},
        {at: '7.04s', line: 1, a: 20, b: 22, c: C.gold},
      ]} hl={[{at: '8.24s', a: 3, b: 3, c: C.red, until: 's1'}, {at: '29.12s', a: 2, b: 2, c: C.red}]} />

      {/* the socket keyed Eq */}
      <In at="11.20s" x={SOCK.x - 20} y={SOCK.y - 60} w={SOCK.w + 40} from="fade"><T s={28} w={800} c={C.violet} center>T = ?</T></In>
      <In at="11.20s" x={SOCK.x} y={SOCK.y} w={SOCK.w} h={SOCK.h} from="pop">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `4px dashed ${rgba(C.violet, 0.6 + 0.4 * pulse)}`, background: rgba(C.violet, 0.06 + 0.12 * pulse), position: 'relative'}}>
          <div style={{position: 'absolute', left: SOCK.w / 2 - 34, top: -4, width: 68, height: 30, background: C.bg, border: `4px solid ${rgba(C.gold, 0.6 + 0.4 * pulse)}`, borderTop: 'none', borderRadius: '0 0 12px 12px', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.gold, textAlign: 'center', boxSizing: 'border-box'}}>Eq</div>
        </div>
      </In>
      {S.on('11.20s') ? <Illus x={1620} y={130} /> : null}
      {/* the audition queue */}
      {Q1.map((t, i) => {
        if (!S.on(Q1K[i])) return null;
        const lit = S.lin(Q1K[i], 8) * (1 - 0.5 * S.lin(Q1K[i], 10, 24));
        const isPlug = i === 0;
        const x0 = 1240 + i * 146, y0 = 230;
        const x = isPlug ? mix(x0, SOCK.x + 30, plugged) : x0, y = isPlug ? mix(y0, SOCK.y + 25, plugged) : y0;
        const op = (isPlug ? 1 : 1 - 0.9 * qfade) * S.lin(Q1K[i], 6);
        return <div key={t} style={{position: 'absolute', left: x, top: y, opacity: op}}><ChipBox t={t} c={C.violet} lit={isPlug && plugged > 0 ? 1 : 0.5 + lit} s={32} style={{width: 130, textAlign: 'center', boxSizing: 'border-box'}} /></div>;
      })}
      {Q2.map((t, i) => S.on('19.92s') ? <div key={t} style={{position: 'absolute', left: 1130 + i * 116, top: 340, opacity: S.lin('19.92s', 8, i * 2) * (1 - 0.9 * qfade)}}><ChipBox t={t} c={C.violet} lit={0.3} s={26} style={{width: 104, textAlign: 'center', boxSizing: 'border-box', padding: '6px 0'}} /></div> : null)}

      {/* the harness runs: two equal values meet in the if */}
      <Note at="25.92s" x={1000} y={450} c={C.teal} s={26} mono>{'not_equal::<i32>(kani::any(), kani::any())'}</Note>
      {S.on('29.12s') ? [0, 1].map(k => (
        <div key={k} style={{position: 'absolute', left: mix(k ? 1560 : 1040, k ? 1430 : 1240, meet), top: 540, width: 110, height: 64, borderRadius: 32, background: rgba(C.violet, 0.25), border: `3px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet}}>{k ? 'y' : 'x'}</div>
      )) : null}
      {meet >= 1 ? <div style={{position: 'absolute', left: 1362, top: 548, fontFamily: MONO, fontSize: 34, fontWeight: 800, color: C.red}}>==</div> : null}
      {S.on('29.12s', 10) ? ['Check 1: not_equal::<i32>.assertion.1', '         - Status: FAILURE', '         - Description: "x and y are equal"'].map((l, i) => (
        <Mono key={i} x={100} y={460 + i * 40} s={26} c={i === 1 ? C.red : '#c9ced8'} w={i === 1 ? 700 : 500} style={{opacity: S.lin('29.12s', 8, 10 + i * 3)}}>{l}</Mono>
      )) : null}
      {/* the summary row, instantiation underlined */}
      <In at="30.64s" x={100} y={640} from="fade">
        <Mono x={0} y={0} s={30} c="#c9ced8">{'| contract | not_equal'}<span style={{color: C.violet, fontWeight: 700, textDecoration: `underline ${C.violet} 3px`, textUnderlineOffset: 7}}>{'::<i32>'}</span>{' | #[kani::proof] | '}<span style={{color: C.red, fontWeight: 700}}>Failure</span>{' |'}</Mono>
      </In>
      {/* blank reels: never recorded */}
      {S.on('38.40s') ? <Illus x={100} y={740} t="for example" at="38.40s" /> : null}
      {['not_equal::<u8>', 'not_equal::<String>', 'not_equal::<MyType>'].map((n, i) => (
        <In key={n} at="38.40s" d={i * 5} x={100 + i * 580} y={790} w={540} from="up">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <svg width={110} height={110}><circle cx={55} cy={55} r={50} fill="none" stroke={C.slate} strokeWidth={5} />{[0, 120, 240].map(a => <circle key={a} cx={55 + 26 * Math.cos(a * Math.PI / 180)} cy={55 + 26 * Math.sin(a * Math.PI / 180)} r={11} fill="none" stroke={C.slate} strokeWidth={4} />)}<circle cx={55} cy={55} r={7} fill={C.slate} /></svg>
            <div>
              <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text}}>{n}</div>
              <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, marginTop: 4}}>never recorded</div>
            </div>
          </div>
        </In>
      ))}
    </>
  );
};
void Svg; void Mark;
