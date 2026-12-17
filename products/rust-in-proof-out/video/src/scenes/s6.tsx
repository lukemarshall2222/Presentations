// Scenes for section 6: Step 4: the first spec
import React from 'react';
import {outline} from '@remotion/effects/outline';
import {C, FONT, MONO, H, Svg, Ring, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus} from '../fx';
import {P, monoStack} from '../palette';
import {CodeLine, paintLean} from '../lean';
import {GoalView} from '../GoalView';
import {Route, LangCard, Lab, Paper, Seal, Square, TokBox, tok, colOf, codeH, clamp01, lerp} from '../motifs';

export const SPEC = `@[step]
theorem add_overflow_spec (a b : U32) (h : a.val + b.val ≤ U32.max) :
  add_overflow a b ⦃ c => c.val = a.val + b.val ⦄ := by`;
export const PROOF = SPEC + `
  unfold add_overflow
  step`;
const SL = SPEC.split('\n');
const HTOK = '(h : a.val + b.val ≤ U32.max)';
const ROUTE4 = [{i: 0, at: 0}, {i: 1, at: 0}, {i: 2, at: 0}];

// ================================================================ F17 Step 4: the proof file
const IMP = ['import Aeneas', 'import MyCrate.Code.Funs', '', 'open MyCrate'];
export const F17: React.FC = () => {
  const S = useS();
  const s = 34, X = 100, Y = 270;
  const keys = ['s1', 's2', '', 's3'];
  const code = IMP.map((l, i) => keys[i] && S.on(keys[i]) ? l.slice(0, Math.ceil(l.length * S.lin(keys[i], 14))) : '').join('\n');
  const ly = (i: number) => Y + tok(s, i, 0).y;
  const slide = S.ease('17.40s', 18);
  const side = S.on('20.48s') ? S.sp('20.48s') : 0;
  const leave = S.ease('29.68s', 16);
  return (
    <>
      <H at={0}>Step 4: the first spec</H>
      <Route lit={[...ROUTE4, {i: 3, at: '0.32s'}]} />
      {S.on('4.16s') ? (
        <div style={{position: 'absolute', left: X, top: Y, opacity: Math.min(1, S.sp('4.16s') * 1.5), transform: `scaleY(${0.6 + 0.4 * Math.min(1, S.sp('4.16s'))})`, transformOrigin: '50% 0'}}>
          <LangCard x={0} y={0} w={760} lang="lean" code={code} s={s} file="Properties/Basic.lean" />
        </div>
      ) : null}
      <Lab x={X + 800} y={ly(0) + 4} at="7.84s" s={30} c={C.teal}>its definitions and tactics</Lab>
      <Lab x={X + 800} y={ly(1) + 4} at="12.24s" s={30} c={C.violet}>your translated code</Lab>
      {/* the namespace prefix slides off a name */}
      {S.on('16.00s') ? (
        <div style={{position: 'absolute', left: X + 40, top: 580, opacity: S.lin('16.00s', 10), fontFamily: monoStack(MONO), fontSize: 52, fontWeight: 700, whiteSpace: 'nowrap'}}>
          <span style={{display: 'inline-block', color: C.violet, transform: `translateX(${-80 * slide}px)`, opacity: 1 - slide}}>MyCrate.</span>
          <span style={{display: 'inline-block', color: C.text, transform: `translateX(${-8 * 0.6 * 52 * slide}px)`}}>add_overflow</span>
        </div>
      ) : null}
      <Lab x={X + 40} y={660} at="17.40s" d={10} s={28} c={C.dim}>with <span style={{fontFamily: MONO, color: C.violet}}>open MyCrate</span>, the short name is enough</Lab>
      {/* older examples: a deprecated line, then out */}
      {side > 0 && leave < 1 ? (
        <div style={{position: 'absolute', left: 1180, top: 560, width: 640, opacity: Math.min(1, side * 1.5) * (1 - leave), transform: `translateX(${(1 - side) * 40 + leave * 320}px)`}}>
          <Paper x={0} y={0} w={640} h={230} style={{padding: '20px 28px', opacity: 0.85}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>older examples</div>
            <div style={{fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: C.slate, marginTop: 18}}>#setup_aeneas_simps</div>
            {S.on('28.64s') ? <div style={{fontFamily: monoStack(MONO), fontSize: 24, fontWeight: 600, color: rgba(C.amber, 0.8), marginTop: 18, opacity: S.lin('28.64s', 8)}}>warning: deprecated <span style={{fontFamily: FONT, fontSize: 20, color: C.dim, letterSpacing: 2}}>(SKETCH)</span></div> : null}
          </Paper>
          {S.on('25.76s') ? (() => {
            const q = S.sp('25.76s', 0, {damping: 10});
            return <div style={{position: 'absolute', right: 20, top: -20, transform: `rotate(${6 - 2 * q}deg) scale(${0.6 + 0.4 * q})`, opacity: Math.min(1, q * 1.5), fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.bg, background: C.red, borderRadius: 8, padding: '3px 14px'}}>deprecated</div>;
          })() : null}
        </div>
      ) : null}
    </>
  );
};

// ================================================================ F18 The spec, part by part: a back-translation
export const F18: React.FC = () => {
  const S = useS();
  const s = 32, X = 100, Y = 260;
  const box = (line: number, t: string, len?: number) => { const c = colOf(SL[line], t); return tok(s, line, c, len ?? t.length); };
  const parts = [
    {k: '5.44s', b: box(1, 'add_overflow_spec'), c: C.blue},
    {k: '8.72s', b: box(1, '(a b : U32)'), c: C.slate},
    {k: '12.60s', b: box(1, HTOK), c: C.amber},
    {k: '22.32s', b: box(2, 'add_overflow a b ⦃ c => c.val = a.val + b.val ⦄'), c: C.gold},
    {k: '25.28s', b: box(2, 'c.val = a.val + b.val'), c: C.green},
  ];
  const cur = parts.reduce((a, p, i) => S.on(p.k) ? i : a, -1);
  const phr: [string, React.ReactNode][] = [
    ['5.44s', <>A fact called <span style={{fontFamily: MONO, color: C.blue}}>add_overflow_spec</span>:</>],
    ['8.72s', <>for any two <span style={{fontFamily: MONO, color: C.slate}}>U32</span> values <span style={{fontFamily: MONO}}>a</span> and <span style={{fontFamily: MONO}}>b</span>,</>],
    ['19.20s', <span style={{color: C.amber}}>if the sum fits,</span>],
    ['22.32s', <><span style={{fontFamily: MONO}}>add_overflow a b</span> <span style={{color: C.gold}}>succeeds, with a result <span style={{fontFamily: MONO}}>c</span>,</span></>],
    ['25.28s', <span style={{color: C.green}}>and <span style={{fontFamily: MONO}}>c</span>'s value is <span style={{fontFamily: MONO}}>a + b</span>.</span>],
  ];
  const hb = box(1, '(h') ;
  const ruled = S.ease('3.60s', 20);
  return (
    <>
      <H at={0}>The spec, part by part</H>
      {S.on('0.48s') ? (
        <div style={{position: 'absolute', left: X, top: Y, opacity: Math.min(1, S.sp('0.48s') * 1.5)}}>
          <LangCard x={0} y={0} w={1480} lang="lean" code={SPEC} s={s}>
            {parts.map((p, i) => i <= cur ? <TokBox key={i} x={p.b.x} y={p.b.y + 2} w={p.b.w} h={p.b.h - 4} c={p.c} p={S.lin(p.k, 8) * (i === cur ? 1 : 0.45)} fill={i === cur ? 0.16 : 0.05} /> : null)}
          </LangCard>
        </div>
      ) : null}
      {S.on('19.20s') ? (() => {
        const q = S.sp('19.20s', 4);
        return <div style={{position: 'absolute', left: X + hb.x + 0.6 * s - 30, top: Y + codeH(s, 3) + 2, opacity: Math.min(1, q * 1.5), transform: `translateY(${(1 - q) * -14}px)`}}>
          <div style={{width: 3, height: 22, background: C.amber, marginLeft: 30}} />
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.amber, border: `2px solid ${C.amber}`, borderRadius: 8, padding: '2px 12px', background: P.panel}}><span style={{fontFamily: MONO}}>h</span>: the name of this assumption</span>
        </div>;
      })() : null}
      {/* the back-translation, on ruled lines */}
      {ruled > 0 ? (
        <>
          <div style={{position: 'absolute', left: X, top: 548, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase', opacity: ruled}}>back-translation</div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1, 2].map(i => <line key={i} x1={X} y1={672 + i * 96} x2={X + 1720 * ruled} y2={672 + i * 96} stroke={rgba(C.slate, 0.35)} strokeWidth={2} />)}
          </svg>
        </>
      ) : null}
      <div style={{position: 'absolute', left: X, top: 600, width: 1720, display: 'flex', flexWrap: 'wrap', columnGap: 14, fontFamily: FONT, fontSize: 44, fontWeight: 600, color: C.text, lineHeight: '96px'}}>
        {phr.map(([k, t], i) => {
          const q = S.on(k) ? S.ease(k, 14) : 0;
          return <span key={i} style={{whiteSpace: 'nowrap', opacity: q, transform: `translateY(${(1 - q) * -26}px)`, display: 'inline-block'}}>{t}</span>;
        })}
      </div>
    </>
  );
};

// ================================================================ F19 Reading the brackets, and the bound: a dictionary entry
export const F19: React.FC = () => {
  const S = useS();
  const s = 26, X = 100, Y = 240;
  const ob = tok(s, 2, colOf(SL[2], '⦃'), 1), cb = tok(s, 2, colOf(SL[2], '⦄'), 1);
  const br = S.on('1.84s') ? S.lin('1.84s', 8) : 0;
  const slide = S.ease('s2', 20);
  const SQX = 1170, SQY = 430, SS = 400;
  const edge = S.on('17.76s') ? S.ease('17.76s', 16) : 0;
  const lt = S.on('18.80s') ? S.ease('18.80s', 16) : 0;
  const grey = S.on('29.76s') ? S.lin('29.76s', 14) : 0;
  const pulse = S.on('20.52s') ? Math.sin(clamp01((S.f - S.at('20.52s')) / 18) * Math.PI) : 0;
  const ok = S.on('22.96s') ? S.sp('22.96s') : 0;
  const edgeC = `rgb(${Math.round(lerp(95, 140, grey))},${Math.round(lerp(224, 150, grey))},${Math.round(lerp(138, 170, grey))})`;
  return (
    <>
      <H at={0}>Reading the brackets, and the bound</H>
      <LangCard x={X} y={Y} w={1140} lang="lean" code={SPEC} s={s}>
        <TokBox x={ob.x} y={ob.y + 2} w={ob.w} h={ob.h - 4} c={C.gold} p={br} fill={0.3} pad={3} />
        <TokBox x={cb.x} y={cb.y + 2} w={cb.w} h={cb.h - 4} c={C.gold} p={br} fill={0.3} pad={3} />
      </LangCard>
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: X, top: 420, width: 960, height: 470, opacity: Math.min(1, S.sp('s1') * 1.5), transform: `scale(${1 - 0.12 * slide})`, transformOrigin: '0 0'}}>
          <Paper x={0} y={0} w={960} h={470} style={{padding: '26px 36px'}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, letterSpacing: 2, textTransform: 'uppercase'}}>dictionary</div>
            <div style={{marginTop: 12}}><CodeLine t="f ⦃ x => P x ⦄" s={52} abs={false} c={C.gold} /></div>
            <div style={{height: 2, background: rgba('#d8ccb4', 0.3), margin: '14px 0 16px'}} />
            {S.on('8.00s') ? <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.text, opacity: S.lin('8.00s', 10)}}><b style={{color: C.gold}}>1.</b> <span style={{fontFamily: MONO}}>f</span> succeeds, with some value <span style={{fontFamily: MONO}}>x</span></div> : null}
            {S.on('11.04s') ? <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 600, color: C.text, marginTop: 10, opacity: S.lin('11.04s', 10)}}><b style={{color: C.gold}}>2.</b> and <span style={{fontFamily: MONO}}>P x</span> holds</div> : null}
            {S.on('14.80s') ? <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 500, fontStyle: 'italic', color: C.dim, marginTop: 22, opacity: S.lin('14.80s', 10)}}>so it also says: <span style={{fontFamily: MONO, fontStyle: 'normal', color: C.text}}>f</span> does not fail</div> : null}
          </Paper>
        </div>
      ) : null}
      {S.on('s1') ? <Illus x={X + 960 * (1 - 0.12 * slide) - 180} y={436} t="illustration" at="s1" d={6} /> : null}
      {/* the input square returns: ≤ includes the edge, < stops short */}
      {S.on('s2') ? (
        <Svg>
          <Square x={SQX} y={SQY} s={SS} id={`f19-${S.f}`} axes={slide} diag={1} tri={slide} fs={24} diagColor={edge > 0 ? 'transparent' : C.gold} labels={slide}>
            {edge > 0 ? <line x1={SS} y1={SS} x2={SS - SS * edge} y2={SS - SS * edge} stroke={edgeC} strokeWidth={7} strokeLinecap="round" /> : null}
            {lt > 0 ? (() => {
              // a copy of the diagonal moved 16 px towards the origin, stopping short of both axes
              const k = 16 / Math.SQRT2;
              const ax = SS - 34 - k, ay = SS - 34 + k, bx = 34 - k, by = 34 + k;
              return <line x1={ax} y1={ay} x2={lerp(ax, bx, lt)} y2={lerp(ay, by, lt)} stroke={C.slate} strokeWidth={4} strokeDasharray="10 9" />;
            })() : null}
            {pulse > 0 || ok > 0 ? <circle cx={SS / 2} cy={SS / 2} r={9 + 10 * pulse} fill={edgeC} stroke="#eafff0" strokeWidth={2} /> : null}
            {ok > 0 ? <text x={SS / 2 + 18} y={SS / 2 - 14} fill={C.green} fontFamily={FONT} fontWeight={900} fontSize={40} opacity={Math.min(1, ok * 1.5)}>✓</text> : null}
          </Square>
        </Svg>
      ) : null}
      <Lab x={SQX + SS + 30} y={SQY + 40} at="17.76s" s={30} c={grey > 0.5 ? C.slate : C.green} w={230}><span style={{fontFamily: MONO}}>≤</span> includes the edge</Lab>
      <Lab x={SQX + SS + 30} y={SQY + 160} at="18.80s" s={30} c={C.slate} w={230}><span style={{fontFamily: MONO}}>&lt;</span> stops short</Lab>
      <Lab x={SQX + SS + 30} y={SQY + 270} at="22.96s" s={26} c={C.green} w={230}>a sum of exactly <span style={{fontFamily: MONO}}>U32.max</span> still fits</Lab>
      <Lab x={SQX - 40} y={SQY + SS + 64} at="32.32s" s={30} c={C.dim}>the <span style={{fontFamily: MONO}}>&lt;</span> spec says nothing here</Lab>
    </>
  );
};

