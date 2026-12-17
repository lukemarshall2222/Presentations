// Scenes for section 4: Narrower trust (S4-1, S4-2, S4-3)
import React from 'react';
import {tvSignalOff} from '@remotion/effects/tv-signal-off';
import {C, MONO, rgba, useS, In, H, Ring, Arrow, Svg} from '../kit';
import {CodeCard} from '../creusot';
import {Fx, Illus} from '../fx';
import {txt, lerp, clamp01, At, Tg, Booth, Slip, Statement, Seal, Tick, NoEntry, BorderLine} from '../motifs';

// ---------------------------------------------------------------- S4-1 · Trusted traits
const Form: React.FC<{x: number; y: number; w: number; t: React.ReactNode; head?: string; seal?: number; dashed?: number; bad?: number; s?: number}> = ({x, y, w, t, head = 'application', seal, dashed = 0, bad = 0, s = 22}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w}}>
    <div style={{borderRadius: 8, background: '#ebe6da', border: `3px solid ${bad ? C.red : '#a8a196'}`, padding: '8px 14px', boxShadow: '0 10px 26px rgba(0,0,0,0.45)'}}>
      <div style={{...txt(16, 800, '#8f5236'), letterSpacing: 3, textTransform: 'uppercase'}}>{head}</div>
      <div style={{...txt(s, 700, '#2a2d35', true), whiteSpace: 'pre', marginTop: 4}}>{t}</div>
    </div>
    {seal !== undefined || dashed > 0 ? <Seal x={w - 18} y={6} r={24} p={seal || 0} dashed={dashed} /> : null}
    {bad > 0 ? <Tick x={w + 10} y={10} s={44} kind="bad" p={bad} /> : null}
  </div>
);

