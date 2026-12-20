// Type classes and polymorphism (2): instances that need instances (D3 search tree from Lean's trace, folding into nested
// cards); when the search fails (the Zero Pos tree, backtracking); why OfNat's number is explicit.
import React, {useMemo} from 'react';
// @ts-ignore -- d3-hierarchy ships no types here
import {hierarchy, tree} from 'd3-hierarchy';
import {C, FONT, MONO, useS, Svg, rgba, H, interpolate, CL} from '../kit';
import {LeanCard, Info, Nope, leanGeom, paintLean} from '../lean';
import {Lab} from '../motifs';
import {Trimmed, HiBox, Thread, lerp, cl01, smooth, mix, LIL, TEAL, GOLD, ROSE, GREEN, SLATE, infoGeom} from '../world';
import {PPOINT, PPOINT_SUM, PPOINT_OUT, TRACE_ADD, TRACE_ZERO, MSG_ZERO_POS, PLUS_CLASS, ADD_ADD, OFNAT_OFNAT, OFNAT_POS} from '../code';

// ------------------------------------------------------------------ reading Lean's trace
type Edge = {inst: string; tried: boolean; ok: boolean; order: number; child?: G; cycle?: string; mismatch?: string; leafOk?: boolean};
type G = {label: string; edges: Edge[]; dead?: boolean};
const clean = (s: string) => s.trim().replace(/^@/, '').replace(/Lean\.Grind\./g, '');
/** Builds the goal tree from a `set_option trace.Meta.synthInstance true` trace: goals, their candidate instances (in the
    order Lean tries them, newest first), which were tried, and what each led to (a subgoal, a mismatch, an answer, or a goal
    already being searched, read off the instance's name `X.toY`, "from X"). */
const parseTrace = (text: string) => {
  const goals: Record<string, G> = {};
  let root: G | null = null, last: G | null = null, lastApply: Edge | null = null, n = 0;
  for (const ln of text.split('\n')) {
    let m: RegExpMatchArray | null;
    if ((m = ln.match(/(new goal|no instances for) (.+)$/))) {
      const g: G = {label: clean(m[2]), edges: [], dead: m[1] !== 'new goal'};
      goals[g.label] = g;
      if (!root) root = g; else if (lastApply && !lastApply.child) lastApply.child = g;
      last = g;
    } else if ((m = ln.match(/instances\] #\[(.*)\]$/)) && last) {
      last.edges = (m[1] ? m[1].split(', ').map(clean) : []).reverse().map(inst => ({inst, tried: false, ok: false, order: -1}));
    } else if ((m = ln.match(/apply (\S+) to (.+)$/))) {
      const e = goals[clean(m[2])]?.edges.find(x => x.inst === clean(m![1]));
      if (e) { e.tried = true; e.order = n++; e.ok = ln.includes('✅'); lastApply = e; }
    } else if ((m = ln.match(/tryResolve\] ❌️ .+ ≟ (.+)$/)) && lastApply) {
      lastApply.mismatch = clean(m[1]);
    } else if (/answer\] ✅️/.test(ln) && lastApply && !lastApply.child && !lastApply.mismatch) {
      lastApply.leafOk = true;
    }
  }
  const ty = (root as G | null)?.label.split(' ').pop() ?? '';
  const fill = (g: G) => g.edges.forEach(e => {
    if (e.child) fill(e.child);
    else if (e.tried && !e.mismatch && !e.leafOk) e.cycle = `${e.inst.split('.').slice(-2, -1)[0]} ${ty}`;
  });
  if (root) fill(root);
  return root as unknown as G;
};

