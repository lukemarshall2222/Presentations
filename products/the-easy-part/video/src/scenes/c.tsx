// Chapters 3 and 4: precedence and associativity; abstract syntax trees.
import React from 'react';
import {Trail} from '@remotion/motion-blur';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS} from '../kit';
import {Foot} from '../lib';
import {P, Spine, lerp, n, layoutTree, TreeView, TNode, Who, Tok, Layout} from '../motifs';

// ---------------------------------------------------------------- S0301 Which operands?
export const S0301: React.FC = () => {
  const S = useS();
  const toks = ['a', '+', 'b', '*', 'c'];
  const X = (i: number) => 640 + i * 130, Y = 400;
  const lift = S.sp('shelf');
  const yOf = (i: number) => (i === 3 && S.on('shelf') ? Y - 80 * lift : Y);
  const bracket = (a: number, b: number, y: number, c: string, cue: string, d = 0) => {
    if (!S.on(cue, d)) return null;
    const p = S.ease(cue, 16, d);
    return <path d={`M${X(a) - 10},${y - 18} L${X(a) - 10},${y} L${X(b) + 60},${y} L${X(b) + 60},${y - 18}`} fill="none" stroke={c} strokeWidth={5} opacity={p} strokeLinejoin="round" />;
  };
  return (
    <>
      <H color={C.gold}>Which operands?</H>
      <In at="q" x={0} y={0} from="fade">
        {toks.map((t, i) => (
          <div key={i} style={{position: 'absolute', left: X(i), top: yOf(i), width: 60, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 76, color: i % 2 ? C.gold : C.text}}>{t}</div>
        ))}
      </In>
      {S.on('shelf') ? (
        <>
          <div style={{position: 'absolute', left: X(3) - 40, top: Y - 80 * lift + 96, width: 140, height: 6, borderRadius: 3, background: C.gold, opacity: lift}} />
          <div style={{position: 'absolute', left: X(1) - 40, top: Y + 96, width: 140, height: 6, borderRadius: 3, background: rgba(C.gold, 0.5), opacity: lift}} />
          <T s={26} w={700} c={C.gold} style={{position: 'absolute', left: X(3) + 120, top: Y - 70, opacity: lift, whiteSpace: 'nowrap'}}>* /  higher level</T>
          <T s={26} w={700} c={rgba(C.gold, 0.8)} style={{position: 'absolute', left: X(1) - 290, top: Y + 80, opacity: lift, whiteSpace: 'nowrap'}}>+ −  lower level</T>
        </>
      ) : null}
      <Svg>
        <Arrow x1={X(3) + 30} y1={Y - 80 + 20} x2={X(2) + 34} y2={Y + 10} at="grab" color={P.ast} w={4} bend={-30} />
        <Arrow x1={X(3) + 30} y1={Y - 80 + 20} x2={X(4) + 26} y2={Y + 10} at="grab" d={6} color={P.ast} w={4} bend={30} />
        {bracket(2, 4, Y + 140, P.ast, 'grab', 14)}
        {bracket(0, 4, Y + 190, C.blue, 'group')}
        <Arrow x1={X(1) + 30} y1={Y + 110} x2={X(1) + 30} y2={Y + 176} at="group" d={4} color={C.blue} w={4} />
      </Svg>
      <In at="group" d={10} x={X(0)} y={Y + 206} w={700}><T s={28} w={700} c={C.blue}>plus takes a and the product</T></In>
      <In at="paren" x={160} y={720} w={800}>
        <T s={40} w={700} mono>a + (b*c)    (d*e) + f</T>
        <T s={26} w={600} c={C.dim} style={{marginTop: 6}}>the parentheses precedence saves you from writing</T>
      </In>
      <In at="small" x={1100} y={690} w={720} h={210}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `2px solid ${C.line}`, background: rgba(C.panel2, 0.9), padding: '18px 26px'}}>
          <T s={24} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>Smalltalk: one level, left to right</T>
          <div style={{position: 'relative', marginTop: 16, fontFamily: MONO, fontWeight: 700, fontSize: 50, color: C.text}}>
            <span style={{borderBottom: `5px solid ${C.violet}`, paddingBottom: 4}}>a + b</span> * c
            <span style={{fontFamily: FONT, fontSize: 28, color: C.violet, marginLeft: 26}}>= (a + b) * c</span>
          </div>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Which way to group?
