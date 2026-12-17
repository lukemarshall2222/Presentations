// Chapters 5 to 7: cleaning the context; what the drivers do for you; close.
import React from 'react';
import {burlap} from '@remotion/effects/burlap';
import {C, FONT, MONO, In, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, Code, W, GoalChip, TaskCard, Swatch, PaintFan, FAM, FAMS, CMD, Lb, Note, Term, Cmd, Ex, Slot, pw, cw, lerp, clamp01} from './_shared';
import {OPEN_CARD, FAN_OPEN} from './a';

const SLATE = FAM.clean.c, SAND = FAM.drv.c;

// ================================================================ S0501 Keep only what matters: paperweights on a swept desk
const DK = {x: 160, y: 330, w: 1600, s: 25, lh: 42};
const PREDS = ['p', 'q', 'r'];
export const S0501: React.FC = () => {
  const S = useS();
  const land = S.sp('keep', 0, {damping: 11}), land2 = S.sp('keep', 8, {damping: 11});
  const arm = S.on('keep', 24) ? interpolate(S.f, [S.at('keep', 24), S.at('keep', 80)], [60, 1900], CL) : -1;
  const keepers = [23, 25];
  const pos = (k: number) => [DK.x + 40 + Math.floor((k - 1) / 10) * 530, DK.y + 24 + ((k - 1) % 10) * DK.lh];
  return (
    <>
      <H color={SLATE}>Keep only what matters</H>
      <Cmd x={100} y={240} at="desk" d={30} text="clear_but h23,h25" s={34} />
      <div style={{position: 'absolute', left: DK.x, top: DK.y, width: DK.w, height: 10 * DK.lh + 110, boxSizing: 'border-box', borderRadius: 16, background: 'linear-gradient(180deg, #1d2642, #151c34)', border: `2px solid ${rgba(C.slate, 0.45)}`, opacity: S.lin('desk', 12), color: C.text}} />
      {Array.from({length: 30}, (_, i) => i + 1).map(k => {
        const [x, y] = pos(k), keep = keepers.includes(k);
        const t = keep || arm < 0 ? 0 : clamp01((arm - x - 60) / 260);
        if (t >= 1) return null;
        return <div key={k} style={{position: 'absolute', left: x + t * 240, top: y + t * t * 520, opacity: S.lin('desk', 10, Math.floor(k / 2)) * (1 - t), transform: `rotate(${t * 14}deg)`, fontFamily: MONO, fontSize: DK.s, lineHeight: `${DK.lh}px`, whiteSpace: 'pre', color: C.text}}>{pw(`axiom h${k} : ${PREDS[k % 3]} ${k}`)}</div>;
      })}
      <div style={{position: 'absolute', left: DK.x + 24, top: DK.y + 10 * DK.lh + 34, width: DK.w - 48, height: 2, background: rgba(C.slate, 0.55), opacity: S.lin('desk', 12)}} />
      <Lb at="desk" x={DK.x + 40} y={DK.y + 10 * DK.lh + 50} s={DK.s} mono wt={500}>{pw('goal G : q 25')}</Lb>
      <Svg>
        {keepers.map((k, i) => {
          const [x, y] = pos(k), t = i ? land2 : land;
          if (!S.on('keep', i * 8)) return null;
          const cy = y + DK.lh / 2 - (1 - t) * 260;
          return <g key={k} transform={`translate(${x + 330},${cy})`}><path d="M-34,16 A34,34 0 0 1 34,16 Z" fill="#d1a54a" stroke="#6d4f1c" strokeWidth={4} /><rect x={-38} y={14} width={76} height={9} rx={4} fill="#8f6a2a" /><circle cx={0} cy={-22} r={9} fill="#f1d590" stroke="#6d4f1c" strokeWidth={3} /></g>;
        })}
        {arm > 60 && arm < 1900 ? <g><rect x={arm - 12} y={DK.y - 20} width={24} height={10 * DK.lh + 60} rx={10} fill="#c5ccdb" stroke="#5a6277" strokeWidth={4} /><rect x={arm + 12} y={DK.y - 20} width={16} height={10 * DK.lh + 60} fill="#6b7591" /></g> : null}
      </Svg>
      <Swatch fam="clean" style={{position: 'absolute', left: DK.x + DK.w - 20, top: DK.y - 18}} />
      <Illus x={1530} y={272} at="desk" />
      {/* remove: the source's tiny example */}
      <Cmd x={620} y={894} at="remove" text="remove h" s={34} />
      <In at="remove" x={DK.x} y={890} w={420}>
        <TaskCard s={26} w={420} fam="clean" hyps={[{t: 'axiom h : true', o: 1 - S.ease('remove', 16, 34), dy: -60 * S.ease('remove', 16, 34), dx: 40 * S.ease('remove', 16, 34)}]} goal={['goal G : true']} />
      </In>
      <Ex x={900} y={904} at="remove" d={6} />
    </>
  );
};

