// Chapters 7 and 8: ambiguity; grammars for expressions.
import React from 'react';
import {chromaticAberration} from '@remotion/effects/chromatic-aberration';
import {C, FONT, MONO, In, T, H, Svg, rgba, useS, Ring} from '../kit';
import {Foot} from '../lib';
import {P, Fx, lerp, n, layoutTree, TreeView, Gram, TNode, Tok, NStyle} from '../motifs';

// ---------------------------------------------------------------- S0701 Two trees, one string
const AMB_A = layoutTree(n('E', n('E', n('E', '1'), '−', n('E', '0')), '−', n('E', '1')), {x0: 180, x1: 780, y0: 470, dy: 105, leafRow: true});
const AMB_B = layoutTree(n('E', n('E', '1'), '−', n('E', n('E', '0'), '−', n('E', '1'))), {x0: 1140, x1: 1740, y0: 470, dy: 105, leafRow: true});
export const S0701: React.FC = () => {
  const S = useS();
  const sp = S.ease('split', 30);
  const amt = S.on('split') ? 18 * sp * (1 - S.lin('two', 30, 20)) : 0;
  return (
    <>
      <H color={P.mg}>Ambiguity</H>
      <In at="def" x={160} y={245} w={900}><T s={28} w={700} c={C.dim}>ambiguous: some string has more than one parse tree</T></In>
      <Gram x={1180} y={230} w={560} at="gram" s={34} lines={[<span>E ::= E − E | <span style={{color: P.tok}}>0</span> | <span style={{color: P.tok}}>1</span></span>]} />
      <In at="gram" d={10} x={0} y={0} w={1920} h={1080} from="fade">
        <Fx x={560} y={300} w={800} h={130} effects={amt > 0.1 ? [chromaticAberration({amount: amt, angle: 90})] : []}>
          <div style={{width: 800, height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 80, color: '#ffffff', letterSpacing: 6}}>1 − 0 − 1</div>
        </Fx>
      </In>
      <TreeView L={AMB_A} kind="parse" at="two" step={4} s={0.85} edge={rgba(P.cy, 0.7)} sty={() => ({c: P.cy})} />
      <TreeView L={AMB_B} kind="parse" at="two" d={14} step={4} s={0.85} edge={rgba(P.mg, 0.7)} sty={() => ({c: P.mg})} />
      <In at="two" d={30} x={180} y={850} w={600}><T s={40} w={700} mono c={P.cy} center>(1 − 0) − 1</T></In>
      <In at="two" d={40} x={1140} y={850} w={600}><T s={40} w={700} mono c={P.mg} center>1 − (0 − 1)</T></In>
      <Ring x={960} y={640} />
      {S.on('ans') ? (
        <>
          <TNode x={AMB_A.byId.r.x + 110} y={AMB_A.byId.r.y} kind="val" scale={S.sp('ans')}>= 0</TNode>
          <TNode x={AMB_B.byId.r.x + 110} y={AMB_B.byId.r.y} kind="val" scale={S.sp('ans', 10)}>= 2</TNode>
        </>
      ) : null}
      <Foot at="ans" d={30} y={940} s={32} c={C.text}>One string, two trees, two meanings.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0702 The dangling else
const DE_A = layoutTree(n('S', 'if', 'E₁', 'then', n('S', 'if', 'E₂', 'then', 'S₁', 'else', 'S₂')), {x0: 1010, x1: 1830, y0: 250, dy: 95, leafRow: true});
const DE_B = layoutTree(n('S', 'if', 'E₁', 'then', n('S', 'if', 'E₂', 'then', 'S₁'), 'else', 'S₂'), {x0: 1010, x1: 1830, y0: 610, dy: 95, leafRow: true});
const DTOK = ['if', 'E₁', 'then', 'if', 'E₂', 'then', 'S₁'];
const DX = [140, 250, 370, 540, 650, 770, 940];
export const S0702: React.FC = () => {
  const S = useS();
  const pivot = {x: (DX[0] + DX[3]) / 2 + 30, y: 520};
  const L = 250;
  const thO = -0.62, thI = 0.62;
  // a damped swing that settles toward the inner if once the rule is stated
  const t = S.on('swing') ? (S.f - S.at('swing')) / 30 : 0;
  const settle = S.on('rule') ? S.ease('rule', 30) : 0;
  const free = thO * Math.exp(-0.25 * t) * Math.cos(2.4 * t);
  const th = S.on('swing') ? lerp(free, thI, settle) : thO;
  const cx = pivot.x + L * Math.sin(th), cy = pivot.y + L * Math.cos(th);
  const nearO = th < -0.35, nearI = th > 0.35;
  const ghost = S.on('ghost');
  const aO = settle > 0.5 ? 1 : ghost ? (nearI ? 1 : 0.3) : 0;
  const bO = settle > 0 ? 0.3 * (1 - settle) + 0.08 : ghost ? (nearO ? 1 : 0.3) : 0;
  return (
    <>
      <H color={P.mg}>The dangling else</H>
      <Gram x={120} y={250} w={820} at="prods" s={34} lines={['S ::= if E then S', 'S ::= if E then S else S']} />
      <In at="string" x={0} y={0} w={1920} h={1080} from="fade">
        {DTOK.map((t2, i) => {
          const isIf = t2 === 'if';
          const lit = (i === 0 && nearO && S.on('swing')) || (i === 3 && nearI && S.on('swing'));
          return <div key={i} style={{position: 'absolute', left: DX[i], top: 440, fontFamily: MONO, fontWeight: 700, fontSize: 44, color: isIf ? C.gold : t2.startsWith('S') || t2.startsWith('E') ? C.text : C.slate, borderBottom: lit ? `6px solid ${nearO ? P.mg : P.cy}` : '6px solid transparent'}}>{t2}</div>;
        })}
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={pivot.x} cy={pivot.y} r={8} fill={C.slate} />
          <line x1={pivot.x} y1={pivot.y} x2={cx} y2={cy - 30} stroke={C.slate} strokeWidth={3} />
        </svg>
        <div style={{position: 'absolute', left: cx - 95, top: cy - 34, width: 190, height: 68, borderRadius: 14, background: rgba(C.gold, 0.2), border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text}}>else S₂</div>
      </In>
      <In at="swing" x={120} y={840} w={820}><T s={30} w={700} c={C.dim}>Which if does the else belong to?</T></In>
      <TreeView L={DE_A} kind="parse" at="ghost" step={2} s={0.72} edge={rgba(P.cy, 0.7)} sty={() => ({c: P.cy})} opacity={aO} />
      <TreeView L={DE_B} kind="parse" at="ghost" step={2} s={0.72} edge={rgba(P.mg, 0.7)} sty={() => ({c: P.mg})} opacity={bO} />
      {ghost ? <T s={30} w={800} c={P.cy} style={{position: 'absolute', left: 960, top: 230, opacity: Math.max(0.3, aO)}}>(a)</T> : null}
      {ghost ? <T s={30} w={800} c={P.mg} style={{position: 'absolute', left: 960, top: 590, opacity: Math.max(0.3, bO)}}>(b)</T> : null}
      <Foot at="rule" d={20} y={940} s={32}>The usual rule: an else goes with the nearest unmatched if.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0703 Who owns the else?
type TrackKind = 'a' | 'b';
const Track: React.FC<{ox: number; kind: TrackKind; c: string; marble: number}> = ({ox, kind, c, marble}) => {
  const P0 = {x: ox + 380, y: 300}, E1 = {x: ox + 380, y: 400}, E2 = {x: ox + 200, y: 560};
  const S1 = {x: ox + 100, y: 730}, S2a = {x: ox + 300, y: 730}, R = {x: ox + 600, y: 560}, Rend = {x: ox + 600, y: 730};
  const nothingB = {x: ox + 300, y: 730};
  const bins = kind === 'a'
    ? [{p: S1, t: 'S₁'}, {p: S2a, t: 'S₂'}]
    : [{p: S1, t: 'S₁'}, {p: Rend, t: 'S₂'}];
  const exits = kind === 'a' ? [Rend] : [nothingB];
  const path = [P0, E1, R, Rend];
  const seg = (a: {x: number; y: number}, b: {x: number; y: number}, k: string) => <line key={k} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={rgba(c, 0.55)} strokeWidth={8} strokeLinecap="round" />;
  // the marble's position along the E₁-false path
  const lens = path.slice(1).map((p, i) => Math.hypot(p.x - path[i].x, p.y - path[i].y));
  const tot = lens.reduce((a, b) => a + b, 0);
  let d = marble * tot, k = 0;
  while (k < lens.length - 1 && d > lens[k]) { d -= lens[k]; k++; }
  const mp = {x: lerp(path[k].x, path[k + 1].x, Math.min(1, d / lens[k])), y: lerp(path[k].y, path[k + 1].y, Math.min(1, d / lens[k]))};
  const landed = marble >= 1;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {seg(P0, E1, 'a')}{seg(E1, E2, 'b')}{seg(E1, R, 'c')}{seg(R, Rend, 'd')}{seg(E2, S1, 'e')}{seg(E2, S2a, 'f')}
        <text x={(E1.x + E2.x) / 2 - 60} y={(E1.y + E2.y) / 2} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>true</text>
        <text x={(E1.x + R.x) / 2 + 10} y={(E1.y + R.y) / 2 - 8} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>false</text>
        <text x={(E2.x + S1.x) / 2 - 60} y={(E2.y + S1.y) / 2} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>true</text>
        <text x={(E2.x + S2a.x) / 2 + 10} y={(E2.y + S2a.y) / 2} fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={22}>false</text>
      </svg>
      {[{p: E1, t: 'E₁?'}, {p: E2, t: 'E₂?'}].map(({p, t}) => (
        <div key={t} style={{position: 'absolute', left: p.x - 56, top: p.y - 56, width: 112, height: 112, transform: 'rotate(45deg)', borderRadius: 14, background: rgba(c, 0.18), border: `3px solid ${c}`}}>
          <div style={{transform: 'rotate(-45deg)', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.text}}>{t}</div>
        </div>
      ))}
      {bins.map(({p, t}) => {
        const hit = landed && p === Rend && kind === 'b';
        return <div key={t} style={{position: 'absolute', left: p.x - 70, top: p.y - 10, width: 140, height: 90, borderRadius: '0 0 18px 18px', border: `4px solid ${hit ? P.val : c}`, borderTop: 'none', background: rgba(hit ? P.val : c, hit ? 0.35 : 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.text}}>{t}</div>;
      })}
      {exits.map((p, i) => <div key={i} style={{position: 'absolute', left: p.x - 80, top: p.y + 10, width: 160, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.dim}}>↓ nothing</div>)}
      {marble > 0 ? <div style={{position: 'absolute', left: mp.x - 20, top: mp.y - 20, width: 40, height: 40, borderRadius: 40, background: `radial-gradient(circle at 35% 35%, #ffffff, ${C.gold})`, boxShadow: '0 6px 14px rgba(0,0,0,0.5)'}} /> : null}
    </>
  );
};
export const S0703: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={P.mg}>Who owns the else?</H>
      <In at="tracks" x={0} y={0} w={1920} h={1080} from="fade">
        <Track ox={60} kind="a" c={P.cy} marble={S.ease('a', 40)} />
        <Track ox={1000} kind="b" c={P.mg} marble={S.ease('b', 40)} />
        <T s={30} w={800} c={P.cy} style={{position: 'absolute', left: 120, top: 250}}>(a) nearest if</T>
        <T s={30} w={800} c={P.mg} style={{position: 'absolute', left: 1060, top: 250}}>(b) outer if</T>
      </In>
      <In at="set" x={1000} y={150} w={700}>
        <div style={{display: 'flex', gap: 16}}>
          <Tok c={P.bad} s={30}>E₁ = false</Tok><Tok c={P.val} s={30}>E₂ = true</Tok>
        </div>
      </In>
      <Ring x={960} y={560} />
      <In at="a" d={40} x={160} y={860} w={700}><T s={32} w={800} c={P.cy}>nothing runs: the inner if is never reached</T></In>
      <In at="b" d={40} x={1100} y={860} w={700}><T s={32} w={800} c={P.mg}>S₂ runs</T></In>
      <Foot at="same" y={950} s={32} c={C.text}>Same text, different behaviour.</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0801 Lists of terms, lists of factors
const GROW = layoutTree(n('E', n('E', n('E', 'T'), '+', 'T'), '+', 'T'), {x0: 1080, x1: 1720, y0: 500, dy: 110});
export const S0801: React.FC = () => {
  const S = useS();
  const terms = [['a', 'b'], ['c', 'd'], ['e']];
  const op = S.ease('open', 24);
  const depthCue = (id: string): [string, number] => {
    const dpt = id.length - 1;
    if (id === 'r000') return ['stop', 0];
    return ['grow', dpt * 26];
  };
  return (
    <>
      <H color={P.nt}>Lists of terms, lists of factors</H>
      <In at="good" x={160} y={240} w={1600}><T s={28} w={600} c={C.dim}>a good grammar's parse trees sit close to the abstract syntax</T></In>
      <In at="beads" x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 160, top: 360, width: 1600, height: 4, background: rgba(C.slate, 0.5)}} />
        <div style={{position: 'absolute', left: 200, top: 300, display: 'flex', alignItems: 'center', gap: 30}}>
          {terms.map((tm, i) => (
            <React.Fragment key={i}>
              {i ? <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 50, color: C.gold}}>+</div> : null}
              <div style={{display: 'flex', alignItems: 'center', gap: 12 * op, padding: '12px 26px', borderRadius: 60, background: rgba(C.blue, 0.2), border: `3px solid ${C.blue}`, minWidth: 80, justifyContent: 'center'}}>
                {tm.map((f, j) => (
                  <React.Fragment key={j}>
                    {j ? <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.gold}}>*</span> : null}
                    <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.text, padding: `0 ${12 * op}px`, borderRadius: 30, background: rgba(C.teal, 0.25 * op), border: `${2 * op}px solid ${rgba(C.teal, op)}`}}>{f}</span>
                  </React.Fragment>
                ))}
              </div>
            </React.Fragment>
          ))}
        </div>
        <T s={26} w={700} c={C.blue} style={{position: 'absolute', left: 1180, top: 320}}>terms, separated by +</T>
      </In>
      <In at="open" x={1180} y={370} w={600}><T s={26} w={700} c={C.teal}>each term: factors, separated by *</T></In>
      <Gram x={120} y={500} w={800} at="gram" s={36} step={8} lines={['E ::= E + T | E − T | T', 'T ::= T * F | T / F | F', 'F ::= number | name | ( E )']} lit={S.on('grow') ? [0] : undefined} />
      <In at="gram" d={30} x={140} y={740} w={760}><T s={26} w={600} c={C.dim}>E: expressions · T: terms · F: factors</T></In>
      <TreeView L={GROW} kind="parse" s={0.9} vis={id => { const [cue, d] = depthCue(id); return S.on(cue, d) ? Math.min(1, S.sp(cue, d)) : 0; }} sty={id => (GROW.byId[id].t === 'T' ? {kind: 'nt'} : undefined)} />
      <In at="grow" d={20} x={1160} y={840} w={700}><T s={26} w={700} c={P.nt}>each E ::= E + T adds a term</T></In>
      <In at="stop" d={10} x={1160} y={880} w={700}><T s={26} w={700} c={P.val}>E ::= T stops the list</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0802 The spine, parsed
