// Part 1 scenes, chapters 2 and 3 (first half): S0201, S0202, S0301, S0302.
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow, Chip, interpolate} from '../kit';
import {GoalView} from '../GoalView';
import {CodePanel, CodeLine, paintLean, paintRust} from '../lean';
import {P, monoStack} from '../palette';
import {Fx, Illus, Lab, L, lerp, clamp01, charW} from '../motifs';

// ================================================================ S0201 Sketch it in words
const SKETCH = [
  {t: '-- 1. the loop keeps i ≤ len', k: 'steps'},
  {t: '-- 2. cells before i unchanged', k: 'inv'},
  {t: '-- 3. measure len - i falls', k: 'why'},
];
const BODY_TOP = ['let a ← f x', 'let b ← g a'];
const IF_BLOCK = ['let c ← if b < 4#u32', '  then h b', '  else ok 0#u32'];
const BODY_BOT = ['let d ← k c', 'ok (a, d)'];
export const S0201: React.FC = () => {
  const S = useS();
  const s = 30, lh = s * 1.42, cw = charW(s);
  const BX = 760, BY = 300, BW = 620;
  const cut = S.ease('cut', 30);
  const lift = S.ease('ifblock', 40);
  const tilt = Math.sin(Math.PI * lift);                // cornerPin peaks mid-flight
  const land = S.ease('joined', 20);
  const blockY = BY + 60 + 2 * lh;
  const HX = 1440, HY = 560;
  const bx = lerp(BX + 30, HX + 24, lift), by = lerp(blockY, HY + 64, lift);
  const gap = lift;                                       // the body closes up around the gap
  const line = (t: string, y: number, o = 1) => <div style={{position: 'absolute', left: BX + 30, top: y, fontFamily: monoStack(MONO), fontSize: s, whiteSpace: 'pre', opacity: o}}>{paintLean(t)}</div>;
  const blockW = 14 * cw * 1.65, blockH = 3 * lh + 16;
  const block = (
    <div style={{position: 'relative', width: blockW, height: blockH, boxSizing: 'border-box', borderRadius: 10, background: rgba(C.panel2, 0.95), border: `2px ${cut > 0 && lift < 0.05 ? 'dashed' : 'solid'} ${rgba(C.gold, 0.4 + 0.6 * cut)}`, padding: '6px 10px'}}>
      {IF_BLOCK.map((t, i) => <div key={i} style={{fontFamily: monoStack(MONO), fontSize: s * 0.9, lineHeight: `${lh}px`, whiteSpace: 'pre'}}>{paintLean(t)}</div>)}
    </div>
  );
  return (
    <>
      <H at={0} color={C.gold}>Sketch it in words</H>
      {/* the proof sketch */}
      <In at="sketch" x={100} y={300}>
        <div style={{width: 560, minHeight: 230, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.dim, 0.35)}`, padding: '20px 26px'}}>
          <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim, marginBottom: 10}}>before any tactic</div>
          {SKETCH.map((l, i) => S.on(l.k) ? <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 26, lineHeight: 1.6, color: P.comment, opacity: S.lin(l.k, 12), whiteSpace: 'pre'}}>{l.t.slice(0, Math.round(l.t.length * S.lin(l.k, 22)))}</div> : null)}
        </div>
      </In>
      {S.on('sketch') ? <Illus x={100} y={560} o={S.lin('sketch', 10)} /> : null}
      {/* a long body with an if block in the middle */}
      <In at="cut" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: BX, top: BY, width: BW, height: 60 + (7 - 2 * gap) * lh + 16 * (1 - gap) + 24, boxSizing: 'border-box', borderRadius: 16, background: P.panel, border: `2px solid ${rgba(C.slate, 0.4)}`}} />
        <Lab x={BX + 24} y={BY + 14} s={22}>a long body</Lab>
        {BODY_TOP.map((t, i) => <React.Fragment key={i}>{line(t, BY + 60 + i * lh)}</React.Fragment>)}
        {land > 0 ? line('let c ← helper b', blockY, land) : null}
        {BODY_BOT.map((t, i) => <React.Fragment key={i}>{line(t, blockY + (3 - 2 * gap) * lh + 16 * (1 - gap) + i * lh)}</React.Fragment>)}
      </In>
      {S.on('cut') ? (
        tilt > 0.02 ? (
          <Fx x={bx - 30} y={by - 30} w={blockW + 60} h={blockH + 60} effects={[cornerPin({topLeft: [0.1 * tilt, 0.2 * tilt], topRight: [1 - 0.02 * tilt, 0.05 * tilt], bottomRight: [1 - 0.1 * tilt, 1 - 0.05 * tilt], bottomLeft: [0.02 * tilt, 1 - 0.2 * tilt]})]}>
            <div style={{position: 'absolute', left: 30, top: 30}}>{block}</div>
          </Fx>
        ) : <div style={{position: 'absolute', left: bx, top: by}}>{block}</div>
      ) : null}
      {/* the helper card */}
      <In at="ifblock" d={10} x={HX} y={HY}>
        <div style={{width: blockW + 48, height: blockH + 96, boxSizing: 'border-box', borderRadius: 16, background: rgba(C.gold, 0.06), border: `2px solid ${rgba(C.gold, 0.6)}`, padding: '12px 20px'}}>
          <div style={{fontFamily: monoStack(MONO), fontSize: 24, color: C.gold, fontWeight: 700}}>def helper (b : U32)</div>
        </div>
      </In>
      <In at="joined" d={8} x={HX} y={HY + blockH + 110}><Chip color={C.teal} size={24}>joined back by a fold theorem</Chip></In>
    </>
  );
};

// ================================================================ S0202 Small goals, not one big term
const SLAB = 'exact ⟨h1, fun x => by simp [hx]; scalar_tac, fun y => by intro hy; agrind⟩';
const BLOCKS = ['refine ⟨h1, ?_, ?_⟩', '· intro x; simp [hx]; scalar_tac', '· intro y hy; agrind'];
export const S0202: React.FC = () => {
  const S = useS();
  const X = 140, W = 1640;
  const pour1 = S.lin('edit', 34);             // the whole slab re-pours
  const split = S.ease('refine', 26);
  const pour2 = S.lin('small', 20);           // only the edited block re-pours
  const edited = 1;
  return (
    <>
      <H at={0}>Small goals, not one big term</H>
      {/* the monolithic slab */}
      <In at="exact" x={X} y={330} from="fade">
        <div style={{position: 'relative', width: W, height: 120, opacity: 1 - 0.7 * split, boxSizing: 'border-box', borderRadius: 14, background: 'linear-gradient(180deg,#3a4160,#2a2f48)', border: `2px solid ${rgba(C.slate, 0.6)}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pour1 * 100}%`, background: rgba(C.amber, 0.22)}} />
          <div style={{position: 'absolute', left: 30, top: 38, fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre'}}>{paintLean(SLAB)}</div>
          {S.on('edit') ? <div style={{position: 'absolute', left: 30 + charW(30) * 44, top: 30, width: 3, height: 56, background: C.gold, opacity: S.f % 20 < 12 ? 1 : 0.2}} /> : null}
        </div>
      </In>
      <In at="edit" x={X} y={470}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Lab x={0} y={0} s={24} style={{position: 'relative'}}>re-check after one edit</Lab>
          <div style={{width: 600 * pour1, height: 18, borderRadius: 9, background: C.amber}} />
          <Lab x={0} y={0} s={24} c={C.amber} style={{position: 'relative'}}>{pour1 > 0.99 ? 'the whole term' : ''}</Lab>
        </div>
      </In>
      {/* three precast blocks */}
      {S.on('refine') ? BLOCKS.map((b, i) => {
        const y = 600 + i * 104;
        const isEd = i === edited;
        return (
          <div key={i} style={{position: 'absolute', left: X + (i === 0 ? 0 : 60), top: y, width: W - (i === 0 ? 0 : 60), height: 84, opacity: S.ease('refine', 16, i * 6), transform: `translateY(${(1 - S.ease('refine', 16, i * 6)) * -60}px)`, boxSizing: 'border-box', borderRadius: 12,
            background: 'linear-gradient(180deg,#3a4160,#2a2f48)', border: `2px solid ${rgba(S.on('blocks') ? C.teal : C.slate, 0.6)}`, overflow: 'hidden'}}>
            {isEd ? <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pour2 * 100}%`, background: rgba(C.amber, 0.22)}} /> : null}
            <div style={{position: 'absolute', left: 26, top: 20, fontFamily: monoStack(MONO), fontSize: 30, whiteSpace: 'pre'}}>{paintLean(b)}</div>
          </div>
        );
      }) : null}
      <In at="small" x={X} y={930}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Lab x={0} y={0} s={24} style={{position: 'relative'}}>re-check after one edit</Lab>
          <div style={{width: 200 * pour2, height: 18, borderRadius: 9, background: C.amber}} />
          <Lab x={0} y={0} s={24} c={C.amber} style={{position: 'relative'}}>{pour2 > 0.99 ? 'one block' : ''}</Lab>
        </div>
      </In>
    </>
  );
};