type NodeK = 'goal' | 'pick' | 'untried' | 'fail' | 'dead' | 'cycle' | 'mismatch';
type HN = {name: string; kind: NodeK; order: number; children?: HN[]};
const Pill: React.FC<{x: number; y: number; t: string; kind: NodeK; o?: number; s?: number; glow?: number; c?: string}> = ({x, y, t, kind, o = 1, s = 22, glow = 0, c}) => {
  const col = c ?? ({goal: TEAL, pick: GREEN, untried: SLATE, fail: ROSE, dead: ROSE, cycle: SLATE, mismatch: ROSE} as const)[kind];
  const dash = kind === 'untried' || kind === 'cycle';
  return o <= 0.01 ? null : (
    <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', opacity: o, whiteSpace: 'nowrap', fontFamily: MONO, fontSize: s, fontWeight: 700,
      color: kind === 'untried' ? rgba(C.text, 0.55) : mix(col, '#ffffff', 0.15), background: mix('#14161c', col, kind === 'untried' ? 0.05 : 0.16), border: `2.5px ${dash ? 'dashed' : 'solid'} ${rgba(col, kind === 'untried' ? 0.5 : 0.9)}`,
      borderRadius: 10, padding: `3px ${s * 0.5}px`, boxShadow: glow ? `0 0 ${18 * glow}px ${rgba(col, 0.6 * glow)}` : undefined}}>{t}</div>
  );
};