const PT = n('E', n('E', n('T', n('T', n('F', '7')), '*', n('F', '7'))), '−', n('T', n('T', n('T', n('F', '4')), '*', n('F', '2')), '*', n('F', '3')));
export const LPT = layoutTree(PT, {x0: 180, x1: 1740, y0: 270, dy: 100});
export const LAST = layoutTree(n('−', n('*', '7', '7'), n('*', n('*', '4', '2'), '3')), {x0: 560, x1: 1360, y0: 330, dy: 140});
// which abstract-syntax node each parse-tree node collapses into
export const TO_AST: Record<string, string> = {
  r: 'r', r1: 'r', r0: 'r0', r00: 'r0', r001: 'r0', r000: 'r00', r0000: 'r00', r00000: 'r00', r002: 'r01', r0020: 'r01',
  r2: 'r1', r21: 'r1', r20: 'r10', r201: 'r10', r200: 'r100', r2000: 'r100', r20000: 'r100', r202: 'r101', r2020: 'r101', r22: 'r11', r220: 'r11',
};
const NUMS: Record<string, string> = {r00000: 'number₇', r0020: 'number₇', r20000: 'number₄', r2020: 'number₂', r220: 'number₃'};
export const S0802: React.FC = () => {
  const S = useS();
  const c = S.ease('collapse', 50);
  const hl = S.on('root') && !S.on('collapse');
  const sty = (id: string): NStyle => {
    const nd = LPT.byId[id], tg = LAST.byId[TO_AST[id]];
    const ring = hl && (id === 'r0' || id === 'r2') ? rgba(C.gold, 0.85) : undefined;
    return {x: lerp(nd.x, tg.x, c), y: lerp(nd.y, tg.y, c), o: 1 - c, ring};
  };
  const vals: [string, string, string, number][] = [['r0', '49', 'vals', 0], ['r10', '8', 'vals', 20], ['r1', '24', 'vals', 40], ['r', '25', 'done', 0]];
  return (
    <>
      <H color={P.nt}>The spine, parsed</H>
      {c < 1 ? <TreeView L={LPT} kind="parse" at="parse" step={3} s={0.74} labels={NUMS} sty={sty} /> : null}
      {c > 0 ? <TreeView L={LAST} kind="ast" s={1} vis={() => c} /> : null}
      {vals.map(([id, v, cue, d]) => S.on(cue, d) ? (
        <TNode key={id} x={LAST.byId[id].x + (id === 'r' ? 120 : id === 'r0' ? -110 : 110)} y={LAST.byId[id].y} kind="val" scale={S.sp(cue, d)}>{v}</TNode>
      ) : null)}
      <In at="ast" x={1420} y={520} w={440}><T s={28} w={700} c={P.ast}>the abstract syntax tree, with 7, 2 and 3 for b, a and c</T></In>
      <In at="done" d={10} x={1420} y={330} w={440}>
        <div style={{display: 'inline-block', padding: '10px 18px', borderRadius: 14, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.12)}}>
          <T s={24} w={700} c={C.dim}>the stack said</T><T s={40} w={800} mono c={P.val}>25</T>
        </div>
      </In>
      <In at="parse" x={1420} y={830} w={460} out="collapse"><T s={24} w={600} c={C.dim}>parsed with E, T and F</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0803 Lean the way you associate
const LL = layoutTree(n('L', n('L', n('L', 'number₄'), '−', 'number₂'), '−', 'number₁'), {x0: 200, x1: 820, y0: 450, dy: 110});
const LR = layoutTree(n('R', 'number₄', '−', n('R', 'number₂', '−', n('R', 'number₁'))), {x0: 1100, x1: 1720, y0: 450, dy: 110});
const Under: React.FC<{x: number; y: number; segs: [number, number, string, string][]}> = ({x, y, segs}) => {
  const S = useS();
  const cw = 44 * 0.6;
  const str = '4 − 2 − 1';
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.text, whiteSpace: 'pre'}}>{str}</div>
      {segs.map(([a, b, c, cue], i) => S.on(cue, i * 12) ? <div key={i} style={{position: 'absolute', left: a * cw, top: 62, width: (b - a + 1) * cw, height: 8, borderRadius: 4, background: c, opacity: S.lin(cue, 10, i * 12)}} /> : null)}
    </div>
  );
};
export const S0803: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={P.nt}>Lean the way you associate</H>
      <Gram x={160} y={240} w={720} at="L" s={32} lines={['L ::= L + number', '    | L − number', '    | number']} />
      <Gram x={1060} y={240} w={720} at="R" s={32} lines={['R ::= number + R', '    | number − R', '    | number']} />
      <TreeView L={LL} kind="parse" at="trees" step={3} s={0.78} sty={id => (S.on('lshade') && id === 'r0' ? {ring: rgba(P.val, 0.9)} : undefined)} />
      <TreeView L={LR} kind="parse" at="trees" d={10} step={3} s={0.78} sty={id => (S.on('rshade') && id === 'r2' ? {ring: rgba(C.amber, 0.9)} : undefined)} />
      <In at="trees" d={20} x={0} y={0} w={1920} h={1080} from="fade">
        <Under x={380} y={830} segs={[[0, 4, P.val, 'lshade'], [8, 8, P.val, 'lshade']]} />
        <Under x={1280} y={830} segs={[[0, 0, C.amber, 'rshade'], [4, 8, C.amber, 'rshade']]} />
      </In>
      <In at="lshade" d={10} x={160} y={930} w={760}><T s={28} w={700} c={P.val} center>leans left: parts (4 − 2) and 1</T></In>
      <In at="rshade" d={10} x={1060} y={930} w={760}><T s={28} w={700} c={C.amber} center>leans right: parts 4 and (2 − 1)</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0804 One nonterminal per level