// ================================================================ S0301 Choose the loop translation
const RUST_LOOP = 'while i < x.len() {\n    x[i] = 0;\n    i += 1;\n}';
const REC = 'def f_loop (x) (i) : Result … := do\n  if i < x.len then\n    …\n    f_loop x1 i2\n  else ok x';
const COMB = 'def f (x) : Result … :=\n  loop (fun (x, i) =>\n    if i < x.len then\n      … ok (.cont (x1, i2))\n    else ok (.done x)) (x, 0)';
export const S0301: React.FC = () => {
  const S = useS();
  const s = 26;
  const LX = 180, RX = 1000, Y = 470, W = 740;
  const fillL = S.ease('young', 26) * 0.85, fillR = S.ease('young', 26) * 0.35;
  const flag = S.sp('flag');
  const tags = ['rec', 'loop', 'rec'];
  return (
    <>
      <H at={0}>Choose the loop translation</H>
      <In at="loop" x={1300} y={230}><CodePanel x={0} y={0} w={420} s={24} lang="rust" title="one Rust loop" code={RUST_LOOP} /></In>
      <In at="rec" x={LX} y={Y}>
        <CodePanel x={0} y={0} w={W} s={s} title="a recursive function" code={REC} />
        <div style={{position: 'absolute', left: 0, top: 250, fontFamily: monoStack(MONO), fontSize: 24, color: C.dim, whiteSpace: 'pre'}}>{paintLean('proved with termination_by, unfold, step')}</div>
      </In>
      <In at="comb" x={RX} y={Y}>
        <CodePanel x={0} y={0} w={W} s={s} title="the loop combinator" code={COMB} />
        <div style={{position: 'absolute', left: 0, top: 250, fontFamily: monoStack(MONO), fontSize: 24, color: C.dim, whiteSpace: 'pre'}}>{paintLean('proved with loop.spec_decr_nat')}</div>
      </In>
      {S.on('rec') ? <Illus x={LX} y={Y - 44} t="schematic" o={S.lin('rec', 10)} /> : null}
      {S.on('young') ? [[LX, fillL], [RX, fillR]].map(([x, f], i) => (
        <div key={i} style={{position: 'absolute', left: x, top: Y + 300}}>
          <Lab x={0} y={0} s={22}>lemmas and automation</Lab>
          <div style={{position: 'absolute', left: 0, top: 36, width: 420, height: 22, borderRadius: 11, background: rgba(C.line, 0.8)}} />
          <div style={{position: 'absolute', left: 0, top: 36, width: 420 * f, height: 22, borderRadius: 11, background: i === 0 ? C.teal : C.amber}} />
        </div>
      )) : null}
      {S.on('flag') ? <div style={{position: 'absolute', left: LX + 470, top: Y - 56, transform: `translateY(${(1 - flag) * -80}px) rotate(-3deg)`, opacity: Math.min(1, flag * 1.5)}}>
        <Chip color={C.green} size={30} mono solid>-loops-to-rec</Chip>
      </div> : null}
      {S.on('either') ? tags.map((t, i) => {
        const on = S.on('either', 10 + i * 12);
        return (
          <div key={i} style={{position: 'absolute', left: 180 + i * 200, top: 300, opacity: S.lin('either', 10, i * 6), display: 'flex', alignItems: 'center', gap: 10}}>
            <svg width={44} height={44}><path d="M22 6 a16 16 0 1 1 -14 8" fill="none" stroke={C.slate} strokeWidth={4} /><polygon points="4,8 14,16 2,18" fill={C.slate} /></svg>
            {on ? <Chip color={t === 'rec' ? C.teal : C.amber} size={24} mono>{t}</Chip> : null}
          </div>
        );
      }) : null}
      {S.on('either') ? <Lab x={790} y={310} s={24} o={S.lin('either', 10)}>no option: chosen loop by loop</Lab> : null}
    </>
  );
};

