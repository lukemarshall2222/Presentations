// Scenes for section 5: Keeping it small (S5-1, S5-2)
import React from 'react';
import {fisheye} from '@remotion/effects/fisheye';
import {C, MONO, rgba, useS, In, H} from '../kit';
import {CodeCard, Ln, paintRust} from '../creusot';
import {Fx, Illus} from '../fx';
import {txt, lerp, clamp01, bell, At, Tg, Statement, Pouch} from '../motifs';

// ---------------------------------------------------------------- S5-1 · Find every one
const DENY = '#![deny(creusot::trusted_code)]';
const LINT: [string, string][] = [
  ['', ''], ['', ''], ['#[trusted]', 't'], ['#[ensures(result == 1i32)]', 'k'], ['fn foo() -> i32 {', 't'], ['    1i32', 't'], ['}', 't'], ['', ''],
  ['#[trusted]', 't'], ['#[logic]', 'k'], ['#[ensures(result == (x == 2i32))]', 'k'], ['pub fn is_two(x: i32) -> bool {', 't'], ['    x == 2i32', 't'], ['}', 't'], ['', ''],
  ['#[allow(creusot::trusted_code)]', ''], ['#[trusted] // Should not get flagged', 't'], ['#[ensures(is_two(result))]', 'k'], ['pub fn bar() -> i32 {', 't'], ['    foo() + 1', 't'], ['}', 't'],
];
export const F14: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 226, FS = 23, LH = FS * 1.45;
  const ly = (i: number) => CY + 2 + FS * 0.5 + i * LH;
  const typed = Math.round(DENY.length * S.lin('10.96s', 26));
  const lines: Ln[] = LINT.map(([t, m], i) => i === 0 ? {t: DENY.slice(0, typed), m: (typed ? 'k' : '') as any, c: typed < DENY.length ? C.dim : undefined} : {t, m: m as any});
  // the convex mirror: swings in on "every", bulges (fisheye) for about 3 s, then relaxes; gone when the manifest comes
  const swing = S.ease('12.88s', 18);
  const fxOn = S.on('12.88s') && !S.on('12.88s', 88);
  const bulge = bell(S.lin('12.88s', 88));
  const MR = 230, MCX = 1300, MCY = 500;
  const mirrorOut = S.lin('22.48s', 12);
  const loc = S.on('15.80s');
  const miniature = (
    <div style={{position: 'absolute', inset: 0, background: '#14171d'}}>
      <div style={{position: 'absolute', left: 120, top: 40}}>
        {LINT.map(([t], i) => {
          const tt = i === 0 ? DENY : t;
          const tr = tt.startsWith('#[trusted]');
          return <div key={i} style={{...txt(14, 700, tr ? '#fff' : '#c9ced8', true), whiteSpace: 'pre', height: 18, lineHeight: '18px', background: tr ? C.red : undefined, borderRadius: 3, padding: '0 4px', width: 'fit-content'}}>{tt || ' '}</div>;
        })}
      </div>
    </div>
  );
  const rowsT: {t: string; k?: 'loc'}[] = [
    {t: 'error: used the `#[trusted]` attribute'}, {t: ' --> trusted_code.rs:6:1', k: 'loc'}, {t: '…'}, {t: 'error: used the `#[trusted]` attribute'}, {t: '  --> trusted_code.rs:12:1', k: 'loc'},
  ];
  const ROWS = [{n: 'foo', v: 'error', c: C.red}, {n: 'is_two', v: 'error', c: C.red}, {n: 'bar', v: 'allowed', c: C.green}];
  return (
    <>
      <H color={C.gold}>Find every one</H>
      <CodeCard x={CX} y={CY} w={640} s={FS} gut lines={lines} hl={[{at: '18.24s', a: 16, b: 16, c: C.green, until: '19.68s'}, {at: '19.68s', a: 16, b: 17, c: C.green, until: '22.48s'}]} />
      {loc ? [2, 8].map(i => <div key={i} style={{position: 'absolute', left: CX + 22, top: ly(i) - 1, width: 10 * FS * 0.6 + 14, height: LH, borderRadius: 6, border: `3px solid ${C.red}`, opacity: S.lin('15.80s', 8)}} />) : null}
      <In at="6.08s" x={800} y={240} from="left"><Tg c={C.gold} mono s={28}>creusot::trusted_code</Tg></In>
      <In at="10.20s" x={800} y={300} from="fade"><Tg c={C.dim} s={26}>allowed by default</Tg></In>
      {/* the convex mirror */}
      {S.on('12.88s') ? (
        <div style={{position: 'absolute', left: MCX - MR + (1 - swing) * 700, top: MCY - MR, width: 2 * MR, height: 2 * MR, opacity: (1 - mirrorOut) * clamp01(swing * 2), transform: `perspective(1400px) rotateY(${(1 - swing) * -60}deg)`}}>
          <div style={{position: 'absolute', inset: -14, borderRadius: '50%', background: 'linear-gradient(160deg, #8b919c, #3a404d)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}} />
          <div style={{position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden'}}>
            <Fx x={0} y={0} w={2 * MR} h={2 * MR} effects={fxOn ? [fisheye({fieldOfView: Math.min(Math.PI, 0.05 + 2.4 * bulge), radius: 1, zoom: 1, center: [0.5, 0.5]})] : []}>{miniature}</Fx>
            <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.18), transparent 45%)'}} />
          </div>
          <div style={{position: 'absolute', left: MR - 6, top: 2 * MR + 12, width: 12, height: 60, background: '#5d626c'}} />
        </div>
      ) : null}
      <In at="12.88s" x={1560} y={280} out="22.48s" from="fade"><Illus x={0} y={0} /></In>
      <In at="14.72s" x={800} y={770} w={1020} from="fade">
        <div style={{borderRadius: 12, background: '#0b0c10', border: `2px solid ${C.line}`, padding: '12px 20px'}}>
          {rowsT.map((r, i) => (
            <div key={i} style={{...txt(24, 600, '#c9ced8', true), whiteSpace: 'pre', lineHeight: 1.42}}>
              {r.t.startsWith('error') ? <><span style={{color: C.red, fontWeight: 700}}>error</span><span style={{color: C.text, fontWeight: 700}}>{r.t.slice(5)}</span></> : r.k === 'loc'
                ? <><span style={{color: C.blue}}>{r.t.slice(0, r.t.indexOf('t'))}</span><span style={{color: loc ? C.gold : '#c9ced8', background: loc ? rgba(C.gold, 0.15) : undefined}}>{r.t.slice(r.t.indexOf('t'))}</span></> : r.t}
            </div>
          ))}
        </div>
      </In>
      {/* the manifest */}
      <In at="22.48s" x={860} y={370} w={640} from="right">
        <div style={{borderRadius: 14, background: '#ebe6da', border: '3px solid #a8a196', padding: '18px 26px', boxShadow: '0 18px 44px rgba(0,0,0,0.5)'}}>
          <div style={{...txt(24, 800, '#8f5236'), letterSpacing: 4, textTransform: 'uppercase', marginBottom: 12}}>trusted in this crate</div>
          {ROWS.map((r, i) => (
            <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #cfc5ae', padding: '8px 0', opacity: S.lin('22.48s', 8, i * 5)}}>
              <span style={{...txt(30, 700, '#2a2d35', true)}}>{r.n}</span>
              <span style={{...txt(28, 800, r.c === C.green ? '#2f8a5a' : '#c43d3d')}}>{r.v}</span>
            </div>
          ))}
          <div style={{height: 70, position: 'relative'}}>
            {S.on('25.52s') ? <svg style={{position: 'absolute', left: 0, top: 30, overflow: 'visible'}} width={580} height={30}>
              <path d="M0,18 C60,4 100,26 160,12 S260,2 300,16" fill="none" stroke="#2a3550" strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('25.52s', 14)} />
              <line x1={0} y1={26} x2={580} y2={26} stroke="#8a7d64" strokeWidth={2} />
            </svg> : null}
            {S.on('25.52s') ? <div style={{position: 'absolute', right: 0, top: 10, ...txt(24, 700, '#2f8a5a'), opacity: S.lin('25.52s', 10)}}>bar · allowed on purpose</div> : null}
          </div>
        </div>
      </In>
      <In at="22.48s" x={1520} y={380} from="fade"><Illus x={0} y={0} /></In>
    </>
  );
};

