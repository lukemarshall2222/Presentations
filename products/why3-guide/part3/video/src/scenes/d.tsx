// Chapter 5: the two-list queue.
import React from 'react';
import {levels} from '@remotion/effects/levels';
import {C, FONT, MONO, H, Svg, Ring, Chip, rgba, useS} from '../kit';
import {Code, GoalChip, Fx, W} from '../series';
import {Txt, Prov, CornerKey, Gauges, GAUGE_LABELS, LineG, PegCard, Freeze, lerp, clamp01, ROSE, LILAC} from '../p3';
import {Q501, Q506, Q508, Q508b, sequence} from '../model';

// ---------------------------------------------------------------- S0501 Two lists make a queue (two clotheslines)
export const S0501: React.FC = () => {
  const S = useS();
  const lx = 480, lw = 760, fy = 330, ry = 600, step = 140, c0 = 580;
  const sh = S.ease('rev', 30);
  const tie = S.ease('least', 16);
  const seq = sequence(Q501);
  return (
    <>
      <H color={C.teal}>Two lists make a queue</H>
      <Prov x={1600} y={250} at="lines" />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('lines', 12)}}>
        <LineG x={lx} y={fy} w={lw} name="front" arrow="pop" />
        <LineG x={lx} y={ry} w={lw} name="rear" arrow="push" />
        {tie > 0 ? Q501.rear.map((_, i) => <line key={i} x1={c0 + i * step} y1={fy + 132} x2={c0 + i * step} y2={lerp(fy + 132, ry, tie)} stroke={W.proved} strokeWidth={3} strokeDasharray="6 6" />) : null}
        {S.on('rev', 30) ? <g opacity={S.lin('rev', 10, 30)}>
          <line x1={c0 - 60} y1={fy + 150} x2={c0 + 3 * step + 60} y2={fy + 150} stroke={W.proved} strokeWidth={5} />
        </g> : null}
      </svg>
      {S.on('lines') ? <>
        {Q501.front.map((v, i) => <PegCard key={i} x={c0 + i * step} y={fy} v={v} o={S.lin('lines', 10, i * 4)} />)}
        {Q501.rear.map((v, i) => <PegCard key={i} x={c0 + i * step} y={ry} v={v} c={C.gold} o={S.lin('lines', 10, 8 + i * 4)} />)}
      </> : null}
      {/* the rear's shadows flip onto the end of the front line */}
      {S.on('rev') ? Q501.rear.map((v, i) => {
        const target = Q501.front.length + (Q501.rear.length - 1 - i);
        return <PegCard key={'s' + i} x={lerp(c0 + i * step, c0 + target * step, sh)} y={lerp(ry, fy, sh)} v={v} c={C.gold} o={0.6} sx={Math.cos(Math.PI * sh) >= 0 ? Math.max(0.05, Math.cos(Math.PI * sh)) : Math.max(0.05, -Math.cos(Math.PI * sh))} dashed />;
      }) : null}
      <Txt x={lx + lw + 40} y={fy + 50} s={30} mono c={W.proved} at="rev" d={34}>{`contents: ${seq.join(' ')}`}</Txt>
      <Txt x={c0 + 3 * step + 120} y={ry + 40} s={34} mono c={W.proved} at="least" d={10}>{`${Q501.front.length} ≥ ${Q501.rear.length}`}</Txt>
      <Txt x={100} y={800} s={30} c={C.text} at="rev" d={10}>contents = front, then rear reversed</Txt>
      <Txt x={100} y={850} s={30} c={W.proved} at="least">rule: length front ≥ length rear</Txt>
      {S.on('task') ? <div style={{position: 'absolute', left: 100, top: 920, display: 'flex', gap: 14, opacity: S.lin('task', 10), color: C.text}}>
        {['empty', 'head', 'tail', 'enqueue'].map(t => <Chip key={t} color={C.teal} size={28} mono>{t}</Chip>)}
        <Chip color={W.proved} size={28}>the rule is kept</Chip><Chip color={W.proved} size={28}>a user sees a sequence</Chip>
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0502 A record with a rule (four gauges)
const QUEUE_TYPE = `module AmortizedQueue
  use int.Int
  use option.Option
  use export list.ListRich

  type queue 'a = { front: list 'a; lenf: int;
                    rear : list 'a; lenr: int; }
  invariant { length front = lenf >= length rear = lenr }`;
export const S0502: React.FC = () => {
  const S = useS();
  const hl = S.on('inv') ? [8] : S.on('rich') ? [4] : S.on('rec') ? [6, 7] : [];
  const links = [0, 1, 2].map(i => S.lin('pair', 10, i * 12));
  return (
    <>
      <H color={C.teal}>A record with a rule</H>
      <CornerKey name="a two-list queue" label="invariant" at="ti" />
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={QUEUE_TYPE} size={26} w={1000} hl={hl} hlColor={S.on('inv') ? W.proved : C.gold} /></div>
      <Txt x={100} y={600} s={28} c={C.dim} at="rec" width={1000}>four fields: the two lists, and their lengths, stored</Txt>
      <Txt x={100} y={650} s={28} c={C.dim} at="rich" width={1000}>ListRich: length, reverse and ++, in one</Txt>
      <Txt x={100} y={710} s={26} mono c={C.text} at="pair" width={1000}>length front = lenf, lenf {'>='} length rear, length rear = lenr</Txt>
      <Txt x={100} y={790} s={30} c={W.proved} at="ti" d={20} width={1000}>a type invariant: every value of the type must have it</Txt>
      <Txt x={100} y={850} s={30} c={C.text} at="when" width={1000}>assumed on entry to every function, required on exit</Txt>
      {S.on('inv') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('inv', 12)}}>
        <div style={{position: 'absolute', left: 1120, top: 320, width: 730, height: 270, borderRadius: 22, background: rgba(C.panel, 0.9), border: `2px solid ${C.line}`}} />
        <Gauges x={1160} y={430} r={62} gap={60} vals={[2, 2, 2, 2]} labels={GAUGE_LABELS} links={links} linkC={[W.proved, W.proved, W.proved]} />
      </div> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0503 Proof that such a queue can exist (the display case)
const QUEUE_BY = `  invariant { length front = lenf >= length rear = lenr }
  by { front = Nil; lenf = 0; rear = Nil; lenr = 0 }`;
export const S0503: React.FC = () => {
  const S = useS();
  const set = S.ease('rec', 22);
  const one = S.lin('one', 10);
  return (
    <>
      <H color={C.teal}>Proof that such a queue can exist</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={QUEUE_BY} size={28} w={1200} hl={S.on('by') ? [2] : []} hlColor={W.proved} /></div>
      <Txt x={100} y={390} s={28} c={C.dim} at="ex">without by: prove some queue exists; with by: check this one</Txt>
      {/* the plinth and its glass case */}
      <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('by', 12, 6)}}>
        <div style={{position: 'absolute', left: 600, top: 470, width: 580, height: 280, boxSizing: 'border-box', borderRadius: '14px 14px 0 0', border: `3px solid ${rgba('#cfe3ff', 0.55)}`,
          background: `linear-gradient(135deg, ${rgba('#cfe3ff', 0.1)}, ${rgba('#cfe3ff', 0.03)} 55%, ${rgba('#cfe3ff', 0.1)})`}} />
        <div style={{position: 'absolute', left: 570, top: 750, width: 640, height: 30, borderRadius: 6, background: '#5a4a32'}} />
        <div style={{position: 'absolute', left: 620, top: 780, width: 540, height: 150, background: 'linear-gradient(180deg, #3e3424, #2a2318)', borderRadius: '0 0 10px 10px'}} />
        <div style={{position: 'absolute', left: 600, top: 484, width: 580, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'center'}}>by</div>
      </div>
      {S.on('rec') ? <div style={{position: 'absolute', left: 640, top: lerp(330, 560, set), width: 500, boxSizing: 'border-box', padding: '16px 22px', borderRadius: 16,
        border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.14), fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, lineHeight: 1.4, opacity: S.lin('rec', 8)}}>
        {'{ front = Nil; lenf = 0;'}<br />{'  rear = Nil; lenr = 0 }'}</div> : null}
      {S.on('one') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: one}}>
        <Gauges x={652} y={830} r={40} gap={60} vals={[0, 0, 0, 0]} labels={['', '', '', '']} links={[0, 1, 2].map(i => S.lin('one', 10, 10 + i * 10))} linkC={[W.proved, W.proved, W.proved]} s={22} />
      </div> : null}
      <Txt x={1240} y={540} s={26} c={C.dim} at="why" width={600}>a type with no values would let you prove anything</Txt>
      {S.on('ex') ? <div style={{position: 'absolute', left: 1240, top: 660, opacity: S.lin('ex', 10), color: C.text}}>
        <GoalChip name="some queue exists" status="proved" from="unknown" at={S.at('one', 40)} size={30} />
      </div> : null}
      <Txt x={1240} y={740} s={28} mono c={W.proved} at="one" d={40}>0 = 0 {'>='} 0 = 0</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0504 A view for specifications only (levels: washed out)