export const F11: React.FC = () => {
  const S = useS();
  const cross = S.ease('15.64s', 30);
  const terrOut = 1 - S.lin('s2', 10);
  return (
    <>
      <H color={C.orange}>Trusted traits</H>
      <CodeCard x={100} y={250} w={640} s={30} out="s1" gut lines={[{t: 'pub struct S;', m: 'c'}, {t: ''}, {t: 'unsafe impl Send for S {}', m: 'c', at: '5.44s'}]} />
      <CodeCard x={100} y={250} w={760} s={30} at="s1" gut lines={[
        {t: 'pub struct S;', m: 'c'}, {t: ''}, {t: '#[trusted]', m: 't'}, {t: 'mod m {', m: 't'}, {t: '    unsafe impl Send for super::S {}', m: 't'}, {t: '}', m: 't'},
      ]} hl={[{at: '13.96s', a: 3, b: 3, c: C.orange, until: 's2'}]} />
      <In at="s1" x={100} y={560} from="fade"><Tg c={C.slate} mono>bug/2080.rs</Tg></In>
      {/* two threads, a token, an application to cross */}
      {S.on('3.88s') ? (
        <At x={0} y={0} o={S.lin('3.88s', 10) * terrOut}>
          <div style={{position: 'absolute', left: 900, top: 250, width: 420, height: 400, borderRadius: 18, background: rgba(C.blue, 0.07), border: `2.5px solid ${rgba(C.blue, 0.4)}`}} />
          <div style={{position: 'absolute', left: 1400, top: 250, width: 420, height: 400, borderRadius: 18, background: rgba(C.blue, 0.07), border: `2.5px solid ${rgba(C.blue, 0.4)}`}} />
          <div style={{position: 'absolute', left: 920, top: 262, ...txt(28, 800, C.blue)}}>thread 1</div>
          <div style={{position: 'absolute', left: 1680, top: 262, ...txt(28, 800, C.blue)}}>thread 2</div>
          <BorderLine x={1360} y0={250} y1={650} />
          <div style={{position: 'absolute', left: lerp(980, 1580, cross), top: 330 - Math.sin(Math.PI * cross) * 40, width: 64, height: 64, borderRadius: 32, background: rgba(C.blue, 0.25), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 800, C.text, true)}}>S</div>
          <Booth x={1258} y={420} s={0.85} o={S.lin('6.56s', 10)} win={S.on('15.64s') ? <Tick x={44} y={10} s={60} p={S.ease('15.64s', 12)} /> : S.on('6.56s') ? <div style={{...txt(56, 800, C.amber)}}>?</div> : null} />
          {S.on('5.44s') ? <div style={{opacity: S.lin('5.44s', 10)}}><Form x={920} y={420} w={300} head="exit visa" t={'unsafe impl Send\n    for S {}'} s={22} dashed={S.lin('10.72s', 8) * (S.on('13.96s') ? 0 : 1)} seal={S.on('13.96s') ? S.ease('13.96s', 10) : undefined} /></div> : null}
          <Illus x={1660} y={600} at="3.88s" />
        </At>
      ) : null}
      <In at="8.88s" out="s1" x={900} y={680} w={920} from="fade">
        <div style={{borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(C.red, 0.6)}`, padding: '12px 18px', ...txt(26, 700, C.text, true), whiteSpace: 'normal', lineHeight: 1.4}}>
          <span style={{color: C.red}}>error</span>: Expected implementation of trait `Send` for `S` to be marked as `#[trusted]`
        </div>
      </In>
      <In at="8.88s" out="s1" x={1700} y={790} from="fade"><Illus x={0} y={0} t="sketch" /></In>
      <In at="15.64s" x={1400} y={680} out="s2" from="fade"><div style={{...txt(32, 800, C.green)}}>accepted</div></In>
      {/* s2: the rules board */}
      <In at="17.44s" x={900} y={250} w={920} from="left">
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <Tg c={C.blue} mono s={30}>Send</Tg><Tg c={C.blue} mono s={30}>Sync</Tg>
          <span style={{...txt(30, 700, C.text)}}>impls must be <span style={{fontFamily: MONO, color: C.orange}}>#[trusted]</span></span>
        </div>
      </In>
      <In at="19.88s" x={900} y={350} w={400} from="left">
        <div style={{padding: '10px 18px', borderRadius: 10, border: `2.5px solid ${C.orange}`, background: rgba(C.orange, 0.1), ...txt(28, 700, C.text, true)}}><span style={{color: C.orange}}>#[trusted]</span> trait …</div>
      </In>
      <In at="19.88s" x={1330} y={362} from="fade"><Illus x={0} y={0} t="for example" /></In>
      {[0, 1, 2].map(i => S.on('20.88s', i * 4) ? (
        <At key={i} x={lerp(920, 920 + i * 300, S.ease('20.88s', 14, i * 4))} y={450} o={S.lin('20.88s', 8, i * 4)}>
          <Form x={0} y={0} w={240} head="impl" t={`impl … for ${'ABC'[i]}`} s={22} seal={S.on('21.36s', i * 10) ? S.ease('21.36s', 10, i * 10) : undefined} dashed={S.on('21.36s', i * 10) ? 0 : 1} />
        </At>
      ) : null)}
      {S.on('23.68s') ? <div style={{position: 'absolute', left: 900, top: 590, width: 920, height: 3, background: C.line, opacity: S.lin('23.68s', 10)}} /> : null}
      <In at="23.68s" x={900} y={620} w={400} from="left">
        <div style={{padding: '10px 18px', borderRadius: 10, border: `2.5px solid ${S.on('27.04s') ? C.gold : C.blue}`, background: rgba(S.on('27.04s') ? C.gold : C.blue, 0.1), boxShadow: S.on('27.04s') ? `0 0 ${20 * S.lin('27.04s', 10)}px ${rgba(C.gold, 0.5)}` : undefined, ...txt(28, 700, C.text, true)}}>trait …</div>
      </In>
      {S.on('23.68s') ? <At x={920} y={720} o={S.lin('23.68s', 8, 8)}><Form x={0} y={0} w={240} head="impl" t="impl … for D" s={22} seal={1} bad={S.ease('24.68s', 12)} /></At> : null}
      <In at="24.68s" x={900} y={840} w={920} from="fade">
        <div style={{borderRadius: 12, background: '#0b0c10', border: `2px solid ${rgba(C.red, 0.6)}`, padding: '10px 18px', ...txt(24, 700, C.text, true)}}><span style={{color: C.red}}>error</span>: Cannot have trusted implementation of untrusted trait …</div>
      </In>
      <In at="24.68s" x={1700} y={940} from="fade"><Illus x={0} y={0} t="sketch" /></In>
    </>
  );
};

