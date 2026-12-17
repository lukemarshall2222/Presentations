// Chapter 5, the labels: 8-1 (reading a label), 8-2 (the lamp reads the shelf), 9-1 (a labelled shelf; title).
import React from 'react';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow} from '../kit';
import {Fx} from '../fx';
import {Title} from '../pat';
import {Shelf, Jar, Plate, Slip, Lamp, Check, R, PAPER, PAPER2, INK, INK_ANN, mix, clamp01} from '../jars';

// ---------------------------------------------------------------- 8-1 · reading a label
const ROWS: [string, string, string, string][] = [
  ['prio', 'priority', 'own protected', 'the priority it will have'],
  ['susp', 'suspendable', 'own protected', 'a task can wait on it'],
  ['intr', 'interrupt', 'own protected', 'it holds interrupt handlers'],
  ['prot', 'protects', 'own protected', 'it alone uses these variables'],
  ['admit', 'suspends', 'task or procedure', 'what it waits on'],
  ['admit', 'delay', 'procedure', 'it may delay or block'],
];
const Glyph: React.FC<{k: string}> = ({k}) => {
  const st = {position: 'absolute' as const, left: 0, top: 0};
  if (k === 'prio') return <svg width={56} height={56} style={st}><rect x={6} y={14} width={44} height={6} fill="#8a5800" /><rect x={6} y={30} width={44} height={6} fill="#8a5800" /><rect x={6} y={46} width={44} height={6} fill="#8a5800" /><circle cx={28} cy={8} r={6} fill="#8a5800" /></svg>;
  if (k === 'susp') return <svg width={56} height={56} style={st}><rect x={6} y={22} width={44} height={30} rx={6} fill="none" stroke="#8a5800" strokeWidth={4} /><circle cx={28} cy={22} r={9} fill="#8a5800" /></svg>;
  if (k === 'intr') return <svg width={56} height={56} style={st}><circle cx={28} cy={28} r={20} fill="none" stroke="#8a5800" strokeWidth={6} /><circle cx={28} cy={28} r={7} fill="#8a5800" /></svg>;
  return <svg width={56} height={56} style={st}><rect x={10} y={8} width={36} height={42} fill="none" stroke="#8a5800" strokeWidth={4} /><line x1={28} y1={8} x2={28} y2={50} stroke="#8a5800" strokeWidth={3} /><circle cx={23} cy={30} r={3} fill="#8a5800" /></svg>;
};
export const S0501: React.FC = () => {
  const S = useS();
  const flip = S.on('admit', 40) ? S.ease('admit', 18, 40) : 0;
  const band = (k: string) => S.on(k) ? S.lin(k, 10) : 0;
  const lit = (k: string) => S.on(k);
  return (
    <>
      <Title at="label">The labels</Title>
      {/* the big label, three bands */}
      <In at="label" x={100} y={200} from="up">
        <div style={{position: 'relative', width: 900, height: 470, boxSizing: 'border-box', background: `linear-gradient(180deg, ${PAPER}, ${PAPER2})`, border: '2px solid #9c8b68', borderRadius: 8, boxShadow: '0 18px 40px rgba(0,0,0,0.5)', color: INK}}>
          <div style={{position: 'absolute', left: 24, top: 14, fontFamily: FONT, fontSize: 17, fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase', color: '#7b6a48'}}>on the own variable</div>
          {/* band 1: the qualifier */}
          <div style={{position: 'absolute', left: 16, top: 50, width: 868, height: 84, borderRadius: 6, background: rgba('#b39dff', 0.28 * band('qual')), border: `2px solid ${rgba('#5b3fa6', 0.6 * band('qual'))}`}} />
          <div style={{position: 'absolute', left: 30, top: 70, fontFamily: MONO, fontSize: 30, whiteSpace: 'pre', color: INK_ANN, fontWeight: 800}}>--# own <span style={{background: lit('qual') ? rgba('#ffbf5e', 0.4) : undefined}}>protected</span> WaitFor : Wait</div>
          {/* band 2: the property list */}
          <div style={{position: 'absolute', left: 16, top: 146, width: 868, height: 84, borderRadius: 6, background: rgba('#ffbf5e', 0.22 * band('props')), border: `2px solid ${rgba('#8a5800', 0.6 * band('props'))}`}} />
          <div style={{position: 'absolute', left: 30, top: 166, fontFamily: MONO, fontSize: 30, whiteSpace: 'pre', color: INK_ANN, fontWeight: 800}}>--#     (priority =&gt; 10, suspendable);</div>
          {/* glyphs print on, one per property */}
          {(['prio', 'susp', 'intr', 'prot'] as const).map((k, i) => S.on(k) ? (
            <div key={k} style={{position: 'absolute', left: 40 + i * 210, top: 246, width: 200, height: 64, opacity: S.lin(k, 8)}}>
              <div style={{position: 'absolute', left: 0, top: 0, width: 56, height: 56, transform: `scale(${mix(1.4, 1, S.ease(k, 10))})`}}><Glyph k={k} /></div>
              <div style={{position: 'absolute', left: 62, top: 14, fontFamily: MONO, fontSize: 20, fontWeight: 800, color: i < 2 ? '#8a5800' : rgba('#8a5800', 0.55)}}>{ROWS[i][1]}</div>
            </div>
          ) : null)}
          {S.on('intr') ? <div style={{position: 'absolute', left: 460, top: 312, fontFamily: FONT, fontSize: 16, fontStyle: 'italic', color: '#7b6a48'}}>(interrupt and protects: on other objects)</div> : null}
          {/* band 3: the admission, a torn slip tied to a task */}
          {S.on('admit') ? (
            <div style={{position: 'absolute', left: 30, top: 350, width: 840, height: 90, opacity: S.lin('admit', 10), perspective: 800}}>
              <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${flip * 180}deg)`}}>
                <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', background: '#efe6cf', border: '1.5px dashed #9c8b68', borderRadius: 4, display: 'flex', alignItems: 'center', paddingLeft: 20, fontFamily: MONO, fontSize: 27, fontWeight: 800, color: INK_ANN}}>--# declare suspends =&gt; DataReady;</div>
                <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)', background: '#efe6cf', border: '1.5px dashed #9c8b68', borderRadius: 4, display: 'flex', alignItems: 'center', paddingLeft: 20, fontFamily: MONO, fontSize: 27, fontWeight: 800, color: INK_ANN}}>--# declare delay;</div>
              </div>
            </div>
          ) : null}
        </div>
      </In>
      <In at="admit" d={4} x={100} y={690} w={900} from="fade"><T s={20} w={600} c={C.dim}>{flip > 0.5 ? 'on a procedure that may delay' : 'on a task that waits (ProcessWhenReady)'}</T></In>
      <In at="qual" d={6} x={100} y={740} w={900} from="fade">
        <T s={26} w={700} c={C.text}>1 · <span style={{color: R.ann}}>task</span> or <span style={{color: R.ann}}>protected</span> on the own variable{S.on('props') ? <> · 2 · properties after it</> : null}{S.on('admit') ? <> · 3 · an admission</> : null}</T>
      </In>
      {/* the property table, §3.2 */}
      <In at="label" d={10} x={1060} y={200} from="right">
        <div style={{width: 760, color: C.text}}>
          <div style={{display: 'flex', fontFamily: FONT, fontSize: 18, fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase', color: C.dim, padding: '0 14px 10px'}}><div style={{width: 190}}>property</div><div style={{width: 230}}>where</div><div>meaning</div></div>
          {ROWS.map(([k, name, where, mean], i) => {
            const on = S.on(k, k === 'admit' ? (i === 5 ? 40 : 0) : 0);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', height: 64, padding: '0 14px', marginBottom: 8, borderRadius: 10, background: on ? rgba(C.gold, 0.14) : rgba(C.panel, 0.7), border: `2px solid ${on ? rgba(C.gold, 0.7) : C.line}`}}>
                <div style={{width: 190, fontFamily: MONO, fontSize: 24, fontWeight: 800, color: on ? C.gold : C.dim}}>{name}</div>
                <div style={{width: 230, fontFamily: MONO, fontSize: 18, color: C.dim}}>{where}</div>
                <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 600, color: on ? C.text : C.dim}}>{mean}</div>
              </div>
            );
          })}
          <div style={{fontFamily: MONO, fontSize: 18, color: C.dim, marginTop: 8}}>the six properties</div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 8-2 · the lamp reads the shelf
const JX8 = [300, 560, 820, 1080, 1340, 1600];
const SY8 = 820, JH8 = 250, JW8 = 170;
export const S0502: React.FC = () => {
  const S = useS();
  // the lamp walks the shelf, reaching each label as it's named
  const stops: [string | number, number][] = [['lamp', 140], ['shared', JX8[0]], ['ceiling', JX8[1]], ['waiters', (JX8[1] + JX8[2]) / 2], ['blocking', JX8[4]], ['whole', 1770]];
  let lx = stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    const a = S.at(stops[i - 1][0]), b = S.at(stops[i][0]);
    const st = Math.max(a, b - 40);
    if (S.f >= a) lx = mix(stops[i - 1][1], stops[i][1], clamp01((S.f - st) / Math.max(1, b - st)));
  }
  const lit = S.lin('lamp', 12, 10);
  const pull = S.ease('whole', 30, 10);
  const back = S.lin('whole', 20, 20);
  const labelTop = SY8 - JH8 * 0.72;
  const glowW = 360;
  const kinds: {k: string; c: string; l: React.ReactNode; slip?: string}[] = [
    {k: 'protected', c: R.prot, l: <><div style={{fontSize: 16}}>DataReady</div><div style={{fontSize: 13, color: '#8a5800'}}>suspendable</div></>},
    {k: 'task', c: R.task, l: <><div style={{fontSize: 16}}>Worker</div><div style={{fontSize: 13, color: '#8a5800'}}>priority 10</div></>, slip: 'suspends => DataReady'},
    {k: 'task', c: R.task, l: <><div style={{fontSize: 16}}>Logger</div><div style={{fontSize: 13, color: '#8a5800'}}>priority 12</div></>, slip: 'suspends => PO'},
    {k: 'protected', c: R.prot, l: <><div style={{fontSize: 16}}>PO</div><div style={{fontSize: 13, color: '#8a5800'}}>priority 12</div></>},
    {k: 'task', c: R.task, l: <><div style={{fontSize: 16}}>Timer</div><div style={{fontSize: 13, color: '#8a5800'}}>priority 10</div></>, slip: 'declare delay'},
    {k: 'protected', c: R.prot, l: <><div style={{fontSize: 16}}>Store</div><div style={{fontSize: 13, color: '#8a5800'}}>priority 10</div></>},
  ];
  return (
    <>
      <Title at="lamp">Read from the labels</Title>
      <In at="lamp" d={4} x={100} y={190} w={1700} from="fade" out="whole"><T s={30} w={700}>Every check, from the specifications alone.</T></In>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${mix(1, 0.8, pull)})`, transformOrigin: '50% 62%', color: C.text}}>
        {/* the package bodies: a second shelf behind, never lit */}
        {back > 0 ? (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: back * 0.6, color: C.text}}>
            <Shelf x={180} y={SY8 - 330} w={1560} o={0.5} />
            {JX8.map((x, i) => <Jar key={i} x={x + 40} y={SY8 - 330} w={120} h={170} fill={0.9} o={0.45} cork />)}
            <div style={{position: 'absolute', left: 190, top: SY8 - 560, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, whiteSpace: 'nowrap'}}>the package bodies: never opened, never lit</div>
          </div>
        ) : null}
        <Shelf x={150} y={SY8} w={1620} />
        {kinds.map((j, i) => (
          <React.Fragment key={i}>
            <Jar x={JX8[i]} y={SY8} w={JW8} h={JH8} label={j.l} />
            <Plate x={JX8[i]} y={SY8 + 34} t={j.k} c={j.c} s={17} />
            {j.slip ? <Slip x={JX8[i] - 20} y={SY8 - JH8 * 0.3} t={j.slip} c={INK_ANN} s={15} rot={-5} /> : null}
          </React.Fragment>
        ))}
        {/* the procedure whose delay is copied up to its caller */}
        <Slip x={JX8[4] + 120} y={SY8 + 76} t="Wait_Until: declare delay" c={INK_ANN} s={16} rot={2} />
        <Svg><Arrow x1={JX8[4] + 190} y1={SY8 + 72} x2={JX8[4] + 30} y2={SY8 - JH8 * 0.3 + 34} at="blocking" d={10} color={C.violet} w={4} bend={-30} /></Svg>
        {/* the light: bright at label height, dark over the contents (linearGradient), carried by the lamp */}
        {lit > 0.01 ? (
          <div style={{position: 'absolute', left: lx - glowW / 2, top: labelTop - 30, width: glowW, height: SY8 - labelTop + 30, opacity: lit * (1 - S.lin('whole', 20)), mixBlendMode: 'screen', color: C.text}}>
          <div style={{position: 'absolute', inset: 0, WebkitMaskImage: 'radial-gradient(ellipse 48% 44% at 50% 52%, black 30%, transparent 100%)', maskImage: 'radial-gradient(ellipse 48% 44% at 50% 52%, black 30%, transparent 100%)'}}>
            <Fx x={0} y={0} w={glowW} h={SY8 - labelTop + 30} effects={[linearGradient({start: [0.5, 0], end: [0.5, 1], startColor: '#c4923a', endColor: '#000000'})]}>
              <div style={{width: glowW, height: SY8 - labelTop + 30}} />
            </Fx>
          </div>
          </div>
        ) : null}
        <Lamp x={lx} y={SY8 + 150} lit={lit} s={0.75} />
        {/* the checks */}
        <In at="shared" d={6} x={JX8[0] - 90} y={SY8 - JH8 - 100} from="up"><Check t="shareable?" s={22} /></In>
        <In at="ceiling" d={6} x={JX8[1] - 80} y={SY8 - JH8 - 100} from="up"><Check t="ceiling OK" s={22} /></In>
        <In at="waiters" d={6} x={JX8[2] - 150} y={SY8 - JH8 - 160} from="up"><Check t="one waiter per object" s={22} /></In>
        <In at="blocking" d={30} x={JX8[4] - 90} y={SY8 - JH8 - 100} from="up"><Check t="blocking found" s={22} /></In>
      </div>
      <In at="whole" d={30} x={100} y={960} w={1720} from="up"><T s={30} w={700} c={C.text} center>Without the labels, every check would need the whole program in hand.</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 9-1 · a labelled shelf
const RECAP: [string, string][] = [
  ['switch', '-pr=ravenscar; sequential SPARK untouched'],
  ['clock', 'a protected input stream; Clock for one constant'],
  ['flags', "suspension objects; annotations say what happens"],
  ['priorities', 'from the configuration file, static'],
  ['interrupts', 'attached statically, pragma right after'],
  ['atomic', 'on types, for single small values'],
  ['labels', 'task or protected · properties · admissions'],
];
export const S0503: React.FC = () => {
  const S = useS();
  const dur = S.at('line') - S.at('recap');
  return (
    <>
      <div style={{position: 'absolute', left: 100, top: 150, width: 820, opacity: 1 - 0.88 * S.lin('title', 12), color: C.text}}>
        {RECAP.map(([k, v], i) => {
          const at = Math.round(i * dur / RECAP.length);
          return (
            <div key={k} style={{display: 'flex', alignItems: 'baseline', gap: 20, height: 74, opacity: S.lin('recap', 12, at), transform: `translateX(${(1 - S.ease('recap', 14, at)) * -30}px)`}}>
              <div style={{width: 190, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.gold}}>{k}</div>
              <div style={{fontFamily: FONT, fontSize: 25, fontWeight: 600, color: C.text}}>{v}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.6 * S.lin('title', 12), color: C.text}}>
        <Shelf x={980} y={760} w={860} />
        <Jar x={1060} y={760} w={110} h={160} label={<div style={{fontSize: 13}}>Epoch</div>} />
        <Jar x={1200} y={760} w={110} h={160} label={<div style={{fontSize: 13}}>DataReady</div>} />
        <Jar x={1340} y={760} w={110} h={160} label={<div style={{fontSize: 13}}>Buttons · 31</div>} ring={R.intr} />
        <Jar x={1480} y={760} w={110} h={160} label={<div style={{fontSize: 13}}>Worker</div>} />
        <Slip x={1430} y={790} t="pragma Atomic" s={14} rot={-3} />
        <Slip x={1060} y={800} t="not stocked" c="#8a3a2f" s={14} rot={3} />
        <Lamp x={1700} y={760} lit={1} s={0.75} />
      </div>
      <In at="line" x={100} y={880} w={1720} from="up" out="title">
        <T s={32} w={700} c={C.text} center>Everything it needs is written on the label, so it can check the whole shelf without opening a single jar.</T>
      </In>
      <In at="title" x={360} y={320} w={1200} from="up">
        <div style={{padding: '28px 44px', borderRadius: 24, background: rgba(C.bg, 0.92), border: `3px solid ${rgba(C.teal, 0.85)}`, color: C.text, textAlign: 'center'}}>
          <T s={100} w={800} lh={1.02} center>Said Up Front</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 12}}>Declaring a concurrent SPARK program</T>
        </div>
      </In>
    </>
  );
};
void MONO; void Plate;
