// Chapters 0 and 1: opening, where you type them.
import React from 'react';
import {C, FONT, MONO, In, H, Svg, rgba, useS, Card} from '../kit';
import {
  W, Code, GoalChip, Illus, Lbl, Txt, Sheet, sheetH, lineTop, colX, BranchG, Knot, Field, Tile, typed, FAM, lerp, clamp01, type P2,
} from './_shared';

// ---------------------------------------------------------------- S0001 A goal a prover can't see
const P0 = {x: 150, y: 290, w: 1120, s: 28};
export const OPEN_TASK = ['axiom ac: a = c', 'axiom cb: c = b', 'axiom transitivity : forall x y z:int. x = y -> y = z -> x = z', 'goal G1 : a = b'];
const DOLL = {x: 1150, top: 480, w: 190, h: 236};
/** A paper doll, hands out to both sides; `cx` is the body's centre. */
const Doll: React.FC<{cx: number; top: number; w: number; h: number; label: string}> = ({cx, top, w, h, label}) => {
  const hw = w / 2;
  const d = `M${cx - 12},${top + 52} L${cx - hw},${top + 70} L${cx - hw},${top + 96} L${cx - 30},${top + 98} L${cx - 66},${top + h - 44} L${cx - 30},${top + h - 44} L${cx - 30},${top + h} `
    + `L${cx - 8},${top + h} L${cx - 8},${top + h - 44} L${cx + 8},${top + h - 44} L${cx + 8},${top + h} L${cx + 30},${top + h} L${cx + 30},${top + h - 44} L${cx + 66},${top + h - 44} `
    + `L${cx + 30},${top + 98} L${cx + hw},${top + 96} L${cx + hw},${top + 70} L${cx + 12},${top + 52} Z`;
  return <g>
    <circle cx={cx} cy={top + 28} r={26} fill="#efe6d2" stroke="#bfb196" strokeWidth={2} />
    <path d={d} fill="#efe6d2" stroke="#bfb196" strokeWidth={2} strokeLinejoin="round" />
    <text x={cx} y={top + 150} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill="#2a2216">{label}</text>
  </g>;
};
export const S0001: React.FC = () => {
  const S = useS();
  const pH = sheetH(4, P0.s);
  const pb: P2 = [P0.x + 560, P0.y + pH];
  const K: P2 = [710, 700];
  const KIDS: P2[] = [[460, 800], [970, 800]];
  const t = S.f - S.at('two');
  const on = S.on('two');
  // the goal's strip lifts off and travels; then unfolds into two dolls; then the dolls drop into place as sheets
  const lift = clamp01(t / 18);
  const sx0 = colX(P0.x, P0.s, 10) - 10, sy0 = lineTop(P0.y, P0.s, 3) - 4;
  const sx = lerp(sx0, DOLL.x - 60, lift), sy = lerp(sy0, DOLL.top + 66, lift) - 50 * Math.sin(Math.PI * lift);
  const unfold = clamp01((t - 18) / 18);
  const drop = clamp01((t - 54) / 16);
  const grow = clamp01((t - 46) / 22);
  const kidO = clamp01((t - 60) / 10);
  const pAt = S.at('proved') + 20;
  return (
    <>
      <H color={C.gold}>A goal a prover can't see</H>
      <Illus x={1000} y={150} t="illustration: a prover that misses the link" />
      <Sheet x={P0.x} y={P0.y} w={P0.w} s={P0.s} name="task" lines={OPEN_TASK} chip={{name: 'G1', st: 'proved', from: 'unknown', at: pAt}} o={S.lin('sheet', 12)} />
      <Field x={1310} y={300} w={540} text="apply transitivity with c" at="cmd" label="typed command" s={28} />
      <Svg><BranchG p={pb} k={K} kids={KIDS} grow={grow} /></Svg>
      <Knot k={K} label="apply transitivity with c" c={FAM.back} o={clamp01((t - 56) / 8)} />
      {KIDS.map(([cx, cy], i) => (
        <Sheet key={i} x={cx - 210} y={cy} w={420} name={`task ${i + 1}`} lines={[i ? 'goal G1 : c = b' : 'goal G1 : a = c']} chip={{name: 'G1', st: 'proved', from: 'pending', at: 'proved'}} o={kidO} />
      ))}
      {on && unfold < 1 ? (
        <div style={{position: 'absolute', left: sx, top: sy, width: 120, height: 44, opacity: 1 - unfold, borderRadius: 4, background: '#efe6d2', border: '2px solid #bfb196',
          boxShadow: '0 10px 24px rgba(0,0,0,0.4)', transform: `rotate(${-4 * lift}deg) scaleY(${1 + unfold * 2})`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: MONO, fontWeight: 700, fontSize: 26, color: '#2a2216'}}>a = b</div>
      ) : null}
      {on && unfold > 0 && drop < 1 ? (
        <Svg>
          {[0, 1].map(i => {
            const dir = i ? 1 : -1;
            const tx = lerp(0, KIDS[i][0] - (DOLL.x + dir * DOLL.w / 2), drop), ty = lerp(0, KIDS[i][1] - DOLL.top - 10, drop);
            return <g key={i} opacity={1 - drop} transform={`translate(${tx},${ty}) translate(${DOLL.x},0) scale(${unfold},1) translate(${-DOLL.x},0)`}>
              <Doll cx={DOLL.x + dir * DOLL.w / 2} top={DOLL.top} w={DOLL.w} h={DOLL.h} label={i ? 'c = b' : 'a = c'} />
            </g>;
          })}
          <g opacity={unfold * (1 - drop)}>
            <circle cx={DOLL.x} cy={DOLL.top + 83} r={20} fill={rgba(C.teal, 0.25)} stroke={C.teal} strokeWidth={3} />
            <text x={DOLL.x} y={DOLL.top + 92} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.teal}>c</text>
          </g>
        </Svg>
      ) : null}
      <Lbl at="name" x={960} y={930} s={32} c={C.teal} center>a transformation: a change you make to the task, by hand</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0002 Toolkit: tasks and moves
const TK = {x: 330, y: 300, w: 640, s: 26};
const TK_LINES = ['constant a : int', 'predicate p int', 'axiom h : p a', 'goal G : p a /\\ a = a /\\ true'];
const TK_KIDS = ['goal G : p a', 'goal G : a = a', 'goal G : true'];
const FAMS: [string, string][] = [['split', FAM.split], ['goal ⇄ context', FAM.ctx], ['backwards', FAM.back], ['forwards', FAM.fwd], ['cases', FAM.cases]];
export const S0002: React.FC = () => {
  const S = useS();
  const pH = sheetH(4, TK.s);
  const pb: P2 = [TK.x + TK.w / 2, TK.y + pH];
  const K: P2 = [650, 562];
  const KC = [290, 660, 1030];
  const kids: P2[] = KC.map(c => [c, 640]);
  const ev = S.at('every');
  const sap = KC.map((_, i) => clamp01((S.f - ev - 36 - i * 3) / 14));
  const up = clamp01((S.f - ev - 52) / 14);
  // the replay in miniature
  const am = S.at('amber');
  const MP: P2 = [1500, 612], MK: P2 = [1500, 672];
  const MKIDS: P2[] = [[1360, 746], [1500, 746], [1640, 746]];
  const msap = [0, 2].map(i => clamp01((S.f - am - 14 - i) / 14));
  const brk = S.lin('task', 14);
  const zk: P2 = [1500, 444];
  return (
    <>
      <H color={C.teal}>Toolkit: tasks and moves</H>
      <div style={{position: 'absolute', left: 90, top: 240, width: 1740, height: 770}}><Card color={C.slate} soft fill><span /></Card></div>
      <Illus x={1600} y={150} />
      <Sheet x={TK.x} y={TK.y} w={TK.w} s={TK.s} name="task" lines={TK_LINES} chip={{name: 'G', st: 'proved', from: 'unknown', at: ev + 70}} />
      <Svg>
        <g opacity={brk}>
          <path d={`M${TK.x - 14},${TK.y + 16} L${TK.x - 30},${TK.y + 16} L${TK.x - 30},${lineTop(TK.y, TK.s, 3) - 4} L${TK.x - 14},${lineTop(TK.y, TK.s, 3) - 4}`} fill="none" stroke={C.slate} strokeWidth={4} />
          <line x1={150} y1={lineTop(TK.y, TK.s, 3) + 18} x2={TK.x - 18} y2={lineTop(TK.y, TK.s, 3) + 18} stroke={C.gold} strokeWidth={4} />
          <polygon points={`${TK.x - 8},${lineTop(TK.y, TK.s, 3) + 18} ${TK.x - 26},${lineTop(TK.y, TK.s, 3) + 8} ${TK.x - 26},${lineTop(TK.y, TK.s, 3) + 28}`} fill={C.gold} />
        </g>
        <BranchG p={pb} k={K} kids={kids} grow={S.ease('any', 20)} sap={sap} up={up} />
        <BranchG p={[zk[0], 370]} k={zk} kids={[]} grow={S.ease('none', 12)} />
        {S.on('amber') ? <BranchG p={MP} k={MK} kids={MKIDS} sap={[msap[0], 0, msap[1]]} o={S.lin('amber', 10)} w={5} /> : null}
      </Svg>
      <Lbl at="task" x={110} y={lineTop(TK.y, TK.s, 0) + 30} s={28} c={C.slate}>context</Lbl>
      <Lbl at="task" d={6} x={150} y={lineTop(TK.y, TK.s, 3) + 24} s={28} c={C.gold}>goal</Lbl>
      <Knot k={K} label="split_goal" c={FAM.split} o={S.lin('any', 8, 8)} sap={up > 0 ? 1 : sap[0] >= 1 ? 0.5 : 0} />
      {TK_KIDS.map((l, i) => (
        <Sheet key={i} x={KC[i] - 180} y={640} w={360} lines={[l]} chip={{name: 'G', st: 'proved', from: 'pending', at: ev + i * 10}} o={S.lin('any', 10, 14 + i * 4)} />
      ))}
      <Sheet x={1260} y={300} w={480} name="task" lines={['goal H : 6 * 7 = 42']} chip={{name: 'H', st: 'proved', from: 'unknown', at: S.at('none') + 18}} o={S.lin('none', 10, -6)} />
      <Knot k={zk} label="compute" c={FAM.none} o={S.lin('none', 8, 8)} />
      <Lbl at="none" d={12} x={1500} y={478} s={28} c={C.text} center>0 new tasks</Lbl>
      {S.on('amber') ? <>
        <Tile x={MP[0]} y={MP[1] - 22} st="unknown" o={S.lin('amber', 10)} />
        <Knot k={MK} label="split_goal" c={FAM.split} o={S.lin('amber', 10)} s={24} />
        {MKIDS.map((c, i) => <Tile key={i} x={c[0]} y={c[1] + 22} st={i === 1 ? 'unknown' : 'proved'} o={S.lin('amber', 10, 4)} />)}
      </> : null}
      <Lbl at="amber" d={20} x={1500} y={806} s={26} c={W.unknown} center>one task unproved:</Lbl>
      <Lbl at="amber" d={20} x={1500} y={840} s={26} c={W.unknown} center>the original stays unproved</Lbl>
      <div style={{position: 'absolute', left: 100, top: 912, width: 1720, display: 'flex', justifyContent: 'center', gap: 34, color: C.text}}>
        {FAMS.map(([t, c], i) => {
          const p = S.sp('fam', i * 6);
          return <div key={t} style={{opacity: S.on('fam', i * 6) ? Math.min(1, p * 1.6) : 0, transform: `translateY(${(1 - p) * 24}px)`, padding: '4px 18px', borderRadius: 999,
            background: '#0f1530', border: `3px solid ${c}`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: c, whiteSpace: 'nowrap'}}>{t}</div>;
        })}
      </div>
    </>
  );
};

// ---------------------------------------------------------------- S0101 The right-click menu
const MENU = ['Prover list', 'Strategy list', 'Edit', 'Replay valid obsolete proofs', 'Replay all obsolete proofs', 'Clean node', 'Remove node', 'Interrupt'];
const LIT: [string, number[]][] = [['p1', [0]], ['p2', [1]], ['p3', [2]], ['p4', [3, 4]], ['p6', [5, 6]], ['p8', [7]]];
const RC = {x: 960, y: 620, rx: 500, ry: 300};
const NAMES = ['apply', 'assert', 'case', 'clear_but', 'compute', 'cut', 'destruct', 'destruct_rec', 'destruct_term', 'exists', 'hide', 'induction',
  'inline_goal', 'instantiate', 'intros', 'left', 'pose', 'remove', 'revert', 'rewrite', 'right', 'split_goal', 'subst', 'use_th'];
const Cursor: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}} width={40} height={52}>
    <path d="M0,0 L0,40 L10,31 L17,47 L24,44 L17,28 L31,28 Z" fill={C.text} stroke={C.bg} strokeWidth={2.5} strokeLinejoin="round" />
  </svg>
);
export const S0101: React.FC = () => {
  const S = useS();
  let cur: number[] = [];
  const done = new Set<number>();
  LIT.forEach(([k, ids]) => { if (S.on(k)) { cur.forEach(i => done.add(i)); cur = ids; } });
  const fold = S.ease('tools', 14);
  const cIn = S.ease(0, 30, 6);
  const cx = lerp(1300, 900, cIn), cy = lerp(860, 622, cIn);
  const click = S.on('click') ? clamp01((S.f - S.at('click')) / 14) : 0;
  const treeO = 1 - 0.75 * Math.max(S.ease('click', 10), fold);
  const menu = S.ease('tools', 14, 8);
  const list = S.ease('tools', 26, 22);
  return (
    <>
      <H color={C.blue}>The right-click menu</H>
      <Illus x={1590} y={150} />
      <div style={{position: 'absolute', left: 600, top: 530, width: 720, height: 180, opacity: treeO, borderRadius: 14, background: '#0d1328', border: `2px solid ${C.line}`, color: C.text}}>
        <div style={{position: 'absolute', left: 24, top: 10, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.text}}>▾ theory T</div>
        <div style={{position: 'absolute', left: 64, top: 64, right: 12, height: 50, borderRadius: 8, background: click > 0 ? rgba(C.blue, 0.25) : 'transparent'}} />
        <div style={{position: 'absolute', left: 70, top: 66}}><GoalChip name="G1" status="unknown" size={26} /></div>
        <div style={{position: 'absolute', left: 70, top: 122}}><GoalChip name="G2" status="proved" size={26} /></div>
      </div>
      <Cursor x={cx} y={cy} o={1 - fold} />
      {click > 0 && click < 1 ? <Svg><circle cx={900} cy={622} r={10 + 40 * click} fill="none" stroke={C.blue} strokeWidth={4} opacity={1 - click} /></Svg> : null}
      {S.on('click') ? MENU.map((m, i) => {
        const a = (-90 + i * 45) * Math.PI / 180;
        const e = S.ease('click', 16, 4 + i * 2) * (1 - fold);
        const px = lerp(RC.x, RC.x + RC.rx * Math.cos(a), e), py = lerp(RC.y, RC.y + RC.ry * Math.sin(a), e);
        const lit = cur.includes(i), was = done.has(i);
        const col = lit ? C.blue : was ? rgba(C.blue, 0.55) : C.line;
        return <div key={m} style={{position: 'absolute', left: px, top: py, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * e})`, opacity: Math.min(1, e * 1.5),
          padding: '10px 24px', borderRadius: '40px 40px 40px 40px', background: lit ? rgba(C.blue, 0.3) : '#172040', border: `3px solid ${col}`,
          fontFamily: FONT, fontSize: 28, fontWeight: 700, color: lit || was ? C.text : C.dim, whiteSpace: 'nowrap', boxShadow: lit ? `0 0 24px ${rgba(C.blue, 0.5)}` : undefined}}>{m}</div>;
      }) : null}
      <Lbl at="p1" d={8} out="tools" x={RC.x} y={RC.y - RC.ry + 42} s={24} w={600} c={C.dim} center>hide provers in File ‣ Preferences</Lbl>
      {menu > 0 ? <>
        <div style={{position: 'absolute', left: 560, top: 250, width: 800, height: 52, opacity: menu, borderRadius: 10, background: '#1a2242', border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 40, padding: '0 24px', boxSizing: 'border-box', color: C.text}}>
          {['File', 'Edit', 'Tools', '…'].map(m => <span key={m} style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: m === 'Tools' ? C.text : C.dim, padding: '2px 12px', borderRadius: 8, background: m === 'Tools' ? rgba(C.blue, 0.4) : undefined}}>{m}</span>)}
        </div>
        <div style={{position: 'absolute', left: 700, top: 304, width: 360, opacity: menu, borderRadius: 10, background: '#172040', border: `2px solid ${C.line}`, padding: '8px 0', color: C.text}}>
          {['Strategies ▸', 'Transformations ▸'].map((m, i) => <div key={m} style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, padding: '6px 22px', color: i ? C.text : C.dim, background: i ? rgba(C.blue, 0.35) : undefined}}>{m}</div>)}
        </div>
      </> : null}
      {list > 0 ? (
        <div style={{position: 'absolute', left: 1080, top: 304, width: 720, height: 576 * list, overflow: 'hidden', borderRadius: 10, background: '#172040', border: `2px solid ${C.line}`, color: C.text}}>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoFlow: 'column', gridTemplateRows: 'repeat(12, 44px)', padding: '14px 24px'}}>
            {NAMES.map(n => <div key={n} style={{fontFamily: MONO, fontSize: 26, color: C.text}}>{n}</div>)}
          </div>
        </div>
      ) : null}
      <Lbl at="tools" d={30} x={1080} y={920} s={26} c={C.dim}>every transformation Why3 knows (excerpt)</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0102 The text command field
const PAN = {x: 240, w: 1260};
const KeyCap: React.FC<{x: number; y: number; label: string; at: string}> = ({x, y, label, at}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const t = S.f - S.at(at);
  const press = t > 6 && t < 16 ? 1 : 0;
  return <div style={{position: 'absolute', left: x, top: y + press * 6, opacity: S.lin(at, 8), width: 84, height: 64, boxSizing: 'border-box', borderRadius: 12,
    background: press ? '#2a355e' : '#222c50', border: `2px solid ${C.slate}`, boxShadow: press ? `0 2px 0 ${C.line}` : `0 8px 0 ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>{label}</div>;
};
const EggTimer: React.FC<{x: number; y: number; turn: number; tick: number; o: number}> = ({x, y, turn, tick, o}) => (
  <svg style={{position: 'absolute', left: x - 120, top: y - 120, overflow: 'visible', opacity: o}} width={240} height={240}>
    <ellipse cx={120} cy={226} rx={80} ry={12} fill="rgba(0,0,0,0.35)" />
    <circle cx={120} cy={120} r={98} fill="#f2ede1" stroke="#b9ae95" strokeWidth={4} />
    <g transform={`rotate(${-150 * turn + tick} 120 120)`}>
      {Array.from({length: 24}, (_, i) => <line key={i} x1={120} y1={30} x2={120} y2={i % 4 === 0 ? 50 : 42} stroke="#6b5f48" strokeWidth={i % 4 === 0 ? 4 : 2} transform={`rotate(${i * 15} 120 120)`} />)}
      <circle cx={120} cy={120} r={56} fill="#e4dccb" stroke="#b9ae95" strokeWidth={2} />
      <rect x={112} y={70} width={16} height={100} rx={8} fill="#cfc4ad" />
    </g>
    <polygon points="120,10 110,28 130,28" fill={C.red} />
  </svg>
);
export const S0102: React.FC = () => {
  const S = useS();
  const phase = S.on('prover') ? 2 : S.on('args') ? 1 : S.on('help') ? 0 : -1;
  const txt = phase === 2 ? typed(S, 'prover', '<prover> <time limit>', 30) : phase === 1 ? typed(S, 'args', 'apply transitivity with c', 30) : phase === 0 ? typed(S, 'help', 'help', 18) : '';
  const caret = S.on('ret') && Math.floor((S.f - S.at('ret')) / 15) % 2 === 0;
  const glow = S.on('field') ? 1 - 0.6 * S.lin('field', 30, 20) : 0;
  const helpO = S.lin('help', 10, 16) * (1 - S.lin('args', 8));
  const ul = S.ease('args', 14, 28) * (1 - S.lin('prover', 8));
  const x0 = PAN.x + 2 + 18 + 28 * 0.6 + 12;
  const turn = S.ease('longer', 24);
  const tick = S.on('longer', 26) ? 2 * Math.sin((S.f - S.at('longer')) * 0.9) : 0;
  return (
    <>
      <H color={C.blue}>The text command field</H>
      <Illus x={1590} y={150} />
      <div style={{position: 'absolute', left: PAN.x, top: 250, width: PAN.w, height: 310, borderRadius: 14, background: '#0d1328', border: `2px solid ${C.line}`, color: C.text}}>
        <div style={{position: 'absolute', left: 22, top: 12, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>Task</div>
        <div style={{position: 'absolute', left: 22, top: 56, opacity: 0.55}}>
          <Code code={OPEN_TASK.join('\n')} size={26} style={{background: 'transparent', border: 'none', padding: 0}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: PAN.x, top: 578, width: PAN.w, height: 66, boxSizing: 'border-box', borderRadius: 12, background: '#070b17',
        border: `3px solid ${glow > 0 ? C.blue : C.line}`, boxShadow: glow > 0 ? `0 0 ${36 * glow}px ${rgba(C.blue, 0.7 * glow)}` : undefined, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 12, color: C.text}}>
        <span style={{fontFamily: MONO, fontSize: 28, color: C.blue}}>›</span>
        <Code code={txt + (caret ? '▌' : ' ')} lang="plain" size={28} style={{background: 'transparent', border: 'none', padding: 0}} />
      </div>
      <Lbl at="field" x={PAN.x + PAN.w + 24} y={592} s={26} c={C.blue} out="prover">text command field</Lbl>
      <KeyCap x={120} y={579} label="⏎" at="ret" />
      <div style={{position: 'absolute', left: PAN.x, top: 662, width: PAN.w, height: 300, borderRadius: 14, background: '#0d1328', border: `2px solid ${C.line}`, color: C.text}}>
        <div style={{position: 'absolute', left: 22, top: 12, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>Messages</div>
        <div style={{position: 'absolute', left: 22, top: 56, opacity: helpO, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.text}}>commands …</div>
          {[520, 440, 480].map((w, i) => <div key={i} style={{width: w, height: 16, borderRadius: 8, background: rgba(C.dim, 0.25), marginTop: 22}} />)}
        </div>
      </div>
      {ul > 0 ? <Svg>
        <line x1={x0 + 19 * 16.8} y1={634} x2={x0 + 19 * 16.8 + (6 * 16.8) * ul} y2={634} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
      </Svg> : null}
      <Lbl at="args" d={30} out="prover" x={x0 + 19 * 16.8} y={720} s={28} c={C.gold}>arguments: only here</Lbl>
      <EggTimer x={1690} y={560} turn={turn} tick={tick} o={S.lin('prover', 12)} />
      <Lbl at="longer" d={10} x={1690} y={700} s={26} c={C.text} center>a longer time limit</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0103 From a terminal, and the one with no entry
const AL = {x: 140, y: 420, w: 1360, h: 560, sp: 820};
const SPREADS: (string | null)[][] = [
  ['apply', 'assert', 'case', 'clear_but', 'compute', 'cut', 'destruct', 'destruct_rec', 'destruct_term', 'eliminate_if', 'exists', 'hide'],
  ['split_all', 'split_all_full', 'split_goal', 'split_goal_full', 'split_intro', 'split_premise', 'split_premise_full', null, 'subst', 'subst_all', 'unfold', 'use_th'],
];
const STAMP_C = [C.teal, C.violet, C.amber, C.blue, '#ff7aa8', C.green];
const STW = 290, STH = 118;
const stampPos = (j: number): [number, number] => {
  const page = j < 6 ? 0 : 1, k = j % 6;
  return [(page ? AL.sp + 30 : AL.x + 30) + (k % 2) * (STW + 30), AL.y + 50 + Math.floor(k / 2) * (STH + 32)];
};
const Stamp: React.FC<{name: string | null; c: string; left: number; top: number}> = ({name, c, left, top}) => name ? (
  <div style={{position: 'absolute', left, top, width: STW, height: STH, boxSizing: 'border-box', padding: 8, background: '#f4efe2', borderRadius: 4,
    border: '4px dotted #d9cfb8', boxShadow: '0 4px 10px rgba(0,0,0,0.25)', color: C.text}}>
    <div style={{width: '100%', height: '100%', borderRadius: 2, background: rgba(c, 0.85), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#0a0f1f'}}>{name}</div>
  </div>
) : (
  <div style={{position: 'absolute', left, top, width: STW, height: STH, boxSizing: 'border-box', border: '2.5px dashed #8d8676', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: MONO, fontSize: 26, fontStyle: 'italic', color: '#6e685b'}}>split_vc</div>
);
const Page: React.FC<{left: number; stamps: (string | null)[]; off: number}> = ({left, stamps, off}) => (
  <div style={{position: 'absolute', left, top: AL.y, width: AL.w / 2, height: AL.h, background: '#e9e2cf', boxSizing: 'border-box', border: '2px solid #b8ab8a', color: C.text}}>
    {stamps.map((s, k) => { const [x, y] = stampPos(off + k); return <Stamp key={k} name={s} c={STAMP_C[(off + k) % 6]} left={x - left} top={y - AL.y} />; })}
  </div>
);
export const S0103: React.FC = () => {
  const S = useS();
  const l1 = typed(S, 'prove', 'why3 prove -a split_vc file.mlw', 40), l2 = typed(S, 'show', 'why3 show transformations', 40);
  const code = `$ ${l1}${S.on('show') ? `\n$ ${l2}` : ''}`;
  const open = S.ease('lists', 22);
  const turn = S.ease('none', 26);
  const sp2 = turn >= 0.5;
  const hw = AL.w / 2;
  return (
    <>
      <H color={C.blue}>From a terminal, and the one with no entry</H>
      {S.on('prove') ? <div style={{position: 'absolute', left: 160, top: 236, width: 1600}}>
        <Code code={code} lang="shell" size={28} title="terminal" tag="illustration" style={{background: '#070b17'}} />
      </div> : null}
      {S.on('lists') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, perspective: 2400, opacity: S.lin('lists', 8)}}>
        <div style={{position: 'absolute', left: AL.x - 16, top: AL.y - 16, width: AL.w + 32, height: AL.h + 32, borderRadius: 14, background: '#4a2f22', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}} />
        <Page left={AL.x} stamps={(sp2 ? SPREADS[1] : SPREADS[0]).slice(0, 6)} off={0} />
        <Page left={AL.sp} stamps={(turn > 0 ? SPREADS[1] : SPREADS[0]).slice(6)} off={6} />
        {turn > 0 && turn < 1 ? (
          <div style={{position: 'absolute', left: AL.sp, top: AL.y, width: hw, height: AL.h, transformOrigin: '0 50%', transform: `rotateY(${-180 * turn}deg)`, transformStyle: 'preserve-3d'}}>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden'}}><div style={{position: 'absolute', left: -AL.sp, top: -AL.y}}><Page left={AL.sp} stamps={SPREADS[0].slice(6)} off={6} /></div></div>
            <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}}>
              <div style={{position: 'absolute', left: -AL.x, top: -AL.y}}><Page left={AL.x} stamps={SPREADS[1].slice(0, 6)} off={0} /></div>
            </div>
          </div>
        ) : null}
        {open < 1 ? <div style={{position: 'absolute', left: AL.sp, top: AL.y - 8, width: hw + 8, height: AL.h + 16, transformOrigin: '0 50%', transform: `rotateY(${-180 * open}deg)`,
          background: '#5a3a28', border: '3px solid #2e1d14', borderRadius: 10, boxSizing: 'border-box', backfaceVisibility: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FONT, fontSize: 40, fontWeight: 800, color: '#e9dfc8'}}>transformations</div> : null}
        <div style={{position: 'absolute', left: AL.sp - 3, top: AL.y, width: 6, height: AL.h, background: 'rgba(0,0,0,0.25)'}} />
      </div> : null}
      {S.on('one') ? <>
        <Svg><line x1={stampPos(7)[0] + STW + 4} y1={stampPos(7)[1] + STH / 2} x2={1540} y2={stampPos(7)[1] + STH / 2} stroke="#e9dfc8" strokeWidth={3} strokeDasharray="6 6" opacity={S.lin('one', 10)} /></Svg>
        <In at="one" x={1536} y={stampPos(7)[1] - 10} w={300}>
          <div style={{background: '#f4efe2', borderRadius: 6, padding: '10px 14px', boxShadow: '0 10px 24px rgba(0,0,0,0.45)', transform: 'rotate(-2deg)', color: '#2a2216'}}>
            <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#2a2216'}}>Split VC button ⇒</div>
            <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#1d3b8a', marginTop: 4}}>t split_vc exit</div>
          </div>
        </In>
      </> : null}
      <Lbl at="none" d={30} x={1540} y={stampPos(7)[1] + 110} w={300} s={26} c={C.dim} italic>no entry in the reference list</Lbl>
    </>
  );
};