const COPS = ['=', '||', '&&', '|', '^', '&', '==  !=', '<  <=  >=  >', '<<  >>', '+  −', '*  /  %'];
const CNAMES = ['assignment', 'logical or', 'logical and', 'inclusive or', 'exclusive or', 'and', 'equality', 'relational', 'shift', 'additive', 'multiplicative'];
export const S0804: React.FC = () => {
  const S = useS();
  const fold = S.ease('fold', 30);
  const lv = [{op: ':=', nt: 'A', rule: 'A ::= E := A | E', lean: 'leans right', c: C.gold}, {op: '+  −', nt: 'E', rule: 'E ::= E + T | E − T | T', lean: 'leans left', c: C.blue}, {op: '*  /', nt: 'T', rule: 'T ::= T * F | T / F | F', lean: 'leans left', c: C.teal}];
  return (
    <>
      <H color={P.nt}>One nonterminal per level</H>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - 0.75 * fold}}>
        {COPS.map((op, i) => S.on('table', i * 4) ? (
          <div key={i} style={{position: 'absolute', left: 120 + i * 34, top: 880 - i * 56, display: 'flex', alignItems: 'center', gap: 12, opacity: S.lin('table', 8, i * 4)}}>
            <div style={{minWidth: 200, padding: '4px 14px', borderRadius: 10, background: rgba(C.slate, 0.14), border: `2px solid ${rgba(C.slate, 0.6)}`, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.text, whiteSpace: 'pre'}}>{op}</div>
            <T s={22} w={600} c={C.dim} style={{whiteSpace: 'nowrap'}}>{CNAMES[i]}</T>
            <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 22, color: i === 0 ? C.gold : C.blue, whiteSpace: 'nowrap'}}>{i === 0 ? '← right' : '→ left'}</span>
          </div>
        ) : null)}
        <In at="table" d={50} x={120} y={250} w={560}><T s={26} w={700} c={C.dim}>C's binary operators: 11 levels, lowest at the bottom</T></In>
      </div>
      {S.on('fold') ? lv.map((l, i) => (
        <div key={i} style={{position: 'absolute', left: 860 + i * 60, top: 620 - i * 130, opacity: S.lin('fold', 12, 20 + i * 10), display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 120, padding: '8px 0', textAlign: 'center', borderRadius: 12, background: rgba(l.c, 0.2), border: `3px solid ${l.c}`, fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.text}}>{l.op}</div>
          <div style={{fontFamily: FONT, fontStyle: 'italic', fontWeight: 800, fontSize: 40, color: P.nt, width: 40}}>{l.nt}</div>
          {S.on('rules', i * 8) ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.text, opacity: S.lin('rules', 10, i * 8), whiteSpace: 'pre'}}>{l.rule}</div> : null}
          {S.on('lean', i * 10) ? <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 26, color: l.c, opacity: S.lin('lean', 10, i * 10)}}>{l.lean}</span> : null}
        </div>
      )) : null}
      {S.on('fold') ? (
        <div style={{position: 'absolute', left: 860, top: 760, display: 'flex', alignItems: 'center', gap: 20, opacity: S.lin('fold', 12, 50)}}>
          <div style={{width: 300, padding: '8px 0', textAlign: 'center', borderRadius: 12, background: rgba(P.tok, 0.14), border: `3px dashed ${P.tok}`, fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.text}}>factors</div>
          <div style={{fontFamily: FONT, fontStyle: 'italic', fontWeight: 800, fontSize: 40, color: P.nt, width: 40}}>F</div>
          {S.on('rules', 24) ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.text, opacity: S.lin('rules', 10, 24)}}>F ::= ( E ) | name | number</div> : null}
        </div>
      ) : null}
      <In at="fold" d={60} x={860} y={850} w={1000}><T s={28} w={700} c={P.nt}>one nonterminal per level, plus one for factors</T></In>
    </>
  );
};