// ================================================================ F20 Pause: could you drop h? The hypothesis as a border
export const F20: React.FC = () => {
  const S = useS();
  const s = 26, X = 100, Y = 260;
  const hc = colOf(SL[1], HTOK);
  const hx = 36 + hc * 0.6 * s, hw = HTOK.length * 0.6 * s;
  const dash = S.lin('1.88s', 10) * (1 - S.lin('27.80s', 10));
  const qT = S.on('5.96s') ? S.lin('5.96s', 10) : 0;
  const no = S.on('s1') ? S.sp('s1') : 0;
  const SQX = 220, SQY = 560, SS = 340;
  const sq = S.on('13.04s') ? S.ease('13.04s', 18) : 0;
  const pin = S.on('15.00s') ? S.sp('15.00s', 0, {damping: 11}) : 0;
  const red = S.on('18.80s') ? S.lin('18.80s', 8) : 0;
  // the outline effect: 30.00 s for about 1.4 s, then a plain stroke of the same border
  const o0 = S.at('30.00s'), o1 = o0 + 42;
  const oOn = S.f >= o0 && S.f < o1;
  const op = clamp01((S.f - o0) / 42);
  const after = S.f >= o1;
  const pinC = red > 0.5 ? C.red : C.gold;
  return (
    <>
      <H at={0} color={C.gold}>Pause: could you drop h?</H>
      <Ring x={1760} y={190} />
      {S.on('0.64s') ? (
        <div style={{position: 'absolute', left: X, top: Y, width: 1240, opacity: Math.min(1, S.sp('0.64s') * 1.5), boxSizing: 'border-box', borderRadius: 20, background: rgba(C.gold, 0.08), border: `2.5px solid ${rgba(C.gold, 0.7)}`, padding: '22px 0 24px'}}>
          <div style={{position: 'relative', height: s * 1.36 * 2}}>
            <CodeLine x={36} y={0} t={SL[0]} s={s} />
            <CodeLine x={36} y={s * 1.36} t={SL[1]} s={s} />
            {dash > 0 ? <div style={{position: 'absolute', left: hx - 4, top: s * 1.36 - 2, width: hw + 8, height: s * 1.36 + 4, boxSizing: 'border-box', borderRadius: 8, background: `rgba(30,32,40,${0.92 * dash})`, border: `2.5px dashed ${rgba(C.amber, dash)}`}} /> : null}
          </div>
          {qT > 0 ? <div style={{marginTop: 16, padding: '0 36px', fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text, opacity: qT}}>Could you drop <span style={{fontFamily: MONO, color: C.amber}}>h</span>, and prove that <span style={{fontFamily: MONO}}>add_overflow</span> always succeeds?</div> : null}
        </div>
      ) : null}
      {no > 0 ? <div style={{position: 'absolute', left: 1400, top: 300, fontFamily: FONT, fontSize: 96, fontWeight: 900, color: C.red, opacity: Math.min(1, no * 1.5), transform: `scale(${0.6 + 0.4 * no})`}}>No.</div> : null}
      {/* the input square, with a pin in its far corner */}
      {sq > 0 ? (
        <Svg>
          <Square x={SQX} y={SQY} s={SS} id={`f20-${S.f}`} axes={sq} diag={sq} tri={sq} fs={24}>
            {after ? <polygon points={`0,0 0,${SS} ${SS},${SS}`} fill="none" stroke={C.gold} strokeWidth={6} strokeLinejoin="round" /> : null}
            {after ? <text x={SS / 2 + 12} y={SS / 2 - 10} fill={C.gold} fontFamily={MONO} fontSize={40} fontWeight={700}>h</text> : null}
            {pin > 0 ? <g transform={`translate(${SS},${-60 * (1 - pin)})`} opacity={Math.min(1, pin * 1.5)}>
              <circle cx={0} cy={0} r={13} fill={pinC} stroke="#fff" strokeWidth={2} />
            </g> : null}
          </Square>
        </Svg>
      ) : null}
      {oOn ? (
        <Fx x={SQX - 20} y={SQY - 20} w={SS + 40} h={SS + 40} effects={[outline({width: Math.max(0, Math.min(100, 6 * clamp01(op * 2.5))), color: C.gold, opacity: clamp01(op * 3)})]}>
          <svg width={SS + 40} height={SS + 40}><polygon points={`20,20 20,${SS + 20} ${SS + 20},${SS + 20}`} fill="#312d2b" /></svg>
        </Fx>
      ) : null}
      <Lab x={SQX + SS + 40} y={SQY - 30} at="15.00s" d={6} s={30} c={C.text} mono>(U32.max, U32.max)</Lab>
      <Lab x={SQX + SS + 40} y={SQY + 20} at="17.00s" s={30} c={C.text}>sum <span style={{fontFamily: MONO, color: C.amber}}>8,589,934,590</span> <span style={{fontFamily: MONO}}>&gt; U32.max</span></Lab>
      {S.on('18.80s') ? <div style={{position: 'absolute', left: SQX + SS + 40, top: SQY + 80, opacity: red, fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: C.bg, background: C.red, borderRadius: 10, padding: '2px 16px'}}>fail</div> : null}
      {S.on('20.28s') ? (
        <div style={{position: 'absolute', left: SQX + SS + 160, top: SQY + 74, display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin('20.28s', 10)}}>
          <span style={{fontFamily: monoStack(MONO), fontSize: 32, fontWeight: 700, color: C.text}}>c =</span>
          <span style={{display: 'inline-block', width: 90, height: 46, border: `2.5px dashed ${C.dim}`, borderRadius: 8}} />
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim}}>no result <span style={{fontFamily: MONO}}>c</span></span>
        </div>
      ) : null}
      <Lab x={SQX + SS + 40} y={SQY + 230} at="30.00s" d={20} s={32} c={C.gold} w={760}><span style={{fontFamily: MONO}}>h</span> is exactly the region where the function works</Lab>
    </>
  );
};