// ------------------------------------------------------------------ S0504 Instances that need instances
export const S0504: React.FC = () => {
  const S = useS();
  // the tree, from the trace: goal → candidates (newest first) → the picked one's subgoal → its candidates
  const nodes = useMemo(() => {
    const root = parseTrace(TRACE_ADD);
    const toH = (g: G): HN => ({name: g.label, kind: 'goal', order: -1, children: g.edges.map(e => ({name: e.inst, kind: e.tried ? (e.ok ? 'pick' : 'fail') : 'untried', order: e.order, children: e.child ? [toH(e.child)] : []}))});
    const h = hierarchy(toH(root));
    tree().nodeSize([300, 118]).separation((a: any, b: any) => (a.parent === b.parent ? 1 : 1.1))(h);
    return h.descendants().map((d: any, i: number) => ({i, d: d.depth, x: 960 + d.x, y: 500 + d.y, px: d.parent ? 960 + d.parent.x : 0, py: d.parent ? 500 + d.parent.y : 0, ...(d.data as HN), pi: d.parent ? d.parent.data : null, idx: d.parent ? d.parent.children.indexOf(d) : 0}));
  }, []);
  // when each node shows: the root on "a sum", its candidates fan out; the pick, then its subgoal; then the second search
  const showAt = (n: typeof nodes[number]) => {
    if (n.d === 0) return S.at('sum', 6);
    if (n.d === 1) return S.at('sum', 16 + n.idx * 8);
    if (n.d === 2) return S.at('finds', 14);
    return S.at('second', 4 + n.idx * 8);
  };
  const pickAt = (n: typeof nodes[number]) => (n.d === 1 ? S.at('finds') : S.at('second', 30));
  // folding: library candidates go, then the subtree packs into the root's card
  const fold = S.ease('holds', 30, 10);
  const goAway = S.ease('holds', 10);
  const root = nodes[0];
  const g = leanGeom(120, 200, 24);
  const PL = PPOINT.split('\n');
  const FC = {x: 960, y: 560};
  const card = S.ease('holds', 16, 34);
  return (<>
    <H at="ask" color={GOLD}>Instances that need instances</H>
    {/* an instance that took a number */}
    {S.on('ask') ? <div style={{position: 'absolute', left: 120, top: 230, opacity: S.ease('ask', 12) * (1 - S.ease('point', 12)), display: 'flex', alignItems: 'center', gap: 20}}>
      <span style={{fontFamily: MONO, fontSize: 30, whiteSpace: 'pre', border: `2px solid ${C.line}`, borderRadius: 12, padding: '6px 18px', background: '#111318'}}>{paintLean(OFNAT_POS.split('\n')[0], 'a')}</span>
      <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>took a number</span>
    </div> : null}
    <LeanCard x={120} y={200} w={840} s={24} at="point" lines={PL.map((t, i) => ({t, at: i < 3 ? 'point' : 'adding'}))} />
    <HiBox x={g.col(9) - 4} y={g.line(5) - 1} w={7 * g.cw + 8} h={g.lh + 2} c={LIL} p={S.ease('needs', 10)} />
    <HiBox x={g.col(19) - 4} y={g.line(5) - 1} w={14 * g.cw + 8} h={g.lh + 2} c={TEAL} p={S.ease('needs', 10, 8)} />
    {S.on('needs') ? <Lab x={g.col(9) - 4} y={g.line(4) - 4} s={22} c={LIL} o={S.ease('needs', 12, 14)}>needs Add α</Lab> : null}
    <LeanCard x={980} y={200} w={880} s={22} at="sum" lines={[PPOINT_SUM]} />
    <Info x={980} y={264} w={380} s={26} at={S.at('second', 44)} lines={[PPOINT_OUT]} />
    {/* the tree */}
    <Svg>
      {nodes.slice(1).map(n => {
        const p = S.ease(showAt(n), 12, -6);
        if (p <= 0) return null;
        const pk = n.kind === 'pick' ? S.ease(pickAt(n), 12) : 0;
        const lib = n.kind === 'untried' || (n.d === 3 && n.kind !== 'pick');
        const o = lib ? 1 - goAway : 1 - S.ease('holds', 10, 6);
        const y1 = n.py + 20, y2 = n.y - 20;
        return <g key={n.i} opacity={o}>
          <path d={`M${n.px},${y1} C${n.px},${(y1 + y2) / 2} ${n.x},${(y1 + y2) / 2} ${n.x},${y2}`} fill="none" stroke={pk > 0 ? mix(SLATE, GREEN, pk) : rgba(SLATE, 0.6)} strokeWidth={pk > 0 ? 3 + 2 * pk : 3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
        </g>;
      })}
    </Svg>
    {nodes.map(n => {
      const p = S.ease(showAt(n), 12);
      if (p <= 0) return null;
      const pk = n.kind === 'pick' ? S.ease(pickAt(n), 12) : 0;
      const lib = n.kind === 'untried';
      // folding: everything slides into the root
      const fx = lerp(n.x, root.x, smooth(fold)), fy = lerp(n.y, root.y, smooth(fold));
      const o = n.d === 0 ? 1 - card : lib ? 1 - goAway : 1 - fold;
      const kind: NodeK = n.kind === 'pick' ? (pk > 0.5 ? 'pick' : 'untried') : n.kind;
      return <Pill key={n.i} x={fx} y={fy} t={n.name} kind={n.d === 0 || n.d === 2 ? 'goal' : kind} o={o * Math.min(1, p * 1.4)} glow={pk * (1 - pk) * 4} />;
    })}
    {S.on('sum') ? <Lab x={1500} y={560} w={340} s={22} c={C.dim} o={S.ease('sum', 12, 30) * (1 - goAway)}>candidates in the order Lean tries them, newest first</Lab> : null}
    {/* the folded result: the Add Nat value inside the Add (PPoint Nat) value */}
    {card > 0 ? <div style={{position: 'absolute', left: FC.x - 330, top: FC.y - 70 - (1 - card) * 20, width: 660, opacity: card, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${GREEN}`, background: mix('#14161c', GREEN, 0.12), padding: '14px 22px', boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}}>
      <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, whiteSpace: 'pre'}}>{paintLean('Add (PPoint Nat)', 'r')}<span style={{color: C.dim}}>  via </span><span style={{color: GREEN}}>instAddPPoint</span></div>
      <div style={{marginTop: 12, marginLeft: 40, borderRadius: 12, border: `2.5px solid ${rgba(GREEN, 0.8)}`, background: mix('#14161c', GREEN, 0.2), padding: '8px 18px', fontFamily: MONO, fontSize: 24, fontWeight: 700, whiteSpace: 'pre', opacity: S.ease('holds', 12, 46)}}>
        {paintLean('Add Nat', 'n')}<span style={{color: C.dim}}>  via </span><span style={{color: GREEN}}>instAddNat</span>
      </div>
    </div> : null}
    {card > 0 ? <Lab x={FC.x - 330} y={FC.y + 100} w={660} center s={24} c={C.dim} o={S.ease('holds', 12, 56)}>the result holds the Add Nat instance it found</Lab> : null}
    <Trimmed x={120} y={950} o={S.ease('sum', 12) * (1 - goAway)} />
  </>);
};

// ------------------------------------------------------------------ S0505 When the search fails
export const S0505: React.FC = () => {
  const S = useS();
  const T = useMemo(() => {
    const root = parseTrace(TRACE_ZERO);
    const short = (t: string, top: boolean) => (top ? t : t.replace(/ Pos\b/, ''));
    const toH = (g: G, top: boolean, order: number): HN => ({
      name: short(g.label, top), kind: g.dead ? 'dead' : 'goal', order,
      children: g.edges.filter(e => e.tried).sort((a, b) => a.order - b.order).map(e =>
        e.child ? toH(e.child, false, e.order) : e.mismatch ? {name: short(e.mismatch, false).replace(/\?m\.\d+ \+ 1/, '?m+1'), kind: 'mismatch' as NodeK, order: e.order} : {name: `${short(e.cycle!, false)} ↺`, kind: 'cycle' as NodeK, order: e.order}),
    });
    const h = hierarchy(toH(root, true, -1));
    tree().size([1290, 670]).separation((a: any, b: any) => (a.parent === b.parent ? 1 : 1.15))(h);
    const all = h.descendants();
    // the frame each link draws (in the trace's order), and when its branch is finished (retraced)
    const ord = (o: number) => (o < 0 ? 0 : o);
    return all.map((d: any, i: number) => {
      const sub = d.descendants().map((q: any) => ord(q.data.order));
      return {i, depth: d.depth, x: 90 + d.x, y: 230 + d.y, px: d.parent ? 90 + d.parent.x : 0, py: d.parent ? 230 + d.parent.y : 0, ...(d.data as HN), last: Math.max(...sub), leaf: !d.children};
    });
  }, []);
  const tAt = (o: number) => (o < 0 ? S.at('means', 10) : o === 0 ? S.at('route') : o === 1 ? S.at('fits') : S.at('lib', (o - 2) * 9));
  const give = S.ease('give', 14);
  const blocks = S.ease('pieces', 16);
  return (<>
    <H at="means" color={GOLD}>When the search fails</H>
    <Nope x={1440} y={220} w={420} s={22} at="means" msg={MSG_ZERO_POS} />
    <Svg>
      {T.slice(1).map(n => {
        const t0 = tAt(n.order);
        const p = S.ease(t0, 8);
        if (p <= 0) return null;
        // retraced: the link fades once everything under it has been tried
        const back = S.ease(tAt(n.last), 10, n.leaf ? 8 : 10);
        const bad = n.kind === 'mismatch' ? S.ease(t0, 10, 6) : 0;
        const y1 = n.py + 18, y2 = n.y - 18;
        return <path key={n.i} d={`M${n.px},${y1} C${n.px},${(y1 + y2) / 2} ${n.x},${(y1 + y2) / 2} ${n.x},${y2}`} fill="none" stroke={bad > 0 ? mix(TEAL, ROSE, bad) : mix(TEAL, ROSE, back * 0.7)} strokeWidth={3.5}
          opacity={1 - 0.55 * back} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
      })}
    </Svg>
    {T.map(n => {
      const t0 = tAt(n.order);
      const p = S.ease(t0, 8, n.depth === 0 ? 0 : 5);
      if (p <= 0) return null;
      const back = n.depth === 0 ? 0 : S.ease(tAt(n.last), 10, 10);
      const kind: NodeK = n.depth === 0 && give > 0.5 ? 'dead' : n.kind;
      return <Pill key={n.i} x={n.x} y={n.y} t={n.name} kind={kind} s={22} o={Math.min(1, p * 1.4) * (1 - 0.4 * back)} glow={n.depth === 0 ? give : 0} c={n.depth === 0 && give > 0 ? mix(TEAL, ROSE, give) : undefined} />;
    })}
    {S.on('fits') ? <Lab x={T.find(n => n.kind === 'mismatch')!.x - 100} y={T.find(n => n.kind === 'mismatch')!.y + 26} s={22} c={ROSE} o={S.ease('fits', 12, 6)}>needs a number plus one</Lab> : null}
    {S.on('lib') ? <Lab x={760} y={952} s={22} c={C.dim} o={S.ease('lib', 12, 20)}>↺ already being searched · every goal is for Pos</Lab> : null}
    <Trimmed x={90} y={950} o={S.ease('route', 12)} />
    {S.on('give') ? <Lab x={T[0].x + 120} y={T[0].y - 20} s={26} c={ROSE} o={give}>gives up: every route failed</Lab> : null}
    {/* the PPoint search, small and all green, its goals drawn as blocks that fit */}
    {blocks > 0 ? <div style={{position: 'absolute', left: 1460, top: 440, width: 380, opacity: blocks}}>
      {[{t: 'Add (PPoint Nat)', via: 'instAddPPoint'}, {t: 'Add Nat', via: 'instAddNat'}].map((b, k) => {
        const p = S.ease('pieces', 14, k * 10);
        return <div key={k} style={{position: 'relative', marginLeft: k * 40, marginTop: k ? -2 : 0, transform: `translateY(${(1 - p) * -30}px)`, opacity: p}}>
          {k ? <div style={{position: 'absolute', left: 230, top: -14, width: 60, height: 16, borderRadius: '6px 6px 0 0', background: mix('#14161c', GREEN, 0.35), border: `2.5px solid ${GREEN}`, borderBottom: 'none'}} /> : null}
          <div style={{borderRadius: 10, border: `2.5px solid ${GREEN}`, background: mix('#14161c', GREEN, 0.18 + 0.08 * k), padding: '10px 16px', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: mix(GREEN, '#ffffff', 0.2), whiteSpace: 'nowrap'}}>
            {b.t}<div style={{fontSize: 22, color: C.dim, fontWeight: 600}}>{b.via}</div>
          </div>
        </div>;
      })}
    </div> : null}
    {S.on('blocks') ? <Lab x={1460} y={680} w={380} s={26} c={GREEN} o={S.ease('blocks', 12)}>building blocks, assembled from the type</Lab> : null}
    {S.on('square') ? <div style={{position: 'absolute', left: 1460, top: 790, display: 'flex', alignItems: 'center', gap: 14, opacity: S.ease('square', 12)}}>
      <span style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: LIL, border: `2.5px solid ${rgba(LIL, 0.8)}`, borderRadius: 10, padding: '2px 12px'}}>[Add α]</span>
      <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>a standing request</span>
    </div> : null}
    {S.on('nobody') ? <Lab x={1460} y={850} w={380} s={24} c={C.dim} o={S.ease('nobody', 12)}>nobody wires it up by hand</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0506 Why OfNat's number is explicit
export const S0506: React.FC = () => {
  const S = useS();
  const A = {x: 120, y: 560, s: 30}, O = {x: 120, y: 780, s: 30};
  const ga = infoGeom(A.x, A.y, A.s), go = infoGeom(O.x, O.y, O.s);
  const PX = 760;
  const s1 = S.ease('s1', 16), ns = S.ease('ns', 16), fn = S.ease('fnm', 18);
  const slide = S.ease('fnm', 22, 12);
  const braceDim = S.ease('args', 14, 24);
  return (<>
    <H at="one" color={GOLD}>Why OfNat's number is explicit</H>
    <LeanCard x={120} y={220} w={520} s={30} at="one" lines={PLUS_CLASS.split('\n')} />
    {/* three pieces */}
    {s1 > 0 ? <div style={{position: 'absolute', left: lerp(380, PX, s1), top: 214, opacity: s1, width: 440, boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${rgba(LIL, 0.8)}`, background: '#111318', padding: '8px 18px', fontFamily: MONO, fontSize: 28, whiteSpace: 'pre'}}>{paintLean('structure Plus', 's')}</div> : null}
    {s1 > 0 ? <Lab x={PX + 470} y={222} s={24} c={C.dim} o={s1}>a structure for the implementations</Lab> : null}
    {ns > 0 ? <div style={{position: 'absolute', left: lerp(380, PX, ns), top: 300, opacity: ns, width: 440, height: 116}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 170, height: 30, borderRadius: '10px 10px 0 0', background: mix('#14161c', GOLD, 0.25), border: `2.5px solid ${rgba(GOLD, 0.8)}`, borderBottom: 'none', fontFamily: MONO, fontSize: 22, fontWeight: 700, color: GOLD, paddingLeft: 14, boxSizing: 'border-box', lineHeight: '28px'}}>namespace</div>
      <div style={{position: 'absolute', left: 0, top: 28, width: 440, height: 88, boxSizing: 'border-box', borderRadius: '0 12px 12px 12px', background: mix('#14161c', GOLD, 0.1), border: `2.5px solid ${rgba(GOLD, 0.8)}`, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: TEAL, padding: '6px 18px'}}>Plus</div>
    </div> : null}
    {ns > 0 ? <Lab x={PX + 470} y={330} s={24} c={C.dim} o={ns}>a namespace with the class's name</Lab> : null}
    {fn > 0 ? <div style={{position: 'absolute', left: lerp(PX + 470, PX + 150, slide), top: lerp(440, 352, slide), opacity: fn, borderRadius: 999, border: `2.5px solid ${C.blue}`, background: mix('#14161c', C.blue, 0.18), padding: '2px 16px', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.blue}}>Plus.plus</div> : null}
    {fn > 0 ? <Lab x={PX + 470} y={392} s={24} c={C.dim} o={S.ease('fnm', 12, 30)}>one function per method</Lab> : null}
    {S.on('like') ? <Lab x={120} y={440} w={600} s={26} c={C.text} o={S.ease('like', 12)}>like a structure's field functions…</Lab> : null}
    {S.on('found') ? <Lab x={120} y={480} w={600} s={26} c={LIL} o={S.ease('found', 12)}>…but the instance is found by Lean</Lab> : null}
    {/* @Add.add: the arguments show α */}
    <Info x={A.x} y={A.y} w={1080} s={A.s} at="addadd" lines={[ADD_ADD]} />
    {S.on('args') ? <div style={{position: 'absolute', left: ga.col(11) - 2, top: ga.top(0) + 4, width: 14 * ga.cw + 4, height: ga.lh - 8, borderRadius: 6, background: rgba('#1b1e26', 0.75 * braceDim)}} /> : null}
    <Svg>
      {[45, 49].map((c, k) => <Thread key={c} x1={ga.col(c) + ga.cw / 2} y1={ga.top(0) + 4} x2={ga.col(12) + ga.cw / 2} y2={ga.top(0) + 4} bend={-70 - k * 20} p={S.ease('args', 18, k * 8)} />)}
    </Svg>
    {S.on('args') ? <Lab x={ga.col(26)} y={A.y + 124} s={24} c={TEAL} o={S.ease('args', 12, 20)}>the arguments say which α: Lean solves it</Lab> : null}
    {/* @OfNat.ofNat: nothing points back to x */}
    <Info x={O.x} y={O.y} w={1320} s={O.s} at="ofnat" lines={[OFNAT_OFNAT]} />
    <HiBox x={go.col(32) - 4} y={go.top(0) - 2} w={9 * go.cw + 8} h={go.lh + 4} c={GOLD} p={S.ease('ofnat', 12, 10)} />
    <Svg>
      <Thread x1={go.col(65) + go.cw / 2} y1={go.top(0) + 4} x2={go.col(46)} y2={go.top(0) - 40} bend={-30} p={S.ease('notpart', 16)} c={ROSE} fail />
    </Svg>
    {S.on('notpart') ? <Lab x={go.col(46) - 120} y={O.y - 30} s={22} c={ROSE} o={S.ease('notpart', 12, 10)}>nothing else mentions x</Lab> : null}
    {S.on('ofnat') ? <Lab x={go.col(32) - 4} y={O.y + 124} s={24} c={GOLD} o={S.ease('ofnat', 12, 24)}>round brackets: an explicit argument</Lab> : null}
    {S.on('notpart', 100) ? <Lab x={go.col(32) - 4 + 470} y={O.y + 124} s={24} c={GOLD} o={S.ease('notpart', 12, 100)}>· it has to be given</Lab> : null}
  </>);
};