const SEQ_FN = `  function sequence (q: queue 'a) : list 'a =
    q.front ++ reverse q.rear`;
const EMPTY_FN = `  let empty () : queue 'a
    ensures { sequence result = Nil }
  = { front = Nil; lenf = 0; rear = Nil; lenr = 0 }`;
export const S0504: React.FC = () => {
  const S = useS();
  const wash = S.ease('spec', 26);
  const imp = S.lin('impl', 12), toChip = S.lin('impl', 10, 40);
  return (
    <>
      <H color={C.teal}>A view for specifications only</H>
      <Fx x={100} y={250} w={1000} h={120} effects={S.on('spec') ? [levels({outputBlack: 0.32 * wash, outputWhite: 1 - 0.16 * wash, gamma: 1})] : []}>
        <Code code={SEQ_FN} size={26} w={1000} hl={S.on('seq') && !S.on('empty') ? [1, 2] : []} hlColor={LILAC} />
      </Fx>
      <div style={{position: 'absolute', left: 100, top: 400}}><Code code={EMPTY_FN} size={26} w={1000} hl={S.on('ty') ? [1] : S.on('empty') ? [2, 3] : []} hlColor={S.on('ty') ? C.gold : W.proved} /></div>
      <Txt x={1150} y={270} s={28} c={C.dim} at="seq" width={680}>sequence q: front, then rear reversed</Txt>
      <Txt x={1150} y={320} s={30} c={LILAC} at="spec" d={10} width={680}>logic function: specifications only</Txt>
      <Txt x={1150} y={460} s={28} c={C.dim} at="empty" width={680}>empty: its sequence is Nil</Txt>
      {S.on('impl') ? <>
        <div style={{position: 'absolute', left: 130, top: 570, padding: '8px 18px', borderRadius: 12, border: `3px dashed ${C.dim}`, fontFamily: MONO, fontSize: 28, color: C.text, opacity: imp * (1 - toChip)}}>
          ensures {'{'} invariant holds {'}'}<span style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginLeft: 18}}>implicit</span></div>
        <div style={{position: 'absolute', left: 130, top: 570, opacity: toChip, color: C.text}}><GoalChip name="empty: the invariant holds" status="proved" size={28} /></div>
        <Txt x={1150} y={580} s={28} c={C.dim} width={680}>implicit: the result satisfies the invariant, checked here</Txt>
      </> : null}
      <Txt x={100} y={720} s={30} c={C.text} at="ty" width={1100}>the return type <span style={{fontFamily: MONO, color: C.gold}}>: queue 'a</span> ties down the type variable</Txt>
      <Prov x={100} y={780} at="ty" d={10} t="corrected: there is no cast in the code" c={C.gold} />
    </>
  );
};

