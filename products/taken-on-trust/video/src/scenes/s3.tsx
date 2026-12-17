// Scenes for section 3: How a lie spreads (S3-1, S3-2, S3-3)
import React from 'react';
import {roughenEdges} from '@remotion/effects/roughen-edges';
import {C, MONO, rgba, useS, In, H, Ring} from '../kit';
import {CodeCard} from '../creusot';
import {Fx, Illus} from '../fx';
import {txt, lerp, clamp01, bell, At, Tg, Booth, Slip, Statement, Seal, Tick} from '../motifs';

// a jagged outline for the frayed card, in percentages of its box
const JAG = (() => {
  const pts: string[] = [];
  const j = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
  const n = 60;
  for (let i = 0; i <= n; i++) pts.push(`${(i / n) * 100}% ${j(i, 1) * 9}%`);
  for (let i = 1; i <= 16; i++) pts.push(`${100 - j(i, 2) * 3.5}% ${(i / 16) * 100}%`);
  for (let i = n; i >= 0; i--) pts.push(`${(i / n) * 100}% ${100 - j(i, 3) * 9}%`);
  for (let i = 16; i >= 1; i--) pts.push(`${j(i, 4) * 3.5}% ${(i / 16) * 100}%`);
  return `polygon(${pts.join(', ')})`;
})();

// ---------------------------------------------------------------- S3-1 · A lie
export const F08: React.FC = () => {
  const S = useS();
  const sweep = S.lin('7.84s', 36);
  const copy = S.ease('15.04s', 26);
  const run = S.lin('19.84s', S.at('21.28s') - S.at('19.84s'));
  const thread = S.ease('23.84s', 26);
  // roughen-edges: 25.84 s for about 2.5 s, then the frayed outline is held as a plain clip-path
  const fxOn = S.on('25.84s') && !S.on('25.84s', 75);
  const fray = S.ease('25.84s', 30);
  const frayed = S.on('25.84s', 75);
  const crack = S.ease('25.84s', 20);
  const SX = 760, SY = 250, SW = 460;
  const chipPos = run < 0.4 ? {x: 207, y: lerp(390, 668, run / 0.4)} : {x: lerp(207, 1190, (run - 0.4) / 0.6), y: lerp(668, 846, (run - 0.4) / 0.6)};
  const stmt = (seal: boolean) => <Statement x={40} y={56} w={SW} s={28} ens={['result == 10u32']} seal={seal ? 1 : undefined} />;
  return (
    <>
      <H color={C.red}>A lie</H>
      <CodeCard x={100} y={240} w={600} s={30} gut lines={[
        {t: '#[trusted]', m: 't'}, {t: '#[ensures(result == 10u32)]', m: 'k'}, {t: 'pub fn lie() -> u32 {', m: 't'}, {t: "    5 // I'm evil", m: 't'}, {t: '}', m: 't'},
      ]} />
      {S.on('5.52s') ? <div style={{position: 'absolute', left: 200, top: 389, width: 32, height: 40, borderRadius: 6, border: `3px solid ${C.red}`, opacity: S.lin('5.52s', 6)}} /> : null}
      <In at="5.84s" x={470} y={386} from="left"><Tg c={C.red}>returns 5</Tg></In>
      {/* lie's sworn statement, sealed; frays when the voice says the assumption was false */}
      {S.on('2.24s') ? (
        <div style={{position: 'absolute', left: SX - 40, top: SY - 56, width: SW + 80, height: 260, opacity: S.lin('2.24s', 10)}}>
          {fxOn ? (
            <Fx x={0} y={0} w={SW + 80} h={260} effects={[roughenEdges({amount: clamp01(fray), border: 30 * fray, scale: 0.09, seed: 231})]}>
              {stmt(false)}
              <Seal x={40 + SW - 34} y={52} r={40.6} p={1} crack={crack} />
            </Fx>
          ) : frayed ? (
            <>
              <div style={{position: 'absolute', left: 0, top: 0, width: SW + 80, height: 260, clipPath: JAG}}>
                <div style={{position: 'absolute', left: 32, top: 48, width: SW + 16, height: 168, clipPath: JAG}}>
                  <div style={{position: 'absolute', left: -32, top: -48}}>{stmt(false)}</div>
                </div>
              </div>
              <Seal x={40 + SW - 34} y={52} r={40.6} p={1} crack={1} />
            </>
          ) : (
            <>
              {stmt(false)}
              <Seal x={40 + SW - 34} y={52} r={40.6} p={S.ease('2.24s', 10, 8)} />
            </>
          )}
        </div>
      ) : null}
      {frayed ? <In at="25.84s" d={75} x={SX} y={SY + 176} from="fade"><div style={{...txt(28, 800, C.red)}}>a false statement</div></In> : null}
      {/* lie's booth: shutter down, the lamp passes */}
      <Booth x={1440} y={240} s={0.85} o={S.lin('s1', 10)} shutter={1} lamp={lerp(60, -60, sweep)} beam={bell(sweep)} beamLen={300} />
      <In at="9.20s" x={1420} y={446} from="fade"><Tg c={C.orange}>not checked</Tg></In>
      {/* s2: the ordinary caller */}
      <CodeCard x={100} y={560} w={600} s={30} at="s2" gut lines={[
        {t: '#[ensures(result == 10u32)]', m: 'k'}, {t: 'pub fn victim_of_lie() -> u32 {', m: 'c'}, {t: '    lie()', m: 'c'}, {t: '}', m: 'c'},
      ]} />
      <In at="12.32s" x={720} y={580} from="left"><Tg c={C.blue}>not trusted</Tg></In>
      <Booth x={1440} y={600} s={0.85} o={S.lin('s2', 10)} tray={S.on('15.04s', 26) ? 1 : 0} name="victim_of_lie" />
      {S.on('15.04s') && copy < 1 ? (
        <At x={lerp(SX, 1260, copy)} y={lerp(SY, 720, copy)} o={1 - clamp01((copy - 0.85) * 7)} tr={`scale(${lerp(1, 0.35, copy)})`} origin="left top">
          <Statement x={0} y={0} w={SW} s={28} ens={['result == 10u32']} seal={1} title="copy" />
        </At>
      ) : null}
      {S.on('17.44s') ? <Slip x={lerp(1240, 830, S.ease('17.44s', 14))} y={846} t="result == 10u32" s={24} mark="ok" mp={S.ease('17.44s', 10, 6)} /> : null}
      {/* s3: a real run returns 5 */}
      {S.on('19.84s') ? (
        <At x={chipPos.x - 4} y={chipPos.y} o={S.lin('19.84s', 4)}>
          <div style={{width: 46, height: 46, borderRadius: 23, background: '#f3efe6', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.bg, true), boxShadow: '0 0 18px rgba(255,255,255,0.4)'}}>5</div>
        </At>
      ) : null}
      {S.on('21.28s') ? <In at="21.28s" x={1250} y={852} from="fade"><div style={{...txt(28, 700, C.text)}}>a real run</div></In> : null}
      {S.on('23.84s') ? <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1920} height={1080}>
        <path d="M1130,840 C1150,640 1120,560 1100,410" fill="none" stroke={C.gold} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - thread} />
      </svg> : null}
      <In at="29.44s" x={100} y={800} from="fade">
        <div style={{...txt(24, 600, C.dim, true)}}>tests/<span style={{color: S.on('31.96s') ? C.green : C.dim, background: S.on('31.96s') ? rgba(C.green, 0.15) : undefined, borderRadius: 4}}>should_succeed</span>/specification/trusted.rs</div>
      </In>
      <Illus x={1440} y={960} at="2.24s" />
    </>
  );
};