// ================================================================ S0502 remove_unused: burlap sacks for the unused (burlap)
const TAGS = [
  {k: 'g', t: 'function g', x: 100, y: 440, w: 260},
  {k: 'q', t: 'predicate q', x: 400, y: 440, w: 280},
  {k: 'b', t: 'axiom b : q (g 0)', x: 720, y: 440, w: 400},
  {k: 'h', t: 'function h', x: 100, y: 550, w: 260},
  {k: 'c', t: 'constant c', x: 400, y: 550, w: 280},
  {k: 'f', t: 'function f', x: 100, y: 660, w: 260},
  {k: 'a', t: 'axiom a : forall x:int. f x = x + 1', x: 430, y: 660, w: 690},
];
const SACK = [{x: 1370, y: 620}, {x: 1660, y: 620}];
const Sack: React.FC<{cx: number; tie: number}> = ({cx, tie}) => (
  <g transform={`translate(${cx},0)`}>
    <path d={`M${-lerp(96, 34, tie)},60 Q-150,160 -124,290 Q0,330 124,290 Q150,160 ${lerp(96, 34, tie)},60 Z`} fill="#b08a55" stroke="#5f4521" strokeWidth={6} />
    <path d={`M${-lerp(96, 34, tie)},60 Q0,${lerp(84, 50, tie)} ${lerp(96, 34, tie)},60 L${lerp(104, 58, tie)},${lerp(40, 10, tie)} Q0,${lerp(58, 24, tie)} ${-lerp(104, 58, tie)},${lerp(40, 10, tie)} Z`} fill="#c9a268" stroke="#5f4521" strokeWidth={5} />
    {tie > 0.5 ? <rect x={-42} y={52} width={84} height={14} rx={7} fill="#f1e6c8" stroke="#5f4521" strokeWidth={3} /> : null}
  </g>
);
export const S0502: React.FC = () => {
  const S = useS();
  const un = S.ease('unused', 26, 8), both = S.ease('both', 26), out = S.ease('stays', 26, 8);
  const cBack = S.ease('const', 24), pin = S.ease('const', 10, 22), pop = S.ease('mark', 12, 46), cGo = S.ease('mark', 24, 56);
  const twine = S.ease('dep', 22, 8) ;
  const inSack: Record<string, [number, number]> = {h: [un, 0], c: [clamp01(un - cBack + cGo), 0], f: [both - out, 1], a: [both - out, 1]};
  const needF = S.on('stays');
  const used = (k: string) => ['g', 'q', 'b'].includes(k) || (needF && (k === 'f' || k === 'a'));
  return (
    <>
      <H color={SLATE}>Removing what's unused</H>
      <Cmd x={100} y={240} at="table" out="const" text="remove_unused" s={34} />
      <Cmd x={100} y={240} at="const" d={4} text="remove_unused_keep_constant" s={34} />
      <In at="table" x={100} y={330} w={640}><TaskCard s={30} w={640} fam="clean" hyps={[]} goal={[{t: needF ? 'goal G : g 0 = f 0' : 'goal G : g 0 = 1', hl: needF && !S.on('stays', 40) ? C.gold : undefined}]} /></In>
      <Svg>
        <g opacity={S.lin('table', 12)}><rect x={70} y={418} width={1080} height={340} rx={18} fill="#2a2032" stroke="#5b4a5f" strokeWidth={4} /></g>
        {/* twine tying axiom a to function f */}
        {twine > 0 && both - out < 0.05 ? <path d={`M360,690 q35,-34 70,0 q-35,34 -70,0`} fill="none" stroke="#e8d5a5" strokeWidth={6} strokeDasharray={`${200 * twine} 400`} /> : null}
      </Svg>
      <Fx x={1200} y={540} w={640} h={360} effects={[burlap({amount: 0.8, size: 7, roughness: 0.6, seed: 4, color: '#3a2610'})]}>
        <svg width={640} height={360} style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('table', 12, 6)}}>
          <Sack cx={170} tie={un > 0.95 ? S.ease('unused', 12, 34) * (S.on('const') && !S.on('mark', 84) ? 0 : 1) : 0} />
          <Sack cx={460} tie={both >= 1 && !S.on('stays') ? S.ease('both', 10, 26) : 0} />
        </svg>
      </Fx>
      {TAGS.map((g, i) => {
        const [t, si] = inSack[g.k] ?? [0, 0];
        if (t >= 0.99) return null;
        const sx = SACK[si].x - g.w / 2, sy = SACK[si].y - 10;
        const k = t > 0.7 ? 1 - (t - 0.7) * 2.6 : 1;
        return (
          <div key={g.k} style={{position: 'absolute', left: lerp(g.x, sx, t), top: lerp(g.y, sy, t) - Math.sin(Math.PI * t) * 130, width: g.w, height: 64, boxSizing: 'border-box', borderRadius: 10, background: '#f1ead8', border: `4px solid ${used(g.k) ? W.proved : '#a89b7c'}`,
            transform: `scale(${k})`, opacity: S.lin('table', 10, i * 3) * clamp01(k * 1.6), fontFamily: MONO, fontSize: 28, fontWeight: 600, lineHeight: '54px', textAlign: 'center', whiteSpace: 'pre', color: '#1b1a17'}}>{g.t}</div>
        );
      })}
      <Lb at="table" d={14} x={780} y={352} s={26} c={W.proved}>green edge: needed</Lb>
      {/* the slate pin that keeps constant c on the table */}
      {pin > 0 && pop < 1 ? <Svg><g transform={`translate(540,${556 - (1 - pin) * 90 - pop * 120})`} opacity={1 - pop}><circle r={17} fill={SLATE} stroke="#4a5472" strokeWidth={4} /><line x1={0} y1={17} x2={0} y2={34} stroke="#4a5472" strokeWidth={5} /></g></Svg> : null}
      <In at="dep" x={100} y={784} w={940}><Code size={28} w={940} code={'meta "remove_unused:dependency" axiom a, function f'} /></In>
      <In at="mark" x={100} y={874} w={940}><Code size={28} w={940} code={'meta "remove_unused:remove_constant" constant c'} /></In>
      <Lb at="dep" d={16} out="mark" x={100} y={872} s={28} c={C.dim} wt={500}>a only defines f, so it doesn't count as a use; one meta per such axiom</Lb>
      <Lb at="both" d={22} out="stays" x={1260} y={460} w={540} center s={30} c={C.text}>nothing else needs f: both go</Lb>
      <Lb at="stays" d={16} out="const" x={1260} y={460} w={540} center s={30} c={C.gold}>the goal needs f: both stay</Lb>
      <Lb at="const" d={16} x={1260} y={460} w={540} center s={30} c={SLATE}>constants stay, unless marked</Lb>
      <Illus x={1560} y={940} at="table" />
    </>
  );
};