// ---------------------------------------------------------------- S0505 head needs the invariant (a fuse train)
const HEAD_Q = `  let head (q: queue 'a) : 'a
    requires { sequence q <> Nil }
    ensures  { hd (sequence q) = Some result }
  = let Cons x _ = q.front in x`;
const FUSE = [
  {x: 100, w: 300, t: 'front = Nil'},
  {x: 470, w: 300, t: 'rear = Nil'},
  {x: 840, w: 380, t: 'sequence q = Nil'},
  {x: 1290, w: 530, t: 'requires { sequence q <> Nil }'},
];
export const S0505: React.FC = () => {
  const S = useS();
  const hl = S.on('if') ? [2] : S.on('fit') ? [4] : S.on('head') ? [2, 3, 4] : [];
  const t0 = S.at('if');
  const lit = (k: number) => S.on(t0 + k * 26);
  const spark = clamp01((S.f - t0) / (3 * 26));
  const fy = 690;
  const done = S.on(t0 + 3 * 26 + 10);
  const click = S.ease(t0 + 3 * 26 + 30, 14);
  return (
    <>
      <H color={C.teal}>head needs the invariant</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={HEAD_Q} size={28} w={1060} hl={hl} hlColor={S.on('if') ? C.gold : W.proved} /></div>
      <Txt x={100} y={480} s={28} c={C.dim} at="fit" width={1060}>the pattern Cons x _ only fits a non-empty list: Why3 must prove front ≠ Nil</Txt>
      {/* the socket the pattern cuts, and the plug a non-empty front makes */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('head', 12, 10)}}>
        <path d="M1260,300 L1260,500 L1800,500 L1800,300 L1640,300 L1640,360 L1420,360 L1420,300 Z" fill={rgba(C.teal, 0.08)} stroke={C.teal} strokeWidth={4} strokeDasharray={done ? undefined : '10 8'} />
        <text x={1530} y={450} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={32}>Cons x _</text>
        <g transform={`translate(0, ${lerp(-150, 0, click)})`} opacity={click}>
          <rect x={1426} y={260} width={208} height={96} rx={8} fill={rgba(W.proved, 0.3)} stroke={W.proved} strokeWidth={4} />
          <text x={1530} y={318} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28}>front ≠ Nil</text>
        </g>
      </svg>
      {S.on('if') ? <>
        <Svg>
          <line x1={FUSE[0].x + 40} y1={fy + 40} x2={lerp(FUSE[0].x + 40, FUSE[3].x + 40, spark)} y2={fy + 40} stroke={C.gold} strokeWidth={4} strokeDasharray="4 8" />
          {spark < 1 ? <circle cx={lerp(FUSE[0].x + 40, FUSE[3].x + 40, spark)} cy={fy + 40} r={12 + 4 * Math.sin(S.f / 2)} fill={C.gold} /> : null}
        </Svg>
        {FUSE.map((n, k) => lit(k) ? (
          <div key={k} style={{position: 'absolute', left: n.x, top: fy, width: n.w, height: 80, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${k === 3 ? ROSE : C.gold}`,
            background: `linear-gradient(${rgba(k === 3 ? ROSE : C.gold, 0.18)}, ${rgba(k === 3 ? ROSE : C.gold, 0.18)}), ${C.bg}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, opacity: S.lin(t0 + k * 26, 8)}}>{n.t}</div>
        ) : null)}
        {lit(1) ? <div style={{position: 'absolute', left: FUSE[0].x + FUSE[0].w - 30, top: fy - 64, padding: '4px 14px', borderRadius: 10, border: `3px solid ${W.proved}`, background: rgba(W.proved, 0.2 * (1 + Math.sin((S.f - t0) / 3))),
          fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>invariant: lenf {'>='} lenr</div> : null}
        {done ? <Txt x={FUSE[3].x} y={fy + 100} s={34} w={800} c={ROSE}>✗ impossible</Txt> : null}
      </> : null}
      <Txt x={100} y={880} s={28} c={C.dim} at="if" d={90}>front = Nil ⇒ rear = Nil (invariant) ⇒ sequence q = Nil: impossible</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0506 The smart constructor (the rear line swings over)
const CREATE = `  let create (f: list 'a) (lf: int) (r: list 'a) (lr: int) : queue 'a
    requires { lf = length f /\\ lr = length r }
    ensures  { sequence result = f ++ reverse r }
  = if lf >= lr then
      { front = f; lenf = lf; rear = r; lenr = lr }
    else
      let f = f ++ reverse r in
      { front = f; lenf = lf + lr; rear = Nil; lenr = 0 }`;
export const S0506: React.FC = () => {
  const S = useS();
  const hl = S.on('empty') ? [6, 7, 8] : S.on('ok') ? [4, 5] : S.on('create') ? [1, 2, 3] : [];
  const lx = 1370, lw = 440, fy = 330, ry = 560, step = 100, c0 = 1440;
  const sw = S.ease('empty', 34, 6);
  const ticks0 = [0, 1, 2, 3, 3.18, 3.36, 4, 5];
  const spread = S.ease('amort', 30);
  return (
    <>
      <H color={C.teal}>The smart constructor</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={CREATE} size={24} w={1100} hl={hl} hlColor={S.on('empty') ? C.amber : W.proved} /></div>
      <Txt x={100} y={600} s={28} c={C.dim} at="both" width={1100}>tail and enqueue may break the rule: one helper restores it</Txt>
      <Txt x={100} y={650} s={28} c={C.text} at="create" width={1100}>create: a smart constructor; the lengths are passed in</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('both', 12)}}>
        <LineG x={lx} y={fy} w={lw} name="front" arrow="pop" s={26} />
        <LineG x={lx} y={ry} w={lw} name="rear" arrow="push" s={26} />
      </svg>
      {S.on('both') ? <>
        <PegCard x={c0} y={fy} v={1} w={80} h={100} s={40} />
        {[3, 2].map((v, j) => {
          const tgt = Q506.front.indexOf(v);
          const x = lerp(c0 + j * step, c0 + tgt * step, sw), y = lerp(ry, fy, sw) - Math.sin(Math.PI * sw) * 80;
          return <PegCard key={v} x={x} y={y} v={v} w={80} h={100} s={40} c={C.gold} sx={Math.max(0.05, Math.abs(Math.cos(Math.PI * sw)))} />;
        })}
      </> : null}
      <Txt x={lx} y={ry + 130} s={28} mono c={W.proved} at="empty" d={44}>{`front [${Q506.front.join(', ')}], rear []`}</Txt>
      {S.on('cost') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('cost', 10)}}>
        <Svg>
          <line x1={1260} y1={880} x2={1800} y2={880} stroke={C.dim} strokeWidth={3} />
          {ticks0.map((t, k) => {
            const x = 1290 + lerp(t, k * (5 / 7), spread) * 96;
            return <line key={k} x1={x} y1={830} x2={x} y2={880} stroke={k >= 3 && k <= 5 ? C.amber : C.teal} strokeWidth={8} strokeLinecap="round" />;
          })}
        </Svg>
        <Txt x={1260} y={760} s={26} c={C.dim} width={560}>cost per operation (amber: the rebuild)</Txt>
        <Txt x={1260} y={900} s={26} c={C.dim}>operations →</Txt>
      </div> : null}
      <Txt x={100} y={760} s={30} c={C.amber} at="amort" width={1100}>amortized: an occasional big cost, spread over many cheap operations</Txt>
      <Prov x={1640} y={900} at="cost" />
    </>
  );
};