const Steps: React.FC<{y: number; parts: string[]; c: string; at: string; mark: string}> = ({y, parts, c, at, mark}) => {
  const S = useS();
  return (
    <div style={{position: 'absolute', left: 160, top: y, display: 'flex', gap: 30, alignItems: 'center'}}>
      {parts.map((p, i) => S.on(at, i * 22) ? (
        <span key={i} style={{fontFamily: MONO, fontWeight: 700, fontSize: 48, color: i === parts.length - 1 ? c : C.text, opacity: S.lin(at, 10, i * 22)}}>{i ? '= ' : ''}{p}</span>
      ) : null)}
      {S.on(at, parts.length * 22) ? <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: c, transform: `scale(${S.sp(at, parts.length * 22)})`}}>{mark}</span> : null}
    </div>
  );
};
export const S0302: React.FC = () => {
  const S = useS();
  const sup = (b: React.ReactNode, e: React.ReactNode) => <span>{b}<sup style={{fontSize: '0.6em', verticalAlign: '0.85em'}}>{e}</sup></span>;
  return (
    <>
      <H color={C.gold}>Which way to group?</H>
      <In at="q" x={160} y={260} w={900}><T s={30} w={700} c={C.dim}>same level, one more rule</T></In>
      <Steps y={320} parts={['(4 − 2) − 1', '2 − 1', '1']} c={P.val} at="left" mark="✓" />
      <Steps y={420} parts={['4 − (2 − 1)', '4 − 1', '3']} c={P.bad} at="right" mark="✗" />
      <In at="assoc" x={160} y={530} w={1600}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <T s={32} w={800} c={P.val}>left associative:</T>
          {['+', '−', '*', '/'].map(t => <Tok key={t} c={C.gold} s={34}>{t}</Tok>)}
          <T s={28} w={600} c={C.dim} style={{marginLeft: 12}}>repeated uses group from the left</T>
        </div>
      </In>
      <Spine at="spine" sub="grouped from the left">(b*b) − ((4*a)*c)</Spine>
      <In at="pow" x={160} y={640} w={1600}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 40, fontFamily: MONO, fontWeight: 700, fontSize: 56, color: C.text}}>
          <span>{sup('2', sup('3', '4'))}</span>
          <span style={{color: P.val}}>= {sup('2', '(3⁴)')} = {sup('2', '81')}</span>
          <span style={{color: P.bad, opacity: 0.8, fontSize: 40}}>not ({sup('2', '3')}){sup('', '4')} = {sup('2', '12')}</span>
          <T s={28} w={700} c={C.gold}>right associative</T>
        </div>
      </In>
      <In at="nums" x={160} y={800} w={1700}>
        <div style={{display: 'flex', alignItems: 'center', gap: 34}}>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 52, color: P.val, letterSpacing: 1}}>{'2417851639229258349412352'.slice(0, Math.ceil(25 * S.lin('nums', 30)))}</span>
          <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 34, color: P.bad, opacity: S.lin('nums', 10, 30)}}>4096</span>
        </div>
        <T s={24} w={600} c={C.dim} style={{marginTop: 4}}>2⁸¹ has 25 digits; 2¹² is 4096</T>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0303 Mixfix
export const S0303: React.FC = () => {
  const S = useS();
  const toks: [string, 'k' | 0 | 1 | 2][] = [['if', 'k'], ['a>b', 0], ['then', 'k'], ['a', 1], ['else', 'k'], ['b', 2]];
  const lift = S.ease('lift', 24);
  const xs = [260, 440, 680, 920, 1080, 1320];
  const slots = [{x: 380, t: 'condition'}, {x: 860, t: 'value if true'}, {x: 1340, t: 'value if false'}];
  return (
    <>
      <H color={C.gold}>Mixfix</H>
      <In at="expr" x={0} y={0} from="fade">
        {toks.map(([t, k], i) => {
          const kwd = k === 'k';
          const y = kwd ? 380 - 40 * lift : lerp(380, 640, lift);
          const x = kwd ? xs[i] : lerp(xs[i], slots[k as number].x - 10 * t.length, lift);
          return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontWeight: 700, fontSize: 64, color: kwd ? lerp(0, 1, lift) > 0.5 ? C.slate : P.tok : C.text, opacity: kwd ? 1 - 0.5 * lift : 1}}>{t}</div>;
        })}
      </In>
      {lift > 0 ? slots.map((s, i) => (
        <div key={i} style={{position: 'absolute', left: s.x - 170, top: 610, width: 340, height: 150, borderRadius: 18, border: `3px solid ${rgba(P.ast, lift)}`, background: rgba(P.ast, 0.08 * lift)}}>
          <T s={26} w={800} c={P.ast} center style={{position: 'absolute', left: 0, right: 0, bottom: 12, opacity: lift}}>{s.t}</T>
        </div>
      )) : null}
      {lift > 0 ? <Svg><path d={`M240,330 L1500,330`} stroke={rgba(C.slate, 0.4 * lift)} strokeWidth={3} strokeDasharray="10 10" /></Svg> : null}
      <In at="name" x={100} y={850} w={1720}><T s={40} w={800} c={C.gold} center>keywords interspersed with the parts: mixfix</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0401 An operator and its operands