// ---------------------------------------------------------------- S4-2 · Trusting one thing
const MON = [{x: 300, t: 'its ensures'}, {x: 760, t: 'its termination'}, {x: 1220, t: 'its ghost code'}];
export const F12: React.FC = () => {
  const S = useS();
  const MY = 250, MW = 400, MH = 190;
  // tv-signal-off from 0.88 s: the picture gives way to the test pattern, collapses to a line and goes dark
  const fxOn = S.on('0.88s') && !S.on('0.88s', 45);
  const amt = S.lin('0.88s', 12);
  const squash = S.ease('0.88s', 20, 14);
  const lineFade = S.lin('0.88s', 10, 34);
  const off = S.on('0.88s', 45) && !S.on('3.08s');
  const back = S.on('3.08s') ? S.lin('3.08s', 12) : 0;
  const flick = S.on('3.08s') && !S.on('3.08s', 12) ? (Math.floor(S.f / 2) % 2 ? 0.5 : 1) : 1;
  const dimTerm = S.lin('9.68s', 12);
  const dial = S.ease('4.88s', 16);
  const screen = (i: number, lit: number) => (
    <div style={{position: 'absolute', inset: 0, borderRadius: 8, background: `radial-gradient(circle at 50% 40%, ${rgba(['#5fd99a', '#e08a5b', '#5ec4b6'][i], 0.35 * lit)}, #0d1016 75%)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{...txt(30, 800, rgba(C.text, lit)), letterSpacing: 1}}>{['ensures ✓', 'terminates ✓', 'ghost ✓'][i]}</div>
    </div>
  );
  return (
    <>
      <H color={C.orange}>Trusting one thing</H>
      {MON.map((m, i) => {
        const lit = off ? 0 : S.on('3.08s') ? back * flick * (i === 1 ? 1 - 0.85 * dimTerm : 1) : 1;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: m.x - 14, top: MY - 14, width: MW + 28, height: MH + 28, borderRadius: 16, background: 'linear-gradient(180deg, #3a404d, #2a2e37)', border: `3px solid ${C.slate}`}} />
            <div style={{position: 'absolute', left: m.x, top: MY, width: MW, height: MH, borderRadius: 8, background: '#07080b', overflow: 'hidden'}}>
              {fxOn ? (
                <Fx x={0} y={0} w={MW} h={MH} effects={[tvSignalOff({amount: clamp01(amt)})]}>
                  <div style={{position: 'absolute', inset: 0, transform: `scaleY(${lerp(1, 0.02, squash)})`, opacity: 1 - lineFade, filter: squash > 0 ? `brightness(${1 + 1.5 * squash})` : undefined}}>{screen(i, 1)}</div>
                </Fx>
              ) : S.on('0.88s') && !S.on('3.08s') ? null : screen(i, lit)}
            </div>
            <div style={{position: 'absolute', left: m.x, width: MW, top: MY + MH + 22, textAlign: 'center', ...txt(28, 700, C.dim)}}>{m.t}</div>
          </React.Fragment>
        );
      })}
      <In at="9.68s" x={MON[1].x + 90} y={MY + 120} from="pop"><Tg c={C.orange} solid s={28}>taken on trust</Tg></In>
      <In at="26.72s" x={MON[2].x + 110} y={MY + 120} from="pop"><Tg c={C.orange} solid s={28} mono>trusted(ghost)</Tg></In>
      <Illus x={100} y={MY} />
      {/* the dial */}
      {S.on('4.88s') ? (
        <svg style={{position: 'absolute', left: 900, top: 512, overflow: 'visible', opacity: S.lin('4.88s', 8)}} width={120} height={120}>
          <circle cx={60} cy={60} r={50} fill="#2a2e37" stroke={C.slate} strokeWidth={4} />
          {[-60, -30, 0, 30, 60].map(a => <line key={a} x1={60} y1={14} x2={60} y2={22} stroke={C.dim} strokeWidth={3} transform={`rotate(${a} 60 60)`} />)}
          <g transform={`rotate(${lerp(-60, 0, dial)} 60 60)`}><line x1={60} y1={60} x2={60} y2={20} stroke={C.orange} strokeWidth={7} strokeLinecap="round" /><circle cx={60} cy={60} r={9} fill={C.orange} /></g>
        </svg>
      ) : null}
      <In at="s1" x={1040} y={544} from="left"><Tg c={C.orange} mono s={30}>#[trusted(terminates)]</Tg></In>
      {/* carnation calls rose; rose recurses with no variant */}
      <CodeCard x={100} y={650} w={460} s={24} at="16.40s" gut lines={[{t: '#[check(terminates)]', m: 'k'}, {t: 'pub fn carnation(…)', m: 'c'}]} />
      <Svg><Arrow x1={566} y1={700} x2={656} y2={712} at="17.68s" color={C.green} w={5} /></Svg>
      <In at="17.68s" x={420} y={760} from="fade"><div style={{...txt(26, 700, C.green)}}>allowed</div></In>
      <CodeCard x={660} y={630} w={620} s={24} at="16.40s" d={4} gut lines={[
        {t: '#[trusted(terminates)]', m: 't'}, {t: '#[ensures(result@ == 0)]', m: 'k'}, {t: 'pub fn rose<T>(r: Rose<T>) -> usize {', m: 'c'}, {t: '    for r in r.1 {', m: 'c'},
        {t: '        rose(r);', m: 'c'}, {t: '    }', m: 'c'}, {t: '    0', m: 'c'}, {t: '}', m: 'c'},
      ]} hl={[{at: '19.12s', a: 3, b: 3, until: '20.96s'}, {at: '20.96s', a: 5, b: 5, until: 's2'}]} />
      {S.on('20.96s') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <path d="M935,806 C1340,806 1340,726 1250,724" fill="none" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - S.ease('20.96s', 18)} />
        <polygon points="1238,724 1258,714 1258,734" fill={C.gold} opacity={S.lin('20.96s', 6, 14)} />
      </svg> : null}
      {S.on('22.16s') ? <div style={{position: 'absolute', left: 1320, top: 690, padding: '6px 14px', borderRadius: 8, border: `2.5px dashed ${C.dim}`, ...txt(26, 700, C.dim, true), opacity: S.lin('22.16s', 8)}}>variant: none</div> : null}
      <In at="28.56s" x={100} y={936} from="fade">
        <div style={{...txt(24, 600, C.text, true), whiteSpace: 'pre', background: '#111318', border: `2px solid ${C.line}`, borderRadius: 10, padding: '6px 14px'}}>
          <span style={{color: C.orange}}>#[trusted(terminates, <span style={{background: S.on('29.52s') ? rgba(C.gold, 0.3) : undefined, color: S.on('29.52s') ? C.gold : C.orange, borderRadius: 4}}>positive(T)</span>)]</span> pub struct Rose&lt;T&gt;(T, Vec&lt;Rose&lt;T&gt;&gt;);
        </div>
      </In>
      <In at="31.04s" x={1420} y={840} w={380} from="right">
        <div style={{padding: '12px 18px', borderRadius: 12, border: `2.5px solid ${C.violet}`, background: '#221f31', ...txt(26, 700, C.text, true), whiteSpace: 'pre'}}><span style={{color: C.violet}}>#[logic]</span>{'\nfn …'}</div>
      </In>
      {S.on('32.24s') ? <At x={0} y={lerp(-60, 0, S.ease('32.24s', 10))}><NoEntry x={1740} y={890} r={42} p={S.sp('32.24s')} /></At> : null}
      <In at="32.24s" x={1420} y={790} from="fade"><div style={{...txt(26, 700, C.red)}}>none on logic functions</div></In>
    </>
  );
};

// ---------------------------------------------------------------- S4-3 · Pause: still checked?
export const F13: React.FC = () => {
  const S = useS();
  const fan = S.ease('s1', 18, 20);
  const slide = S.ease('14.42s', 34);
  const slips = S.on('20.58s') ? Math.round(4 * S.lin('20.58s', 24)) : 0;
  return (
    <>
      <H color={C.gold}>Still checked?</H>
      <CodeCard x={100} y={250} w={800} s={30} at="1.36s" gut lines={[
        {t: '#[trusted(terminates)]', m: 't'}, {t: '#[ensures(result@ == 0)]', m: 'k'}, {t: 'pub fn rose<T>(r: Rose<T>) -> usize { … }', m: 'c'},
      ]} hl={[{at: '2.80s', a: 1, b: 1, c: C.orange, until: '5.04s'}, {at: '5.04s', a: 2, b: 2, c: C.violet, until: 's1'}]} />
      <In at="7.20s" x={100} y={440} from="fade"><div style={{...txt(44, 700, C.text)}}>Is that promise still checked?</div></In>
      <Ring x={1760} y={160} />
      <In at="s1" x={100} y={510} from="pop"><div style={{...txt(56, 800, C.green)}}>Yes.</div></In>
      {/* the papers split at the border */}
      <BorderLine x={1260} y0={600} y1={1000} p={S.ease('s1', 20, 20)} />
      {S.on('s1', 20) ? (
        <>
          <At x={lerp(300, 1320, slide)} y={lerp(300, 640, fan)} o={fan}>
            <div style={{width: 400, borderRadius: 8, background: '#ebe6da', border: '3px solid #a8a196', padding: '14px 20px', position: 'relative', boxShadow: '0 12px 30px rgba(0,0,0,0.45)'}}>
              <div style={{...txt(18, 800, '#8f5236'), letterSpacing: 3, textTransform: 'uppercase'}}>sheet</div>
              <div style={{...txt(30, 800, '#2a2d35')}}>termination</div>
              <div style={{position: 'absolute', right: 18, top: -6, width: 28, height: 80, background: C.orange, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)'}} />
            </div>
            {S.on('14.42s') ? <div style={{marginTop: 12, opacity: S.lin('14.42s', 8)}}><Tg c={C.orange} solid s={26}>taken on trust</Tg></div> : null}
          </At>
          <Statement x={lerp(300, 120, fan)} y={lerp(300, 780, fan)} w={480} s={28} o={fan} ens={['result@ == 0']} />
        </>
      ) : null}
      <In at="17.78s" x={120} y={710} from="fade"><Tg c={C.blue} s={28}>not a trusted item</Tg></In>
      <Booth x={820} y={690} s={0.85} o={S.lin('19.62s', 10)} tray={slips} trayLit={S.on('21.78s') ? 3 : -1} name="M_rose" />
      {S.on('21.78s') ? <Slip x={660} y={930} t="rose ensures" s={24} gold o={S.lin('21.78s', 8)} /> : null}
      <In at="s1" d={20} x={1660} y={960} from="fade"><Illus x={0} y={0} /></In>
    </>
  );
};