// ---------------------------------------------------------------- S0507 tail and enqueue, one line each (the funnel)
const TAIL_ENQ = `  let tail (q: queue 'a) : queue 'a
    requires { sequence q <> Nil }
    ensures  { tl (sequence q) = Some (sequence result) }
  = let Cons _ r = q.front in
    create r (q.lenf - 1) q.rear q.lenr

  let enqueue (x: 'a) (q: queue 'a) : queue 'a
    ensures { sequence result = sequence q ++ Cons x Nil }
  = create q.front q.lenf (Cons x q.rear) (q.lenr + 1)`;
const ARGS_T = ['r', 'q.lenf - 1', 'q.rear', 'q.lenr'];
const ARGS_E = ['q.front', 'q.lenf', 'Cons x q.rear', 'q.lenr + 1'];
const Pour: React.FC<{args: string[]; at: string; x: number; c: string}> = ({args, at, x, c}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return <>{args.map((a, k) => {
    const p = S.ease(at, 22, 16 + k * 8);
    const sx = x, sy = 330 + k * 50;
    return <div key={k} style={{position: 'absolute', left: lerp(sx, 1440, p), top: lerp(sy, 470, p), opacity: S.lin(at, 8, k * 4) * (1 - clamp01((p - 0.8) * 5)), transform: `scale(${1 - 0.4 * p})`, color: C.text}}>
      <Chip color={c} size={24} mono>{a}</Chip></div>;
  })}</>;
};
export const S0507: React.FC = () => {
  const S = useS();
  const hl = S.on('prom') ? [3, 8] : S.on('enq') ? [7, 8, 9] : S.on('tail') ? [1, 2, 3, 4, 5] : [];
  const outT = S.ease('tail', 20, 60), outE = S.ease('enq', 20, 60);
  return (
    <>
      <H color={C.teal}>tail and enqueue, one line each</H>
      <div style={{position: 'absolute', left: 100, top: 250}}><Code code={TAIL_ENQ} size={25} w={1020} hl={hl} hlColor={W.proved} /></div>
      <Txt x={100} y={630} s={28} c={C.text} at="prom">tail: drops the first element of the sequence</Txt>
      <Txt x={100} y={680} s={28} c={C.text} at="prom" d={10}>enqueue: appends x at the end</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('with', 12)}}>
        <path d="M1320,460 L1680,460 L1530,610 L1530,660 L1470,660 L1470,610 Z" fill={rgba(C.teal, 0.14)} stroke={C.teal} strokeWidth={4} />
        <text x={1500} y={530} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={32}>create</text>
      </svg>
      <Txt x={1160} y={268} s={30} mono w={700} c={C.text} at="tail">tail</Txt>
      <Txt x={1620} y={268} s={30} mono w={700} c={C.text} at="enq">enqueue</Txt>
      <Pour args={ARGS_T} at="tail" x={1160} c={C.teal} />
      <Pour args={ARGS_E} at="enq" x={1600} c={C.gold} />
      {S.on('tail', 60) ? <div style={{position: 'absolute', left: lerp(1430, 1220, outT), top: lerp(650, 740, outT), opacity: outT, color: C.text}}><GoalChip name="queue" status="proved" size={26} /></div> : null}
      {S.on('enq', 60) ? <div style={{position: 'absolute', left: lerp(1430, 1560, outE), top: lerp(650, 740, outE), opacity: outE, color: C.text}}><GoalChip name="queue" status="proved" size={26} /></div> : null}
      <Txt x={1220} y={820} s={26} c={C.dim} at="tail" d={70}>a well-formed queue, each time</Txt>
    </>
  );
};