// ================================================================ S0302 Stop, search, state
const SEARCH = ['UScalar.val_lt_max  ?', 'Usize.val_le …  ?', 'UScalar.bounds …  ?'];
export const S0302: React.FC = () => {
  const S = useS();
  const lift = S.ease('state', 24);
  const PX = 760, PY = 300;
  const plate = (title: string, sub: string, x: number, y: number, at: string) => (
    <In at={at} x={x} y={y}>
      <div style={{width: 460, height: 200, boxSizing: 'border-box', borderRadius: 14, background: 'linear-gradient(180deg,#8c93a8,#646b82)', border: '3px solid #3b4158', padding: '16px 22px', position: 'relative', boxShadow: '0 10px 30px rgba(0,0,0,0.45)'}}>
        {[[14, 14], [420, 14], [14, 160], [420, 160]].map(([sx, sy], k) => <div key={k} style={{position: 'absolute', left: sx, top: sy, width: 14, height: 14, borderRadius: 7, background: '#2b3045', boxShadow: 'inset 0 0 0 3px #9aa1b8'}} />)}
        <div style={{fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: '#141a30', textAlign: 'center', marginTop: 10}}>{title}</div>
        <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: '#141a30', textAlign: 'center', marginTop: 18, letterSpacing: 1.5, textTransform: 'uppercase'}}>no user-serviceable parts</div>
        <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 600, color: '#2b3045', textAlign: 'center', marginTop: 8}}>{sub}</div>
      </div>
    </In>
  );
  const hover = S.on('reflex') && !S.on('sign') ? Math.sin(S.f / 3) * 4 : 0;
  return (
    <>
      <H at={0}>Stop, search, state</H>
      <GoalView x={100} y={300} w={600} s={26} count={false} noGoals={false} goals={[{t: 'x.val + y.val ≤ U32.max', at: 'goal'}]} hyps={[{t: 'h : x.val < 2 ^ 31', at: 'goal'}]} />
      {S.on('goal') ? <Illus x={100} y={470} o={S.lin('goal', 10)} /> : null}
      {plate('UScalar.val', 'library definition', PX, PY, 'goal')}
      {/* the screwdriver cursor */}
      {S.on('reflex') ? <div style={{position: 'absolute', left: PX + 380 + hover, top: PY + 150 - (S.on('sign') ? 30 * S.ease('sign', 10) : 0), opacity: S.on('stop') ? 1 - S.lin('stop', 10) : S.lin('reflex', 8), transform: 'rotate(-35deg)'}}>
        <svg width={50} height={150}><rect x={14} y={0} width={22} height={60} rx={8} fill={C.amber} stroke="#7a3b10" strokeWidth={3} /><rect x={22} y={58} width={6} height={80} fill="#c9cede" /><polygon points="20,136 30,136 25,148" fill="#c9cede" /></svg>
      </div> : null}
      {/* the stop bar across the plate */}
      {S.on('stop') ? <div style={{position: 'absolute', left: PX - 10, top: PY + 92, width: 480 * S.ease('stop', 10), height: 16, borderRadius: 8, background: C.red, boxShadow: '0 4px 12px rgba(0,0,0,0.4)'}} /> : null}
      {/* stop · search · state */}
      <In at="stop" x={PX + 520} y={PY + 10}><T s={56} w={900} c={C.red}>Stop.</T></In>
      <In at="search" x={PX + 520} y={PY + 90}>
        <T s={56} w={900} c={C.blue}>Search.</T>
        <div style={{marginTop: 10, width: 480, boxSizing: 'border-box', borderRadius: 12, background: P.panel, border: `2px solid ${rgba(C.blue, 0.4)}`, padding: '10px 16px'}}>
          {SEARCH.map((r, i) => <div key={i} style={{fontFamily: monoStack(MONO), fontSize: 22, color: C.dim, lineHeight: 1.6, opacity: S.lin('search', 8, 8 + i * 8), textDecoration: S.on('search', 40) ? 'line-through' : undefined}}>{r}</div>)}
          {S.on('search', 40) ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.amber, opacity: S.lin('search', 8, 40), display: 'flex', gap: 16, alignItems: 'center'}}>not there <Illus rel t="for example" /></div> : null}
        </div>
      </In>
      <In at="state" x={PX + 520} y={PY + 360}><T s={56} w={900} c={C.green}>State.</T></In>
      {S.on('state') ? (
        <Fx x={PX + 490} y={PY + 420} w={650} h={170} effects={[dropShadow({radius: 4 + 22 * lift, offsetX: 4 * lift, offsetY: 4 + 22 * lift, opacity: 0.25 + 0.55 * lift, color: '#000000'})]}>
          <div style={{position: 'absolute', left: 30, top: 30 - 14 * lift, width: 590, boxSizing: 'border-box', borderRadius: 14, background: '#17213f', border: `2px solid ${rgba(C.green, 0.7)}`, padding: '16px 22px'}}>
            <div style={{fontFamily: monoStack(MONO), fontSize: 22, whiteSpace: 'pre'}}>{paintLean('private theorem val_le_max (x : U32) :')}</div>
            <div style={{fontFamily: monoStack(MONO), fontSize: 22, whiteSpace: 'pre'}}>{paintLean('  x.val ≤ U32.max := …')}</div>
          </div>
        </Fx>
      ) : null}
      {S.on('state') ? <Illus x={PX + 520} y={PY + 600} o={S.lin('state', 10)} /> : null}
      {plate('my_helper', 'your own definition', PX, PY + 380, 'own')}
      <In at="bridge" x={100} y={PY + 470} from="right">
        <div style={{width: 600, boxSizing: 'border-box', borderRadius: 14, background: '#17213f', border: `2px solid ${rgba(C.teal, 0.7)}`, padding: '14px 20px'}}>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.teal, marginBottom: 6}}>a bridging lemma</div>
          <div style={{fontFamily: monoStack(MONO), fontSize: 24, whiteSpace: 'pre'}}>{paintLean('theorem my_helper_eq : my_helper a = …')}</div>
        </div>
      </In>
    </>
  );
};