// ---------------------------------------------------------------- S3-2 · Pause: what follows from false?
export const F09: React.FC = () => {
  const S = useS();
  const GOALS = ['result == 10u32', '1 == 2', 'false'];
  const drop = S.ease('15.95s', 16);
  return (
    <>
      <H color={C.gold}>What follows from false?</H>
      <CodeCard x={100} y={250} w={800} s={26} gut lines={[
        {t: '#[trusted]', m: 't'}, {t: 'mod foo {', m: 't'}, {t: '    #[ensures(false)]', m: 'k'}, {t: '    pub fn my_unverified_code() -> u32 { 0 }', m: 't'}, {t: '    …', m: 't'}, {t: '}', m: 't'},
      ]} />
      <svg style={{position: 'absolute', left: 20, top: 228, overflow: 'visible'}} width={70} height={70}>
        <line x1={50} y1={60} x2={50} y2={4} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
        <polygon points="52,6 84,16 52,26" fill={C.orange} />
      </svg>
      {S.on('3.12s') ? <Statement x={960} y={262} w={500} s={30} o={S.lin('3.12s', 10)} ens={[<span key="f" style={{color: C.red}}>false</span>]} seal={S.ease('3.12s', 10, 8)} /> : null}
      <In at="7.92s" x={100} y={528} from="fade"><div style={{...txt(42, 700, C.text)}}>After calling it, what can the caller prove?</div></In>
      <Ring x={1760} y={160} />
      {/* s1: the answer, and a blanket pass at the booth */}
      <In at="s1" x={100} y={604} from="pop"><div style={{...txt(56, 800, C.green)}}>Anything.</div></In>
      <Booth x={1460} y={560} s={0.85} o={S.lin('14.11s', 10)} tray={S.on('15.95s', 16) ? 1 : 0} />
      {S.on('15.95s') ? (
        <At x={lerp(1240, 1320, drop)} y={lerp(470, 676, drop)} o={drop < 1 ? 1 : 0}>
          <div style={{padding: '4px 12px', borderRadius: 6, background: '#2c2740', border: `2.5px solid ${C.violet}`, ...txt(22, 700, C.violet, true)}}>false</div>
        </At>
      ) : null}
      <In at="15.95s" d={16} x={1160} y={520} from="fade"><div style={{...txt(26, 700, C.violet)}}>assumed: <span style={{fontFamily: MONO, color: C.red}}>false</span></div></In>
      {S.on('18.43s', -6) ? GOALS.map((g, i) => {
        const p = S.ease('18.43s', 10, i * 4);
        return <Slip key={i} x={lerp(1060, 1500, p)} y={790 + i * 62} t={g} s={22} mark={p > 0.6 ? 'ok' : undefined} mp={clamp01((p - 0.6) / 0.4)} o={S.lin('18.43s', 6, i * 4 - 6)} />;
      }) : null}
      <In at="18.43s" x={1060} y={980} from="fade"><Illus x={0} y={0} t="for example" /></In>
      <CodeCard x={100} y={700} w={780} s={26} at="22.75s" gut lines={[
        {t: '#[ensures(result == 10u32)]', m: 'k'}, {t: 'pub fn innocent_victim() -> u32 {', m: 'c'}, {t: '    foo::my_unverified_code();', m: 'c'}, {t: '    foo::another_module::im_out_of_control()', m: 'c'}, {t: '}', m: 'c'},
      ]} hl={[{at: '24.35s', a: 3, b: 4, c: C.orange}]} />
      {S.on('26.91s') ? <Tick x={900} y={706} s={52} p={S.ease('26.91s', 12)} /> : null}
      {S.on('28.99s') ? (
        <In at="28.99s" x={970} y={710} from="pop">
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div style={{width: 46, height: 46, borderRadius: 23, background: '#f3efe6', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.bg, true)}}>5</div>
            <span style={{...txt(26, 700, C.text)}}>returned</span>
          </div>
        </In>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3 · Lies in logic reach further
const POSTS: {x: number; y: number; k: string; d: number; lab?: string}[] = [
  {x: 1040, y: 540, k: '12.72s', d: 0}, {x: 1230, y: 600, k: '12.72s', d: 4}, {x: 1420, y: 540, k: '12.72s', d: 8}, {x: 1100, y: 770, k: '12.72s', d: 12}, {x: 1300, y: 800, k: '12.72s', d: 16},
  {x: 1720, y: 520, k: '14.72s', d: 0}, {x: 1730, y: 740, k: '14.72s', d: 6},
  {x: 1510, y: 790, k: '17.44s', d: 0, lab: 'a proof about something else'},
];
const Post: React.FC<{x: number; y: number; pin: number; lit?: boolean}> = ({x, y, pin, lit}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 90, height: 84}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, borderLeft: '45px solid transparent', borderRight: '45px solid transparent', borderBottom: `24px solid ${lit ? C.gold : '#59606f'}`}} />
    <div style={{position: 'absolute', left: 6, top: 24, width: 78, height: 58, borderRadius: '0 0 8px 8px', background: '#3a404d', border: `2.5px solid ${C.slate}`}} />
    <div style={{position: 'absolute', left: 18, top: 34, width: 54, height: 36, borderRadius: 4, background: '#5a4636'}} />
    {pin > 0 ? <div style={{position: 'absolute', left: 24, top: 36, width: 42, height: 30, borderRadius: 3, background: '#ebe6da', border: `2px solid ${C.red}`, opacity: pin}} /> : null}
  </div>
);
export const F10: React.FC = () => {
  const S = useS();
  const stain = S.ease('4.88s', 40);
  const front = S.ease('21.04s', 18);
  const read = S.lin('21.04s', S.at('22.16s') - S.at('21.04s') + 4);
  const CIRC = {x: 1480, y: 300};
  return (
    <>
      <H color={C.red}>Lies in logic reach further</H>
      {S.on('0.40s') ? <div style={{position: 'absolute', left: 958, top: 240, width: 4, height: 760, background: C.line, transformOrigin: 'top', transform: `scaleY(${S.ease('0.40s', 16)})`}} /> : null}
      <In at="0.40s" x={100} y={240} from="left"><div style={{...txt(34, 800, C.orange)}}>trusted <span style={{color: C.blue}}>program</span> function</div></In>
      <In at="0.40s" x={1010} y={240} from="right"><div style={{...txt(34, 800, C.orange)}}>trusted <span style={{color: C.violet}}>logic</span> function</div></In>
      {/* left: one function's code path, and a stain running down from the call */}
      <In at="0.40s" d={6} x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: 360, top: 320, width: 100, height: 660, borderRadius: 14, background: 'linear-gradient(90deg, #2a2e37, #23272f)', border: `2px solid ${C.line}`}} />
        {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: 408, top: 340 + i * 72, width: 4, height: 34, background: rgba(C.text, 0.22)}} />)}
        {S.on('6.00s') ? <div style={{position: 'absolute', left: 362, top: 322, width: 96, height: 198, borderRadius: '12px 12px 0 0', background: rgba(C.green, 0.18 * S.lin('6.00s', 10)), boxShadow: `inset 0 0 0 3px ${rgba(C.green, 0.5 * S.lin('6.00s', 10))}`}} /> : null}
        <div style={{position: 'absolute', left: 362, top: 540, width: 96, height: 438 * stain, borderRadius: '0 0 12px 12px', background: `linear-gradient(180deg, ${rgba(C.red, 0.75)}, ${rgba(C.red, 0.4)})`}} />
        <div style={{position: 'absolute', left: 340, top: 508, width: 140, height: 44, borderRadius: 22, background: '#2c2740', border: `3px solid ${C.orange}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.orange, true)}}>lie()</div>
        <div style={{position: 'absolute', left: 120, top: 400, ...txt(26, 600, C.dim)}}>before the call</div>
        <div style={{position: 'absolute', left: 140, top: 700, ...txt(26, 600, C.dim)}}>after it</div>
      </In>
      <In at="6.56s" x={500} y={720} w={420} from="left"><div style={{...txt(34, 800, C.red), whiteSpace: 'normal'}}>only the code after each call</div></In>
      <Illus x={100} y={960} at="0.40s" />
      {/* right: a logic function's false ensures is an axiom, sent to every post */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.85 * front}}>
        <In at="9.52s" x={1010} y={300} w={440} from="pop">
          <div style={{borderRadius: 14, border: `3px solid ${C.violet}`, background: '#221f31', padding: '12px 18px'}}>
            <div style={{...txt(24, 700, C.orange, true)}}>#[trusted] <span style={{color: C.violet}}>#[logic]</span></div>
            <div style={{...txt(24, 700, C.violet, true)}}>#[ensures(<span style={{color: C.red}}>a false fact</span>)]</div>
            <div style={{...txt(24, 600, C.text, true)}}>fn f(…) -&gt; …</div>
          </div>
        </In>
        {POSTS.map((p, i) => {
          const fly = S.ease(p.k, 22, p.d);
          return (
            <React.Fragment key={i}>
              <In at="7.68s" d={i * 2} x={0} y={0} from="fade"><Post x={p.x} y={p.y} pin={fly >= 1 ? 1 : 0} lit={i === 7 && S.on('17.44s')} /></In>
              {S.on(p.k, p.d) && fly < 1 ? <div style={{position: 'absolute', left: lerp(CIRC.x + 120, p.x + 24, fly), top: lerp(CIRC.y + 60, p.y + 36, fly), width: 42, height: 30, borderRadius: 3, background: '#ebe6da', border: `2px solid ${C.red}`}} /> : null}
              {p.lab ? <In at={p.k} x={p.x - 110} y={p.y + 92} from="fade"><div style={{...txt(26, 700, C.gold)}}>{p.lab}</div></In> : null}
            </React.Fragment>
          );
        })}
        <In at="14.72s" x={1660} y={640} from="fade"><div style={{...txt(24, 700, C.dim)}}>far away</div></In>
        <Illus x={1010} y={960} at="7.68s" />
      </div>
      {/* the circular */}
      {S.on('10.88s') ? (
        <At x={lerp(CIRC.x, 1080, front)} y={lerp(CIRC.y, 460, front)} o={S.lin('10.88s', 10)} tr={`scale(${lerp(0.5, 1, front)})`} origin="left top" z={5}>
          <div style={{width: 660, padding: '22px 30px', borderRadius: 8, background: '#ebe6da', border: '3px solid #a8a196', boxShadow: '0 20px 50px rgba(0,0,0,0.55)'}}>
            <div style={{...txt(30, 800, '#8f5236'), letterSpacing: 5, textTransform: 'uppercase'}}>circular · to every post</div>
            <div style={{marginTop: 18, display: 'inline-block', position: 'relative'}}>
              <span style={{...txt(34, 700, '#2a2d35', true)}}>ensures(<span style={{color: '#c43d3d'}}>a false fact</span>)</span>
              {front > 0 ? <div style={{position: 'absolute', left: 0, bottom: -8, height: 5, borderRadius: 3, width: `${read * 100}%`, background: C.gold}} /> : null}
            </div>
            <div style={{marginTop: 14, ...txt(24, 600, '#5c564a')}}>an axiom: true wherever f is mentioned</div>
          </div>
        </At>
      ) : null}
      <In at="21.04s" x={1080} y={700} from="fade"><div style={{...txt(32, 800, C.gold)}}>read these most closely</div></In>
    </>
  );
};