// ---------------------------------------------------------------- S5-2 · Thin, and tested
export const F15: React.FC = () => {
  const S = useS();
  const fen = S.ease('2.56s', 20);
  const close = S.ease('9.20s', 26);
  const CY = 330, FS = 24, LH = FS * 1.45;
  const ly = (i: number) => CY + 2 + FS * 0.5 + i * LH;
  const top = lerp(300, ly(8) - 6, close), bot = lerp(740, ly(9) + 6, close);
  const tilt = S.ease('27.92s', 30) * 330;
  const upper = 1 - 0.75 * S.lin('27.92s', 20);
  const pull = S.ease('22.56s', 16);
  const out5 = S.ease('24.40s', 18);
  const fence = (y: number, c: string, up: boolean) => (
    <g>
      <line x1={80} y1={y} x2={80 + 820 * fen} y2={y} stroke={c} strokeWidth={6} strokeLinecap="round" />
      {Array.from({length: 14}, (_, i) => 80 + i * 62 <= 80 + 820 * fen ? <line key={i} x1={80 + i * 62} y1={up ? y - 18 : y} x2={80 + i * 62} y2={up ? y : y + 18} stroke={c} strokeWidth={5} strokeLinecap="round" /> : null)}
    </g>
  );
  return (
    <>
      <H color={C.orange}>Thin, and tested</H>
      <div style={{position: 'absolute', left: 0, top: 215, width: 1920, height: 800, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: -215, width: 1920, height: 1500, transform: `translateY(${-tilt}px)`}}>
          <div style={{position: 'absolute', inset: 0, opacity: upper}}>
            {/* the strip between the contract and std */}
            {S.on('2.56s') ? <div style={{position: 'absolute', left: 80, top: top, width: 820 * fen, height: bot - top, background: rgba(C.orange, 0.16)}} /> : null}
            <CodeCard x={100} y={CY} w={780} s={FS} at="6.80s" gut lines={[
              {t: '#[requires(…)]', m: 'k'}, {t: '#[ensures(…)]', m: 'k'}, {t: '#[trusted]', m: 't'}, {t: 'pub fn spawn<F, T>(f: F) -> JoinHandle<T>', m: 't'}, {t: 'where', m: 't'},
              {t: "    F: FnOnce(Ghost<Tokens>) -> T + Send + 'static,", m: 't'}, {t: "    T: Send + 'static,", m: 't'}, {t: '{', m: 't'}, {t: '    ::std::thread::spawn(|| f(Tokens::new()))', m: 't'}, {t: '}', m: 't'},
            ]} hl={[{at: '11.60s', a: 1, b: 2, c: C.violet, until: '14.32s'}]} />
            {S.on('2.56s') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>{fence(top, C.violet, true)}{fence(bot, C.slate, false)}</svg> : null}
            <In at="2.56s" x={920} y={top - 46} from="fade"><div style={{...txt(26, 700, C.violet)}}>the contract</div></In>
            <In at="2.56s" x={920} y={bot + 8} from="fade"><div style={{...txt(26, 700, C.slate, true)}}>std</div></In>
            <In at="2.56s" x={920} y={lerp(500, top + 2, close)} from="fade"><div style={{...txt(26, 800, C.orange)}}>{S.on('14.32s') ? <>│ 1 line</> : 'trusted'}</div></In>
            <In at="4.48s" x={100} y={236} from="fade"><Tg c={C.slate} mono>creusot-std</Tg></In>
            <Illus x={330} y={244} at="2.56s" />
            {/* s1: the pouch again, now holding lie's body; a test opens it */}
            {S.on('s1') ? (
              <Pouch x={1130} y={262} w={340} h={290} o={S.lin('s1', 10)} shut={1 - pull} see={0.55 + 0.45 * pull}>
                <div style={{...txt(22, 700, '#3b2216', true), whiteSpace: 'pre'}}>5 // I'm evil</div>
              </Pouch>
            ) : null}
            {S.on('s1') ? <Statement x={1500} y={290} w={320} s={26} o={S.lin('s1', 10)} ens={['result == 10u32']} seal={1} /> : null}
            <In at="s1" x={1150} y={566} from="fade"><Tg c={C.orange}>{S.on('20.08s') ? 'still ordinary Rust' : 'not opened'}</Tg></In>
            <CodeCard x={1130} y={630} w={640} s={26} at="17.60s" gut lines={[{t: '#[test]', m: 'c'}, {t: 'fn lie_keeps_its_promise() {', m: 'c'}, {t: '    assert_eq!(lie(), 10);', m: 'c'}, {t: '}', m: 'c'}]} />
            <In at="17.60s" x={1640} y={590} from="fade"><Illus x={0} y={0} t="for example" /></In>
            {S.on('22.56s') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: 1 - S.lin('24.40s', 10)}} width={1920} height={1080}>
              <path d={`M1300,630 C1300,${lerp(560, 520, pull)} ${lerp(1340, 1380, pull)},360 1340,322`} fill="none" stroke="#5c3522" strokeWidth={4} strokeDasharray="10 6" />
            </svg> : null}
            {S.on('24.40s') ? <At x={lerp(1280, 1520, out5)} y={lerp(300, 500, out5) - Math.sin(Math.PI * out5) * 80}>
              <div style={{width: 46, height: 46, borderRadius: 23, background: '#f3efe6', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.bg, true)}}>5</div>
            </At> : null}
            <In at="24.40s" x={1130} y={820} w={640} from="fade">
              <div style={{borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(C.red, 0.6)}`, padding: '10px 18px', ...txt(26, 700, C.red, true), whiteSpace: 'pre', lineHeight: 1.4}}>{'  left: 5\n right: 10'}</div>
            </In>
            <In at="24.40s" x={1640} y={830} from="fade"><Illus x={0} y={0} t="sketch" /></In>
          </div>
          {/* s2: your code rests on the library */}
          {S.on('27.92s') ? (
            <div style={{position: 'absolute', inset: 0, opacity: S.lin('27.92s', 10)}}>
              <div style={{position: 'absolute', left: 300, top: 1080, width: 1320, height: 80, borderRadius: 10, background: rgba(C.blue, 0.25), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', paddingLeft: 24, ...txt(30, 800, C.text)}}>your checked code</div>
              <div style={{position: 'absolute', left: 1360, top: 990}}>
                <Pouch x={0} y={0} w={110} h={92} shut={1} glow={S.lin('30.56s', 10)} />
              </div>
              {S.on('30.56s') ? <div style={{position: 'absolute', left: 1490, top: 1020, ...txt(26, 700, C.orange), opacity: S.lin('30.56s', 10)}}>and your own</div> : null}
              {Array.from({length: 3}, (_, r) => Array.from({length: 8}, (_, c) => {
                const i = r * 8 + c;
                const glow = [3, 9, 20].includes(i) && S.on('28.96s');
                const label = i === 9 ? 'spawn' : '';
                return (
                  <div key={i} style={{position: 'absolute', left: 300 + c * 165 + (r % 2 ? 82 : 0), top: 1176 + r * 56, width: 156, height: 48, borderRadius: 6,
                    background: glow ? rgba(C.orange, 0.5 * S.lin('28.96s', 10) + 0.15) : '#3a3f4a', border: `2.5px solid ${glow ? C.orange : '#555b67'}`, boxShadow: glow ? `0 0 ${18 * S.lin('28.96s', 10)}px ${rgba(C.orange, 0.7)}` : undefined,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.text, true)}}>{label}</div>
                );
              }))}
              <div style={{position: 'absolute', left: 100, top: 1220, ...txt(28, 800, C.slate, true)}}>creusot-std</div>
              <Illus x={100} y={1290} />
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};