// ================================================================ S0503 Tidying formulas: a sanding block on a rough plank
const PS = 42, CW = cw(PS);
const Plank: React.FC<{y: number; w: number; smooth: number; children: React.ReactNode}> = ({y, w, smooth, children}) => (
  <div style={{position: 'absolute', left: 100, top: y, width: w, height: 120, color: '#22140a'}}>
    <svg width={w} height={120} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={2} y={4} width={w - 4} height={112} rx={10} fill="#c99a5f" stroke="#6b4a26" strokeWidth={4} />
      {[26, 50, 78, 98].map((yy, i) => <path key={yy} d={`M10,${yy} Q${w * 0.3},${yy + (i % 2 ? 9 : -9)} ${w * 0.6},${yy} T${w - 10},${yy}`} fill="none" stroke="#a87a43" strokeWidth={4} opacity={0.75 - 0.45 * smooth} />)}
    </svg>
    <div style={{position: 'absolute', left: 30, top: 28, height: 62, fontFamily: MONO, fontSize: PS, fontWeight: 700, lineHeight: '62px', whiteSpace: 'pre', color: '#22140a'}}>{children}</div>
  </div>
);
const Block: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={150} height={110} style={{position: 'absolute', left: x - 75, top: y - 40}}>
    <rect x={10} y={10} width={130} height={62} rx={14} fill="#4f6fb0" stroke="#22345f" strokeWidth={5} /><rect x={6} y={72} width={138} height={24} rx={4} fill="#b0563a" stroke="#5b2a12" strokeWidth={4} />
  </svg>
);
/** A stretch of the plank: `a` sands to `b` (t), then `b` can vanish (g). */
const Seg: React.FC<{a: string; b: string; t: number; g?: number; knot?: boolean}> = ({a, b, t, g = 0, knot = true}) => {
  const w = lerp(a.length, b.length, t) * (1 - g) * CW;
  return (
    <span style={{position: 'relative', display: 'inline-block', width: w, height: 62, verticalAlign: 'top', overflow: 'visible'}}>
      {knot && t < 1 ? <span style={{position: 'absolute', left: -5, right: -5, top: 2, bottom: 2, borderRadius: 14, background: rgba('#8a5d2e', 0.45 * (1 - t)), boxShadow: `0 ${5 * (1 - t)}px 8px rgba(0,0,0,${0.45 * (1 - t)})`}} /> : null}
      <span style={{position: 'absolute', left: 0, opacity: (1 - clamp01(t * 2)) * (1 - clamp01(g * 2)), color: '#22140a'}}>{a}</span>
      <span style={{position: 'absolute', left: 0, opacity: clamp01(t * 2 - 1) * (1 - clamp01(g * 2)), color: '#22140a'}}>{b}</span>
    </span>
  );
};
export const S0503: React.FC = () => {
  const S = useS();
  const px = S.on('sand') ? interpolate(S.f, [S.at('sand'), S.at('sand', 48)], [60, 1150], CL) : -1;
  const pass = (c0: number, c1: number) => clamp01((px - 130 - c0 * CW) / ((c1 - c0) * CW));
  const g = S.ease('sand', 22, 58);
  const qx = S.on('tq') ? interpolate(S.f, [S.at('tq', 14), S.at('tq', 56)], [60, 830], CL) : -1;
  const qt = clamp01((qx - 400) / 300);
  const dropT = S.ease('drop', 14, 24), leave = S.ease('drop', 20, 56);
  const gloss = (at: string, y: number, name: string, t: string) => (
    <In at={at} x={100} y={y} from="left">
      <div style={{display: 'flex', alignItems: 'center', gap: 26, color: C.text, whiteSpace: 'nowrap'}}>
        <span style={{fontFamily: MONO, fontSize: 31, fontWeight: 700, color: CMD, border: `2px solid ${rgba(CMD, 0.55)}`, background: rgba(CMD, 0.1), borderRadius: 999, padding: '8px 24px'}}>{name}</span>
        <span style={{fontFamily: FONT, fontSize: 31, fontWeight: 600, color: C.text}}>{t}</span>
      </div>
    </In>
  );
  return (
    <>
      <H color={SLATE}>Tidying formulas</H>
      <Cmd x={100} y={234} at="plank" d={40} text="simplify_formula" s={31} />
      <div style={{opacity: S.lin('plank', 12), color: C.text}}>
        <Plank y={306} w={970} smooth={g}>
          <Seg a="(t = t)" b="true" t={pass(0, 7)} g={g} /><Seg a=" /\ " b=" /\ " t={0} g={g} knot={false} />
          <Seg a="(f /\ f)" b="f" t={pass(11, 19)} /><Seg a=" /\ " b=" /\ " t={0} g={g} knot={false} />
          <Seg a="(g \/ true)" b="true" t={pass(23, 34)} g={g} />
        </Plank>
      </div>
      {px > 0 && px < 1150 ? <Block x={px} y={310} /> : null}
      <Illus x={1200 - 290 + 180} y={244} at="plank" />
      {/* the task version: a goal that has become true leaves */}
      <Cmd x={1120} y={306} at="drop" d={-16} text="simplify_formula_and_task" s={31} />
      {S.on('drop') && leave < 1 ? (
        <div style={{position: 'absolute', left: 1120 + leave * 500, top: 384, opacity: S.lin('drop', 10) * (1 - leave), color: C.text}}>
          {dropT < 0.5 ? <TaskCard s={30} w={420} fam="clean" hyps={[]} goal={['goal G : true']} /> : <GoalChip name="G" status="proved" size={38} />}
        </div>
      ) : null}
      <Lb at="drop" d={66} x={1120} y={396} s={30} c={W.proved}>a goal that became true is gone</Lb>
      <Cmd x={100} y={470} at="tq" text="simplify_trivial_quantification" s={31} cps={0.8} />
      <div style={{opacity: S.lin('tq', 12), color: C.text}}>
        {S.on('tq') ? <Plank y={542} w={700} smooth={qt}><Seg a="forall x, x = t -> P(x)" b="P(t)" t={qt} knot={false} /></Plank> : null}
      </div>
      {qx > 60 && qx < 830 ? <Block x={qx} y={546} /> : null}
      <Lb at="tq" d={30} x={860} y={556} w={960} s={28} c={C.dim} wt={500}>also wherever x = t sits in a negative position</Lb>
      <Lb at="tq" d={40} x={860} y={604} w={1000} s={27} c={C.dim} wt={500}><span style={{fontFamily: MONO, color: CMD, fontWeight: 700}}>simplify_trivial_quantification_in_goal</span>: the goal only</Lb>
      {gloss('rd', 726, 'simplify_recursive_definition', 'untangle false mutual recursion')}
      {gloss('arr', 826, 'simplify_array', 'array reads via a map lemma')}
      <Lb at="arr" d={10} x={1060} y={838} s={28} c={C.dim} wt={500}>(<span style={{fontFamily: MONO}}>Select_eq</span> of <span style={{fontFamily: MONO}}>map.Map</span>)</Lb>
      <Illus x={1660} y={960} at="tq" d={60} t="checked" />
    </>
  );
};