// ================================================================ F21 The proof: unfold, step
export const F21: React.FC = () => {
  const S = useS();
  const s = 28, X = 100, Y = 240;
  const GX = 100, GY = 510, GW = 940, gs = 28;
  const lift = S.on('4.72s') ? S.ease('4.72s', 16) : 0;
  const drop = S.on('6.00s') ? S.ease('6.00s', 22) : 0;
  const slotW = lerp(16, 7, S.ease('6.00s', 18, 10)) * 0.6 * gs;
  const reads = S.on('9.00s') ? Math.max(0, 1 - (S.f - S.at('9.00s')) / 30) : 0;
  const closed = S.on('19.60s');
  const cl = S.lin('19.60s', 10), leave = S.ease('19.60s', 14, 14);
  const nog = S.on('20.64s') ? S.lin('20.64s', 8) : 0;
  const card = S.on('12.20s') ? S.sp('12.20s') : 0;
  const side = S.on('16.96s') ? S.lin('16.96s', 10) : 0;
  const meet = S.on('16.96s') ? S.ease('16.96s', 26, 4) : 0;
  const match = S.on('18.00s') ? S.sp('18.00s') : 0;
  const DX = 1090, DY = 510;
  const hFrom = [GX + 36, GY + 40 + gs * 1.42], hTo = [DX + 24, 880];
  const rest = ' ⦃ c => c.val = a.val + b.val ⦄';
  return (
    <>
      <H at={0}>The proof: unfold, step</H>
      {S.on('0.48s') ? (
        <div style={{position: 'absolute', left: X, top: Y, opacity: Math.min(1, S.sp('0.48s') * 1.5)}}>
          <LangCard x={0} y={0} w={1240} lang="lean" code={PROOF} s={s} hl={[{at: '1.76s', a: 4, b: 5, c: C.teal}, {at: 's1', a: 4, b: 4, c: C.teal}, {at: '10.48s', a: 5, b: 5, c: C.teal}, {at: '19.60s', a: 1, b: 5, c: C.green}]} />
        </div>
      ) : null}
      {S.on('0.48s') ? (
        <GoalView x={GX} y={GY} w={GW} s={gs} count={false} noGoals={false} o={Math.min(1, S.sp('0.48s', 6) * 1.5)}
          hyps={[{t: 'a b : U32'}, {t: 'h : a.val + b.val ≤ U32.max', hl: '16.96s', hlUntil: '19.60s'}]}>
          {!closed || leave < 1 ? (
            <div style={{position: 'relative', height: gs * 1.42 * (1 - leave), opacity: 1 - leave, display: 'flex', alignItems: 'center', fontFamily: monoStack(MONO), fontSize: gs, whiteSpace: 'pre', background: reads > 0 ? rgba(C.gold, 0.12 * reads) : undefined, borderRadius: 6}}>
              <span style={{color: C.dim, fontWeight: 700}}>{'⊢ '}</span>
              <span style={{position: 'relative', display: 'inline-block', width: slotW, height: gs * 1.42}}>
                {lift < 1 ? <span style={{position: 'absolute', left: 0, top: 0, lineHeight: `${gs * 1.42}px`, transform: `translateY(${-50 * lift}px)`, opacity: 1 - lift}}>{paintLean('add_overflow a b', P.goal)}</span> : null}
                {drop > 0 ? <span style={{position: 'absolute', left: 0, top: 0, lineHeight: `${gs * 1.42}px`, transform: `translate(${(1 - drop) * 960}px, ${(1 - drop) * -40}px)`, opacity: Math.min(1, drop * 3), color: C.gold}}>{paintLean('(a + b)', P.goal)}</span> : null}
              </span>
              <span>{paintLean(rest, P.goal)}</span>
              {cl > 0 ? <span style={{position: 'absolute', right: 6, fontFamily: FONT, fontWeight: 900, fontSize: gs * 1.05, color: P.ok, opacity: cl}}>✓</span> : null}
            </div>
          ) : null}
          {nog > 0 ? <div style={{fontFamily: monoStack(MONO), fontSize: gs, fontWeight: 700, color: P.ok, opacity: nog}}>No goals</div> : null}
        </GoalView>
      ) : null}
      {/* a small copy of the definition, at the side */}
      {S.on('4.72s') ? (
        <div style={{position: 'absolute', left: DX, top: DY, opacity: S.lin('4.72s', 10) * (1 - 0.6 * S.lin('10.00s', 12))}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 22}}>the definition</div>
          <LangCard x={0} y={46} w={730} lang="lean" code={`def add_overflow (a : U32) (b : U32) : Result U32 :=\n  a + b`} s={22} tag={false} />
        </div>
      ) : null}
      {/* step: Aeneas's spec for U32 addition, its side condition met by h */}
      {card > 0 ? (
        <div style={{position: 'absolute', left: DX, top: 700, width: 730, opacity: Math.min(1, card * 1.5), transform: `translateX(${(1 - card) * 60}px)`, boxSizing: 'border-box', borderRadius: 14, background: P.panel, border: `2.5px solid ${match > 0 ? rgba(C.green, 0.4 + 0.6 * match) : rgba(C.gold, 0.6)}`, padding: '14px 22px'}}>
          <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold}}>Aeneas's spec for <span style={{fontFamily: MONO}}>U32</span> addition</div>
          {side > 0 ? <div style={{fontFamily: monoStack(MONO), fontSize: 28, fontWeight: 700, color: match > 0.5 ? C.green : C.amber, marginTop: 10, opacity: side}}>needs: a.val + b.val ≤ U32.max {match > 0 ? <span style={{fontFamily: FONT, fontWeight: 900, opacity: Math.min(1, match * 1.5)}}>✓</span> : null}</div> : null}
        </div>
      ) : null}
      {meet > 0 && !S.on('19.60s', 10) ? (
        <div style={{position: 'absolute', left: lerp(hFrom[0], hTo[0], meet), top: lerp(hFrom[1], hTo[1], meet), opacity: Math.min(1, meet * 4) * (1 - S.lin('19.60s', 10)), fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: match > 0.5 ? C.green : P.hyp, background: P.panel, border: `2px solid ${match > 0.5 ? C.green : C.gold}`, borderRadius: 8, padding: '2px 12px', whiteSpace: 'pre'}}>h : a.val + b.val ≤ U32.max</div>
      ) : null}
    </>
  );
};