// ---------------------------------------------------------------- S0508 Pause: one enqueue
export const S0508: React.FC = () => {
  const S = useS();
  const lx = 300, lw = 560, fy = 420, ry = 640, step = 110, c0 = 390;
  const pushed = S.on('makes');
  const push = S.ease('makes', 16);
  const rb = (k: number) => S.on('rebuild', k * 18);
  const rearFade = 1 - S.lin('rebuild', 10);
  const broken = pushed && !S.on('rebuild', 40);
  const vals = S.on('rebuild', 40) ? [3, 3, 0, 0] : pushed ? [1, 1, lerp(1, 2, push), lerp(1, 2, push)] : [1, 1, 1, 1];
  return (
    <Freeze>
      <H color={C.amber}>Pause: one enqueue</H>
      <Txt x={100} y={240} s={36} w={700} width={1700}>Front is [1], rear is [2]. Enqueue 3. What are the two lists afterwards?</Txt>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <LineG x={lx} y={fy} w={lw} name="front" arrow="pop" s={26} />
        <LineG x={lx} y={ry} w={lw} name="rear" arrow="push" s={26} />
      </svg>
      <PegCard x={c0} y={fy} v={Q508.front[0]} w={86} h={106} s={42} />
      {/* the rear: 3 pegs on ahead of 2 */}
      {pushed ? <PegCard x={c0} y={ry} v={3} w={86} h={106} s={42} c={C.gold} o={Math.min(push, rearFade)} /> : null}
      <PegCard x={c0 + step * push} y={ry} v={Q508.rear[0]} w={86} h={106} s={42} c={C.gold} o={rearFade} />
      {[2, 3].map((v, k) => rb(k + 1) ? <PegCard key={v} x={c0 + (k + 1) * step} y={fy} v={v} w={86} h={106} s={42} c={C.gold} o={S.lin('rebuild', 10, (k + 1) * 18)} /> : null)}
      <div style={{position: 'absolute', left: 100, top: 830}}><Code code="  = create q.front q.lenf (Cons x q.rear) (q.lenr + 1)" size={26} w={1000} /></div>
      <Ring x={1500} y={540} />
      {S.on('push') ? <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('push', 10)}}>
        <Gauges x={1160} y={400} r={52} gap={56} vals={vals} labels={GAUGE_LABELS} links={[1, 1, 1]} s={24}
          linkC={broken ? [W.proved, ROSE, W.proved] : [W.proved, W.proved, W.proved]} syms={['=', broken ? '<' : '>=', '=']} />
      </div> : null}
      <Txt x={1160} y={300} s={30} mono w={700} c={ROSE} at="makes" d={10} out="rebuild">1 {'<'} 2: the rule breaks</Txt>
      <Txt x={1160} y={300} s={30} mono w={700} c={W.proved} at="rebuild" d={40}>{'3 >= 0'}</Txt>
      <Txt x={1160} y={590} s={30} mono c={C.text} at="rebuild" d={50}>{`front [${Q508b.front.join(', ')}], rear []`}</Txt>
      <Txt x={1160} y={640} s={30} mono c={C.dim} at="rebuild" d={60}>{`sequence [${sequence(Q508b).join(', ')}]`}</Txt>
      {S.on('proved') ? <div style={{position: 'absolute', left: 1160, top: 710, display: 'flex', gap: 14, opacity: S.lin('proved', 10), color: C.text}}>
        <GoalChip name="the invariant" status="proved" size={26} /><GoalChip name="the sequence" status="proved" size={26} />
      </div> : null}
      {S.on('notpart') ? <div style={{position: 'absolute', left: 1160, top: 790, display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('notpart', 10), color: C.text}}>
        <svg width={56} height={64}><circle cx={28} cy={36} r={24} fill="none" stroke={C.dim} strokeWidth={4} /><rect x={22} y={2} width={12} height={8} fill={C.dim} /><line x1={28} y1={36} x2={28} y2={20} stroke={C.dim} strokeWidth={4} /></svg>
        <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>running time: not proved</span>
      </div> : null}
    </Freeze>
  );
};