// ================================================================ S0601 Conversions at the border: a bureau de change
type Ex1 = {k: string; from: string; to: string; names: string[]; sub?: string};
const XCH: Ex1[] = [
  {k: 'alg', from: 'type list = …', to: 'first-order definitions', names: ['eliminate_algebraic']},
  {k: 'def', from: 'function f = …', to: 'axiom f_def', names: ['eliminate_definition', 'eliminate_recursion']},
  {k: 'if', from: 'if … let …', to: 'plain connectives', names: ['eliminate_if', 'eliminate_let']},
  {k: 'ind', from: 'inductive even …', to: 'axioms', names: ['eliminate_inductive'], sub: 'definitions, construction, inversion'},
  {k: 'bi', from: 'the definition of +', to: 'dropped: + is built in', names: ['eliminate_builtin']},
  {k: 'enc', from: "list 'a", to: 'list_int · list_real', names: ['encoding_smt', 'encoding_tptp']},
];
const BX = {l: 100, lw: 430, c: 620, cw: 680, r: 1390, rw: 430, y: 330, dy: 92, h: 70};
export const S0601: React.FC = () => {
  const S = useS();
  const tptp = S.on('enc', 80);
  const note = (t: string, x: number, y: number, w: number, foreign: boolean, o = 1) => (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: BX.h, boxSizing: 'border-box', borderRadius: 10, background: foreign ? '#e6d3a4' : '#cfe0f4', border: `4px double ${foreign ? '#7a5f22' : '#33508f'}`, opacity: o, textAlign: 'center', lineHeight: `${BX.h - 10}px`, fontFamily: foreign && !/axiom f|list_/.test(t) ? FONT : MONO, fontSize: 27, fontWeight: 700, color: '#1b1a17', whiteSpace: 'nowrap'}}>{t}</div>
  );
  return (
    <>
      <H color={SAND}>Conversions at the border</H>
      <Term at="counter" d={40} x={950} y={144} word="driver" c={SAND}>the file that says how to talk to one prover</Term>
      {/* the counter */}
      <In at="counter" x={BX.c} y={236} w={BX.cw} h={660} from="fade">
        <div style={{width: BX.cw, height: 660, boxSizing: 'border-box', borderRadius: 22, background: '#1a2140', border: `5px solid ${SAND}`, color: C.text}} />
        <div style={{position: 'absolute', left: 24, right: 24, top: 18, height: 62, borderRadius: 10, background: '#06090f', color: '#ffd98a', fontFamily: FONT, fontSize: 26, fontWeight: 700, textAlign: 'center', lineHeight: '62px', whiteSpace: 'nowrap'}}>first-order logic · no if, no let, no data types</div>
      </In>
      <Lb at="counter" x={BX.l} y={268} w={BX.lw} center s={30} c={C.dim}>the WhyML task</Lb>
      <Lb at="counter" x={BX.r} y={268} w={BX.rw} center s={30} c={SAND}>the prover's task</Lb>
      {XCH.map((e, i) => {
        const y = BX.y + i * BX.dy + 4, t = S.ease(e.k, 34);
        const o = S.lin('counter', 10, 10 + i * 4);
        const x = lerp(BX.l, BX.r, t), foreign = t > 0.5, flip = Math.abs(Math.cos(Math.PI * t));
        return (
          <React.Fragment key={e.k}>
            <div style={{position: 'absolute', left: BX.l, top: y, width: BX.lw, height: BX.h, boxSizing: 'border-box', borderRadius: 10, border: `2px dashed ${C.line}`, opacity: o * t}} />
            <div style={{position: 'absolute', left: BX.c + 24, top: y, width: BX.cw - 48, height: BX.h, borderRadius: 10, background: rgba('#06090f', 0.55), opacity: S.lin('counter', 10, 10)}} />
            <div style={{position: 'absolute', left: BX.c + 24, top: y, width: BX.cw - 48, height: BX.h, opacity: S.lin(e.k, 10, 20), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color: C.text, fontFamily: MONO, fontSize: 24, fontWeight: 700, whiteSpace: 'nowrap'}}>
              {e.names.map((n, j) => <React.Fragment key={n}>{j ? <span style={{color: C.dim, fontFamily: FONT}}>·</span> : null}<span style={{color: CMD, opacity: e.k === 'enc' && j !== (tptp ? 1 : 0) ? 0.5 : 1}}>{n}</span></React.Fragment>)}
              {e.sub ? <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 500, color: C.dim, whiteSpace: 'normal', lineHeight: 1.1, width: 280}}>{e.sub}</span> : null}
            </div>
            <div style={{position: 'absolute', left: 0, top: 0, opacity: o, color: C.text, transform: `translateX(${x}px) scaleX(${t > 0 && t < 1 ? Math.max(0.15, flip) : 1})`, transformOrigin: `${BX.lw / 2}px 0`}}>
              {note(foreign ? (e.k === 'enc' && tptp ? 'no types at all' : e.to) : e.from, 0, y, BX.lw, foreign)}
            </div>
          </React.Fragment>
        );
      })}
      {/* the finished card wears the drivers' swatch */}
      {S.on('enc', 40) ? <div style={{position: 'absolute', left: BX.r + BX.rw - 16, top: BX.y - 34, width: 34, height: 46, borderRadius: 5, background: SAND, border: '2px solid #f4efe4', transform: 'rotate(8deg)', opacity: S.lin('enc', 12, 40)}} /> : null}
      <In at="enc" d={50} x={100} y={912} w={1720} from="fade">
        <div style={{fontFamily: MONO, fontSize: 24, lineHeight: 1.42, color: C.dim, whiteSpace: 'nowrap'}}>
          <div style={{color: C.dim}}>eliminate_definition_func / _pred · eliminate_if_term / _fmla · eliminate_let_term / _fmla</div>
          <div style={{color: C.dim}}>eliminate_mutual_recursion · eliminate_literal <span style={{fontFamily: FONT, fontSize: 25}}>(range and float literals → constants with axioms)</span></div>
        </div>
      </In>
      <Illus x={1625} y={984} at="counter" />
    </>
  );
};