export const S0401: React.FC = () => {
  const S = useS();
  const root = {x: 640, y: 440};
  const kids = [{x: 470, y: 660, t: 'a'}, {x: 810, y: 660, t: 'b'}];
  const bud = S.sp('bud', 30, {damping: 11});
  const lbl = (cue: string, x: number, y: number, tx: number, ty: number, t: string) => (
    <>
      <Svg><Arrow x1={tx} y1={ty} x2={x} y2={y} at={cue} color={C.slate} w={3} /></Svg>
      <In at={cue} x={tx - 110} y={ty - 44} w={220}><T s={30} w={800} c={C.text} center>{t}</T></In>
    </>
  );
  const kOp = {x: 1400, y: 440};
  const kK = [1250, 1400, 1550];
  return (
    <>
      <H color={P.ast}>An operator and its operands</H>
      <In at="bud" x={160} y={250} w={1600}>
        <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
          {['+ a b', 'a + b', 'a b +'].map(t => <Tok key={t} c={C.blue} s={34}>{t}</Tok>)}
          <T s={28} w={600} c={C.dim}>same parts: the operator +, the operands a and b</T>
        </div>
      </In>
      {S.on('bud', 30) ? (
        <Svg>{kids.map((k, i) => <line key={i} x1={root.x} y1={root.y} x2={lerp(root.x, k.x, bud)} y2={lerp(root.y, k.y, bud)} stroke={P.ast} strokeWidth={4} />)}</Svg>
      ) : null}
      {S.on('bud', 30) ? kids.map((k, i) => <TNode key={i} x={lerp(root.x, k.x, bud)} y={lerp(root.y, k.y, bud)} kind="ast">{k.t}</TNode>) : null}
      {S.on('bud', 10) ? <TNode x={root.x} y={root.y} kind="ast" scale={S.sp('bud', 10)}>+</TNode> : null}
      {lbl('root', root.x + 44, root.y - 10, root.x + 280, root.y - 20, 'root')}
      {lbl('kids', 640, 600, 640, 800, 'children')}
      {lbl('leaf', kids[0].x - 30, kids[0].y + 30, kids[0].x - 150, kids[0].y + 150, 'leaf')}
      {S.on('k') ? (
        <>
          <Svg>{kK.map((x, i) => <line key={i} x1={kOp.x} y1={kOp.y} x2={x} y2={660} stroke={rgba(P.ast, 0.7)} strokeWidth={4} opacity={S.lin('k', 10, 6 + i * 4)} />)}</Svg>
          <TNode x={kOp.x} y={kOp.y} kind="ast">op</TNode>
          {kK.map((x, i) => S.on('k', 6 + i * 4) ? <div key={i} style={{position: 'absolute', left: x - 36, top: 624, width: 72, height: 72, borderRadius: 72, border: `3px dashed ${P.ast}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.text}}>E{'₁₂₃'[i]}</div> : null)}
          <T s={28} w={700} c={C.dim} center style={{position: 'absolute', left: 1180, width: 440, top: 730}}>k operands: k children</T>
        </>
      ) : null}
      <In at="k" d={40} x={1690} y={404} w={200}><TNode x={36} y={36} kind="ast">x</TNode></In>
      <In at="k" d={40} x={1600} y={500} w={260}><T s={24} w={700} c={C.dim} center>constant or variable: a leaf</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0402 One tree, three spellings
export const SPINE_T = n('−', n('*', 'b', 'b'), n('*', n('*', '4', 'a'), 'c'));
const LT = layoutTree(SPINE_T, {x0: 200, x1: 820, y0: 330, dy: 150});
type Ev = {id: string; type: 'L' | 'U' | 'R'};
/** The walk around a tree: points just left of, under and right of each node, in tour order. */
export const tour = (L: Layout, R = 58) => {
  const pts: {x: number; y: number; ev: Ev}[] = [];
  const go = (id: string) => {
    const nd = L.byId[id];
    pts.push({x: nd.x - R, y: nd.y, ev: {id, type: 'L'}});
    if (nd.kids.length === 0) pts.push({x: nd.x, y: nd.y + R, ev: {id, type: 'U'}});
    nd.kids.forEach((k, i) => { go(k); if (i < nd.kids.length - 1) pts.push({x: nd.x, y: nd.y + R, ev: {id, type: 'U'}}); });
    pts.push({x: nd.x + R, y: nd.y, ev: {id, type: 'R'}});
  };
  go('r');
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return {pts, cum, len: cum[cum.length - 1]};
};
const TOUR = tour(LT);
const at = (u: number) => {
  const d = u * TOUR.len;
  let i = 1;
  while (i < TOUR.cum.length - 1 && TOUR.cum[i] < d) i++;
  const a = TOUR.pts[i - 1], b = TOUR.pts[i];
  const t = (d - TOUR.cum[i - 1]) / Math.max(1e-6, TOUR.cum[i] - TOUR.cum[i - 1]);
  return {x: lerp(a.x, b.x, Math.min(1, Math.max(0, t))), y: lerp(a.y, b.y, Math.min(1, Math.max(0, t)))};
};
const emitted = (u: number, type: 'L' | 'U' | 'R') => TOUR.pts.filter((p, i) => p.ev.type === type && TOUR.cum[i] <= u * TOUR.len + 0.01).map(p => LT.byId[p.ev.id].t);
const PASSES: {type: 'L' | 'U' | 'R'; c: string; name: string}[] = [{type: 'L', c: C.gold, name: 'prefix'}, {type: 'U', c: C.blue, name: 'infix'}, {type: 'R', c: C.violet, name: 'postfix'}];
const PASS_LEN = 84;
const usePasses = () => {
  const S = useS();
  const starts = [S.at('pre') - PASS_LEN - 4, S.at('in'), S.at('post')];
  return starts.map(s => Math.min(1, Math.max(0, (S.f - s) / PASS_LEN)));
};
const WalkerDot: React.FC = () => {
  const S = useS();
  const us = usePasses();
  const k = us.findIndex(u => u > 0 && u < 1);
  if (k < 0) return null;
  const p = at(us[k]);
  void S;
  return <div style={{position: 'absolute', left: p.x - 14, top: p.y - 14, width: 28, height: 28, borderRadius: 28, background: PASSES[k].c, boxShadow: `0 0 18px ${PASSES[k].c}`}} />;
};
const ITE = layoutTree(n('if-then-else', n('>', 'a', 'b'), 'a', 'b'), {x0: 1010, x1: 1350, y0: 660, dy: 96});
export const S0402: React.FC = () => {
  const S = useS();
  const us = usePasses();
  const sub = S.on('sub') && !S.on('sub', 70);
  return (
    <>
      <H color={P.ast}>One tree, three spellings</H>
      <Spine at="lift">(b*b) − ((4*a)*c)</Spine>
      <TreeView L={LT} kind="ast" at="lift" step={6} sty={id => (sub && id.startsWith('r1') ? {ring: rgba(C.gold, 0.8)} : undefined)} />
      {S.on('sub') ? <In at="sub" x={560} y={250} w={420}><T s={26} w={700} c={C.gold}>4*a*c is (4*a) * c</T></In> : null}
      {S.on('walk') ? <Trail layers={6} lagInFrames={1} trailOpacity={0.55}><WalkerDot /></Trail> : null}
      {PASSES.map((ps, k) => {
        const u = us[k];
        if (u <= 0) return null;
        return (
          <div key={k} style={{position: 'absolute', left: 960, top: 300 + k * 110, display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 150, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: ps.c, opacity: u >= 1 ? 1 : 0.6}}>{ps.name}</div>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.text, whiteSpace: 'pre', borderBottom: `4px solid ${rgba(ps.c, 0.7)}`, minWidth: 40}}>{emitted(u, ps.type).join(' ')}</div>
          </div>
        );
      })}
      <TreeView L={ITE} kind="ast" at="ite" step={5} s={0.85} sty={id => (id === 'r' ? {kind: 'astw'} : undefined)} />
      <In at="mcc" x={1440} y={640} w={440} h={270}>
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, background: rgba(C.panel2, 0.95), border: `2px solid ${C.line}`, padding: '18px 22px'}}>
          <T s={25} w={500} lh={1.35} style={{fontStyle: 'italic'}}>“…we do not care whether sums are represented by a+b, or +ab, or (PLUS A B), or even by Gödel numbers…”</T>
          <T s={21} w={600} c={C.dim} style={{marginTop: 10, fontStyle: 'italic'}}>— John McCarthy, 1963</T>
        </div>
      </In>
      <Foot at="better" y={944} s={32}>Know the abstract syntax first, and the grammar comes out better.</Foot>
    </>
  );
};
void Who;