// ================================================================ F22 @[step]: specs that compose, sealed cards
const ADD3 = `def add3 (a b c : U32) : Result U32 := do
  let s ← add_overflow a b
  add_overflow s c`;
const SealCard: React.FC<{x: number; y: number; t: string; dim?: boolean; seal?: number; o?: number; w?: number}> = ({x, y, t, dim, seal = 1, o = 1, w = 330}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 86, opacity: o, boxSizing: 'border-box', borderRadius: 12, background: P.panel, border: `2.5px solid ${rgba(C.green, dim ? 0.3 : 0.7)}`, display: 'flex', alignItems: 'center', paddingLeft: 20}}>
    <span style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: dim ? C.dim : C.text, whiteSpace: 'nowrap'}}>{t}</span>
    <Seal x={w - 10} y={6} r={26} p={seal} dim={dim ? 1 : 0} />
  </div>
);
export const F22: React.FC = () => {
  const S = useS();
  const s = 24, X = 100, Y = 250;
  const at = tok(s, 0, 0, 7);
  const fold = S.ease('4.32s', 14);
  const pull = S.ease('19.12s', 18);
  const RY = 640;
  const go1 = S.ease('6.16s', 18);
  const lift = S.ease('11.92s', 24);
  const press = S.on('14.16s') ? S.sp('14.16s', 0, {damping: 12}) : 0;
  const marker = S.on('7.52s') ? clamp01((S.f - S.at('7.52s')) / 26) : 0;
  const AX = 1170, AY = 250;
  const line1 = tok(s, 1, 0, 26);
  const cardPos = lift > 0 ? [lerp(760, 1200, lift), lerp(RY, 450, lift)] : go1 > 0 ? [lerp(100, 760, go1), lerp(500, RY, go1)] : [100, 500];
  const before = 1 - pull;
  // tiers
  const TX = 760, TW = 400;
  const bright = S.on('21.28s') ? S.lin('21.28s', 10) : 0;
  const up1 = S.on('22.48s') ? S.ease('22.48s', 12) : 0;
  const up2 = S.on('22.48s') ? S.ease('22.48s', 12, 14) : 0;
  return (
    <>
      <H at={0}>@[step]: specs that compose</H>
      {before > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: before, transform: `scale(${1 - 0.25 * pull})`, transformOrigin: '960px 560px'}}>
          {fold < 1 ? (
            <div style={{position: 'absolute', left: X, top: Y, transform: `scaleY(${1 - 0.9 * fold})`, transformOrigin: '50% 100%', opacity: 1 - fold}}>
              <LangCard x={0} y={0} w={1040} lang="lean" code={PROOF} s={s}>
                <TokBox x={at.x} y={at.y + 2} w={at.w} h={at.h - 4} c={C.green} p={S.on('3.04s') ? S.lin('3.04s', 8) : 0} fill={0.22} />
              </LangCard>
            </div>
          ) : null}
          {/* the list step searches */}
          {S.on('6.16s') ? <>
            <SealCard x={100} y={RY} t="U32 addition" dim o={S.lin('6.16s', 10)} />
            <SealCard x={430} y={RY} t="…" dim o={S.lin('6.16s', 10, 4)} />
            <Illus x={100} y={RY + 100} t="for example" at="6.16s" />
            <Lab x={100} y={RY - 56} at="6.16s" s={26} c={C.dim}>the list <span style={{fontFamily: MONO, color: C.teal}}>step</span> searches</Lab>
          </> : null}
          {marker > 0 && marker < 1 ? <div style={{position: 'absolute', left: lerp(80, 1100, marker), top: RY - 36, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.bg, background: C.teal, borderRadius: 999, padding: '2px 14px', opacity: Math.sin(marker * Math.PI) * 1.5}}>step</div> : null}
          {S.on('4.32s', 6) ? <SealCard x={cardPos[0]} y={cardPos[1]} t="add_overflow_spec" seal={S.on('4.32s', 10) ? S.sp('4.32s', 10, {damping: 12}) : 0} w={360} /> : null}
          {/* the caller */}
          {S.on('s2') ? (
            <div style={{position: 'absolute', left: AX, top: AY, opacity: Math.min(1, S.sp('s2') * 1.5)}}>
              <LangCard x={0} y={0} w={650} lang="lean" code={ADD3} s={s} hl={[{at: '9.68s', a: 2, b: 2, c: C.green}]}>
                {press > 0 ? <Seal x={line1.x + line1.w + 40} y={line1.y + line1.h / 2} r={22} p={press} /> : null}
              </LangCard>
            </div>
          ) : null}
          {S.on('s2') ? <Illus x={AX + 650 - 170} y={AY - 50} t="for example" at="s2" /> : null}
          {S.on('15.84s') ? (
            <div style={{position: 'absolute', left: 1600, top: 460, width: 220, opacity: S.lin('15.84s', 10)}}>
              <svg width={220} height={130}>
                <rect x={4} y={4} width={212} height={122} rx={8} fill={C.panel2} stroke={rgba('#d8ccb4', 0.6)} strokeWidth={2.5} />
                <path d="M4,8 L110,70 L216,8" fill="none" stroke={rgba('#d8ccb4', 0.6)} strokeWidth={2.5} />
              </svg>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.text, textAlign: 'center', marginTop: 6}}><span style={{fontFamily: MONO}}>add_overflow</span>'s body</div>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, textAlign: 'center', fontStyle: 'italic'}}>not opened</div>
            </div>
          ) : null}
        </div>
      ) : null}
      {/* pulled back: three tiers */}
      {pull > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: pull}}>
          {[{t: 'a caller of add3', y: 300, dim: true}, {t: 'add3', y: 490, dim: false}, {t: 'add_overflow', y: 680, dim: false}].map((r, i) => (
            <div key={i} style={{position: 'absolute', left: TX, top: r.y, width: TW, height: 110, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2.5px solid ${rgba(C.violet, r.dim ? 0.3 : 0.7)}`, display: 'flex', alignItems: 'center', paddingLeft: 28}}>
              <span style={{fontFamily: i === 0 ? FONT : MONO, fontSize: 34, fontWeight: 700, color: r.dim ? C.dim : C.text}}>{r.t}</span>
            </div>
          ))}
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[[490, 410], [680, 600]].map(([a, b], i) => <line key={i} x1={TX + TW / 2} y1={a} x2={TX + TW / 2} y2={b} stroke={rgba(C.slate, 0.5)} strokeWidth={3} />)}
          </svg>
          <Seal x={TX + TW + 70} y={735} r={40} p={1} style={{filter: bright > 0 ? `drop-shadow(0 0 ${14 * bright}px ${rgba(C.green, 0.8)})` : undefined}} />
          {up1 > 0 ? <Seal x={TX + TW + 70} y={lerp(735, 545, up1)} r={34} p={Math.min(1, up1 * 2)} /> : null}
          {up2 > 0 ? <Seal x={TX + TW + 70} y={lerp(545, 355, up2)} r={30} p={Math.min(1, up2 * 2)} /> : null}
          <Illus x={TX} y={260} t="for example" at="19.12s" />
          <Lab x={TX + TW + 140} y={712} at="21.28s" s={30} c={C.green}>proved once</Lab>
          <Lab x={TX + TW + 140} y={522} at="22.48s" d={8} s={30} c={C.green}>reused</Lab>
          <Lab x={TX + TW + 140} y={332} at="22.48s" d={20} s={30} c={C.green}>reused</Lab>
        </div>
      ) : null}
    </>
  );
};
void interpolate; void CL; void codeH;