// ================================================================ S0701 Close: the fan again
const RULES: [string, string][] = [['equations', 'rewrite, replace, subst'], ['definitions', 'unfold, inline'], ['compute', 'evaluate, rules, limit'], ['induction', 'n, structures, predicates'], ['cleaning', 'clear, remove, simplify'], ['drivers', 'eliminate, encode']];
export const S0701: React.FC = () => {
  const S = useS();
  const open = S.ease(0, 24), flat = S.ease('proved', 26, -14);
  const FLAT = [-92, -88, -84, 84, 88, 92];
  return (
    <>
      <H color={C.gold}>Change the shape, not the truth</H>
      {/* the opening task card, waiting behind the fan */}
      <div style={{position: 'absolute', left: 340, top: 440, width: 560, opacity: flat, color: C.text}}>
        <TaskCard s={34} w={560} hyps={OPEN_CARD.hyps} goal={OPEN_CARD.goal} />
        <div style={{marginTop: 18, display: 'flex', justifyContent: 'center'}}><GoalChip name="G" status="proved" from="unknown" at={S.at('proved', 8)} size={38} /></div>
      </div>
      <PaintFan px={620} py={880} ang={FAN_OPEN.map((a, i) => lerp(a * open, FLAT[i], flat))} len={380} lift={FAMS.map((_, i) => 30 * S.ease(`c${i + 1}`, 12) * (1 - S.ease(`c${i + 1}`, 18, 30)))} />
      {RULES.map(([n, r], i) => (
        <In key={n} at={`c${i + 1}`} x={1140} y={270 + i * 108} w={700} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 24, color: C.text}}>
            <div style={{width: 22, height: 78, borderRadius: 6, background: FAM[FAMS[i]].c}} />
            <div>
              <div style={{fontFamily: FONT, fontSize: 36, fontWeight: 800, color: FAM[FAMS[i]].c}}>{n}</div>
              <div style={{fontFamily: FONT, fontSize: 31, fontWeight: 500, color: C.text}}>{r}</div>
            </div>
          </div>
        </In>
      ))}
    </>
  );
};
