// Chapters 0 and 1: cold open; what learning means.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FONT, MONO, In, T, H, Svg, Chip, rgba, useS, CL} from '../kit';
import {Flow} from '../lib';
import {P, Portrait, LOOKS, HandA, A_HANDS, CodePanel, DialBoard, DIALS, Illus, Lbl, lerp, ck, xx, rnd} from './_shared';

// ---------------------------------------------------------------- S0001 Easy for us, impossible to write down
export const AGRID = (i: number) => ({x: 1290 + (i % 3) * 170, y: 300 + Math.floor(i / 3) * 210});
export const S0001: React.FC = () => {
  const S = useS();
  const step = Math.max(8, (S.at('aaa') - S.at('face')) / 4);
  const li = S.on('face') ? Math.min(3, Math.floor((S.f - S.at('face')) / step)) : 0;
  const span = Math.max(30, S.at('code') - S.at('aaa'));
  const codeO = S.lin('code', 12);
  const ruleO = S.lin('rule', 12);
  const okA = S.lin('fail', 10), badA = S.lin('fail', 10, 40);
  return (
    <>
      <In at="face" x={150} y={250} from="fade"><Portrait x={0} y={0} s={1.25} look={LOOKS[li]} /></In>
      <Lbl at="face" d={6} x={312} y={650} center c={P.ok} s={34}>Ana ✓</Lbl>
      <Illus x={150} y={210} t="stylized" o={S.lin('face', 10)} />
      {A_HANDS.map((_, i) => {
        const a = S.at('aaa') + (i * span) / 6, b = a + span / 6;
        // drawn on twos: the input frame is stepped, so the stroke moves like a pen (the video's only posterize)
        const p = interpolate(S.f, [a, b], [0, 1], {...CL, posterize: 2} as any);
        const g = AGRID(i);
        const fail = i === 5 ? badA : 0, pass = i === 0 ? okA : 0;
        return (
          <React.Fragment key={i}>
            {p > 0 ? <HandA x={g.x} y={g.y} i={i} p={p} c={fail > 0 ? P.bad : pass > 0 ? P.ok : P.raw} /> : null}
            {p >= 1 ? <div style={{position: 'absolute', left: g.x + 96, top: g.y + 120}}>{fail > 0 ? xx(fail, P.bad, 38) : ck(1, pass > 0 ? P.ok : rgba(P.ok, 0.7), 30)}</div> : null}
          </React.Fragment>
        );
      })}
      {S.on('code') ? <CodePanel x={640} y={330} w={560} q={S.lin('code', 24, 30)} f={S.f} o={codeO} /> : null}
      {S.on('rule') ? (
        <div style={{position: 'absolute', left: 600, top: 640, width: 640, opacity: ruleO}}>
          <div style={{padding: '16px 24px', borderRadius: 18, border: `2px dashed ${rgba(P.hum, 0.7)}`, background: rgba(P.hum, 0.08), fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text}}>
            an A is <i>two slanted strokes meeting at a point, and a crossbar</i>
          </div>
          <T s={22} w={700} c={C.dim} style={{marginTop: 8, letterSpacing: 2, textTransform: 'uppercase'}}>a first try</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0002 What we have instead
export const S0002: React.FC = () => {
  const S = useS();
  const back = S.ease('wall', 18);
  const cam = interpolate(S.f, [S.at('title'), S.at('title') + 110], [0, -60], CL);
  const layer = (depth: number) => ({position: 'absolute' as const, inset: 0, transform: `translateX(${cam * depth}px)`});
  const tp = S.sp('title');
  return (
    <>
      <div style={layer(0.2)}>
        {Array.from({length: 7 * 14}, (_, k) => {
          const c = k % 14, r = Math.floor(k / 14);
          const delay = (c + r) * 1.6 + rnd('t' + k) * 6;
          const o = S.lin('wall', 10, delay) * (S.on('title') ? 0.38 : 0.85);
          if (o <= 0) return null;
          const x = 60 + c * 136, y = 230 + r * 112;
          return k % 3 === 1
            ? <Portrait key={k} x={x + 10} y={y - 6} s={0.36} look={LOOKS[k % 4]} o={o} />
            : <HandA key={k} x={x + 20} y={y} s={0.62} i={k % 6} p={1} o={o} />;
        })}
      </div>
      <Illus x={100} y={180} t="examples (illustration)" o={S.lin('wall', 10)} />
      {back < 1 ? <CodePanel x={680} y={380} w={560} q={1} f={S.f} o={1 - back} /> : null}
      {S.on('title') ? (
        <>
          <div style={layer(0.5)}>
            {[0, 1, 2, 3, 4, 5].map(i => <HandA key={i} x={520 + i * 150} y={700} s={0.8} i={i} p={1} c={rgba(P.raw, 0.75)} o={tp} />)}
          </div>
          <div style={{...layer(1), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{opacity: Math.min(1, tp * 1.5), transform: `translateY(${(1 - tp) * 40 - 80}px)`, padding: '34px 70px', borderRadius: 30, background: rgba(C.bg, 0.86), border: `3px solid ${rgba(P.lrn, 0.8)}`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
              <T s={104} w={800} center lh={1.05}>An Algorithm From Data</T>
              <T s={36} w={500} c={C.dim} center style={{marginTop: 14}}>If we can't write it, we learn it from examples.</T>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0101 Algorithms, and where they run out
export const S0101: React.FC = () => {
  const S = useS();
  const sorting = S.on('sort');
  const blank = S.lin('none', 14);
  const tasks = [['room', 'cross a crowded room'], ['talk', 'hold a conversation'], ['faceq', 'recognize a face']];
  const curTask = tasks.filter(t => S.on(t[0])).pop();
  const steps = sorting ? ['compare', 'swap', 'repeat'] : ['add', 'add', 'print'];
  const input = sorting ? '5 2 9 1' : '2.50 · 4.00 · 6.00';
  const output = S.on('none') ? <span style={{color: C.dim, fontSize: 64}}>?</span> : sorting ? '1 2 5 9' : '12.50';
  const box = (
    <div style={{textAlign: 'left', width: 300}}>
      {steps.map((s, i) => (
        <div key={i} style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: i ? 10 : 0}}>
          <span style={{fontFamily: MONO, fontSize: 24, color: C.dim}}>{i + 1}</span>
          <span style={{flex: 1, height: 30, position: 'relative'}}>
            <span style={{position: 'absolute', left: 0, top: 0, fontFamily: FONT, fontSize: 30, fontWeight: 700, opacity: 1 - blank}}>{s}</span>
            <span style={{position: 'absolute', left: 0, top: 16, height: 4, width: '80%', borderRadius: 2, background: rgba(C.slate, 0.4), opacity: blank}} />
          </span>
        </div>
      ))}
    </div>
  );
  return (
    <>
      <H color={P.hum}>An algorithm: instructions, input to output</H>
      <Flow s={34} nodes={[
        {id: 'in', x: 140, y: 470, w: 420, h: 150, t: <span style={{fontFamily: MONO}}>{input}</span>, sub: 'input', c: P.raw, at: 'flow'},
        {id: 'st', x: 760, y: 420, w: 400, h: 250, t: box, sub: 'steps', c: P.hum, at: 'flow', d: 6},
        {id: 'out', x: 1360, y: 470, w: 420, h: 150, t: <span style={{fontFamily: MONO, color: S.on('none') ? C.dim : P.ok}}>{output}</span>, sub: 'output', c: P.ok, at: 'flow', d: 12},
      ]} edges={[{a: 'in', b: 'st', at: 'bill'}, {a: 'st', b: 'out', at: 'bill', d: 16}, {a: 'in', b: 'st', at: 'sort', dot: true}, {a: 'st', b: 'out', at: 'sort', d: 16}]} />
      {tasks.map(([cue, t], i) => {
        if (!S.on(cue)) return null;
        const p = S.sp(cue);
        const isCur = curTask && curTask[0] === cue;
        return (
          <div key={cue} style={{position: 'absolute', left: 520 + i * 330, top: 300 - (1 - p) * 40, width: 320, textAlign: 'center', opacity: Math.min(1, p * 1.5) * (isCur ? 1 : 0.4)}}>
            <Chip color={isCur ? C.text : C.slate} size={28}>{t}</Chip>
          </div>
        );
      })}
      {S.on('none') ? <Lbl at="faceq" d={14} x={960} y={720} center c={C.dim} s={34}>no algorithm known</Lbl> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0102 A general model, specialized by data
export const S0102: React.FC = () => {
  const S = useS();
  const set = (from: number[], to: number[], cue: string, d = 0) => from.map((v, i) => lerp(v, to[i], S.sp(cue, d + i * 0.6)));
  let v = DIALS.flat;
  if (S.on('spam')) v = set(DIALS.flat, DIALS.spam, 'spam');
  if (S.on('price')) v = set(DIALS.spam, DIALS.price, 'price');
  if (S.on('train')) v = DIALS.price.map((p, i) => lerp(p, DIALS.trained[i], S.sp('train', 10 + i * 3, {damping: 7, stiffness: 80, mass: 0.9})));
  const err = S.on('train') ? interpolate(S.f, [S.at('train', 10), S.at('train', 70)], [0.9, 0.12], CL) : undefined;
  const plate = S.on('algo') ? null : S.on('price') ? <Chip color={P.lrn} size={32}>price predictor</Chip> : S.on('spam') ? <Chip color={P.lrn} size={32}>spam filter</Chip> : null;
  const cover = S.sp('algo');
  const W = 6 * 108 + 5 * 22 + 56, X = (1920 - W) / 2, Y = 300;
  return (
    <>
      <H color={P.lrn}>A general model, set by data</H>
      <In at="board" x={0} y={0} from="fade">
        <DialBoard x={X} y={Y} cols={6} size={108} dials={v.map(a => ({v: a}))} plate={plate} err={err} />
      </In>
      <Lbl at="board" d={8} x={X + W + 110} y={Y + 70} c={P.par} s={28}>12 parameters</Lbl>
      {S.on('train') ? Array.from({length: 14}, (_, k) => {
        const t0 = S.at('train') + k * 4;
        const q = interpolate(S.f, [t0, t0 + 34], [0, 1], CL);
        if (q <= 0 || q >= 1) return null;
        return <div key={k} style={{position: 'absolute', left: lerp(80, X - 20, q), top: Y + 60 + rnd('d' + k) * 220, width: 18, height: 18, borderRadius: 9, background: P.raw, opacity: 1 - q * 0.3}} />;
      }) : null}
      <Lbl at="train" x={80} y={Y + 330} c={C.dim} s={26}>training data</Lbl>
      {S.on('algo') ? (
        <div style={{position: 'absolute', left: X - 10, top: Y + 40 + (1 - cover) * 40, width: W + 20, height: 180, opacity: Math.min(1, cover * 1.4), borderRadius: 24, background: rgba(P.hum, 0.88), border: `3px solid ${P.hum}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
          <T s={46} w={800} c={C.bg}>the algorithm for this task</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0103 A definition
const PH: [string, string, string][] = [
  ['def', 'prog', 'Machine learning is'],
  ['prog', 'opt', 'programming computers'],
  ['opt', 'data', 'to optimize a performance criterion'],
  ['data', '', 'using example data or past experience.'],
];
export const S0103: React.FC = () => {
  const S = useS();
  // typewriter on the narrator's cues: each phrase's words appear across the time it takes to say them (the video's only typewriter)
  const words = PH.map(([a, b, t]) => {
    const ws = t.split(' '), t0 = S.at(a), t1 = b ? S.at(b) : t0 + ws.length * 9;
    return ws.map((w, i) => ({w, on: S.f >= t0 + ((t1 - t0) * i) / ws.length, ph: a}));
  });
  const ul = S.ease('prog', 16, 10), needle = S.ease('opt', 30, 12), cards = S.sp('data', 14);
  const tab = (x: number, cue: string, label: string, child: React.ReactNode, lit: number) => (
    <In at={cue} x={x} y={640} w={640} h={260}>
      <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 22, padding: '18px 26px', background: rgba(P.lrn, 0.06 + 0.12 * lit), border: `3px solid ${rgba(P.lrn, 0.35 + 0.65 * lit)}`}}>
        <T s={34} w={800} c={P.lrn}>{label}</T>
        {child}
      </div>
    </In>
  );
  const both = S.lin('both', 12);
  return (
    <>
      <div style={{position: 'absolute', left: 160, top: 220, width: 1600, fontFamily: FONT, fontSize: 52, fontWeight: 700, lineHeight: 1.5, color: C.text}}>
        {words.map((ph, k) => (
          <span key={k} style={{position: 'relative'}}>
            {ph.map((w, i) => <span key={i} style={{opacity: w.on ? 1 : 0}}>{w.w} </span>)}
            {k === 1 && ul > 0 ? <span style={{position: 'absolute', left: 0, bottom: -4, height: 6, borderRadius: 3, width: `${ul * 96}%`, background: P.hum}} /> : null}
          </span>
        ))}
      </div>
      {S.on('opt') ? (
        <svg width={150} height={90} style={{position: 'absolute', left: 1640, top: 300, opacity: S.lin('opt', 10, 8)}}>
          <path d="M15,80 A60,60 0 0 1 135,80" fill="none" stroke={C.line} strokeWidth={10} strokeLinecap="round" />
          <path d="M15,80 A60,60 0 0 1 135,80" fill="none" stroke={P.ok} strokeWidth={10} strokeLinecap="round" strokeDasharray="190" strokeDashoffset={190 * (1 - needle * 0.85)} />
          <line x1={75} y1={80} x2={75 + 52 * Math.cos(Math.PI * (1 - needle * 0.85))} y2={80 - 52 * Math.sin(Math.PI * (1 - needle * 0.85))} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
        </svg>
      ) : null}
      {S.on('data') ? [0, 1, 2].map(i => <div key={i} style={{position: 'absolute', left: 1650 + i * 12, top: 440 - i * 12, width: 110, height: 70, borderRadius: 10, background: C.panel2, border: `2px solid ${rgba(P.raw, 0.6)}`, opacity: cards, transform: `translateY(${(1 - cards) * 30}px)`}} />) : null}
      {tab(200, 'pred', 'predictive', (
        <svg width={580} height={170}>
          <line x1={20} y1={110} x2={320} y2={110} stroke={C.slate} strokeWidth={5} />
          <line x1={320} y1={110} x2={540} y2={110} stroke={C.slate} strokeWidth={5} strokeDasharray="12 10" />
          <text x={20} y={155} fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={600}>past</text>
          <text x={540} y={155} textAnchor="end" fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={600}>future</text>
          <path d={`M300,90 Q400,${30 - 20 * S.ease('pred', 20, 6)} 520,90`} fill="none" stroke={P.lrn} strokeWidth={5} strokeDasharray="300" strokeDashoffset={300 * (1 - S.ease('pred', 20, 6))} />
          <circle cx={520} cy={90} r={9} fill={P.lrn} opacity={S.lin('pred', 6, 24)} />
          <text x={410} y={40} fill={C.text} fontFamily={FONT} fontSize={24} fontWeight={700} opacity={S.lin('pred', 8, 24)}>what will happen</text>
        </svg>
      ), Math.max(S.on('desc') ? 0 : 1, both))}
      {tab(1080, 'desc', 'descriptive', (
        <svg width={580} height={170}>
          {Array.from({length: 18}, (_, k) => {
            const g = k % 3, t = S.ease('desc', 24, 6);
            const sx = 40 + rnd('ds' + k) * 500, sy = 30 + rnd('dy' + k) * 120;
            const gx = 90 + g * 190 + (rnd('gx' + k) - 0.5) * 70, gy = 85 + (rnd('gy' + k) - 0.5) * 70;
            return <circle key={k} cx={lerp(sx, gx, t)} cy={lerp(sy, gy, t)} r={9} fill={[P.lrn, P.par, P.hum][g]} opacity={0.9} />;
          })}
          <text x={290} y={165} textAnchor="middle" fill={C.text} fontFamily={FONT} fontSize={24} fontWeight={700} opacity={S.lin('desc', 8, 26)}>what's in the data</text>
        </svg>
      ), Math.max(S.on('both') ? 1 : S.on('desc') ? 1 : 0, both))}
      <Lbl at="both" x={960} y={930} center c={P.lrn} s={36}>or both</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0104 Two disciplines (the video's only rack focus)
export const S0104: React.FC = () => {
  const S = useS();
  const toBack = S.ease('cs', 18), bothIn = S.ease('acc', 18);
  const frontBlur = 9 * toBack * (1 - bothIn), backBlur = 9 * (1 - toBack) * (1 - bothIn);
  const pts = Array.from({length: 14}, (_, k) => ({x: 180 + rnd('sx' + k) * 360, y: 120 + rnd('sy' + k) * 220}));
  return (
    <>
      <H color={P.hum}>Two disciplines</H>
      {/* back layer: computer science */}
      <div style={{position: 'absolute', left: 980, top: 300, width: 760, height: 480, filter: `blur(${backBlur}px)`, opacity: S.lin('stats', 12) * (0.55 + 0.45 * Math.max(toBack, bothIn)), transform: `scale(${0.92 + 0.08 * Math.max(toBack, bothIn)})`}}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 26, border: `3px solid ${rgba(P.hum, 0.7)}`, background: rgba(P.hum, 0.06), padding: 30}}>
          <T s={44} w={800} c={P.hum}>computer science</T>
          <svg width={660} height={250} style={{marginTop: 20}}>
            <circle cx={130} cy={130} r={90} fill="none" stroke={C.text} strokeWidth={8} />
            <rect x={112} y={20} width={36} height={22} rx={6} fill={C.text} />
            <line x1={130} y1={130} x2={130 + 70 * Math.sin(S.f / 10)} y2={130 - 70 * Math.cos(S.f / 10)} stroke={P.par} strokeWidth={7} strokeLinecap="round" />
            <rect x={330} y={50} width={170} height={170} rx={18} fill={rgba(P.hum, 0.2)} stroke={P.hum} strokeWidth={5} />
            {[0, 1, 2, 3].map(i => <g key={i}><line x1={330 - 22} y1={78 + i * 38} x2={330} y2={78 + i * 38} stroke={P.hum} strokeWidth={5} /><line x1={500} y1={78 + i * 38} x2={522} y2={78 + i * 38} stroke={P.hum} strokeWidth={5} /></g>)}
            <text x={415} y={145} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700}>RAM</text>
          </svg>
          <T s={30} w={600} c={C.text}>train fast · store · predict fast</T>
        </div>
      </div>
      {/* front layer: statistics */}
      <div style={{position: 'absolute', left: 140, top: 360, width: 800, height: 520, filter: `blur(${frontBlur}px)`, opacity: S.lin('stats', 12)}}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 26, border: `3px solid ${rgba(P.lrn, 0.8)}`, background: rgba(C.panel, 0.92), padding: 30}}>
          <T s={44} w={800} c={P.lrn}>statistics</T>
          <svg width={740} height={360}>
            <ellipse cx={360} cy={220} rx={300} ry={130} fill={rgba(P.raw, 0.05)} stroke={rgba(P.raw, 0.35)} strokeWidth={3} strokeDasharray="10 9" />
            <text x={660} y={84} textAnchor="end" fill={C.dim} fontFamily={FONT} fontSize={24} fontWeight={600}>the whole population</text>
            {pts.map((p, k) => <circle key={k} cx={p.x + 20} cy={p.y + 40} r={10} fill={P.raw} />)}
          </svg>
          <T s={30} w={600} c={C.text} style={{marginTop: -20}}>inference from a sample</T>
        </div>
      </div>
      <In at="acc" x={0} y={918} w={1920}><T s={38} w={800} center>accuracy · time · memory</T><T s={26} w={600} c={C.dim} center style={{marginTop: 4}}>sometimes equal weight</T></In>
    </>
  );
};
